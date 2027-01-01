# -*- coding: utf-8 -*-
"""把大物网引擎 + 高数数据拼成 高数B_刷题.html。
数据块来自 _build\\data_qst.js / data_sets.js / data_know.js。
行号锚点基于大物网原文件（1594 行）。"""
import io, sys, os

base = r"C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺"
src = base + r"\_build\engine_base.html"   # 大物网副本，仅作引擎底稿
out = base + r"\高数B_刷题.html"

def rd(p):
    with io.open(p, "r", encoding="utf-8") as f:
        return f.read().split("\n")

lines = rd(src)
assert len(lines) >= 1594, "原文件行数异常: %d" % len(lines)
# 锚点校验（0-based 行号 → 1-based 行号-1）
assert lines[290].startswith("const Q={"), lines[290][:40]
assert lines[631].startswith("const ids"), lines[631][:40]
assert lines[663].startswith("const KNOW"), lines[663][:40]
assert lines[721].startswith("const SB_URL"), lines[721][:40]
assert lines[919].startswith("const FIG"), lines[919][:40]
assert lines[1001].startswith("function figHtml"), lines[1001][:40]

def rep(seq, old, new):
    s = "\n".join(seq)
    assert old in s, "未找到: " + old[:60]
    return s.replace(old, new).split("\n")

# ---- 页头品牌 ----
head = lines[0:290]
head = rep(head, "<title>大学物理B · 刷题馆</title>", "<title>高等数学B · 刷题馆</title>")
head = rep(head, '<span class="brand-mark">物</span>', '<span class="brand-mark">数</span>')
head = rep(head, "<h1>大学物理B · 刷题馆</h1>", "<h1>高等数学B · 刷题馆</h1>")
head = rep(head, "TONGJI · PSE122602 · FINAL 2027-01-04", "TONGJI · 高等数学B(上) · FINAL冲刺")

# ---- 中段：状态/LS/引擎（722–919 行）----
mid = lines[721:919]
mid = rep(mid, 'k:"upb2bank_v2"', 'k:"gskb_v1"')  # 本地存储键，避免与大物网串数据
mid = rep(mid, 'let CUR = SETS[0].id;', 'let CUR = "K1";')  # 初始进入学习区第 1 章
mid = rep(mid, 'let CUR_AREA = "practice";', 'let CUR_AREA = "learn";')
mid = rep(mid, 'let lastByArea = {learn:"K", practice:"S1", mock:"M1", plaza:"PLAZA"};',
              'let lastByArea = {learn:"K1", practice:"CUE", mock:"M1", plaza:"PLAZA"};')  # 顺带修复原站"学习"tab 落空 bug
mid = rep(mid, '["大物B·提问","大物B·解题","大物B·分享"]', '["高数B·提问","高数B·解题","高数B·分享"]')

# ---- 尾段：广场/导航/初始化（1002–1594 行）----
tail = lines[1001:]
tail = rep(tail, 'encodeURIComponent("大物B*")', 'encodeURIComponent("高数B*")')
tail = rep(tail, 'c.replace("大物B·","")', 'c.replace("高数B·","")')
tail = rep(tail, '.replace("大物B·","") === plaza.filter', '.replace("高数B·","") === plaza.filter')

data_qst = rd(base + r"\_build\data_qst.js")
data_q25 = rd(base + r"\_build\data_q_25.js")
data_q24 = rd(base + r"\_build\data_q_24.js")
data_q23 = rd(base + r"\_build\data_q_23.js")
data_q21 = rd(base + r"\_build\data_q_21.js")
data_q25x = rd(base + r"\_build\data_q25x.js")
data_q24x = rd(base + r"\_build\data_q24x.js")
data_q23x = rd(base + r"\_build\data_q23x.js")
data_q21x = rd(base + r"\_build\data_q21x.js")
data_pr = []
for prf in ["data_pr1.js", "data_pr2.js", "data_pr3.js", "data_pr4.js", "data_pr5.js", "data_pr6.js", "data_pr7.js"]:
    p = os.path.join(base, "_build", prf)
    if os.path.exists(p):
        data_pr += rd(p)
data_sets = rd(base + r"\_build\data_sets.js")
data_know = rd(base + r"\_build\data_know.js")

data_fig_p = os.path.join(base, "_build", "data_fig.js")
data_fig = rd(data_fig_p) if os.path.exists(data_fig_p) else ["const FIG={};"]

out_lines = head + data_qst + data_q25 + data_q24 + data_q23 + data_q21 + data_q25x + data_q24x + data_q23x + data_q21x + data_pr + data_sets + data_know + mid + ["const FIG={};"] + data_fig + tail
with io.open(out, "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(out_lines))
print("OK ->", out, "|", len(out_lines), "lines")

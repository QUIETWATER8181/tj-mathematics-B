# -*- coding: utf-8 -*-
"""按 qa_report.md 落实修复：7 必须 + 2 建议。每项断言命中，未命中即报错退出。"""
import io, os, re, sys
base = r"C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build"
def load(n): return io.open(os.path.join(base, n), encoding="utf-8").read()
def save(n, s): io.open(os.path.join(base, n), "w", encoding="utf-8", newline="\n").write(s)

def rep(s, old, new, tag):
    if old not in s:
        print("MISS:", tag); sys.exit(1)
    return s.replace(old, new, 1)

# --- data_pr1.js ---
p = "data_pr1.js"; s = load(p)
s = rep(s, "设函数 $f(x)=$$\\begin{cases}", "设函数 $$f(x)=\\begin{cases}", "s1_13 三连美元")
s = rep(s, "已知函数 $f(x)=$$\\begin{cases}", "已知函数 $$f(x)=\\begin{cases}", "s2e_05 三连美元")
s = rep(s, 'a:"$\\dfrac{f\'(x)\\ln\\varphi(x)-\\varphi\'(x)\\ln f(x)}{(\\ln\\varphi(x))^2}$"',
        'a:"$\\dfrac{\\frac{f\'(x)}{f(x)}\\ln\\varphi(x)-\\frac{\\varphi\'(x)}{\\varphi(x)}\\ln f(x)}{(\\ln\\varphi(x))^2}$"', "s2e_03.a 缺因子")
s = rep(s, '"s1_15"', '"s1_15"', "s1_15 存在性")
s = re.sub(r'("s1_15":\{[^}]*?"o:)\[[^\]]*\](,[^}]*?"a:1)', lambda m: m.group(1) + '["可去间断点","跳跃间断点","第二类间断点","连续点"]' + m.group(2), s, count=1)
if '"第二类间断点"' not in s: print("MISS: s1_15.o 恢复源选项"); sys.exit(1)
save(p, s); print("pr1 ok")

# --- data_pr2.js ---
p = "data_pr2.js"; s = load(p)
s = rep(s, "b\\\\\\\\sin\\\\omega x", "b\\\\sin\\\\omega x", "s6_13 四反斜杠")
save(p, s); print("pr2 ok")

# --- data_pr5.js ---
p = "data_pr5.js"; s = load(p)
s = rep(s, "$y'=0\\\\Rightarrow x_1=-1,\\\\ x_2=3\"]}", "$y'=0\\\\Rightarrow x_1=-1,\\\\ x_2=3$\"]}", "s3g_08 缺闭合$")
s = rep(s, "$y'=0\\\\Rightarrow x_1=0,\\\\ x_2=1\"]}", "$y'=0\\\\Rightarrow x_1=0,\\\\ x_2=1$\"]}", "s3g_13 缺闭合$")
s = rep(s, "\\bigg|_{(0,2)}=2\"]}", "\\bigg|_{(0,2)}=2$\"]}", "s3g_15 缺闭合$")
save(p, s); print("pr5 ok")

# --- data_q_21.js / data_q_23.js 同类三连美元 ---
for p, old in [("data_q_21.js", "设 $f(x)=$$\\begin{cases}"), ("data_q_23.js", "若函数 $f(x)=$$\\begin{cases}")]:
    s = load(p)
    s = rep(s, old, old.replace(" $f(x)=$$", " $$f(x)="), p + " 三连美元")
    save(p, s); print(p, "ok")

print("ALL FIXES APPLIED")
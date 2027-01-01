# -*- coding: utf-8 -*-
"""UX 修正：剥掉用户卡片上的维护者注释；行内 cases 提升为独立公式；s1_14/15 补选项数组。"""
import io, glob, re

base = r"C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build"

strip = [
    "注意：本题题干以官方答案卷为准（题目文本 md 漏了 −5、积分限误排成 n−1/n）。",
    "注意：本题题干积分限以官方答案卷为准（题目文本 md 误排为 √x 到 √π）。",
    "注意：本题被积式以官方答案卷为准 ln(1+k/n²)（题目文本 md 误排为 ln(1+k/n)）。",
    "注意：本题题干以官方答案卷为准（题目文本 md 漏了 −3、积分限误排成 2n−1/n）。",
    "（题目文本 md 写作 ∫_0^x (x−u)f(u)du，与官方卷面 ∫_0^x u f(x−u)du 经换元等价。）",
]

changed = []
for p in glob.glob(base + r"\data_*.js"):
    s = io.open(p, encoding="utf-8").read()
    orig = s
    for t in strip:
        s = s.replace(t, "")
    s = s.replace(" · 官方答案（题干按官方卷面）", " · 官方答案")
    # 剥掉代理写入的「源文件注」类维护者括注
    s = re.sub(r"（源文件注：[^）]*）", "", s)
    # cases 环境统一规范为 $$…$$ 独立公式（吸收两侧任意数量的 $，修复半提升产生的孤儿 $$）
    s = re.sub(r"\$*(\\begin\{cases\}[^$]*?\\end\{cases\})\$*",
               lambda m: "$$" + m.group(1) + "$$", s, flags=re.S)
    if s != orig:
        io.open(p, "w", encoding="utf-8", newline="\n").write(s)
        changed.append(p.split("\\")[-1])

# s1_14 / s1_15：补 o 选项数组，q 里去掉内嵌选项
p = base + r"\data_pr1.js"
s = io.open(p, encoding="utf-8").read()
q14 = 'q:"当 $x\\\\to 0$ 时，$f(x)=2^{x}+3^{x}-2$ 与 $x$ 的关系是【　】.",o:["$f(x)$ 与 $x$ 是等价无穷小","$f(x)$ 与 $x$ 同阶而非等价无穷小","$f(x)$ 是比 $x$ 高阶的无穷小","$f(x)$ 是比 $x$ 低阶的无穷小"]'
q15 = 'q:"设 $f(x)=\\\\dfrac{\\\\mathrm{e}^{\\\\frac{1}{x}}-1}{\\\\mathrm{e}^{\\\\frac{1}{x}}+1}$，则 $x=0$ 为 $f(x)$ 的【　】.",o:["可去间断点","跳跃间断点","无穷间断点","震荡间断点"]'
s, n1 = re.subn(r'(s1_14:\{s:"[^"]*",ty:"mc",)q:"(?:[^"\\]|\\.)*",', lambda m: m.group(1) + q14 + ",", s)
s, n2 = re.subn(r'(s1_15:\{s:"[^"]*",ty:"mc",)q:"(?:[^"\\]|\\.)*",', lambda m: m.group(1) + q15 + ",", s)
io.open(p, "w", encoding="utf-8", newline="\n").write(s)
changed.append("data_pr1.js (s1_14 x%d, s1_15 x%d)" % (n1, n2))

print("changed:", ", ".join(changed))
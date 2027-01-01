# -*- coding: utf-8 -*-
"""把 repair.js 第一次误输出（缺对象花括号）的数据文件文本补回花括号，使其重新可被 eval。"""
import io, re, glob, os
base = r"C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build"
names = ["data_q_25.js", "data_q_24.js", "data_q_23.js", "data_q_21.js",
         "data_pr1.js", "data_pr2.js", "data_pr3.js", "data_pr6.js"]
for n in names:
    p = os.path.join(base, n)
    if not os.path.exists(p):
        continue
    lines = io.open(p, encoding="utf-8").read().split("\n")
    out = []
    nfix = 0
    for ln in lines:
        m = re.match(r'^"([^"]+)":(s:|\w+:)', ln)
        if m and not ln.lstrip().startswith("Object.assign"):
            # 条目行：补开括号；行尾补闭括号
            body = ln
            if body.endswith(","):
                body = body[:-1] + "},"
            else:
                body = body + "}"
            ln = re.sub(r'^"([^"]+)":', r'"\1":{', body, count=1)
            nfix += 1
        out.append(ln)
    io.open(p, "w", encoding="utf-8", newline="\n").write("\n".join(out))
    print(n, "entries fixed:", nfix)
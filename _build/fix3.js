// 题面忠实原则落实：s4x_11 题面恢复官网原印 x²（差异说明留在答案区 e），重输出 data_pr7.js
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const order = ["data_qst.js", "data_know.js", "data_sets.js",
  "data_q_25.js", "data_q_24.js", "data_q_23.js", "data_q_21.js",
  "data_q25x.js", "data_q24x.js", "data_q23x.js", "data_q21x.js",
  "data_pr1.js", "data_pr2.js", "data_pr3.js", "data_pr4.js", "data_pr5.js", "data_pr6.js", "data_pr7.js"];
const existing = order.filter(f => fs.existsSync(path.join(dir, f)));
const code = existing.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const R = eval(code + "\n;({Q:Q,STEPS:STEPS})");

// 官网题面图原印 x²（官网解答与教材按 x²+1 计算；差异说明在 e 字段，答案区可见）
R.Q.s4x_11.q = "$$\\int\\frac{x^2}{(x+1)^2(x-1)}\\,\\mathrm dx$$";
R.Q.s4x_11.e = "答案：$\\frac12\\ln|x^2-1|+\\frac{1}{x+1}+C$。大白话：分母有重因式 $(x+1)^2$，部分分式拆 $\\frac{A}{x+1}+\\frac{B}{(x+1)^2}+\\frac{C}{x-1}$，待定系数 $A=C=\\frac12,B=-1$；前两项合并对数、重因式项积出 $\\frac{1}{x+1}$。（官网题面图印为 $x^2$，疑漏 $+1$；官网解答与教材均按 $x^2+1$ 计算，本题答案从解答。）";

function objLit(o) { return Object.entries(o).map(([k, v]) => k + ":" + JSON.stringify(v)).join(","); }
const pred = id => /^s3x_|^s4x_/.test(id);
const qIds = Object.keys(R.Q).filter(pred);
const sIds = Object.keys(R.STEPS).filter(pred);
let out = "Object.assign(Q,{\n" + qIds.map(id => JSON.stringify(id) + ":{" + objLit(R.Q[id]) + "}").join(",\n") + "\n});\n";
if (sIds.length) out += "Object.assign(STEPS,{\n" + sIds.map(id => JSON.stringify(id) + ":{" + objLit(R.STEPS[id]) + "}").join(",\n") + "\n});\n";
fs.writeFileSync(path.join(dir, "data_pr7.js"), out, "utf8");
console.log("pr7 re-emitted, Q:", qIds.length, "STEPS:", sIds.length);
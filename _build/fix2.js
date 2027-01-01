// 按 qa_report 落实修复：运行期整字段覆盖（不猜字节形态），再按组重输出数据文件。
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const order = ["data_qst.js", "data_know.js", "data_sets.js",
  "data_q_25.js", "data_q_24.js", "data_q_23.js", "data_q_21.js",
  "data_q25x.js", "data_q24x.js", "data_q23x.js", "data_q21x.js",
  "data_pr1.js", "data_pr2.js", "data_pr3.js", "data_pr4.js", "data_pr5.js", "data_pr6.js"];
const existing = order.filter(f => fs.existsSync(path.join(dir, f)));
const code = existing.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const R = eval(code + "\n;({Q:Q,STEPS:STEPS})");

// ---- 覆盖项（运行期字符串形态；JS 字面量双反斜杠）----
R.Q.s1_13.q = "设函数 $$f(x)=\\begin{cases}\\mathrm{e}^{x}, & x<0,\\\\ a+x, & x\\ge 0.\\end{cases}$$ 应当怎样选择数 $a$，才能使得 $f(x)$ 成为在 $(-\\infty,+\\infty)$ 内的连续函数？";
R.Q.s2e_05.q = "已知函数 $$f(x)=\\begin{cases} g(x)\\cos\\dfrac{1}{x}, & x\\neq 0,\\\\[2mm] 0, & x=0,\\end{cases}$$ 函数 $g(x)$ 满足 $g(0)=0$ 及 $g'(0)=0$，试求 $f'(0)$。";
R.Q.s2e_03.a = "$\\dfrac{\\frac{f'(x)}{f(x)}\\ln\\varphi(x)-\\frac{\\varphi'(x)}{\\varphi(x)}\\ln f(x)}{(\\ln\\varphi(x))^2}$";
R.Q.s1_15.o = ["可去间断点", "跳跃间断点", "第二类间断点", "连续点"];
R.Q.p21_3.q = "设 $$f(x)=\\begin{cases}\\dfrac{\\sin x}{x}, & x\\neq 0,\\\\ 0, & x=0,\\end{cases}$$ $g(x)=\\int_{-\\pi}^{x}f(t)\\,dt$，则 $g(x)$ 在 $x=0$ 处【　】";
R.Q.p23_2.q = "若函数 $$f(x)=\\begin{cases}\\dfrac{e^{x^2}-\\cos x}{ax^2}, & x>0,\\\\ b(1+\\cos x), & x\\leq 0\\end{cases}$$ 在 $x=0$ 处连续，则 $ab$ 的值为【　】";
R.STEPS.s6_13.formulas[0] = "$f(x)=e^{\\lambda x}\\sin\\omega x$，$\\lambda+\\mathrm{i}\\omega$ 是单根：$y^{*}=xe^{\\lambda x}(a\\cos\\omega x+b\\sin\\omega x)$";
R.STEPS.s3g_08.formulas[1] = "$y'=0\\Rightarrow x_1=-1,\\ x_2=3$";
R.STEPS.s3g_13.formulas[1] = "$y'=0\\Rightarrow x_1=0,\\ x_2=1$";
R.STEPS.s3g_15.formulas[1] = "$K=\\dfrac{|y''|}{(1+y'^2)^{\\frac{3}{2}}}\\bigg|_{(0,2)}=2$";

// ---- 重输出 ----
const groups = {
  "data_q_25.js": id => /^p25_/.test(id),
  "data_q_24.js": id => /^p24_/.test(id),
  "data_q_23.js": id => /^p23_/.test(id),
  "data_q_21.js": id => /^p21_/.test(id),
  "data_q25x.js": id => /^p25(f|d|e|c)/.test(id),
  "data_q24x.js": id => /^p24(f|d|e|c)/.test(id),
  "data_q23x.js": id => /^p23(f|d|s|e|z)/.test(id),
  "data_q21x.js": id => /^p21(f|d|s|z|c)/.test(id),
  "data_pr1.js": id => /^s1_|^s2e_|^s3e_/.test(id),
  "data_pr2.js": id => /^s5_|^s6_/.test(id),
  "data_pr3.js": id => /^s2k_|^s3k_/.test(id),
  "data_pr4.js": id => /^s2g_/.test(id),
  "data_pr5.js": id => /^s3g_/.test(id),
  "data_pr6.js": id => /^s4_/.test(id),
  "data_pr7.js": id => /^s3x_|^s4x_/.test(id),
};
function objLit(o) { return Object.entries(o).map(([k, v]) => k + ":" + JSON.stringify(v)).join(","); }
function emit(file, pred) {
  const qIds = Object.keys(R.Q).filter(pred);
  const sIds = Object.keys(R.STEPS).filter(pred);
  let out = "";
  if (qIds.length) out += "Object.assign(Q,{\n" + qIds.map(id => JSON.stringify(id) + ":{" + objLit(R.Q[id]) + "}").join(",\n") + "\n});\n";
  if (sIds.length) out += "Object.assign(STEPS,{\n" + sIds.map(id => JSON.stringify(id) + ":{" + objLit(R.STEPS[id]) + "}").join(",\n") + "\n});\n";
  fs.writeFileSync(path.join(dir, file), out, "utf8");
  console.log(file, "Q:", qIds.length, "STEPS:", sIds.length);
}
for (const [file, pred] of Object.entries(groups)) if (existing.includes(file)) emit(file, pred);
console.log("fix overrides applied");
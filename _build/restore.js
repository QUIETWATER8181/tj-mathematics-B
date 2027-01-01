// 从已拼接的 高数B_刷题.html 中找回被 repair 误删的考题数据（mc+fb+calc 全量），
// 运行期修复转义后重新输出 data_q_25/24/23/21.js（含 STEPS，花括号正确）。
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const html = fs.readFileSync(path.join(dir, "..", "高数B_刷题.html"), "utf8");
const m = html.match(/const Q=\{[\s\S]*\n(?=const ids)/);
if (!m) { console.error("数据区未找到"); process.exit(1); }
const dataSrc = m[0];
const R = eval(dataSrc + "\n;({Q:Q,STEPS:STEPS})");

const BS = String.fromCharCode(8);
function fixStr(s) {
  if (typeof s !== "string") return s;
  let t = s;
  t = t.split(BS + "egin{").join("\\begin{");
  t = t.replace(/(^|[^\\])end\{cases\}/g, (mm, p) => p + "\\end{cases}");
  t = t.replace(new RegExp(BS + "([a-z])", "g"), (mm, c) => "\\" + c);
  t = t.replace(new RegExp(String.fromCharCode(12) + "([a-z])", "g"), (mm, c) => "\\" + c);
  t = t.replace(/\$*\s*\\begin\{cases\}[\s\S]*?\\end\{cases\}\s*\$*/g, (mm) => {
    const inner = mm.replace(/^\$+/, "").replace(/\$+$/, "");
    return "$$" + inner + "$$";
  });
  return t;
}
function fixObj(o) {
  const r = {};
  for (const [k, v] of Object.entries(o)) r[k] = typeof v === "string" ? fixStr(v)
    : (Array.isArray(v) ? v.map(x => (typeof x === "string" ? fixStr(x) : x)) : v);
  return r;
}
function emit(file, pred) {
  const qIds = Object.keys(R.Q).filter(pred);
  const sIds = Object.keys(R.STEPS).filter(pred);
  const qPart = qIds.map(id => JSON.stringify(id) + ":{" + Object.entries(fixObj(R.Q[id])).map(([k, v]) => k + ":" + JSON.stringify(v)).join(",") + "}").join(",\n");
  const sPart = sIds.map(id => JSON.stringify(id) + ":{" + Object.entries(fixObj(R.STEPS[id])).map(([k, v]) => k + ":" + JSON.stringify(v)).join(",") + "}").join(",\n");
  let out = "";
  if (qIds.length) out += "Object.assign(Q,{\n" + qPart + "\n});\n";
  if (sIds.length) out += "Object.assign(STEPS,{\n" + sPart + "\n});\n";
  fs.writeFileSync(path.join(dir, file), out, "utf8");
  console.log(file, "Q:", qIds.length, "STEPS:", sIds.length);
}
emit("data_q_25.js", id => /^p25/.test(id));
emit("data_q_24.js", id => /^p24/.test(id));
emit("data_q_23.js", id => /^p23/.test(id));
emit("data_q_21.js", id => /^p21/.test(id));
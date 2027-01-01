// 修复数据文件的反斜杠转义混乱：在运行期字符串层面修复 \b→退格控制符等损伤、
// 统一 cases 环境为 $$…$$，再以 JSON 转义重新输出全部数据文件（转义一次性归一）。
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const order = ["data_qst.js", "data_know.js", "data_sets.js",
  "data_q_25.js", "data_q_24.js", "data_q_23.js", "data_q_21.js",
  "data_pr1.js", "data_pr2.js", "data_pr3.js", "data_pr4.js", "data_pr5.js", "data_pr6.js"];
const existing = order.filter(f => fs.existsSync(path.join(dir, f)));
const code = existing.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const R = eval(code + "\n;({Q:Q,STEPS:STEPS})");

const BS = String.fromCharCode(8);
let fixedChars = 0, fixedSpans = 0;
function fixStr(s) {
  if (typeof s !== "string") return s;
  let t = s;
  // \begin 被 JS 吃成 退格+egin  →  还原 \begin
  t = t.split(BS + "egin{").join("\\begin{");
  // \end 被 JS 吃成 end（无反斜杠）→ 补回 \end
  t = t.replace(/(^|[^\\])end\{cases\}/g, (m, p) => p + "\\end{cases}");
  // 其他退格/换页控制符跟随字母：还原为 反斜杠+字母（\b \f 类损伤）
  t = t.replace(new RegExp(BS + "([a-z])", "g"), (m, c) => { fixedChars++; return "\\" + c; });
  t = t.replace(new RegExp(String.fromCharCode(12) + "([a-z])", "g"), (m, c) => { fixedChars++; return "\\" + c; });
  // cases 环境美元符归一：任意数量 $…$ 包裹 → 恰好 $$…$$
  t = t.replace(/\$*\s*\\begin\{cases\}[\s\S]*?\\end\{cases\}\s*\$*/g, (m) => {
    const inner = m.replace(/^\$+/, "").replace(/\$+$/, "");
    fixedSpans++;
    return "$$" + inner + "$$";
  });
  return t;
}
// 按前缀分组重新输出各文件
const groups = {
  "data_q_25.js": q => /^p25/.test(q),
  "data_q_24.js": q => /^p24/.test(q),
  "data_q_23.js": q => /^p23/.test(q),
  "data_q_21.js": q => /^p21/.test(q),
  "data_pr1.js": q => /^s1_|^s2e_|^s3e_/.test(q),
  "data_pr2.js": q => /^s5_|^s6_/.test(q),
  "data_pr3.js": q => /^s2k_|^s3k_/.test(q),
  "data_pr4.js": q => /^s2g_/.test(q),
  "data_pr5.js": q => /^s3g_/.test(q),
  "data_pr6.js": q => /^s4_/.test(q),
};
function emit(file, pred) {
  const qIds = Object.keys(R.Q).filter(pred);
  const sIds = Object.keys(R.STEPS).filter(pred);
  const j = k => JSON.stringify(k);
  const qPart = qIds.map(id => j(id) + ":{" + objLit(fixObj(R.Q[id])).join(",") + "}").join(",\n");
  const sPart = sIds.map(id => j(id) + ":{" + objLit(fixObj(R.STEPS[id])).join(",") + "}").join(",\n");
  let out = "";
  if (qIds.length) out += "Object.assign(Q,{\n" + qPart + "\n});\n";
  if (sPart && sIds.length) out += "Object.assign(STEPS,{\n" + sPart + "\n});\n";
  fs.writeFileSync(path.join(dir, file), out, "utf8");
}
function fixObj(o) {
  const r = {};
  for (const [k, v] of Object.entries(o)) r[k] = typeof v === "string" ? fixStr(v) : (Array.isArray(v) ? v.map(x => typeof x === "string" ? fixStr(x) : x) : v);
  return r;
}
function objLit(o) {
  const parts = [];
  for (const [k, v] of Object.entries(o)) {
    parts.push(k + ":" + JSON.stringify(v));
  }
  return parts;
}
for (const [file, pred] of Object.entries(groups)) if (existing.includes(file)) emit(file, pred);
// data_know / data_sets / data_qst 原样保留（know 的转义经截图验证正确；qst 为空声明）
console.log("re-emitted:", Object.keys(groups).filter(f => existing.includes(f)).join(", "));
console.log("control-char repairs:", fixedChars, "| cases spans normalized:", fixedSpans);
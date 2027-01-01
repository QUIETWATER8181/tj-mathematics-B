// 校验高数刷题网数据文件：id 唯一、SETS 引用完整、字段齐全、KaTeX 敌意宏扫描
// 用法：node validate.js [data文件...]（默认加载 _build 下全部 data_*.js）
const fs = require("fs");
const path = require("path");
const dir = __dirname;
let files = process.argv.slice(2);
if (!files.length) {
  const all = fs.readdirSync(dir).filter(f => /^data_.*\.js$/.test(f)).sort();
  files = ["data_qst.js"].filter(f => all.includes(f)).concat(all.filter(f => f !== "data_qst.js"));
}
const code = "const FIG={};" + files.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const env = {};
const out = eval(code + "\n;({Q:Q,STEPS:STEPS,SETS:SETS,KNOW:KNOW})");
const { Q, STEPS, SETS, KNOW } = out;
let errs = [], warns = [];
// 1) id 唯一性（eval 合并后天然唯一；检查重复定义）
const idRe = /^(\w+):\{s:/gm; let m, seen = {}, dup = [];
while ((m = idRe.exec(code))) { if (seen[m[1]]) dup.push(m[1]); seen[m[1]] = 1; }
if (dup.length) errs.push("重复 Q id: " + dup.join(","));
// 2) SETS 引用完整
for (const st of SETS) {
  const ids = st.mock ? [...(st.mc||[]), ...(st.fb||[]), ...(st.calc||[])] : (st.ids || []);
  for (const id of ids) if (!Q[id]) errs.push(`SETS ${st.id} 引用缺失题: ${id}`);
  if (st.mock) for (const id of [...st.mc]) { if (!Q[id] || Q[id].ty !== "mc") errs.push(`模拟卷 ${st.id} 的 ${id} 不是 mc`); }
}
// 3) 字段齐全
const HOSTILE = /\\geqslant|\\leqslant|\\not\\ge|\\not\\le|\\underset|\\bm\{|\\boldsymbol|\\color\{|\\href\{/;
for (const [id, q] of Object.entries(Q)) {
  if (!q.s || !q.ty || !q.q || q.a === undefined || !q.e || !q.src) errs.push(`${id} 字段缺失`);
  if (!["mc", "msq", "fb", "calc"].includes(q.ty)) errs.push(`${id} ty 非法: ${q.ty}`);
  if (q.ty === "mc" || q.ty === "msq") {
    if (!Array.isArray(q.o) || q.o.length !== 4) errs.push(`${id} mc 选项数 != 4`);
    const a = Array.isArray(q.a) ? q.a : [q.a];
    if (Array.isArray(q.o)) for (const k of a) if (!(k >= 0 && k < q.o.length)) errs.push(`${id} mc 答案下标越界`);
  }
  const blob = [q.q, q.a, q.e, (q.o||[]).join(" "), (STEPS[id]||{}).steps?.join(" ") || "", ((STEPS[id]||{}).formulas||[]).join(" ")].join("\n");
  if (HOSTILE.test(blob)) errs.push(`${id} 含 KaTeX 敌意宏`);
  // QA 盲区补检 1：控制字符（退格等转义损伤残留）
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(blob)) errs.push(`${id} 含控制字符`);
  // QA 盲区补检 2：美元符配对（剥离 $$…$$ 与 $…$ 后不应再有裸 $）
  let t = blob.replace(/\$\$[\s\S]*?\$\$/g, "").replace(/\$[^$\n]*\$/g, "");
  if (t.includes("$")) errs.push(`${id} 美元符不配对`);
  // cases 只应在 $$ 内
  const inline = q.q.replace(/\$\$[\s\S]*?\$\$/g, "");
  if (/\\begin\{cases\}/.test(inline)) errs.push(`${id} cases 出现在行内 $ 中`);
  if (q.ty === "calc" && !STEPS[id]) warns.push(`${id} calc 无 STEPS`);
  if (!q.q.includes("$")) warns.push(`${id} 题干无公式`);
}
// 4) KNOW 结构
for (const [si, sec] of KNOW.entries()) {
  if (!sec.h || !Array.isArray(sec.items)) errs.push(`KNOW ${si} 结构异常`);
  for (const it of sec.items || []) {
    if (!it.t || !it.f) errs.push(`KNOW ${si} 条目缺 t/f`);
    const blob = [it.f, it.d, it.long].join("\n");
    if (HOSTILE.test(blob)) errs.push(`KNOW ${si} 条目含敌意宏`);
  }
}
console.log(`文件: ${files.join(", ")}`);
console.log(`Q=${Object.keys(Q).length} STEPS=${Object.keys(STEPS).length} SETS=${SETS.length} KNOW=${KNOW.length}章/${KNOW.reduce((a,s)=>a+s.items.length,0)}条`);
console.log(errs.length ? "ERRORS:\n" + errs.join("\n") : "ERRORS: none");
console.log(warns.length ? "WARNS:\n" + warns.join("\n") : "WARNS: none");
process.exit(errs.length ? 1 : 0);
// 自检：加载全部 data_*.js，核对 data_fig.js 的挂载键存在性
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const dir = __dirname;

// 按依赖顺序拼接加载（Q/STEPS → KNOW → 各题 → SETS）
const order = [
  "data_qst.js", "data_know.js",
  "data_pr1.js", "data_pr2.js", "data_pr3.js", "data_pr4.js", "data_pr5.js", "data_pr6.js", "data_pr7.js",
  "data_q21x.js", "data_q23x.js", "data_q24x.js", "data_q25x.js",
  "data_q_21.js", "data_q_23.js", "data_q_24.js", "data_q_25.js",
  "data_sets.js",
];
let code = "";
for (const f of order) code += fs.readFileSync(path.join(dir, f), "utf8") + "\n";
code += "\nglobalThis.__Q=Q; globalThis.__KNOW=KNOW; globalThis.__SETS=SETS;";

const ctx = vm.createContext({ console });
vm.runInContext(code, ctx, { filename: "combined.js" });
const Q = ctx.__Q, KNOW = ctx.__KNOW, SETS = ctx.__SETS;

// 11 个图名（库键）
const FIG_NAMES = ["lagrange","rolle","disk_x","shell_y","polar_sector","astroid","cycloid","region_inv_sqrt","region_sin","curve_asym","concave"];

// 从 data_fig.js 读取 FIG
const figCode = fs.readFileSync(path.join(dir, "data_fig.js"), "utf8");
const fctx = vm.createContext({ console });
vm.runInContext("const FIG={};\n" + figCode + "\nglobalThis.__FIG=FIG;", fctx, { filename: "fig.js" });
const FIG = fctx.__FIG;

const mountKeys = Object.keys(FIG).filter(k => !FIG_NAMES.includes(k));

console.log("=== 挂载键存在性核对（共 " + mountKeys.length + " 个）===");
let missing = 0;
for (const k of mountKeys) {
  let exists = false, where = "";
  if (k.startsWith("know:")) {
    const m = k.match(/^know:(\d+):([\s\S]*)$/);
    const si = parseInt(m[1]), t = m[2];
    exists = !!(KNOW[si] && KNOW[si].items.some(it => it.t === t));
    where = "KNOW[" + si + "].items";
  } else {
    exists = !!Q[k];
    where = "Q";
  }
  if (!exists) missing++;
  console.log((exists ? "OK  " : "MISS") + "  " + k + "  [" + where + "]");
}
console.log("缺失数: " + missing);

console.log("\n=== 挂载键所属题组 ===");
for (const k of mountKeys) {
  if (k.startsWith("know:")) continue;
  const inSets = SETS.filter(st => {
    const arr = st.mock ? [...(st.mc||[]),...(st.fb||[]),...(st.calc||[])] : (st.ids||[]);
    return arr.includes(k);
  }).map(st => st.id);
  console.log(k + ": " + (inSets.length ? inSets.join(",") : "(不在任何题组)"));
}

console.log("\n=== 图名库键（应 11 个，均非题号）===");
console.log(FIG_NAMES.filter(k => FIG.hasOwnProperty(k)).join(", "));
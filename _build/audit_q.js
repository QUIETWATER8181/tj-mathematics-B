const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(__dirname, "data_pr7.js"), "utf8");
const m = src.match(/"s4x_11":\{[\s\S]*?\},"s4x_12"/);
console.log(m ? m[0] : "pattern miss");
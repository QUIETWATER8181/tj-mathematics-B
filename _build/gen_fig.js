// 生成 data_fig.js：11 张手绘风格数学配图 + 挂载映射
// 运行：node _build/gen_fig.js  （输出 _build/data_fig.js）
const fs = require("fs");

const INK = "#11110f", BLUE = "#3655ff", CORAL = "#ff7357", GREEN = "#0f7a3d", GRAY = "#8a8a80";

// 数字格式化：1 位小数，去掉尾随 .0
function n(x) {
  let s = (Math.round(x * 10) / 10).toFixed(1);
  if (s.endsWith(".0")) s = s.slice(0, -2);
  return s;
}
// 折线 path
function poly(arr) { return "M" + arr.map(p => n(p[0]) + " " + n(p[1])).join(" L"); }

function head(viewBox) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" font-family="Microsoft YaHei UI, PingFang SC, sans-serif" font-size="14">`;
}
function filter(id, seed) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G"/></filter>`;
}
function marker(id, color) {
  return `<marker id="${id}" markerWidth="10" markerHeight="10" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L9 4L0 8Z" fill="${color}"/></marker>`;
}

// ============ 图 1：lagrange 拉格朗日中值定理 ============
// 曲线 y=220-80t+20t², t=(x-110)/220, x∈[110,330]；弦 A(110,220)-B(330,160) 斜率 -60/220
// ξ=(220,185) 处切线斜率同为 -60/220 → 与弦平行
function lagrange() {
  const curve = [];
  for (let i = 0; i <= 10; i++) { const t = i / 10; const x = 110 + 220 * t; const y = 220 - 80 * t + 20 * t * t; curve.push([x, y]); }
  const A = [110, 220], B = [330, 160], P = [220, 185];
  const tSlope = (B[1] - A[1]) / (B[0] - A[0]);
  const tx1 = P[0] - 50, ty1 = P[1] - 50 * tSlope, tx2 = P[0] + 50, ty2 = P[1] + 50 * tSlope;
  let s = head("0 0 440 300");
  s += `<defs>${filter("skLag", 3)}${marker("aiLag", INK)}${marker("abLag", BLUE)}</defs>`;
  s += `<g filter="url(#skLag)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  s += `<path d="M40 250 L415 250" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiLag)"/>`;
  s += `<path d="M70 250 L70 60" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiLag)"/>`;
  s += `<path d="${poly(curve)}" stroke="${INK}" stroke-width="2.2"/>`;
  s += `<path d="M${A[0]} ${A[1]} L${B[0]} ${B[1]}" stroke="${CORAL}" stroke-width="1.6"/>`;
  s += `<path d="M${n(tx1)} ${n(ty1)} L${n(tx2)} ${n(ty2)}" stroke="${BLUE}" stroke-width="1.6"/>`;
  s += `<path d="M220 185 L220 250" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  s += `<circle cx="110" cy="220" r="3.2" fill="${INK}" stroke="none"/><circle cx="330" cy="160" r="3.2" fill="${INK}" stroke="none"/><circle cx="220" cy="185" r="3.2" fill="${BLUE}" stroke="none"/>`;
  s += `</g>`;
  s += `<g fill="${INK}" stroke="none">`;
  s += `<text x="104" y="268">a</text><text x="214" y="268">ξ</text><text x="324" y="268">b</text>`;
  s += `<text x="398" y="266">x</text><text x="52" y="66">y</text>`;
  s += `<text x="230" y="176" fill="${BLUE}">切线∥弦</text>`;
  s += `</g></svg>`;
  return s;
}

// ============ 图 2：rolle 罗尔定理 ============
// 抛物线 y=140+80*((x-220)/110)², x∈[110,330]；A(110,220)=B(330,220)；ξ=(220,140) 水平切线
function rolle() {
  const curve = [];
  for (let i = 0; i <= 8; i++) { const x = 110 + i * 27.5; const y = 140 + 80 * Math.pow((x - 220) / 110, 2); curve.push([x, y]); }
  let s = head("0 0 440 300");
  s += `<defs>${filter("skRol", 5)}${marker("aiRol", INK)}${marker("abRol", BLUE)}</defs>`;
  s += `<g filter="url(#skRol)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  s += `<path d="M40 250 L415 250" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiRol)"/>`;
  s += `<path d="M70 250 L70 60" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiRol)"/>`;
  s += `<path d="${poly(curve)}" stroke="${INK}" stroke-width="2.2"/>`;
  s += `<path d="M110 220 L330 220" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
  s += `<path d="M170 140 L270 140" stroke="${BLUE}" stroke-width="1.6"/>`;
  s += `<path d="M220 140 L220 250" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  s += `<circle cx="110" cy="220" r="3.2" fill="${INK}" stroke="none"/><circle cx="330" cy="220" r="3.2" fill="${INK}" stroke="none"/><circle cx="220" cy="140" r="3.2" fill="${BLUE}" stroke="none"/>`;
  s += `</g>`;
  s += `<g fill="${INK}" stroke="none">`;
  s += `<text x="104" y="268">a</text><text x="214" y="268">ξ</text><text x="324" y="268">b</text>`;
  s += `<text x="398" y="266">x</text><text x="52" y="66">y</text>`;
  s += `<text x="230" y="132" fill="${BLUE}">f′(ξ)=0</text>`;
  s += `<text x="130" y="212" font-size="13">f(a)=f(b)</text>`;
  s += `</g></svg>`;
  return s;
}

// ============ 图 3：disk_x 绕x轴旋转圆盘法 ============
// 旋转轴 x 轴(虚线加粗) y=215；曲线 h(x)=20+60 sin(π(x-100)/220), x∈[100,320]；阴影区域
// 圆盘截面：x=210 处椭圆，中心(210,215)，rx=15 ry=80
function disk_x() {
  const curve = [];
  for (let i = 0; i <= 10; i++) { const x = 100 + i * 22; const h = 20 + 60 * Math.sin(Math.PI * (x - 100) / 220); curve.push([x, 215 - h]); }
  const reg = curve.slice(); reg.push([320, 215], [100, 215]);
  let s = head("0 0 440 300");
  s += `<defs>${filter("skDsk", 7)}</defs>`;
  s += `<g filter="url(#skDsk)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  s += `<path d="${poly(reg)} Z" fill="${CORAL}" fill-opacity="0.15" stroke="none"/>`;
  s += `<path d="M40 215 L415 215" stroke="${INK}" stroke-width="2.6" stroke-dasharray="10 6"/>`;
  s += `<path d="${poly(curve)}" stroke="${INK}" stroke-width="2.2"/>`;
  s += `<path d="M210 135 L210 215" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  s += `<ellipse cx="210" cy="215" rx="15" ry="80" stroke="${BLUE}" stroke-width="2" fill="${BLUE}" fill-opacity="0.10"/>`;
  s += `</g>`;
  s += `<g fill="${INK}" stroke="none">`;
  s += `<text x="398" y="230">x</text><text x="118" y="128">y=f(x)</text>`;
  s += `<text x="234" y="150" fill="${BLUE}">圆盘截面</text>`;
  s += `<text x="56" y="208" font-size="13" fill="${GRAY}">旋转轴</text>`;
  s += `</g></svg>`;
  return s;
}

// ============ 图 4：shell_y 绕y轴旋转柱壳法 ============
// 旋转轴 y 轴(虚线加粗) x=80；曲线 h(x)=30+80 sin(π(x-100)/200), x∈[100,300]；阴影区域
// x=200 处竖直窄条(高 f(x))；右侧壳层圆柱示意
function shell_y() {
  const curve = [];
  for (let i = 0; i <= 8; i++) { const x = 100 + i * 25; const h = 30 + 80 * Math.sin(Math.PI * (x - 100) / 200); curve.push([x, 250 - h]); }
  const reg = curve.slice(); reg.push([300, 250], [100, 250]);
  let s = head("0 0 440 300");
  s += `<defs>${filter("skShl", 9)}${marker("aiShl", INK)}</defs>`;
  s += `<g filter="url(#skShl)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  s += `<path d="${poly(reg)} Z" fill="${CORAL}" fill-opacity="0.15" stroke="none"/>`;
  s += `<path d="M80 250 L80 60" stroke="${INK}" stroke-width="2.6" stroke-dasharray="10 6" marker-end="url(#aiShl)"/>`;
  s += `<path d="M50 250 L330 250" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiShl)"/>`;
  s += `<path d="${poly(curve)}" stroke="${INK}" stroke-width="2.2"/>`;
  s += `<rect x="196" y="140" width="8" height="110" stroke="${BLUE}" stroke-width="1.6" fill="${BLUE}" fill-opacity="0.18"/>`;
  s += `<ellipse cx="380" cy="140" rx="24" ry="7" stroke="${INK}" stroke-width="1.6"/>`;
  s += `<ellipse cx="380" cy="250" rx="24" ry="7" stroke="${INK}" stroke-width="1.6"/>`;
  s += `<path d="M356 140 L356 250 M404 140 L404 250" stroke="${INK}" stroke-width="1.6"/>`;
  s += `<path d="M80 250 L196 250" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  s += `</g>`;
  s += `<g fill="${INK}" stroke="none">`;
  s += `<text x="120" y="266">x</text><text x="88" y="66">y</text>`;
  s += `<text x="132" y="200" font-size="13">f(x)</text>`;
  s += `<text x="205" y="245" fill="${BLUE}">dx·f(x)</text>`;
  s += `<text x="344" y="128" fill="${GRAY}">壳层圆柱</text>`;
  s += `<text x="90" y="243" font-size="12" fill="${GRAY}">半径=x</text>`;
  s += `</g></svg>`;
  return s;
}

// ============ 图 5：polar_sector 极坐标面积微元 ============
// 阿基米德螺线 ρ=3θ，θ∈[0,2.0]，比例 s=28；原点 O(150,220)
// θ=1.0 与 θ=1.25 两条射线，扇形微元阴影，标注 ρ
function polar_sector() {
  const O = [150, 220], s = 28;
  const spiral = [];
  for (let i = 0; i <= 40; i++) { const th = 2.0 * i / 40; const rho = 3 * th; spiral.push([O[0] + s * rho * Math.cos(th), O[1] - s * rho * Math.sin(th)]); }
  const th1 = 1.0, th2 = 1.25;
  const R1 = [O[0] + 130 * Math.cos(th1), O[1] - 130 * Math.sin(th1)];
  const R2 = [O[0] + 145 * Math.cos(th2), O[1] - 145 * Math.sin(th2)];
  const arc = [];
  for (let i = 0; i <= 6; i++) { const th = th1 + (th2 - th1) * i / 6; const rho = 3 * th; arc.push([O[0] + s * rho * Math.cos(th), O[1] - s * rho * Math.sin(th)]); }
  const sector = [O].concat(arc, [O]);
  let sh = head("0 0 440 300");
  sh += `<defs>${filter("skPol", 11)}</defs>`;
  sh += `<g filter="url(#skPol)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  sh += `<path d="${poly(sector)} Z" fill="${CORAL}" fill-opacity="0.28" stroke="none"/>`;
  sh += `<path d="${poly(spiral)}" stroke="${INK}" stroke-width="2"/>`;
  sh += `<path d="M${O[0]} ${O[1]} L${n(R1[0])} ${n(R1[1])}" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  sh += `<path d="M${O[0]} ${O[1]} L${n(R2[0])} ${n(R2[1])}" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  sh += `<circle cx="${O[0]}" cy="${O[1]}" r="3" fill="${INK}" stroke="none"/>`;
  sh += `</g>`;
  sh += `<g fill="${INK}" stroke="none">`;
  sh += `<text x="140" y="236">O</text>`;
  sh += `<text x="196" y="172" fill="${BLUE}">ρ</text>`;
  sh += `<text x="206" y="130">θ</text><text x="180" y="92">θ+dθ</text>`;
  sh += `<text x="70" y="284" font-size="13">ρ=3θ，微元 dA=½ρ²dθ</text>`;
  sh += `</g></svg>`;
  return sh;
}

// ============ 图 6：astroid 星形线 ============
// x=cos³t, y=sin³t，中心(220,150)，比例 90
function astroid() {
  const cx = 220, cy = 150, s = 90;
  const curve = [];
  for (let i = 0; i <= 48; i++) { const t = 2 * Math.PI * i / 48; curve.push([cx + s * Math.pow(Math.cos(t), 3), cy - s * Math.pow(Math.sin(t), 3)]); }
  let sh = head("0 0 440 300");
  sh += `<defs>${filter("skAst", 13)}</defs>`;
  sh += `<g fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  sh += `<path d="M110 150 L330 150 M220 40 L220 260" stroke="${GRAY}" stroke-width="1.1" stroke-dasharray="5 5" opacity="0.7"/>`;
  sh += `<g filter="url(#skAst)"><path d="${poly(curve)} Z" stroke="${INK}" stroke-width="2.2"/></g>`;
  const cusps = [[310, 150], [220, 60], [130, 150], [220, 240]];
  for (const c of cusps) sh += `<circle cx="${c[0]}" cy="${c[1]}" r="3" fill="${INK}" stroke="none"/>`;
  sh += `</g>`;
  sh += `<g fill="${INK}" stroke="none">`;
  sh += `<text x="336" y="154">x</text><text x="226" y="36">y</text>`;
  sh += `<text x="296" y="140" font-size="13">(1,0)</text><text x="226" y="54" font-size="13">(0,1)</text>`;
  sh += `<text x="96" y="140" font-size="13">(-1,0)</text><text x="226" y="256" font-size="13">(0,-1)</text>`;
  sh += `</g></svg>`;
  return sh;
}

// ============ 图 7：cycloid 摆线一拱 ============
// x=t-sin t, y=1-cos t，t∈[0,2π]；px=80+(t-sin t)/(2π)*300, py=250-70(1-cos t)
function cycloid() {
  const curve = [];
  for (let i = 0; i <= 60; i++) { const t = 2 * Math.PI * i / 60; curve.push([80 + (t - Math.sin(t)) / (2 * Math.PI) * 300, 250 - 70 * (1 - Math.cos(t))]); }
  let sh = head("0 0 440 300");
  sh += `<defs>${filter("skCyc", 17)}${marker("aiCyc", INK)}</defs>`;
  sh += `<g fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  sh += `<path d="M60 250 L400 250" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiCyc)"/>`;
  sh += `<g filter="url(#skCyc)"><path d="${poly(curve)}" stroke="${INK}" stroke-width="2.2"/></g>`;
  sh += `<circle cx="80" cy="250" r="3.4" fill="${INK}" stroke="none"/><circle cx="380" cy="250" r="3.4" fill="${INK}" stroke="none"/>`;
  sh += `</g>`;
  sh += `<g fill="${INK}" stroke="none">`;
  sh += `<text x="398" y="266">x</text>`;
  sh += `<text x="62" y="268" font-size="13">(0,0)</text><text x="356" y="268" font-size="13">(2π,0)</text>`;
  sh += `<text x="118" y="116" font-size="13">x=t−sin t, y=1−cos t</text>`;
  sh += `</g></svg>`;
  return sh;
}

// ============ 图 8：region_inv_sqrt 区域 y=1/√x, y=x, x=4 ============
// 交点 (1,1),(4,4),(4,1/2)；sx=70, sy=50；x轴y=250, y轴x=70
function region_inv_sqrt() {
  const X = 70, Y = 250, sx = 70, sy = 50;
  const px = x => X + x * sx, py = y => Y - y * sy;
  const lo = [];
  for (let i = 0; i <= 6; i++) { const x = 1 + i * 0.5; lo.push([px(x), py(1 / Math.sqrt(x))]); }
  // 区域：下边界 y=1/√x (1,1)→(4,1/2)，右边界 x=4 (4,1/2)→(4,4)，上边界 y=x (4,4)→(1,1)
  const region = lo.concat([[px(4), py(4)], [px(1), py(1)]]);
  let sh = head("0 0 440 300");
  sh += `<defs>${filter("skRiv", 19)}${marker("aiRiv", INK)}${marker("abRiv", BLUE)}${marker("acRiv", CORAL)}</defs>`;
  sh += `<g filter="url(#skRiv)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  sh += `<path d="${poly(region)} Z" fill="${CORAL}" fill-opacity="0.15" stroke="none"/>`;
  sh += `<path d="M40 250 L390 250" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiRiv)"/>`;
  sh += `<path d="M70 250 L70 50" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiRiv)"/>`;
  sh += `<path d="${poly(lo)}" stroke="${INK}" stroke-width="2"/>`;
  sh += `<path d="M${px(1)} ${py(1)} L${px(4)} ${py(4)}" stroke="${BLUE}" stroke-width="2"/>`;
  sh += `<path d="M${px(4)} ${py(0.5)} L${px(4)} ${py(4)}" stroke="${CORAL}" stroke-width="2"/>`;
  sh += `<circle cx="${px(1)}" cy="${py(1)}" r="3" fill="${INK}" stroke="none"/>`;
  sh += `<circle cx="${px(4)}" cy="${py(4)}" r="3" fill="${INK}" stroke="none"/>`;
  sh += `<circle cx="${px(4)}" cy="${py(0.5)}" r="3" fill="${INK}" stroke="none"/>`;
  sh += `</g>`;
  sh += `<g fill="${INK}" stroke="none">`;
  sh += `<text x="380" y="266">x</text><text x="52" y="56">y</text><text x="56" y="266">O</text>`;
  sh += `<text x="${n(px(1) - 30)}" y="${n(py(1) - 8)}" font-size="13">(1,1)</text>`;
  sh += `<text x="${n(px(4) + 6)}" y="${n(py(4) + 4)}" font-size="13">(4,4)</text>`;
  sh += `<text x="${n(px(4) + 6)}" y="${n(py(0.5) + 16)}" font-size="13">(4,1/2)</text>`;
  sh += `<text x="252" y="148" fill="${BLUE}">y=x</text>`;
  sh += `<text x="176" y="240">y=1/√x</text>`;
  sh += `<text x="356" y="140" fill="${CORAL}">x=4</text>`;
  sh += `</g></svg>`;
  return sh;
}

// ============ 图 9：region_sin 区域 y=1+sin x (0≤x≤π) ============
// x轴y=250, y轴x=70；x:0→70, π→350；y:0→250,1→170,2→90
function region_sin() {
  const X = 70, Y = 250, sx = (350 - 70) / Math.PI, sy = 80;
  const px = x => X + x * sx, py = y => Y - y * sy;
  const curve = [];
  for (let i = 0; i <= 8; i++) { const x = Math.PI * i / 8; curve.push([px(x), py(1 + Math.sin(x))]); }
  const region = curve.concat([[px(Math.PI), py(0)], [px(0), py(0)], [px(0), py(1)]]);
  let sh = head("0 0 440 300");
  sh += `<defs>${filter("skRsn", 23)}${marker("aiRsn", INK)}${marker("acRsn", CORAL)}</defs>`;
  sh += `<g filter="url(#skRsn)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  sh += `<path d="${poly(region)} Z" fill="${CORAL}" fill-opacity="0.15" stroke="none"/>`;
  sh += `<path d="M50 250 L390 250" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiRsn)"/>`;
  sh += `<path d="M70 250 L70 60" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiRsn)"/>`;
  sh += `<path d="${poly(curve)}" stroke="${INK}" stroke-width="2.2"/>`;
  sh += `<path d="M${px(Math.PI)} ${py(0)} L${px(Math.PI)} ${py(1)}" stroke="${CORAL}" stroke-width="1.8"/>`;
  sh += `</g>`;
  sh += `<g fill="${INK}" stroke="none">`;
  sh += `<text x="380" y="266">x</text><text x="52" y="66">y</text><text x="56" y="266">O</text>`;
  sh += `<text x="${n(px(Math.PI) - 6)}" y="268" font-size="13">π</text>`;
  sh += `<text x="152" y="98">y=1+sin x</text>`;
  sh += `<text x="${n(px(Math.PI) + 6)}" y="200" fill="${CORAL}">x=π</text>`;
  sh += `</g></svg>`;
  return sh;
}

// ============ 图 10：curve_asym y=x²+1/x ============
// x轴y=250, y轴x=160；sx=55, sy=16；铅直渐近线 x=0（虚线）
function curve_asym() {
  const X = 160, Y = 250, sx = 55, sy = 16;
  const px = x => X + x * sx, py = y => Y - y * sy;
  const f = x => x * x + 1 / x;
  const rightX = [0.12, 0.16, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.79, 0.9, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 2.4, 2.6, 2.8, 3.0, 3.2];
  const right = rightX.map(x => [px(x), py(f(x))]);
  const leftX = [-2.2, -2.0, -1.8, -1.6, -1.4, -1.2, -1.0, -0.8, -0.6, -0.45, -0.32];
  const left = leftX.map(x => [px(x), py(f(x))]);
  let sh = head("0 0 440 310");
  sh += `<defs>${filter("skCvy", 29)}${marker("aiCvy", INK)}${marker("acCvy", CORAL)}</defs>`;
  sh += `<g fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  sh += `<g filter="url(#skCvy)">`;
  sh += `<path d="M40 250 L415 250" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiCvy)"/>`;
  sh += `<path d="M160 250 L160 60" stroke="${INK}" stroke-width="1.6" marker-end="url(#aiCvy)"/>`;
  sh += `<path d="M160 60 L160 250" stroke="${CORAL}" stroke-width="1.6" stroke-dasharray="7 5"/>`;
  sh += `<path d="${poly(right)}" stroke="${INK}" stroke-width="2.2"/>`;
  sh += `<path d="${poly(left)}" stroke="${INK}" stroke-width="2" stroke-dasharray="6 4" opacity="0.85"/>`;
  sh += `<circle cx="${n(px(0.79))}" cy="${n(py(f(0.79)))}" r="3" fill="${BLUE}" stroke="none"/>`;
  sh += `<circle cx="${n(px(-1))}" cy="${n(py(0))}" r="3" fill="${GREEN}" stroke="none"/>`;
  sh += `</g>`;
  sh += `<g fill="${INK}" stroke="none">`;
  sh += `<text x="398" y="266">x</text><text x="150" y="66">y</text>`;
  sh += `<text x="168" y="70" fill="${CORAL}">x=0</text>`;
  sh += `<text x="206" y="212" fill="${BLUE}">极小值</text>`;
  sh += `<text x="${n(px(-1) - 8)}" y="${n(py(0) - 8)}" fill="${GREEN}" font-size="13">拐点(-1,0)</text>`;
  sh += `<text x="300" y="118" font-size="13">y=x²+1/x</text>`;
  sh += `</g></svg>`;
  return sh;
}

// ============ 图 11：concave 凹凸与拐点 ============
// tanh 形：左段凹(∪) 右段凸(∩)，拐点在中点。px=100+(x+2)/4*240, py=180-60*tanh(x)
function concave() {
  const curve = [];
  for (let i = 0; i <= 24; i++) { const x = -2 + 4 * i / 24; curve.push([100 + (x + 2) / 4 * 240, 180 - 60 * Math.tanh(x)]); }
  let sh = head("0 0 440 300");
  sh += `<defs>${filter("skCnc", 31)}${marker("aiCnc", INK)}</defs>`;
  sh += `<g fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  sh += `<path d="M40 250 L415 250" stroke="${GRAY}" stroke-width="1.4" marker-end="url(#aiCnc)" opacity="0.8"/>`;
  sh += `<g filter="url(#skCnc)"><path d="${poly(curve)}" stroke="${INK}" stroke-width="2.4"/></g>`;
  sh += `<circle cx="220" cy="180" r="4" fill="${CORAL}" stroke="none"/>`;
  sh += `</g>`;
  sh += `<g fill="${INK}" stroke="none">`;
  sh += `<text x="398" y="266">x</text>`;
  sh += `<text x="118" y="214">凹(∪)</text>`;
  sh += `<text x="284" y="158">凸(∩)</text>`;
  sh += `<text x="228" y="172" fill="${CORAL}">拐点</text>`;
  sh += `</g></svg>`;
  return sh;
}

// ============ 组装 ============
const FIGS = {
  lagrange: lagrange(), rolle: rolle(), disk_x: disk_x(), shell_y: shell_y(),
  polar_sector: polar_sector(), astroid: astroid(), cycloid: cycloid(),
  region_inv_sqrt: region_inv_sqrt(), region_sin: region_sin(),
  curve_asym: curve_asym(), concave: concave(),
};

// 挂载映射（题号/知识点 → 图名）
const MOUNTS = {
  "p21f_2": "cycloid", "p23_4": "astroid", "p23s_1": "astroid", "p24f_4": "astroid",
  "p21s_1": "region_inv_sqrt", "p24_6": "region_sin", "p24_7": "region_sin",
  "p25f_6": "polar_sector", "s3g_01": "rolle", "s3g_02": "lagrange",
  "s3g_10": "concave", "s3g_14": "curve_asym", "s5_22": "disk_x",
  "s5_26": "shell_y", "s5_21": "polar_sector",
  "know:2:罗尔 / 拉格朗日 / 柯西中值定理": "lagrange",
};

// 校验：SVG 内不得出现单引号
for (const k of Object.keys(FIGS)) {
  if (FIGS[k].includes("'")) throw new Error("SVG 含单引号: " + k);
}

// 输出：第一条语句挂 11 张图（图名键），第二条语句挂 题号/知识点 → 图
let out = "// 手绘风格数学配图数据（由 gen_fig.js 生成，勿手改）\n";
out += "// 键 = 图名 / 题号 / sol:<id> / know:<章>:<条目t>\n";
out += "Object.assign(FIG,{\n";
for (const k of Object.keys(FIGS)) out += JSON.stringify(k) + ":" + "'" + FIGS[k] + "',\n";
out += "});\n";
out += "// 挂载映射：题号/知识点 → 图\n";
out += "Object.assign(FIG,{\n";
for (const k of Object.keys(MOUNTS)) out += JSON.stringify(k) + ":FIG." + MOUNTS[k] + ",\n";
out += "});\n";

fs.writeFileSync(__dirname + "/data_fig.js", out, "utf8");
console.log("written data_fig.js");
console.log("figures:", Object.keys(FIGS).length, "mounts:", Object.keys(MOUNTS).length);
for (const k of Object.keys(FIGS)) console.log("  " + k + ": " + FIGS[k].length + "B");
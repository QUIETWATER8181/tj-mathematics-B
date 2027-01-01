# 第四章 不定积分 · 精选（习题全解指导）

> 来源：《高等数学（第八版）习题全解指导 上册》（同济《高等数学》第八版配套），第四章 不定积分，PDF 第 150–188 页。
> 页码对应（经逐页实测验证）：**PDF 页 = 书内页 + 6**（如 PDF 150 = 书内页 144）。任务单所写「书内页码 = PDF 页码 + 6」方向相反，本文件按实测对应标注。
> 本文件只抄录书上题目与官方解答，未自行解题。
> 覆盖节：习题4-2 换元积分法（5 题）、习题4-3 分部积分法（4 题）、习题4-4 有理函数的积分（7 题），共 16 题。习题4-1 为概念与基本公式题、习题4-5 为查积分表题、总习题四为综合复习题，均未入选（选题说明见文末）。

## 题 4-01 ｜ 习题4-2 题2(7) · 第一类换元（凑微分）（题 书内页 p150，解 书内页 p152 / PDF p158）

题：
$$\int x e^{-x^2}\,\mathrm{d}x$$

解：
$$\int x e^{-x^2}\,\mathrm{d}x = -\frac{1}{2}\int e^{-x^2}\,\mathrm{d}(-x^2) = -\frac{1}{2}e^{-x^2} + C.$$

## 题 4-02 ｜ 习题4-2 题2(20) · 第一类换元（凑微分）（题 书内页 p151，解 书内页 p153 / PDF p159）

题：
$$\int \frac{\arctan\sqrt{x}}{\sqrt{x}\,(1+x)}\,\mathrm{d}x$$

解：
$$\int \frac{\arctan\sqrt{x}}{\sqrt{x}\,(1+x)}\,\mathrm{d}x = \int \frac{2\arctan\sqrt{x}}{1+x}\,\mathrm{d}\sqrt{x} = \int 2\arctan\sqrt{x}\,\mathrm{d}(\arctan\sqrt{x}) = (\arctan\sqrt{x})^2 + C.$$

## 题 4-03 ｜ 习题4-2 题2(36) · 三角换元（第二类换元）（题 书内页 p151，解 书内页 p154 / PDF p160）

题：
$$\int \frac{x^2}{\sqrt{a^2-x^2}}\,\mathrm{d}x \quad (a>0)$$

解：设 $x = a\sin u \ \left(-\dfrac{\pi}{2} < u < \dfrac{\pi}{2}\right)$，则 $\sqrt{a^2-x^2} = a\cos u$，$\mathrm{d}x = a\cos u\,\mathrm{d}u$，于是
$$\begin{aligned} \int \frac{x^2}{\sqrt{a^2-x^2}}\,\mathrm{d}x &= \int a^2\sin^2 u\,\mathrm{d}u = a^2\int \frac{1-\cos 2u}{2}\,\mathrm{d}u \\ &= \frac{a^2}{2}\left(u - \frac{\sin 2u}{2}\right) + C \\ &= \frac{a^2}{2}\arcsin\frac{x}{a} - \frac{x\sqrt{a^2-x^2}}{2} + C. \end{aligned}$$

## 题 4-04 ｜ 习题4-2 题2(38) · 三角换元（第二类换元）（题 书内页 p151，解 书内页 p155 / PDF p161）

题：
$$\int \frac{\mathrm{d}x}{\sqrt{(x^2+1)^3}}$$

解：设 $x = \tan u \ \left(-\dfrac{\pi}{2} < u < \dfrac{\pi}{2}\right)$，则 $\sqrt{x^2+1} = \sec u$，$\mathrm{d}x = \sec^2 u\,\mathrm{d}u$，于是
$$\int \frac{\mathrm{d}x}{\sqrt{(x^2+1)^3}} = \int \cos u\,\mathrm{d}u = \sin u + C = \frac{x}{\sqrt{1+x^2}} + C.$$

## 题 4-05 ｜ 习题4-2 题2(40) · 根式换元（第二类换元）（题 书内页 p151，解 书内页 p155 / PDF p161）

题：
$$\int \frac{\mathrm{d}x}{1+\sqrt{2x}}$$

解（书中以换元箭头记之）：
$$\int \frac{\mathrm{d}x}{1+\sqrt{2x}} \xrightarrow{\;x=\frac{u^2}{2}\;} \int \frac{u\,\mathrm{d}u}{1+u} = u - \ln(1+u) + C = \sqrt{2x} - \ln\left(1+\sqrt{2x}\right) + C.$$

## 题 4-06 ｜ 习题4-3 题5 · 分部积分（幂×对数）（题 书内页 p157，解 书内页 p158 / PDF p164）

题：
$$\int x^2 \ln x\,\mathrm{d}x$$

解：
$$\int x^2 \ln x\,\mathrm{d}x = \frac{1}{3}\int \ln x\,\mathrm{d}(x^3) = \frac{x^3\ln x}{3} - \frac{1}{3}\int x^3\cdot\frac{1}{x}\,\mathrm{d}x = \frac{x^3\ln x}{3} - \frac{x^3}{9} + C.$$

## 题 4-07 ｜ 习题4-3 题7 · 分部积分（循环型 $e^{x}\sin x$ 类）（题 书内页 p157，解 书内页 p158 / PDF p164）

题：
$$\int e^{-2x}\sin\frac{x}{2}\,\mathrm{d}x$$

解：
$$\begin{aligned} \int e^{-2x}\sin\frac{x}{2}\,\mathrm{d}x &= -\frac{1}{2}\int \sin\frac{x}{2}\,\mathrm{d}(e^{-2x}) \\ &= -\frac{1}{2}e^{-2x}\sin\frac{x}{2} + \frac{1}{2}\int e^{-2x}\cdot\frac{1}{2}\cos\frac{x}{2}\,\mathrm{d}x \\ &= -\frac{1}{2}e^{-2x}\sin\frac{x}{2} - \frac{1}{8}\int \cos\frac{x}{2}\,\mathrm{d}(e^{-2x}) \\ &= -\frac{1}{2}e^{-2x}\sin\frac{x}{2} - \frac{1}{8}e^{-2x}\cos\frac{x}{2} + \frac{1}{8}\int e^{-2x}\cdot\left(-\frac{1}{2}\sin\frac{x}{2}\right)\mathrm{d}x \\ &= -\frac{1}{8}\left(4\sin\frac{x}{2}+\cos\frac{x}{2}\right)e^{-2x} - \frac{1}{16}\int e^{-2x}\sin\frac{x}{2}\,\mathrm{d}x, \end{aligned}$$

故
$$\int e^{-2x}\sin\frac{x}{2}\,\mathrm{d}x = -\frac{2}{17}\left(4\sin\frac{x}{2}+\cos\frac{x}{2}\right)e^{-2x} + C.$$

## 题 4-08 ｜ 习题4-3 题9 · 分部积分（幂×反三角）（题 书内页 p157，解跨页 书内页 p158–159 / PDF p164–165）

题：
$$\int x^2 \arctan x\,\mathrm{d}x$$

解：
$$\begin{aligned} \int x^2 \arctan x\,\mathrm{d}x &= \frac{1}{3}\int \arctan x\,\mathrm{d}(x^3) = \frac{1}{3}x^3\arctan x - \frac{1}{3}\int \frac{x^3}{1+x^2}\,\mathrm{d}x \\ &= \frac{1}{3}x^3\arctan x - \frac{1}{3}\int\left(x - \frac{x}{1+x^2}\right)\mathrm{d}x \\ &= \frac{1}{3}x^3\arctan x - \frac{1}{6}x^2 + \frac{1}{6}\ln(1+x^2) + C. \end{aligned}$$

## 题 4-09 ｜ 习题4-3 题20 · 分部积分（循环型 $\cos\ln x$）（题 书内页 p157，解 书内页 p160 / PDF p166）

题：
$$\int \cos \ln x\,\mathrm{d}x$$

解：
$$\int \cos \ln x\,\mathrm{d}x \xrightarrow{\;x=e^u\;} \int e^u \cos u\,\mathrm{d}u,$$
而
$$\begin{aligned} \int e^u \cos u\,\mathrm{d}u &= \int \cos u\,\mathrm{d}(e^u) = e^u\cos u + \int e^u \sin u\,\mathrm{d}u \\ &= e^u\cos u + \int \sin u\,\mathrm{d}(e^u) \\ &= e^u\cos u + e^u\sin u - \int e^u \cos u\,\mathrm{d}u, \end{aligned}$$
因此 $\displaystyle\int e^u \cos u\,\mathrm{d}u = \frac{e^u(\cos u+\sin u)}{2} + C$，故有
$$\int \cos \ln x\,\mathrm{d}x = \frac{x(\cos \ln x + \sin \ln x)}{2} + C.$$

## 题 4-10 ｜ 习题4-4 题4 · 有理函数部分分式（题 书内页 p161，解 书内页 p162 / PDF p168）

题：
$$\int \frac{\mathrm{d}x}{x(x^2+1)}$$

解：
$$\int \frac{\mathrm{d}x}{x(x^2+1)} = \int\left(\frac{1}{x} - \frac{x}{x^2+1}\right)\mathrm{d}x = \ln|x| - \frac{1}{2}\int \frac{\mathrm{d}(x^2+1)}{x^2+1} = \ln|x| - \frac{1}{2}\ln(x^2+1) + C.$$

## 题 4-11 ｜ 习题4-4 题6 · 有理函数部分分式（含重因式）（题 书内页 p161，解 书内页 p163 / PDF p169）

题：
$$\int \frac{x^2+1}{(x+1)^2(x-1)}\,\mathrm{d}x$$

解：
$$\begin{aligned} \int \frac{x^2+1}{(x+1)^2(x-1)}\,\mathrm{d}x &= \int\left[\frac{1}{2(x-1)} + \frac{1}{2(x+1)} - \frac{1}{(x+1)^2}\right]\mathrm{d}x \\ &= \frac{1}{2}\ln|x-1| + \frac{1}{2}\ln|x+1| + \frac{1}{x+1} + C \\ &= \frac{1}{2}\ln\left|x^2-1\right| + \frac{1}{x+1} + C. \end{aligned}$$

## 题 4-12 ｜ 习题4-4 题10 · 有理函数部分分式（题 书内页 p162，解 书内页 p163 / PDF p169）

题：
$$\int \frac{\mathrm{d}x}{x^4-1}$$

解：
$$\begin{aligned} \int \frac{\mathrm{d}x}{x^4-1} &= \int \frac{1}{(x-1)(x+1)(x^2+1)}\,\mathrm{d}x \\ &= \frac{1}{4}\int \frac{1}{x-1}\,\mathrm{d}x - \frac{1}{4}\int \frac{1}{x+1}\,\mathrm{d}x - \frac{1}{2}\int \frac{1}{x^2+1}\,\mathrm{d}x \\ &= \frac{1}{4}\ln\left|\frac{x-1}{x+1}\right| - \frac{1}{2}\arctan x + C. \end{aligned}$$

## 题 4-13 ｜ 习题4-4 题15 · 三角有理式积分（万能代换）（题 书内页 p162，解 书内页 p165 / PDF p171）

题：
$$\int \frac{\mathrm{d}x}{3+\cos x}$$

解：令 $u = \tan\dfrac{x}{2}$，则
$$\begin{aligned} \int \frac{\mathrm{d}x}{3+\cos x} &= \int \frac{1}{3+\dfrac{1-u^2}{1+u^2}}\cdot\frac{2}{1+u^2}\,\mathrm{d}u = \int \frac{1}{2+u^2}\,\mathrm{d}u \\ &= \frac{1}{\sqrt{2}}\arctan\frac{u}{\sqrt{2}} + C = \frac{1}{\sqrt{2}}\arctan\frac{\tan\dfrac{x}{2}}{\sqrt{2}} + C. \end{aligned}$$

## 题 4-14 ｜ 习题4-4 题17 · 三角有理式积分（万能代换）（题 书内页 p162，解 书内页 p165 / PDF p171）

题：
$$\int \frac{\mathrm{d}x}{1+\sin x+\cos x}$$

解：令 $u = \tan\dfrac{x}{2}$，则
$$\begin{aligned} \int \frac{\mathrm{d}x}{1+\sin x+\cos x} &= \int \frac{1}{1+\dfrac{2u}{1+u^2}+\dfrac{1-u^2}{1+u^2}}\cdot\frac{2}{1+u^2}\,\mathrm{d}u \\ &= \int \frac{\mathrm{d}u}{1+u} = \ln|1+u| + C = \ln\left|1+\tan\frac{x}{2}\right| + C. \end{aligned}$$

## 题 4-15 ｜ 习题4-4 题19 · 含根式的有理化（立方根换元）（题 书内页 p162，解 书内页 p166 / PDF p172）

题：
$$\int \frac{\mathrm{d}x}{1+\sqrt[3]{x+1}}$$

解：令 $u = \sqrt[3]{x+1}$，即 $x = u^3-1$，则
$$\begin{aligned} \int \frac{\mathrm{d}x}{1+\sqrt[3]{x+1}} &= \int \frac{3u^2}{1+u}\,\mathrm{d}u = \int\left(3u - 3 + \frac{3}{1+u}\right)\mathrm{d}u \\ &= \frac{3}{2}u^2 - 3u + 3\ln|1+u| + C \\ &= \frac{3}{2}\sqrt[3]{(x+1)^2} - 3\sqrt[3]{x+1} + 3\ln\left|1+\sqrt[3]{x+1}\right| + C. \end{aligned}$$

## 题 4-16 ｜ 习题4-4 题24 · 含根式的有理化（题 书内页 p162，解 书内页 p167 / PDF p173）

题：
$$\int \frac{\mathrm{d}x}{\sqrt[3]{(x+1)^2(x-1)^4}}$$

解：
$$\int \frac{\mathrm{d}x}{\sqrt[3]{(x+1)^2(x-1)^4}} = \int \frac{1}{x^2-1}\sqrt[3]{\frac{x+1}{x-1}}\,\mathrm{d}x,$$
令 $u = \sqrt[3]{\dfrac{x+1}{x-1}}$，即 $x = \dfrac{u^3+1}{u^3-1}$，得
$$\begin{aligned} \int \frac{\mathrm{d}x}{\sqrt[3]{(x+1)^2(x-1)^4}} &= \int \frac{u}{\left(\dfrac{u^3+1}{u^3-1}\right)^2-1}\cdot\frac{-6u^2}{(u^3-1)^2}\,\mathrm{d}u = -\frac{3}{2}\int\mathrm{d}u \\ &= -\frac{3}{2}u + C = -\frac{3}{2}\sqrt[3]{\frac{x+1}{x-1}} + C. \end{aligned}$$

---

## 选题说明（覆盖情况）

| 类别 | 题目 | 数量 |
| --- | --- | --- |
| 第一类换元（凑微分） | 习题4-2 题2(7)、题2(20) | 2 |
| 三角换元／第二类换元（含根式换元） | 习题4-2 题2(36)、题2(38)、题2(40) | 3 |
| 分部积分（循环型、幂×对数、幂×反三角） | 习题4-3 题5、题7、题9、题20 | 4 |
| 有理函数部分分式 | 习题4-4 题4、题6、题10 | 3 |
| 三角有理式积分（万能代换） | 习题4-4 题15、题17 | 2 |
| 含根式的有理化 | 习题4-4 题19、题24 | 2 |
| **合计** | | **16** |

未入选说明：习题4-1（概念与直接积分公式，基础题）、习题4-5（查积分表计算，非计算方法训练）、总习题四（综合复习题，含填空/选择/证明题）不属于上述优先类别；总习题四题4 中亦有循环型（如 (13) $\int e^{ax}\cos bx\,\mathrm{d}x$，解见 PDF p182–183）等好题，如需扩充可补录。全部 16 题均完整转录自原书，无「不清」跳过项；仅题 4-08 解答跨页（书内页 p158–159）。
# 第六章 定积分的应用 · 精选（习题全解指导）

> 来源：《高等数学 第8版 习题全解指导 上册》（同济高数八版习题全解，扫描版）。
> 本章自「习题6-2 定积分在几何学上的应用」起（本书目录无习题6-1），含「习题6-3 定积分在物理学上的应用」与「总习题六」。
> 页码换算：书内页 = PDF 页 − 6（即 PDF 页 = 书内页 + 6）。本章 PDF 第 228–253 页，对应书内第 222–247 页。
> 所有题目与解答均抄录自原书，未作自行解。

## 题 6-01 ｜ 习题6-2 题1（书内页 222–223 / PDF 228–229）

题：求图 6-1 中各阴影部分的面积：

- 图 (1)：第一象限内曲线 $y=\sqrt{x}$ 与直线 $y=x$，阴影为两曲线在 $O$ 与交点 $(1,1)$ 之间围成的叶形区域；
- 图 (2)：曲线 $y=e^{x}$、水平线 $y=e$ 与 $y$ 轴围成的区域（阴影在 $y$ 轴右侧、$y=e^{x}$ 上方、$y=e$ 下方）；
- 图 (3)：抛物线 $y=3-x^{2}$ 与直线 $y=2x$，阴影为两曲线围成的区域；
- 图 (4)：抛物线 $y=x^{2}$ 与直线 $y=2x+3$，阴影为两曲线围成的叶形区域。

解：（1）解方程组 $\begin{cases} y=\sqrt{x},\\ y=x, \end{cases}$ 得到交点坐标为 $(0,0)$ 和 $(1,1)$。

如果取 $x$ 为积分变量，则 $x$ 的变化范围为 $[0,1]$，相应于 $[0,1]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $\sqrt{x}-x$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有

$$A=\int_{0}^{1}(\sqrt{x}-x)\,\mathrm{d}x=\left[\frac{2}{3}x^{\frac{3}{2}}-\frac{1}{2}x^{2}\right]_{0}^{1}=\frac{1}{6}.$$

如果取 $y$ 为积分变量，则 $y$ 的变化范围为 $[0,1]$，相应于 $[0,1]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、底为 $y-y^{2}$ 的窄矩形的面积，因此有

$$A=\int_{0}^{1}(y-y^{2})\,\mathrm{d}y=\left[\frac{1}{2}y^{2}-\frac{1}{3}y^{3}\right]_{0}^{1}=\frac{1}{6}.$$

（2）取 $x$ 为积分变量，则易知 $x$ 的变化范围为 $[0,1]$，相应于 $[0,1]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $e-e^{x}$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有

$$A=\int_{0}^{1}(e-e^{x})\,\mathrm{d}x=[ex-e^{x}]_{0}^{1}=1.$$

如果取 $y$ 为积分变量，则易知 $y$ 的变化范围为 $[1,e]$，相应于 $[1,e]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、底为 $\ln y$ 的窄矩形的面积，因此有

$$A=\int_{1}^{e}\ln y\,\mathrm{d}y=[y\ln y]_{1}^{e}-\int_{1}^{e}\mathrm{d}y=e-(e-1)=1.$$

（3）解方程组 $\begin{cases} y=2x,\\ y=3-x^{2}, \end{cases}$ 得到交点坐标为 $(-3,-6)$ 和 $(1,2)$。

如果取 $x$ 为积分变量，则 $x$ 的变化范围为 $[-3,1]$，相应于 $[-3,1]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $(3-x^{2})-2x=-x^{2}-2x+3$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有

$$A=\int_{-3}^{1}(-x^{2}-2x+3)\,\mathrm{d}x=\left[-\frac{1}{3}x^{3}-x^{2}+3x\right]_{-3}^{1}=\frac{32}{3}.$$

如果取 $y$ 为积分变量，则 $y$ 的变化范围为 $[-6,3]$，但是在 $[-6,2]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、底为 $\frac{y}{2}-(-\sqrt{3-y})=\frac{y}{2}+\sqrt{3-y}$ 的窄矩形的面积，在 $[2,3]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、宽为 $\sqrt{3-y}-(-\sqrt{3-y})=2\sqrt{3-y}$ 的窄矩形的面积，因此有

$$A=\int_{-6}^{2}\left(\frac{y}{2}+\sqrt{3-y}\right)\mathrm{d}y+\int_{2}^{3}2\sqrt{3-y}\,\mathrm{d}y$$
$$=\left[\frac{y^{2}}{4}-\frac{2}{3}(3-y)^{\frac{3}{2}}\right]_{-6}^{2}+\left[-\frac{4}{3}(3-y)^{\frac{3}{2}}\right]_{2}^{3}=\frac{32}{3}.$$

从这里可看到本小题以 $x$ 为积分变量较容易做。原因是本小题中的图形边界曲线，若分为上下两段的话，则为 $y=2x$ 和 $y=3-x^{2}$；而分为左右两段的话，则为 $x=-\sqrt{3-y}$ 和 $x=\begin{cases} \frac{y}{2}, & -6\leqslant y<2,\\ \sqrt{3-y}, & 2\leqslant y\leqslant 3, \end{cases}$ 其中右段曲线的表示相对比较复杂，也就意味着计算形式复杂。

（4）解方程组 $\begin{cases} y=2x+3,\\ y=x^{2}, \end{cases}$ 得到交点坐标为 $(-1,1)$ 和 $(3,9)$，与（3）相同的原因，本小题以 $x$ 为积分变量计算较容易。取 $x$ 为积分变量，则 $x$ 的变化范围为 $[-1,3]$，相应于 $[-1,3]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $2x+3-x^{2}$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有

$$A=\int_{-1}^{3}(2x+3-x^{2})\,\mathrm{d}x=\left[x^{2}+3x-\frac{1}{3}x^{3}\right]_{-1}^{3}=\frac{32}{3}.$$

## 题 6-02 ｜ 习题6-2 题2（书内页 224–225 / PDF 230–231）

题：求由下列各组曲线所围成的图形的面积：

(1) $y=\dfrac{1}{2}x^{2}$ 与 $x^{2}+y^{2}=8$（两部分都要计算）；

(2) $y=\dfrac{1}{x}$ 与直线 $y=x$ 及 $x=2$；

(3) $y=e^{x}$，$y=e^{-x}$ 与直线 $x=1$；

(4) $y=\ln x$，$y$ 轴与直线 $y=\ln a$，$y=\ln b$（$b>a>0$）。

（图 6-2：以原点为心、$2\sqrt{2}$ 为半径的圆与开口向上的抛物线 $y=\frac12 x^2$，交点 $(\pm2,2)$；$D_1$ 为圆内抛物线上方的阴影部分，$D_2$ 为圆内抛物线下方的部分。图 6-3：第一象限内双曲线 $y=\frac1x$、直线 $y=x$ 与竖线 $x=2$，阴影为 $y=x$ 在上、$y=\frac1x$ 在下、$x=2$ 在右围成的区域。图 6-4：$y=e^{x}$ 与 $y=e^{-x}$ 交于 $(0,1)$，竖线 $x=1$，阴影为两曲线在 $[0,1]$ 上围成的区域。图 6-5：$y=\ln x$ 与两水平线 $y=\ln a$、$y=\ln b$ 及 $y$ 轴围成的阴影区域。）

解：（1）如图 6-2，先计算图形 $D_{1}$（阴影部分）的面积，容易求得 $y=\dfrac{1}{2}x^{2}$ 与 $x^{2}+y^{2}=8$ 的交点为 $(-2,2)$ 和 $(2,2)$。取 $x$ 为积分变量，则 $x$ 的变化范围为 $[-2,2]$，相应于 $[-2,2]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $\sqrt{8-x^{2}}-\dfrac{1}{2}x^{2}$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有

$$A_{1}=\int_{-2}^{2}\left(\sqrt{8-x^{2}}-\frac{1}{2}x^{2}\right)\mathrm{d}x=2\int_{0}^{2}\left(\sqrt{8-x^{2}}-\frac{1}{2}x^{2}\right)\mathrm{d}x$$
$$=2\left[\frac{x}{2}\sqrt{8-x^{2}}+4\arcsin\frac{x}{2\sqrt{2}}-\frac{1}{6}x^{3}\right]_{0}^{2}=2\pi+\frac{4}{3},$$

图形 $D_{2}$ 的面积为

$$A_{2}=\pi(2\sqrt{2})^{2}-\left(2\pi+\frac{4}{3}\right)=6\pi-\frac{4}{3}.$$

（2）如图 6-3，取 $x$ 为积分变量，则 $x$ 的变化范围为 $[1,2]$，相应于 $[1,2]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $x-\dfrac{1}{x}$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有

$$A=\int_{1}^{2}\left(x-\frac{1}{x}\right)\mathrm{d}x=\left[\frac{1}{2}x^{2}-\ln x\right]_{1}^{2}=\frac{3}{2}-\ln 2.$$

（3）如图 6-4，取 $x$ 为积分变量，则 $x$ 的变化范围为 $[0,1]$，相应于 $[0,1]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $e^{x}-e^{-x}$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有

$$A=\int_{0}^{1}(e^{x}-e^{-x})\,\mathrm{d}x=e+\frac{1}{e}-2.$$

（4）如图 6-5，取 $y$ 为积分变量，则 $y$ 的变化范围为 $[\ln a,\ln b]$，相应于 $[\ln a,\ln b]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、底为 $e^{y}$ 的窄矩形的面积，因此有

$$A=\int_{\ln a}^{\ln b}e^{y}\,\mathrm{d}y=[e^{y}]_{\ln a}^{\ln b}=b-a.$$

## 题 6-03 ｜ 习题6-2 题6（书内页 226–227 / PDF 232–233）

题：求由下列各曲线所围成的图形的面积：

(1) $\rho=2a\cos\theta$；

(2) $x=a\cos^{3}t$，$y=a\sin^{3}t$；

(3) $\rho=2a(2+\cos\theta)$。

解：（1）$A=\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\frac{1}{2}(2a\cos\theta)^{2}\,\mathrm{d}\theta=4a^{2}\int_{0}^{\frac{\pi}{2}}\cos^{2}\theta\,\mathrm{d}\theta=\pi a^{2}.$

（2）由对称性可知，所求面积为第一象限部分面积的 4 倍，记曲线 $x=a\cos^{3}t$，$y=a\sin^{3}t$ 上的点为 $(x,y)$，因此

$$A=4\int_{0}^{a}y\,\mathrm{d}x=4\int_{\frac{\pi}{2}}^{0}\left[a\sin^{3}t\cdot 3a\cos^{2}t\,(-\sin t)\right]\mathrm{d}t$$
$$=12a^{2}\int_{0}^{\frac{\pi}{2}}(\sin^{4}t-\sin^{6}t)\,\mathrm{d}t=\frac{3}{8}\pi a^{2}.$$

注：对于参数方程的处理方式一般可采用本题的方法，首先根据问题化为积分（其中记曲线上的点为 $(x,y)$），再根据参数方程进行换元，即可化为关于参数的积分进行计算。

（3）$A=\displaystyle\int_{0}^{2\pi}\frac{1}{2}\left[2a(2+\cos\theta)\right]^{2}\mathrm{d}\theta=2a^{2}\int_{0}^{2\pi}(4+4\cos\theta+\cos^{2}\theta)\,\mathrm{d}\theta$

$$=2a^{2}\int_{0}^{2\pi}(4+\cos^{2}\theta)\,\mathrm{d}\theta=8a^{2}\int_{0}^{\frac{\pi}{2}}(4+\cos^{2}\theta)\,\mathrm{d}\theta=18\pi a^{2}.$$

## 题 6-04 ｜ 习题6-2 题7（书内页 227 / PDF 233）

题：求由摆线 $x=a(t-\sin t)$，$y=a(1-\cos t)$ 的一拱（$0\leqslant t\leqslant 2\pi$）与横轴所围成的图形的面积。

解：本题做法与题 6(2) 类似。以 $x$ 为积分变量，则 $x$ 的变化范围为 $[0,\ 2\pi a]$，设摆线上的点为 $(x,y)$，则所求面积为

$$A=\int_{0}^{2\pi a}y\,\mathrm{d}x,$$

再根据参数方程换元，令 $x=a(t-\sin t)$，则 $y=a(1-\cos t)$，因此有

$$A=\int_{0}^{2\pi}a^{2}(1-\cos t)^{2}\,\mathrm{d}t=a^{2}\int_{0}^{2\pi}(1-2\cos t+\cos^{2}t)\,\mathrm{d}t$$
$$=4a^{2}\int_{0}^{\frac{\pi}{2}}(1+\cos^{2}t)\,\mathrm{d}t=3\pi a^{2}.$$

## 题 6-05 ｜ 习题6-2 题9（书内页 227–228 / PDF 233–234）

题：求下列各曲线所围成图形的公共部分的面积：

(1) $\rho=3\cos\theta$ 及 $\rho=1+\cos\theta$；

(2) $\rho=\sqrt{2}\sin\theta$ 及 $\rho^{2}=\cos 2\theta$。

（图 6-9：心形线 $\rho=1+\cos\theta$ 与圆 $\rho=3\cos\theta$，阴影为两图形的公共部分；图 6-10：圆 $\rho=\sqrt2\sin\theta$ 与双纽线 $\rho^{2}=\cos2\theta$，阴影为两图形的公共部分。）

解：（1）首先求出两曲线交点为 $\left(\dfrac{3}{2},\ \dfrac{\pi}{3}\right)$，$\left(\dfrac{3}{2},\ -\dfrac{\pi}{3}\right)$，由于图形关于极轴对称（如图 6-9），因此所求面积为极轴上面部分面积的 2 倍，即得

$$A=2\left[\int_{0}^{\frac{\pi}{3}}\frac{1}{2}(1+\cos\theta)^{2}\,\mathrm{d}\theta+\int_{\frac{\pi}{3}}^{\frac{\pi}{2}}\frac{1}{2}(3\cos\theta)^{2}\,\mathrm{d}\theta\right]=\frac{5\pi}{4}.$$

（2）首先求出两曲线交点为 $\left(\dfrac{\sqrt{2}}{2},\ \dfrac{\pi}{6}\right)$ 和 $\left(\dfrac{\sqrt{2}}{2},\ \dfrac{5\pi}{6}\right)$，由于图形的对称性（如图 6-10），因此有

$$A=2\left[\int_{0}^{\frac{\pi}{6}}\frac{1}{2}(\sqrt{2}\sin\theta)^{2}\,\mathrm{d}\theta+\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\frac{1}{2}\cos 2\theta\,\mathrm{d}\theta\right]=\frac{\pi}{6}+\frac{1-\sqrt{3}}{2}.$$

## 题 6-06 ｜ 习题6-2 题13（书内页 229–230 / PDF 235–236）

题：由 $y=x^{3}$，$x=2$，$y=0$ 所围成的图形分别绕 $x$ 轴及 $y$ 轴旋转，计算所得两个旋转体的体积。

解：（1）图形绕 $x$ 轴旋转，该体积为

$$V=\int_{0}^{2}\pi(x^{3})^{2}\,\mathrm{d}x=\frac{128}{7}\pi.$$

（2）图形绕 $y$ 轴旋转，则该立体可看作圆柱体（即由 $x=2$，$y=8$，$x=0$，$y=0$ 所围成的图形绕 $y$ 轴旋转所得的立体）减去由曲线 $x=\sqrt[3]{y}$，$y=8$，$x=0$ 所围成的图形绕 $y$ 轴旋转所得的立体，因此体积为

$$V=\pi\cdot 2^{2}\cdot 8-\int_{0}^{8}\pi(\sqrt[3]{y})^{2}\,\mathrm{d}y=\frac{64}{5}\pi.$$

## 题 6-07 ｜ 习题6-2 题15（书内页 230 / PDF 236）

题：用积分方法证明图 6-14 中球缺的体积为

$$V=\pi H^{2}\left(R-\frac{H}{3}\right).$$

（图 6-14：半径为 $R$ 的球，被距顶端高为 $H$ 的水平面截出顶部的球缺，阴影部分为球缺。）

解：该立体可看作由曲线 $x=\sqrt{R^{2}-y^{2}}$，$y=R-H$ 和 $x=0$ 所围成的图形绕 $y$ 轴旋转所得，因此体积为

$$V=\int_{R-H}^{R}\pi(\sqrt{R^{2}-y^{2}})^{2}\,\mathrm{d}y=\pi\left[R^{2}y-\frac{1}{3}y^{3}\right]_{R-H}^{R}$$
$$=\pi H^{2}\left(R-\frac{H}{3}\right).$$

## 题 6-08 ｜ 习题6-2 题16（书内页 230–231 / PDF 236–237）

题：求下列已知曲线所围成的图形，按指定的轴旋转所产生的旋转体的体积：

(1) $y=x^{2}$，$x=y^{2}$，绕 $y$ 轴；

(2) $y=\arcsin x$，$x=1$，$y=0$，绕 $x$ 轴；

(3) $x^{2}+(y-5)^{2}=16$，绕 $x$ 轴；

(4) 摆线 $x=a(t-\sin t)$，$y=a(1-\cos t)$ 的一拱，$y=0$，绕直线 $y=2a$。

解：（1）$V=\displaystyle\int_{0}^{1}\left[\pi(\sqrt{y})^{2}-\pi(y^{2})^{2}\right]\mathrm{d}y=\frac{3}{10}\pi.$

（2）$V=\displaystyle\int_{0}^{1}\pi(\arcsin x)^{2}\,\mathrm{d}x=[\pi x(\arcsin x)^{2}]_{0}^{1}-2\pi\int_{0}^{1}\frac{x}{\sqrt{1-x^{2}}}\arcsin x\,\mathrm{d}x$

$$=\frac{\pi^{3}}{4}-2\pi\left\{\left[-\sqrt{1-x^{2}}\arcsin x\right]_{0}^{1}+\int_{0}^{1}\mathrm{d}x\right\}=\frac{\pi^{3}}{4}-2\pi.$$

（3）该立体为由曲线 $y=5+\sqrt{16-x^{2}}$，$x=-4$，$x=4$，$y=0$ 所围成图形绕 $x$ 轴旋转所得立体减去由曲线 $y=5-\sqrt{16-x^{2}}$，$x=-4$，$x=4$，$y=0$ 所围成图形绕 $x$ 轴旋转所得立体，因此体积为

$$V=\int_{-4}^{4}\pi(5+\sqrt{16-x^{2}})^{2}\,\mathrm{d}x-\int_{-4}^{4}\pi(5-\sqrt{16-x^{2}})^{2}\,\mathrm{d}x$$
$$=\int_{-4}^{4}20\pi\sqrt{16-x^{2}}\,\mathrm{d}x\xlongequal{x=4\sin t}\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}320\pi\cos^{2}t\,\mathrm{d}t=640\pi\int_{0}^{\frac{\pi}{2}}\cos^{2}t\,\mathrm{d}t=160\pi^{2}.$$

（4）该立体可看作由直线 $y=2a$，$y=0$，$x=0$，$x=2\pi a$ 所围成的图形绕 $y=2a$ 旋转所得的圆柱体减去由摆线以及直线 $y=2a$，$x=0$，$x=2\pi a$ 所围成的图形绕 $y=2a$ 旋转所得的立体，记摆线上的点为 $(x,y)$，则体积为

$$V=\pi(2a)^{2}(2\pi a)-\int_{0}^{2\pi a}\pi(2a-y)^{2}\,\mathrm{d}x=8\pi^{2}a^{3}-\int_{0}^{2\pi a}\pi(2a-y)^{2}\,\mathrm{d}x,$$

再根据摆线的参数方程进行换元，即作换元 $x=a(t-\sin t)$，此时 $y=a(1-\cos t)$，因此有

$$V=8\pi^{2}a^{3}-\int_{0}^{2\pi}\pi\left[2a-a(1-\cos t)\right]^{2}a(1-\cos t)\,\mathrm{d}t$$
$$=8\pi^{2}a^{3}-\pi a^{3}\int_{0}^{2\pi}(1+\cos t-\cos^{2}t-\cos^{3}t)\,\mathrm{d}t$$
$$=8\pi^{2}a^{3}-4\pi a^{3}\int_{0}^{\frac{\pi}{2}}\sin^{2}t\,\mathrm{d}t=7\pi^{2}a^{3}.$$

## 题 6-09 ｜ 习题6-2 题19（书内页 232 / PDF 238）

题：计算底面是半径为 $R$ 的圆，而垂直于底面上一条固定直径的所有截面都是等边三角形的立体体积（图 6-15）。

（图 6-15：底面为半径 $R$ 的圆（图中画成水平椭圆），顶点在上的穹顶状立体，垂直于底面某一直径的截面均为等边三角形，图中画出几个三角形截面。）

解：以 $x$ 为积分变量，则 $x$ 的变化范围为 $[-R,R]$，相应的截面等边三角形边长为 $2\sqrt{R^{2}-x^{2}}$，面积为 $\dfrac{\sqrt{3}}{4}(2\sqrt{R^{2}-x^{2}})^{2}=\sqrt{3}(R^{2}-x^{2})$，因此体积为

$$V=\int_{-R}^{R}\sqrt{3}(R^{2}-x^{2})\,\mathrm{d}x=\frac{4\sqrt{3}}{3}R^{3}.$$

## 题 6-10 ｜ 习题6-2 题21（书内页 232–233 / PDF 238–239）

题：利用题 20 的结论和方法，计算曲线 $y=\sin x$（$0\leqslant x\leqslant\pi$）和 $x$ 轴所围成的图形（图 6-16）按下列方式所得旋转体的体积：

(1) 绕 $y$ 轴旋转；

(2) 绕直线 $x=-\pi$ 旋转。

（图 6-16：$[0,\pi]$ 上 $y=\sin x$ 的一拱，左侧画有竖直线 $x=-\pi$。）

解：（1）$\mathrm{d}V=2\pi x\sin x\,\mathrm{d}x$，

$$V=2\pi\int_{0}^{\pi}x\sin x\,\mathrm{d}x=-2\pi\int_{0}^{\pi}x\,\mathrm{d}(\cos x)$$
$$=-2\pi\left(x\cos x\ \Big|_{0}^{\pi}-\int_{0}^{\pi}\cos x\,\mathrm{d}x\right)$$
$$=-2\pi(-\pi-0)=2\pi^{2}.$$

（2）$\mathrm{d}V=2\pi(x+\pi)\sin x\,\mathrm{d}x$，

$$V=2\pi\int_{0}^{\pi}(x+\pi)\sin x\,\mathrm{d}x=-2\pi\int_{0}^{\pi}(x+\pi)\,\mathrm{d}(\cos x)$$
$$=-2\pi\left[(x+\pi)\cos x\ \Big|_{0}^{\pi}-\int_{0}^{\pi}\cos x\,\mathrm{d}x\right]$$
$$=-2\pi[(-2\pi-\pi)-0]=6\pi^{2}.$$

## 题 6-11 ｜ 习题6-2 题23（书内页 233 / PDF 239）

题：计算曲线 $y=\ln x$ 上相应于 $\sqrt{3}\leqslant x\leqslant 2\sqrt{2}$ 的一段弧的长度。

解：$s=\displaystyle\int_{\sqrt{3}}^{2\sqrt{2}}\sqrt{1+\left(\frac{1}{x}\right)^{2}}\,\mathrm{d}x\xlongequal{x=\sqrt{u^{2}-1}}\int_{2}^{3}\frac{u^{2}}{u^{2}-1}\,\mathrm{d}u$

$$=\left[u+\frac{1}{2}\ln\left|\frac{u-1}{u+1}\right|\right]_{2}^{3}=1+\frac{1}{2}\ln\frac{3}{2}.$$

## 题 6-12 ｜ 习题6-2 题27（书内页 234 / PDF 240）

题：将绕在圆（半径为 $a$）上的细线放开拉直，使细线与圆周始终相切（图 6-18），细线端点画出的轨迹叫做圆的渐伸线，它的方程为

$$x=a(\cos t+t\sin t),\qquad y=a(\sin t-t\cos t).$$

计算这曲线上相应于 $0\leqslant t\leqslant\pi$ 的一段弧的长度。

（图 6-18：圆的渐伸线，自半径为 $a$ 的圆上展开的螺旋状轨迹，图中画有若干从圆心出发的径向线段。）

解：$\dfrac{\mathrm{d}x}{\mathrm{d}t}=at\cos t$，$\dfrac{\mathrm{d}y}{\mathrm{d}t}=at\sin t$，因此有

$$s=\int_{0}^{\pi}\sqrt{\left(\frac{\mathrm{d}x}{\mathrm{d}t}\right)^{2}+\left(\frac{\mathrm{d}y}{\mathrm{d}t}\right)^{2}}\,\mathrm{d}t=\int_{0}^{\pi}at\,\mathrm{d}t=\frac{a}{2}\pi^{2}.$$

## 题 6-13 ｜ 习题6-3 题3（书内页 235–236 / PDF 241–242）

题：（1）证明：把质量为 $m$ 的物体从地球表面升高到 $h$ 处所做的功是

$$W=\frac{mgRh}{R+h},$$

其中 $g$ 是重力加速度，$R$ 是地球的半径；

（2）一颗人造地球卫星的质量为 $173\ \mathrm{kg}$，在高于地面 $630\ \mathrm{km}$ 处进入轨道。问把这颗卫星从地面送到 $630\ \mathrm{km}$ 的高空处，克服地球引力要做多少功？已知 $g=9.8\ \mathrm{m/s}^{2}$，地球半径 $R=6370\ \mathrm{km}$。

解：（1）质量为 $m$ 的物体与地球中心相距 $x$ 时，引力为 $F=G\dfrac{mM}{x^{2}}$，根据条件 $mg=G\dfrac{mM}{R^{2}}$，因此有 $G=\dfrac{R^{2}g}{M}$，从而做的功为

$$W=\int_{R}^{R+h}\frac{mgR^{2}}{x^{2}}\,\mathrm{d}x=mgR^{2}\left(\frac{1}{R}-\frac{1}{R+h}\right)=\frac{mgRh}{R+h}.$$

（2）做的功为 $W=\dfrac{mgRh}{R+h}=971\,973\approx 9.72\times10^{5}\ (\mathrm{kJ})$。

## 题 6-14 ｜ 总习题六 题7（书内页 243–244 / PDF 249–250）

题：过坐标原点作曲线 $y=\ln x$ 的切线，该切线与曲线 $y=\ln x$ 及 $x$ 轴围成平面图形 $D$。

（1）求平面图形 $D$ 的面积 $A$；（2）求平面图形 $D$ 绕直线 $x=e$ 旋转一周所得旋转体的体积 $V$。

解：（1）设切点的横坐标为 $x_{0}$，则曲线 $y=\ln x$ 在点 $(x_{0},\ln x_{0})$ 处的切线方程是

$$y=\ln x_{0}+\frac{1}{x_{0}}(x-x_{0}).$$

由该切线过原点知 $y=\ln x_{0}-1=0$，从而 $x_{0}=e$，所以该切线的方程是

$$y=\frac{1}{e}x.$$

平面图形 $D$ 的面积

$$A=\int_{0}^{1}(e^{y}-ey)\,\mathrm{d}y=\frac{1}{2}e-1.$$

（2）切线 $y=\dfrac{x}{e}$ 与 $x$ 轴及直线 $x=e$ 所围成的三角形绕直线 $x=e$ 旋转所得的圆锥体的体积为

$$V_{1}=\frac{1}{3}\pi e^{2}.$$

曲线 $y=\ln x$ 与 $x$ 轴及直线 $x=e$ 所围成的图形绕直线 $x=e$ 旋转所得的旋转体的体积为

$$V_{2}=\int_{0}^{1}\pi(e-e^{y})^{2}\,\mathrm{d}y=\frac{\pi}{2}(-e^{2}+4e-1),$$

因此，所求旋转体的体积为

$$V=V_{1}-V_{2}=\frac{\pi}{6}(5e^{2}-12e+3).$$
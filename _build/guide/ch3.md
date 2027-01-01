# 第三章 微分中值定理与导数应用 · 精选（习题全解指导）

## 题 3-01 ｜ 习题3-1 题1（书内页 91 / PDF 97）

题：验证罗尔定理对函数 $y=\ln\sin x$ 在区间 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上的正确性。

解：证　函数 $f(x)=\ln\sin x$ 在 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上连续，在 $\left(\dfrac{\pi}{6},\dfrac{5\pi}{6}\right)$ 内可导，又

$$f\left(\frac{\pi}{6}\right)=\ln\sin\frac{\pi}{6}=\ln\frac{1}{2},\qquad f\left(\frac{5\pi}{6}\right)=\ln\sin\frac{5\pi}{6}=\ln\frac{1}{2},$$

即 $f\left(\dfrac{\pi}{6}\right)=f\left(\dfrac{5\pi}{6}\right)$，故 $f(x)$ 在 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上满足罗尔定理条件，由罗尔定理知至少存在一点 $\xi\in\left(\dfrac{\pi}{6},\dfrac{5\pi}{6}\right)$，使 $f'(\xi)=0$。又 $f'(x)=\dfrac{\cos x}{\sin x}=\cot x$，令 $f'(x)=0$ 得 $x=n\pi+\dfrac{\pi}{2}\ (n=0,\pm1,\pm2,\cdots)$。取 $n=0$，得 $\xi=\dfrac{\pi}{2}\in\left(\dfrac{\pi}{6},\dfrac{5\pi}{6}\right)$。因此罗尔定理对函数 $y=\ln\sin x$ 在区间 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上是正确的。

## 题 3-02 ｜ 习题3-1 题4（书内页 92 / PDF 98）

题：试证明对函数 $y=px^2+qx+r$ 应用拉格朗日中值定理时所求得的点 $\xi$ 总是位于区间的正中间。

解：证　任取数值 $a,b$，不妨设 $a<b$，函数 $f(x)=px^2+qx+r$ 在区间 $[a,b]$ 上连续，在 $(a,b)$ 内可导，故由拉格朗日中值定理知至少存在一点 $\xi\in(a,b)$，使

$$f(b)-f(a)=f'(\xi)(b-a),$$

即 $pb^2+qb+r-pa^2-qa-r=(2p\xi+q)(b-a)$。经整理得 $\xi=\dfrac{a+b}{2}$，即所求得的 $\xi$ 总是位于区间的正中间。

## 题 3-03 ｜ 习题3-1 题9（书内页 93 / PDF 99）

题：设 $a>b>0$，$n>1$，证明：$nb^{n-1}(a-b)<a^n-b^n<na^{n-1}(a-b)$。

解：证　取函数 $f(x)=x^n$，$f(x)$ 在 $[b,a]$ 上连续，在 $(b,a)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(b,a)$，使

$$f(a)-f(b)=f'(\xi)(a-b),$$

即 $a^n-b^n=n\xi^{n-1}(a-b)$。又 $0<b<\xi<a$，$n>1$，故

$$0<b^{n-1}<\xi^{n-1}<a^{n-1}.$$

因此

$$nb^{n-1}(a-b)<n\xi^{n-1}(a-b)<na^{n-1}(a-b),$$

即 $nb^{n-1}(a-b)<a^n-b^n<na^{n-1}(a-b)$。

## 题 3-04 ｜ 习题3-2 题1(3)（书内页 96 / PDF 102）

题：用洛必达法则求下列极限：$(3)\ \displaystyle\lim_{x\to 0}\frac{\tan x-x}{x-\sin x}$。

解：$\displaystyle\lim_{x\to 0}\frac{\tan x-x}{x-\sin x}=\lim_{x\to 0}\frac{\sec^2 x-1}{1-\cos x}=\lim_{x\to 0}\frac{\tan^2 x}{1-\cos x}=\lim_{x\to 0}\frac{x^2}{\dfrac{1}{2}x^2}=2.$

注（原书，习题3-2 题1 后）：在用洛必达法则求极限时，除了注意用洛必达法则对极限类型等的要求以外，还要注意求极限的过程中合理地应用重要极限、等价无穷小、初等变换等方法，以使运算过程更快捷、简洁。

## 题 3-05 ｜ 习题3-2 题2（书内页 98 / PDF 104）

题：验证极限 $\displaystyle\lim_{x\to\infty}\frac{x+\sin x}{x}$ 存在，但不能用洛必达法则得出。

解：证　由于 $\displaystyle\lim_{x\to\infty}\frac{(x+\sin x)'}{(x)'}=\lim_{x\to\infty}\frac{1+\cos x}{1}$ 不存在，故不能使用洛必达法则来求此极限，但可用以下方法求得：

$$\lim_{x\to\infty}\frac{x+\sin x}{x}=\lim_{x\to\infty}\left(1+\frac{\sin x}{x}\right)=1+0=1.$$

## 题 3-06 ｜ 习题3-3 题10(1)（书内页 103 / PDF 109）

题：利用泰勒公式求下列极限：$(1)\ \displaystyle\lim_{x\to+\infty}\left(\sqrt[3]{x^3+3x^2}-\sqrt[4]{x^4-2x^3}\right)$。

解：

$$\begin{aligned}
\lim_{x\to+\infty}\left(\sqrt[3]{x^3+3x^2}-\sqrt[4]{x^4-2x^3}\right)
&=\lim_{x\to+\infty} x\left[\left(1+\frac{3}{x}\right)^{\frac{1}{3}}-\left(1-\frac{2}{x}\right)^{\frac{1}{4}}\right]\\
&=\lim_{x\to+\infty} x\left[1+\frac{1}{3}\cdot\frac{3}{x}+o\left(\frac{1}{x}\right)-1+\frac{1}{4}\cdot\frac{2}{x}+o\left(\frac{1}{x}\right)\right]\\
&=\lim_{x\to+\infty}\left[\frac{3}{2}+\frac{o\left(\dfrac{1}{x}\right)}{\dfrac{1}{x}}\right]=\frac{3}{2}.
\end{aligned}$$

## 题 3-07 ｜ 习题3-3 题10(2)（书内页 103 / PDF 109）

题：利用泰勒公式求下列极限：$(2)\ \displaystyle\lim_{x\to 0}\frac{\cos x-\mathrm{e}^{-\frac{x^2}{2}}}{x^2\left[x+\ln(1-x)\right]}$。

解：

$$\begin{aligned}
&\lim_{x\to 0}\frac{\cos x-\mathrm{e}^{-\frac{x^2}{2}}}{x^2\left[x+\ln(1-x)\right]}\\
&\quad=\lim_{x\to 0}\frac{1-\dfrac{x^2}{2}+\dfrac{x^4}{4!}+o(x^4)-1-\left(-\dfrac{x^2}{2}\right)-\dfrac{1}{2}\left(-\dfrac{x^2}{2}\right)^2+o(x^4)}{x^2\left[x+\left(-x-\dfrac{1}{2}x^2+o(x^2)\right)\right]}\\
&\quad=\lim_{x\to 0}\frac{\left(\dfrac{1}{4!}-\dfrac{1}{8}\right)x^4+o(x^4)}{-\dfrac{1}{2}x^4+o(x^4)}=\lim_{x\to 0}\frac{-\dfrac{1}{12}+\dfrac{o(x^4)}{x^4}}{-\dfrac{1}{2}+\dfrac{o(x^4)}{x^4}}=\frac{-\dfrac{1}{12}}{-\dfrac{1}{2}}=\frac{1}{6}.
\end{aligned}$$

## 题 3-08 ｜ 习题3-4 题3(1)（书内页 105 / PDF 111）

题：确定下列函数的单调区间：$(1)\ y=2x^3-6x^2-18x-7$。

解：函数的定义域为 $(-\infty,+\infty)$，在 $(-\infty,+\infty)$ 内可导，且

$$y'=6x^2-12x-18=6(x-3)(x+1).$$

令 $y'=0$，得驻点 $x_1=-1$，$x_2=3$，这两个驻点把 $(-\infty,+\infty)$ 分成三个部分区间 $(-\infty,-1]$，$[-1,3]$，$[3,+\infty)$。

当 $-\infty<x<-1$ 及 $3<x<+\infty$ 时，$y'>0$，因此函数在 $(-\infty,-1]$，$[3,+\infty)$ 内单调增加；当 $-1<x<3$ 时，$y'<0$，因此函数在 $[-1,3]$ 上单调减少。

## 题 3-09 ｜ 习题3-4 题6（书内页 109–110 / PDF 115–116）

题：讨论方程 $\ln x=ax$（其中 $a>0$）有几个实根。

解：取函数 $f(x)=\ln x-ax$，$x\in(0,+\infty)$。

$$f'(x)=\frac{1}{x}-a.$$

令 $f'(x)=0$，得驻点 $x=\dfrac{1}{a}$。

当 $0<x<\dfrac{1}{a}$ 时，$f'(x)>0$，因此函数 $f(x)$ 在 $\left(0,\dfrac{1}{a}\right)$ 内单调增加；当 $\dfrac{1}{a}<x<+\infty$ 时，$f'(x)<0$，因此函数 $f(x)$ 在 $\left(\dfrac{1}{a},+\infty\right)$ 内单调减少。从而 $f\left(\dfrac{1}{a}\right)$ 为最大值，又 $\displaystyle\lim_{x\to 0^+}f(x)=-\infty$，$\displaystyle\lim_{x\to+\infty}f(x)=-\infty$，故

当 $f\left(\dfrac{1}{a}\right)=\ln\dfrac{1}{a}-1=0$，即 $a=\dfrac{1}{\mathrm{e}}$ 时，曲线 $y=\ln x-ax$ 与 $x$ 轴仅有一个交点，这时，原方程有唯一实根。

当 $f\left(\dfrac{1}{a}\right)=\ln\dfrac{1}{a}-1>0$，即 $0<a<\dfrac{1}{\mathrm{e}}$ 时，曲线 $y=\ln x-ax$ 与 $x$ 轴有两个交点，这时，原方程有两个实根。

当 $f\left(\dfrac{1}{a}\right)=\ln\dfrac{1}{a}-1<0$，即 $a>\dfrac{1}{\mathrm{e}}$ 时，曲线 $y=\ln x-ax$ 与 $x$ 轴没有交点，这时，原方程没有实根。

## 题 3-10 ｜ 习题3-4 题10(2)（书内页 111 / PDF 117）

题：求下列函数图形的拐点及凹或凸的区间：$(2)\ y=x\mathrm{e}^{-x}$。

解：$y'=\mathrm{e}^{-x}-x\mathrm{e}^{-x}=(1-x)\mathrm{e}^{-x}$，$y''=-\mathrm{e}^{-x}+(1-x)(-\mathrm{e}^{-x})=\mathrm{e}^{-x}(x-2)$。

令 $y''=0$，得 $x=2$。

当 $-\infty<x<2$ 时，$y''<0$，因此曲线在 $(-\infty,2]$ 内是凸的；当 $2<x<+\infty$ 时，$y''>0$，因此曲线在 $[2,+\infty)$ 内是凹的。故点 $\left(2,\dfrac{2}{\mathrm{e}^2}\right)$ 为拐点。

## 题 3-11 ｜ 习题3-5 题1(1)（书内页 115 / PDF 121）

题：求下列函数的极值：$(1)\ y=2x^3-6x^2-18x+7$。

解：$y'=6x^2-12x-18$，$y''=12x-12$。

令 $y'=0$ 得驻点 $x_1=-1$，$x_2=3$。

由 $y''\big|_{x=-1}=-24<0$ 知 $y\big|_{x=-1}=17$ 为极大值，由 $y''\big|_{x=3}=24>0$ 知 $y\big|_{x=3}=-47$ 为极小值。

## 题 3-12 ｜ 习题3-5 题3（书内页 117 / PDF 123）

题：试问 $a$ 为何值时，函数 $f(x)=a\sin x+\dfrac{1}{3}\sin 3x$ 在 $x=\dfrac{\pi}{3}$ 处取得极值？它是极大值还是极小值？并求此极值。

解：$f'(x)=a\cos x+\cos 3x$，函数在 $x=\dfrac{\pi}{3}$ 处取得极值，则 $f'\left(\dfrac{\pi}{3}\right)=0$，即 $a\cos\dfrac{\pi}{3}+\cos\pi=0$，故 $a=2$。

又 $f''(x)=-2\sin x-3\sin 3x$，$f''\left(\dfrac{\pi}{3}\right)=-2\sin\dfrac{\pi}{3}-3\sin\pi=-\sqrt{3}<0$，因此 $f\left(\dfrac{\pi}{3}\right)=2\sin\dfrac{\pi}{3}+\dfrac{1}{3}\sin\pi=\sqrt{3}$ 为极大值。

## 题 3-13 ｜ 习题3-5 题6(1)（书内页 118 / PDF 124）

题：求下列函数的最大值、最小值：$(1)\ y=2x^3-3x^2$，$-1\leqslant x\leqslant 4$。

解：函数在 $[-1,4]$ 上可导，且 $y'=6x^2-6x=6x(x-1)$。

令 $y'=0$，得驻点 $x_1=0$，$x_2=1$。比较 $y\big|_{x=-1}=-5$，$y\big|_{x=0}=0$，$y\big|_{x=1}=-1$，$y\big|_{x=4}=80$，得函数的最大值为 $y\big|_{x=4}=80$，最小值为 $y\big|_{x=-1}=-5$。

## 题 3-14 ｜ 习题3-6 题4（书内页 126–127 / PDF 132–133）

题：描绘下列函数的图形：$4.\ y=x^2+\dfrac{1}{x}$。

解：$(1)$ 所给函数 $y=x^2+\dfrac{1}{x}$ 的定义域为 $(-\infty,0)\cup(0,+\infty)$。

$$y'=2x-\frac{1}{x^2},\qquad y''=2+\frac{2}{x^3}.$$

$(2)$ 令 $y'=0$，得 $x=\dfrac{1}{\sqrt[3]{2}}$；令 $y''=0$，得 $x=-1$，又 $x=0$ 时函数无定义，根据上述点，将区间 $(-\infty,0)$，$(0,+\infty)$ 分成四个部分区间：$(-\infty,-1]$，$[-1,0)$，$\left(0,\dfrac{1}{\sqrt[3]{2}}\right]$，$\left[\dfrac{1}{\sqrt[3]{2}},+\infty\right)$。

$(3)$ 在各部分区间内 $f'(x)$ 及 $f''(x)$ 的符号、相应曲线弧的升降及凹凸以及拐点等如下表：

| $x$ | $(-\infty,-1)$ | $-1$ | $(-1,0)$ | $0$ | $\left(0,\dfrac{1}{\sqrt[3]{2}}\right)$ | $\dfrac{1}{\sqrt[3]{2}}$ | $\left(\dfrac{1}{\sqrt[3]{2}},+\infty\right)$ |
|---|---|---|---|---|---|---|---|
| $y'$ | $-$ | $-$ | $-$ |  | $-$ | $0$ | $+$ |
| $y''$ | $+$ | $0$ | $-$ |  | $+$ | $+$ | $+$ |
| $y=f(x)$ 的图形 | ↘ | 拐点 | ↘ |  | ↘ | $\left(\dfrac{1}{\sqrt[3]{2}},\dfrac{3}{2}\sqrt[3]{2}\right)$ | ↗ |

$(4)\ \displaystyle\lim_{x\to 0}\left(x^2+\frac{1}{x}\right)=\infty$，所以图形有一条铅直渐近线 $x=0$，图形无水平、斜渐近线。

$(5)$ 由 $f(-1)=0$，$f\left(\dfrac{1}{\sqrt[3]{2}}\right)=\dfrac{3}{2}\sqrt[3]{2}$ 得在 $(-\infty,0)$，$(0,+\infty)$ 内图形上的点 $(-1,0)$，$\left(\dfrac{1}{\sqrt[3]{2}},\dfrac{3}{2}\sqrt[3]{2}\right)$。

$(6)$ 作图如图 3-12（图略）。

## 题 3-15 ｜ 习题3-7 题1（书内页 128 / PDF 134）

题：求椭圆 $4x^2+y^2=4$ 在点 $(0,2)$ 处的曲率。

解：由 $8x+2yy'=0$ 知 $y'=\dfrac{-4x}{y}$，$y''=\dfrac{-16}{y^3}$。故 $y'\big|_{x=0}=0$，$y''\big|_{x=0}=-2$，故在点 $(0,2)$ 处的曲率为

$$K=\left.\frac{\left|y''\right|}{\left(1+y'^2\right)^{\frac{3}{2}}}\right|_{(0,2)}=2.$$

## 题 3-16 ｜ 习题3-7 题3（书内页 128 / PDF 134）

题：求抛物线 $y=x^2-4x+3$ 在其顶点处的曲率及曲率半径。

解：抛物线的顶点为 $(2,-1)$，$y'=2x-4$，$y''=2$。抛物线 $y=x^2-4x+3$ 在其顶点处的曲率

$$K=\left.\frac{\left|y''\right|}{\left(1+y'^2\right)^{\frac{3}{2}}}\right|_{(2,-1)}=2,$$

曲率半径 $\rho=\dfrac{1}{K}=\dfrac{1}{2}$。
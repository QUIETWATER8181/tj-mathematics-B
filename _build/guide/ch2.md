# 第二章 导数与微分 · 精选（习题全解指导）

## 题 2-01 ｜ 习题2-1 题4（书内页 p52 / PDF p58）

题：设函数 $f(x)=\dfrac{(x-1)(x-2)\cdots(x-n)}{(x+1)(x+2)\cdots(x+n)}$，求 $f'(1)$。

解：$f'(1)=\lim\limits_{x\to 1}\dfrac{f(x)-f(1)}{x-1}=\dfrac{(1-2)(1-3)\cdots(1-n)}{(1+1)(1+2)\cdots(1+n)}=\dfrac{(-1)^{n-1}}{n(n+1)}$。

## 题 2-02 ｜ 习题2-1 题6（书内页 p52–53 / PDF p58–59）

题：下列各题中均假定 $f'(x_0)$ 存在，按照导数定义观察下列极限，指出 $A$ 表示什么：

(1) $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0-\Delta x)-f(x_0)}{\Delta x}=A$；

(2) $\lim\limits_{x\to 0}\dfrac{f(x)}{x}=A$，其中 $f(0)=0$，且 $f'(0)$ 存在；

(3) $\lim\limits_{h\to 0}\dfrac{f(x_0+h)-f(x_0-h)}{h}=A$。

解：(1) $A=\lim\limits_{\Delta x\to 0}\dfrac{f(x_0-\Delta x)-f(x_0)}{\Delta x}=-\lim\limits_{-\Delta x\to 0}\dfrac{f(x_0+(-\Delta x))-f(x_0)}{-\Delta x}=-f'(x_0)$。

(2) 由于 $f(0)=0$，故 $A=\lim\limits_{x\to 0}\dfrac{f(x)}{x}=\lim\limits_{x\to 0}\dfrac{f(x)-f(0)}{x-0}=f'(0)$。

(3) $A=\lim\limits_{h\to 0}\dfrac{f(x_0+h)-f(x_0-h)}{h}=\lim\limits_{h\to 0}\left[\dfrac{f(x_0+h)-f(x_0)}{h}-\dfrac{f(x_0-h)-f(x_0)}{h}\right]=\lim\limits_{h\to 0}\dfrac{f(x_0+h)-f(x_0)}{h}+\lim\limits_{-h\to 0}\dfrac{f(x_0+(-h))-f(x_0)}{-h}=2f'(x_0)$。

## 题 2-03 ｜ 习题2-1 题7（书内页 p53 / PDF p59）

题：设 $f(x)=\begin{cases}\dfrac{2}{3}x^3, & x\leqslant 1,\\[2mm] x^2, & x>1,\end{cases}$ 则 $f(x)$ 在 $x=1$ 处的（　）。

（A）左、右导数都存在　（B）左导数存在，右导数不存在

（C）左导数不存在，右导数存在　（D）左、右导数都不存在

解：$f'_{-}(1)=\lim\limits_{x\to 1^{-}}\dfrac{f(x)-f(1)}{x-1}=\lim\limits_{x\to 1^{-}}\dfrac{\dfrac{2}{3}x^3-\dfrac{2}{3}}{x-1}=\lim\limits_{x\to 1^{-}}\dfrac{2}{3}\cdot\dfrac{x^3-1}{x-1}=\lim\limits_{x\to 1^{-}}\dfrac{2}{3}(x^2+x+1)=2$；

$f'_{+}(1)=\lim\limits_{x\to 1^{+}}\dfrac{f(x)-f(1)}{x-1}=\lim\limits_{x\to 1^{+}}\dfrac{x^2-\dfrac{2}{3}}{x-1}=\infty$，

故该函数左导数存在，右导数不存在，因此应选（B）。

## 题 2-04 ｜ 习题2-1 题13（书内页 p55 / PDF p61）

题：求曲线 $y=\cos x$ 上点 $\left(\dfrac{\pi}{3},\dfrac{1}{2}\right)$ 处的切线方程和法线方程。

解：$y'\big|_{x=\frac{\pi}{3}}=(-\sin x)\big|_{x=\frac{\pi}{3}}=-\dfrac{\sqrt{3}}{2}$，

故曲线在点 $\left(\dfrac{\pi}{3},\dfrac{1}{2}\right)$ 处的切线方程为

$$y-\frac{1}{2}=-\frac{\sqrt{3}}{2}\left(x-\frac{\pi}{3}\right),$$

即 $\dfrac{\sqrt{3}}{2}x+y-\dfrac{1}{2}\left(1+\dfrac{\sqrt{3}}{3}\pi\right)=0$。

曲线在点 $\left(\dfrac{\pi}{3},\dfrac{1}{2}\right)$ 处的法线方程为

$$y-\frac{1}{2}=\frac{2}{\sqrt{3}}\left(x-\frac{\pi}{3}\right),$$

即 $\dfrac{2\sqrt{3}}{3}x-y+\dfrac{1}{2}-\dfrac{2\sqrt{3}}{9}\pi=0$。

## 题 2-05 ｜ 习题2-2 题10（书内页 p63 / PDF p69）

题：设 $f(x)$ 可导，求下列函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：

(1) $y=f(x^2)$；　(2) $y=f(\sin^2 x)+f(\cos^2 x)$；　(3) $y=\dfrac{f(\mathrm{e}^x)}{\mathrm{e}^{f(x)}}$。

解：(1) $y'=f'(x^2)\cdot 2x=2xf'(x^2)$。

(2) $y'=f'(\sin^2 x)\cdot 2\sin x\cos x+f'(\cos^2 x)\cdot 2\cos x\,(-\sin x)=\sin 2x\left[f'(\sin^2 x)-f'(\cos^2 x)\right]$。

(3) $y'=\dfrac{f'(\mathrm{e}^x)\,\mathrm{e}^x\,\mathrm{e}^{f(x)}-f(\mathrm{e}^x)\,\mathrm{e}^{f(x)}\,f'(x)}{[\mathrm{e}^{f(x)}]^2}=\dfrac{\mathrm{e}^x f'(\mathrm{e}^x)-f'(x)f(\mathrm{e}^x)}{\mathrm{e}^{f(x)}}$。

## 题 2-06 ｜ 习题2-3 题9（1）（书内页 p69 / PDF p75）

题：求下列函数所指定的阶的导数：(1) $y=\mathrm{e}^x\cos x$，求 $y^{(4)}$。

解：利用莱布尼茨公式 $(uv)^{(n)}=\sum\limits_{k=0}^{n}C_n^k\, u^{(n-k)}v^{(k)}$，其中 $C_n^k=\dfrac{n(n-1)(n-2)\cdots(n-k+1)}{k!}$。

$$(\mathrm{e}^x\cos x)^{(4)}=(\mathrm{e}^x)^{(4)}\cos x+4(\mathrm{e}^x)'''(\cos x)'+\frac{4\times 3}{2!}(\mathrm{e}^x)''(\cos x)''+\frac{4\times 3\times 2}{3!}(\mathrm{e}^x)'(\cos x)'''+\mathrm{e}^x(\cos x)^{(4)}$$

$$=\mathrm{e}^x\cos x-4\mathrm{e}^x\sin x+6\mathrm{e}^x(-\cos x)+4\mathrm{e}^x\sin x+\mathrm{e}^x\cos x=-4\mathrm{e}^x\cos x.$$

## 题 2-07 ｜ 习题2-3 题10（2）（4）（书内页 p69 / PDF p75）

题：求下列函数的 $n$ 阶导数的一般表达式：(2) $y=\sin^2 x$；　(4) $y=x\mathrm{e}^x$。

解：(2) $y=\sin^2 x=\dfrac{1}{2}(1-\cos 2x)$，

$$y^{(n)}=\frac{-1}{2}\cos\left(2x+\frac{n\pi}{2}\right)\cdot 2^n=-2^{n-1}\cos\left(2x+\frac{n\pi}{2}\right).$$

(4) $y'=\mathrm{e}^x+x\mathrm{e}^x=(1+x)\mathrm{e}^x$，$y''=\mathrm{e}^x+(1+x)\mathrm{e}^x=(2+x)\mathrm{e}^x$。

设 $y^{(k)}=(k+x)\mathrm{e}^x$，则 $y^{(k+1)}=\mathrm{e}^x+(k+x)\mathrm{e}^x=(1+k+x)\mathrm{e}^x$，故 $y^{(n)}=(n+x)\mathrm{e}^x$。

## 题 2-08 ｜ 习题2-3 题11（书内页 p70 / PDF p76）

题：求函数 $f(x)=x^2\ln(1+x)$ 在 $x=0$ 处的 $n$ 阶导数 $f^{(n)}(0)$（$n\geqslant 3$）。

解：本题可用莱布尼茨公式求解。

设 $u=\ln(1+x)$，$v=x^2$，则 $u^{(n)}=\dfrac{(-1)^{n-1}(n-1)!}{(1+x)^n}\ (n=1,2,\cdots)$，$v'=2x$，$v''=2$，$v^{(k)}=0\ (k\geqslant 3)$。故由莱布尼茨公式，得

$$f^{(n)}(x)=\frac{(-1)^{n-1}(n-1)!}{(1+x)^n}\cdot x^2+n\,\frac{(-1)^{n-2}(n-2)!}{(1+x)^{n-1}}\cdot 2x+\frac{n(n-1)}{2}\cdot\frac{(-1)^{n-3}(n-3)!}{(1+x)^{n-2}}\cdot 2\quad(n\geqslant 3),$$

$$f^{(n)}(0)=\frac{(-1)^{n-1}\,n!}{n-2}\quad(n\geqslant 3).$$

## 题 2-09 ｜ 习题2-4 题2（书内页 p70–71 / PDF p76–77）

题：求曲线 $x^{\frac{2}{3}}+y^{\frac{2}{3}}=a^{\frac{2}{3}}$ 在点 $\left(\dfrac{\sqrt{2}}{4}a,\ \dfrac{\sqrt{2}}{4}a\right)$ 处的切线方程和法线方程。

解：由导数的几何意义知，所求切线的斜率为 $k=y'\big|_{\left(\frac{\sqrt{2}}{4}a,\frac{\sqrt{2}}{4}a\right)}$。

在曲线方程两端分别对 $x$ 求导，得

$$\frac{2}{3}x^{-\frac{1}{3}}+\frac{2}{3}y^{-\frac{1}{3}}y'=0,$$

从而 $y'=-\dfrac{x^{-\frac{1}{3}}}{y^{-\frac{1}{3}}}$，$y'\big|_{\left(\frac{\sqrt{2}}{4}a,\frac{\sqrt{2}}{4}a\right)}=-1$。

于是所求的切线方程为

$$y-\frac{\sqrt{2}}{4}a=-1\times\left(x-\frac{\sqrt{2}}{4}a\right),$$

即 $x+y=\dfrac{\sqrt{2}}{2}a$。法线方程为

$$y-\frac{\sqrt{2}}{4}a=1\times\left(x-\frac{\sqrt{2}}{4}a\right),$$

即 $x-y=0$。

## 题 2-10 ｜ 习题2-4 题4（1）（书内页 p71–72 / PDF p77–78）

题：求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：(1) $b^2x^2+a^2y^2=a^2b^2$。

解：应用隐函数的求导方法，得

$$2xb^2+2a^2yy'=0,$$

于是

$$y'=-\frac{b^2x}{a^2y},$$

$$y''=-\frac{b^2}{a^2}\cdot\frac{y-xy'}{y^2}=-\frac{b^4}{a^2y^3},$$

其中 $y=y(x)$ 是由方程 $b^2x^2+a^2y^2=a^2b^2$ 所确定的隐函数。

## 题 2-11 ｜ 习题2-4 题7（书内页 p74 / PDF p80）

题：已知 $\begin{cases}x=\mathrm{e}^t\sin t,\\ y=\mathrm{e}^t\cos t,\end{cases}$ 求当 $t=\dfrac{\pi}{3}$ 时 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 的值。

解：$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\mathrm{e}^t\cos t-\mathrm{e}^t\sin t}{\mathrm{e}^t\sin t+\mathrm{e}^t\cos t}=\dfrac{\cos t-\sin t}{\sin t+\cos t},$

于是

$$\left.\frac{\mathrm{d}y}{\mathrm{d}x}\right|_{t=\frac{\pi}{3}}=\frac{\dfrac{1}{2}-\dfrac{\sqrt{3}}{2}}{\dfrac{\sqrt{3}}{2}+\dfrac{1}{2}}=\sqrt{3}-2.$$

## 题 2-12 ｜ 习题2-4 题9（2）（书内页 p75–76 / PDF p81–82）

题：求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：(2) $\begin{cases}x=a\cos t,\\ y=b\sin t.\end{cases}$

解：$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{b\cos t}{-a\sin t}=-\dfrac{b}{a}\cot t,$

$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\frac{-\dfrac{b}{a}(-\csc^2 t)}{-a\sin t}=-\frac{b}{a^2\sin^3 t}.$$

## 题 2-13 ｜ 习题2-5 题1（书内页 p78 / PDF p84）

题：已知 $y=x^3-x$，计算在 $x=2$ 处当 $\Delta x$ 分别等于 $1,\ 0.1,\ 0.01$ 时的 $\Delta y$ 及 $\mathrm{d}y$。

解：$\Delta y=(x+\Delta x)^3-(x+\Delta x)-x^3+x=3x(\Delta x)^2+3x^2\Delta x+(\Delta x)^3-\Delta x,$

$$\mathrm{d}y=(3x^2-1)\,\Delta x.$$

于是

$$\Delta y\big|_{\substack{x=2\\ \Delta x=1}}=6\times 1+3\times 4+1^3-1=18,\qquad \mathrm{d}y\big|_{\substack{x=2\\ \Delta x=1}}=11\times 1=11;$$

$$\Delta y\big|_{\substack{x=2\\ \Delta x=0.1}}=6\times 0.1^2+12\times 0.1+0.1^3-0.1=1.161,\qquad \mathrm{d}y\big|_{\substack{x=2\\ \Delta x=0.1}}=11\times 0.1=1.1;$$

$$\Delta y\big|_{\substack{x=2\\ \Delta x=0.01}}=6\times 0.01^2+12\times 0.01+0.01^3-0.01=0.110\,601,\qquad \mathrm{d}y\big|_{\substack{x=2\\ \Delta x=0.01}}=11\times 0.01=0.11.$$

## 题 2-14 ｜ 习题2-5 题7（书内页 p82 / PDF p88）

题：计算下列三角函数值的近似值：(1) $\cos 29^\circ$；　(2) $\tan 136^\circ$。

解：(1) 由 $\cos x\approx\cos x_0+(\cos x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=30^\circ=\dfrac{\pi}{6}$ 得

$$\cos 29^\circ=\cos\left(\frac{\pi}{6}-\frac{\pi}{180}\right)\approx\cos\frac{\pi}{6}+(-\sin x)\big|_{x=\frac{\pi}{6}}\cdot\left(-\frac{\pi}{180}\right)=\frac{\sqrt{3}}{2}+\frac{\pi}{360}\approx 0.874\ 75.$$

(2) 由 $\tan x\approx\tan x_0+(\tan x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=\dfrac{3}{4}\pi$ 得

$$\tan 136^\circ\approx\tan\frac{3}{4}\pi+\sec^2 x\big|_{x=\frac{3}{4}\pi}\cdot\frac{\pi}{180}\approx-0.965\ 09.$$

## 题 2-15 ｜ 习题2-5 题8（书内页 p82 / PDF p88）

题：计算下列反三角函数值的近似值：(1) $\arcsin 0.500\,2$；　(2) $\arccos 0.499\,5$。

解：(1) 由 $\arcsin x\approx\arcsin x_0+(\arcsin x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=0.5$ 得

$$\arcsin 0.500\,2\approx\arcsin 0.5+\left.\frac{1}{\sqrt{1-x^2}}\right|_{x=0.5}\cdot 0.000\,2\approx 30^\circ 47'.$$

(2) 由 $\arccos x\approx\arccos x_0+(\arccos x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=0.5$ 得

$$\arccos 0.499\,5\approx\arccos 0.5-\left.\frac{1}{\sqrt{1-x^2}}\right|_{x=0.5}\cdot(-0.000\,5)\approx 60^\circ 2'.$$

## 题 2-16 ｜ 总习题二 题3（书内页 p84 / PDF p90）

题：下述题中给出了四个结论，从中选出一个正确的结论：

设 $f(x)$ 在 $x=a$ 的某个邻域内有定义，则 $f(x)$ 在 $x=a$ 处可导的一个充分条件是（　）。

（A）$\lim\limits_{h\to+\infty}h\left[f\left(a\pm\dfrac{1}{h}\right)-f(a)\right]$ 存在

（B）$\lim\limits_{h\to 0}\dfrac{f(a+2h)-f(a+h)}{h}$ 存在

（C）$\lim\limits_{h\to 0}\dfrac{f(a+h)-f(a-h)}{2h}$ 存在

（D）$\lim\limits_{h\to 0}\dfrac{f(a)-f(a-h)}{h}$ 存在

解：由 $\lim\limits_{h\to+\infty}h\left[f\left(a+\dfrac{1}{h}\right)-f(a)\right]=\lim\limits_{h\to+\infty}\dfrac{f\left(a+\dfrac{1}{h}\right)-f(a)}{\dfrac{1}{h}}$ 存在，仅可知 $f'_{+}(a)$ 存在，故不能选（A）。

取 $f(x)=\begin{cases}1, & x\neq 0,\\ 0, & x=0,\end{cases}$ 显然 $\lim\limits_{h\to 0}\dfrac{f(0+2h)-f(0+h)}{h}=0$，但 $f(x)$ 在 $x=0$ 处不可导，故不能选（B）。

取 $f(x)=|x|$，显然 $\lim\limits_{h\to 0}\dfrac{f(0+h)-f(0-h)}{2h}=0$，但 $f(x)$ 在 $x=0$ 处不可导，故不能选（C）。

而 $\lim\limits_{h\to 0}\dfrac{f(a)-f(a-h)}{h}=\lim\limits_{-h\to 0}\dfrac{f(a+(-h))-f(a)}{-h}$ 存在，按导数定义知 $f'(a)$ 存在，故选择（D）。
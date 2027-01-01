# 第一章 函数与极限 · 精选（习题全解指导）

> 来源：《高等数学（第八版）习题全解指导》上册，第一章 函数与极限（书内页 3–50 / PDF 9–56）。
> 题号为原书题号；页码标注为「书内页 / PDF 页」。解答忠实转录原书官方解答。
> 分类覆盖：极限计算（重要极限、等价无穷小替换、1^∞ 型、有理化）· 无穷小比较与阶 · 连续性与间断点分类 · 数列极限（单调有界、递推数列、求极限计算）。

## 题 1-01 ｜ 习题1-5 题1(11)（书内页 p.23–24 / PDF 29–30）

题：计算下列极限：$\lim\limits_{n\to\infty}\left(1+\dfrac{1}{2}+\dfrac{1}{4}+\cdots+\dfrac{1}{2^{n}}\right)$

解：
$$\lim_{n\to\infty}\left(1+\frac{1}{2}+\frac{1}{4}+\cdots+\frac{1}{2^{n}}\right)=\lim_{n\to\infty}\frac{1-\dfrac{1}{2^{n+1}}}{1-\dfrac{1}{2}}=\lim_{n\to\infty}2\left(1-\frac{1}{2^{n+1}}\right)$$

$$=2\left(1-\lim_{n\to\infty}\frac{1}{2^{n+1}}\right)=2.$$

## 题 1-02 ｜ 习题1-5 题1(13)（书内页 p.23、25 / PDF 29、31）

题：计算下列极限：$\lim\limits_{n\to\infty}\dfrac{(n+1)(n+2)(n+3)}{5n^{3}}$

解：
$$\lim_{n\to\infty}\frac{(n+1)(n+2)(n+3)}{5n^{3}}=\lim_{n\to\infty}\frac{1}{5}\left(1+\frac{1}{n}\right)\left(1+\frac{2}{n}\right)\left(1+\frac{3}{n}\right)$$

$$=\frac{1}{5}\lim_{n\to\infty}\left(1+\frac{1}{n}\right)\lim_{n\to\infty}\left(1+\frac{2}{n}\right)\lim_{n\to\infty}\left(1+\frac{3}{n}\right)=\frac{1}{5}.$$

## 题 1-03 ｜ 习题1-6 题1(3)（书内页 p.27–28 / PDF 33–34）

题：计算下列极限：$\lim\limits_{x\to 0}\dfrac{\sin 2x}{\sin 5x}$

解：
$$\lim_{x\to 0}\frac{\sin 2x}{\sin 5x}=\lim_{x\to 0}\left(\frac{\sin 2x}{2x}\cdot\frac{5x}{\sin 5x}\cdot\frac{2}{5}\right)=\frac{2}{5}\lim_{x\to 0}\frac{\sin 2x}{2x}\cdot\lim_{x\to 0}\frac{5x}{\sin 5x}=\frac{2}{5}.$$

## 题 1-04 ｜ 习题1-6 题2(4)（书内页 p.28 / PDF 34）

题：计算下列极限：$\lim\limits_{x\to\infty}\left(1-\dfrac{1}{x}\right)^{kx}$（$k$ 为正整数）

解：
$$\lim_{x\to\infty}\left(1-\frac{1}{x}\right)^{kx}=\lim_{x\to\infty}\left[1+\frac{1}{(-x)}\right]^{(-x)(-k)}=\mathrm{e}^{-k}.$$

## 题 1-05 ｜ 习题1-6 题5（书内页 p.29–30 / PDF 35–36）

题：设数列 $\{x_{n}\}$ 满足：$x_{1}=\sqrt{2}$，$x_{n+1}=\sqrt{2+x_{n}}\ (n\in\mathbf{N}_{+})$。证明 $\lim\limits_{n\to\infty}x_{n}$ 存在，并求此极限。

解：先证数列 $\{x_{n}\}$ 有界：

$n=1$ 时，$x_{1}=\sqrt{2}<2$；假定 $n=k$ 时，$x_{k}<2$，当 $n=k+1$ 时，$x_{k+1}=\sqrt{2+x_{k}}<\sqrt{2+2}=2$，故 $x_{n}<2\ (n\in\mathbf{N}_{+})$。

再证数列 $\{x_{n}\}$ 单调增加：

因
$$x_{n+1}-x_{n}=\sqrt{2+x_{n}}-x_{n}=\frac{2+x_{n}-x_{n}^{2}}{\sqrt{2+x_{n}}+x_{n}}=\frac{(2-x_{n})(x_{n}+1)}{\sqrt{2+x_{n}}+x_{n}},$$

由 $0<x_{n}<2$，得 $x_{n+1}-x_{n}>0$，即 $x_{n+1}>x_{n}\ (n\in\mathbf{N}_{+})$。

由单调有界准则，即知 $\lim\limits_{n\to\infty}x_{n}$ 存在。

记 $\lim\limits_{n\to\infty}x_{n}=a$，由 $x_{n+1}=\sqrt{2+x_{n}}$，得 $x_{n+1}^{2}=2+x_{n}$。两端同时取极限得
$$a^{2}=2+a\Rightarrow a^{2}-a-2=0\Rightarrow a_{1}=2,\ a_{2}=-1\ (\text{舍去}).$$

即 $\lim\limits_{n\to\infty}x_{n}=2$。

注：本题的求解过程分成两步，第一步是证明数列 $\{x_{n}\}$ 单调有界，从而保证数列的极限存在；第二步是在递推公式两端同时取极限，得出一个含有极限值 $a$ 的方程，再通过解方程求得极限值 $a$。注意：只有在证明数列极限存在的前提下，才能采用第二步的方法求得极限值。否则，直接利用第二步，有时会导致错误的结果。

## 题 1-06 ｜ 习题1-6 题6（书内页 p.30 / PDF 36）

题：设数列 $\{x_{n}\}$ 满足：$x_{1}\in(0,\pi)$，$x_{n+1}=\sin x_{n}\ (n\in\mathbf{N}_{+})$。证明 $\lim\limits_{n\to\infty}x_{n}$ 存在，并求此极限。

解：先用数学归纳法证明 $\{x_{n}\}$ 单调减少且有下界。

由 $0<x_{1}<\pi$，得 $0<x_{2}=\sin x_{1}<x_{1}<\pi$。设 $0<x_{n}<\pi$，则 $0<x_{n+1}=\sin x_{n}<x_{n}<\pi$。所以 $\{x_{n}\}$ 单调减少且有下界，故 $\lim\limits_{n\to\infty}x_{n}$ 存在。

记 $a=\lim\limits_{n\to\infty}x_{n}$，由 $x_{n+1}=\sin x_{n}$ 两端取极限得 $a=\sin a$，所以 $a=0$，即 $\lim\limits_{n\to\infty}x_{n}=0$。

## 题 1-07 ｜ 习题1-7 题1（书内页 p.30 / PDF 36）

题：当 $x\to 0$ 时，$2x-x^{2}$ 与 $x^{2}-x^{3}$ 相比，哪一个是高阶无穷小？

解：因为 $\lim\limits_{x\to 0}(2x-x^{2})=0$，$\lim\limits_{x\to 0}(x^{2}-x^{3})=0$，
$$\lim_{x\to 0}\frac{x^{2}-x^{3}}{2x-x^{2}}=\lim_{x\to 0}\frac{x-x^{2}}{2-x}=0,$$

所以当 $x\to 0$ 时，$x^{2}-x^{3}$ 是比 $2x-x^{2}$ 高阶的无穷小。

## 题 1-08 ｜ 习题1-7 题2（书内页 p.30 / PDF 36）

题：当 $x\to 0$ 时，$(1-\cos x)^{2}$ 与 $\sin^{2}x$ 相比，哪一个是高阶无穷小？

解：因为 $\lim\limits_{x\to 0}(1-\cos x)^{2}=0$，$\lim\limits_{x\to 0}\sin^{2}x=0$，
$$\lim_{x\to 0}\frac{(1-\cos x)^{2}}{\sin^{2}x}=\lim_{x\to 0}\frac{\left(\dfrac{1}{2}x^{2}\right)^{2}}{x^{2}}=0,$$

所以当 $x\to 0$ 时，$(1-\cos x)^{2}$ 是比 $\sin^{2}x$ 高阶的无穷小。

## 题 1-09 ｜ 习题1-7 题3（书内页 p.30 / PDF 36）

题：当 $x\to 1$ 时，无穷小 $1-x$ 和 (1) $1-x^{3}$，(2) $\dfrac{1}{2}(1-x^{2})$ 是否同阶，是否等价？

解：
(1) $\dfrac{1-x}{1-x^{3}}=\dfrac{1-x}{(1-x)(1+x+x^{2})}=\dfrac{1}{1+x+x^{2}}\to\dfrac{1}{3}\ (x\to 1)$，同阶，不等价。

(2) $\dfrac{1-x}{\dfrac{1}{2}(1-x^{2})}=\dfrac{1-x}{\dfrac{1}{2}(1-x)(1+x)}=\dfrac{2}{1+x}\to 1\ (x\to 1)$，同阶，等价。

## 题 1-10 ｜ 习题1-7 题5(3)（书内页 p.31 / PDF 37）

题：利用等价无穷小的性质，求下列极限：$\lim\limits_{x\to 0}\dfrac{\tan x-\sin x}{\sin^{3}x}$

解：
$$\lim_{x\to 0}\frac{\tan x-\sin x}{\sin^{3}x}=\lim_{x\to 0}\frac{\sec x-1}{\sin^{2}x}=\lim_{x\to 0}\frac{\dfrac{x^{2}}{2}}{x^{2}}=\frac{1}{2}.$$

注：在作等价无穷小的替换求极限时，可以对分子或分母中的一个或若干个因子作替换，但不能对分子或分母中的某个加项作替换。例如本题中若将分子中的 $\tan x$、$\sin x$ 均换成 $x$，那么分子成为 $0$，得出极限为 $0$，这就导致错误的结果。

## 题 1-11 ｜ 习题1-8 题3(1)（书内页 p.33–34 / PDF 39–40）

题：下列函数在指出的点处间断，说明这些间断点属于哪一类。如果是可去间断点，那么补充或改变函数的定义使它连续：$y=\dfrac{x^{2}-1}{x^{2}-3x+2}$，$x=1$，$x=2$。

解：对 $x=1$，因为 $f(1)$ 无定义，但
$$\lim_{x\to 1}\frac{x^{2}-1}{x^{2}-3x+2}=\lim_{x\to 1}\frac{(x-1)(x+1)}{(x-2)(x-1)}=\lim_{x\to 1}\frac{x+1}{x-2}=-2,$$

所以 $x=1$ 为第一类间断点（可去间断点），重新定义函数：
$$f_{1}(x)=\begin{cases}\dfrac{x^{2}-1}{x^{2}-3x+2}, & x\neq 1,2,\\[2mm] -2, & x=1,\end{cases}$$

则 $f_{1}(x)$ 在 $x=1$ 处连续。

因为 $\lim\limits_{x\to 2}f(x)=\infty$，所以 $x=2$ 为第二类间断点（无穷间断点）。

## 题 1-12 ｜ 习题1-8 题3(4)（书内页 p.34 / PDF 40）

题：下列函数在指出的点处间断，说明这些间断点属于哪一类：$y=\begin{cases}x-1, & x\leqslant 1,\\ 3-x, & x>1,\end{cases}$，$x=1$。

解：对 $x=1$，因为 $\lim\limits_{x\to 1^{+}}f(x)=\lim\limits_{x\to 1^{+}}(3-x)=2$，$\lim\limits_{x\to 1^{-}}f(x)=\lim\limits_{x\to 1^{-}}(x-1)=0$，即左、右极限存在，但不相等，所以 $x=1$ 为第一类间断点（跳跃间断点）。

注：在讨论分段函数的连续性时，在函数的分段点处，必须分别考虑函数的左连续性和右连续性，只有函数在该点既左连续，又右连续，才能得出函数在该点连续。

## 题 1-13 ｜ 习题1-9 题6（书内页 p.40 / PDF 46）

题：设函数 $f(x)=\begin{cases}\mathrm{e}^{x}, & x<0,\\ a+x, & x\geqslant 0.\end{cases}$ 应当怎样选择数 $a$，才能使得 $f(x)$ 成为在 $(-\infty,+\infty)$ 内的连续函数？

解：由初等函数的连续性，$f(x)$ 在 $(-\infty,0)$ 及 $(0,+\infty)$ 内连续，所以要使 $f(x)$ 在 $(-\infty,+\infty)$ 内连续，只要选择数 $a$，使 $f(x)$ 在 $x=0$ 处连续即可。

在 $x=0$ 处，$\lim\limits_{x\to 0^{-}}f(x)=\lim\limits_{x\to 0^{-}}\mathrm{e}^{x}=1$，$\lim\limits_{x\to 0^{+}}f(x)=\lim\limits_{x\to 0^{+}}(a+x)=a$，$f(0)=a$，取 $a=1$，即有
$$\lim_{x\to 0^{-}}f(x)=\lim_{x\to 0^{+}}f(x)=f(0),$$

即 $f(x)$ 在 $x=0$ 处连续。于是，选择 $a=1$，$f(x)$ 就成为在 $(-\infty,+\infty)$ 内的连续函数。

## 题 1-14 ｜ 总习题一 题3(1)（书内页 p.43 / PDF 49）

题：设 $f(x)=2^{x}+3^{x}-2$，则当 $x\to 0$ 时，有（　）。
(A) $f(x)$ 与 $x$ 是等价无穷小　(B) $f(x)$ 与 $x$ 同阶但非等价无穷小　(C) $f(x)$ 是比 $x$ 高阶的无穷小　(D) $f(x)$ 是比 $x$ 低阶的无穷小

解：因为
$$\lim_{x\to 0}\frac{f(x)}{x}=\lim_{x\to 0}\frac{2^{x}+3^{x}-2}{x}=\lim_{x\to 0}\frac{2^{x}-1}{x}+\lim_{x\to 0}\frac{3^{x}-1}{x}=\ln 2+\ln 3=\ln 6\neq 1,$$

所以当 $x\to 0$ 时，$f(x)$ 与 $x$ 同阶但非等价无穷小，应选 (B)。

## 题 1-15 ｜ 总习题一 题3(2)（书内页 p.43 / PDF 49）

题：设 $f(x)=\dfrac{\mathrm{e}^{\frac{1}{x}}-1}{\mathrm{e}^{\frac{1}{x}}+1}$，则 $x=0$ 是 $f(x)$ 的（　）。
(A) 可去间断点　(B) 跳跃间断点　(C) 第二类间断点　(D) 连续点

解：$f(0^{-})=\lim\limits_{x\to 0^{-}}f(x)=-1$，$f(0^{+})=\lim\limits_{x\to 0^{+}}f(x)=1$。因为 $f(0^{+})$、$f(0^{-})$ 均存在，但 $f(0^{+})\neq f(0^{-})$，所以 $x=0$ 是 $f(x)$ 的跳跃间断点，应选 (B)。

## 题 1-16 ｜ 总习题一 题9(2)（书内页 p.46 / PDF 52）

题：求下列极限：$\lim\limits_{x\to+\infty}x\left(\sqrt{x^{2}+1}-x\right)$

解：
$$\lim_{x\to+\infty}x\left(\sqrt{x^{2}+1}-x\right)=\lim_{x\to+\infty}\frac{x\left(\sqrt{x^{2}+1}-x\right)\left(\sqrt{x^{2}+1}+x\right)}{\sqrt{x^{2}+1}+x}=\lim_{x\to+\infty}\frac{x}{\sqrt{x^{2}+1}+x}=\lim_{x\to+\infty}\frac{1}{\sqrt{1+\dfrac{1}{x^{2}}}+1}=\frac{1}{2}.$$
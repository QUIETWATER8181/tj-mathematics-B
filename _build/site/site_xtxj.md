# 习题选解转录

## 页面：洛必达法则（info/1059/1197.htm）

### 习题1（用洛必达法则求下列极限：(4)(5)(6)）
题：用洛必达法则求下列极限：
(4) $$\lim_{x\to1^+}\ln x\cdot\ln(x-1)$$
(5) $$\lim_{x\to1^-}(1-x)^{\cos\frac{\pi x}{2}}$$
(6) $$\lim_{x\to0^+}\left[\frac{a_1^{x}+a_2^{2x}+\cdots+a_n^{nx}}{n}\right]^{\frac{2}{\sin x}}$$，其中 $a_i\ (i=1,2,\cdots,n)$ 为正常数，$n\ge2$。

解：
(4) 原式 $$=\lim_{x\to1^+}\frac{\ln(x-1)}{\frac{1}{\ln x}}=\lim_{x\to1^+}\frac{\frac{1}{x-1}}{-\frac{1}{x\ln^2 x}}=-\lim_{x\to1^+}\frac{x\ln^2 x}{x-1}=-\lim_{x\to1^+}\frac{\ln^2 x}{x-1}=-\lim_{x\to1^+}\frac{2\ln x}{x}=0.$$
或：原式 $$=\lim_{x\to1^+}\ln(1+(x-1))\cdot\ln(x-1)\xrightarrow{\ \ln(1+(x-1))\sim x-1\ }\lim_{x\to1^+}(x-1)\ln(x-1)=\lim_{x\to1^+}\frac{\ln(x-1)}{\frac{1}{x-1}}=\lim_{x\to1^+}\frac{\frac{1}{x-1}}{-\frac{1}{(x-1)^2}}=-\lim_{x\to1^+}(x-1)=0.$$

(5) 这是 $0^0$ 型极限，令 $y=(1-x)^{\cos\frac{\pi x}{2}}$，则 $\ln y=\cos\frac{\pi x}{2}\ln(1-x)$。
$$\lim_{x\to1^-}\ln y=\lim_{x\to1^-}\cos\frac{\pi x}{2}\cdot\ln(1-x)=0,$$
故 原式 $$=\lim_{x\to1^-}e^{\ln y}=e^0=1.$$

(6) 是 $1^\infty$ 型的极限。令 $y=\left[\frac{a_1^{x}+\cdots+a_n^{nx}}{n}\right]^{\frac{2}{\sin x}}$，
$$\lim_{x\to0^+}\ln y=2\lim_{x\to0^+}\frac{\ln\left[1+\frac{a_1^{x}+\cdots+a_n^{nx}-n}{n}\right]}{\sin x}\xrightarrow{\ \sin x\sim x\ }2\lim_{x\to0^+}\frac{\ln\left[1+\frac{a_1^{x}+\cdots+a_n^{nx}-n}{n}\right]}{x}$$
$$=2\lim_{x\to0^+}\frac{\frac{a_1^{x}\ln a_1+2a_2^{2x}\ln a_2+\cdots+na_n^{nx}\ln a_n}{n}}{1}=2\cdot\frac{\ln a_1+2\ln a_2+\cdots+n\ln a_n}{n}=\frac{2}{n}\ln(a_1a_2^2\cdots a_n^n).$$
故 原式 $$=\lim_{x\to0^+}e^{\ln y}=e^{\frac{2}{n}\ln(a_1a_2^2\cdots a_n^n)}=(a_1a_2^2\cdots a_n^n)^{\frac{2}{n}}.$$

### 习题3（分段函数连续）
题：设 $$f(x)=\begin{cases}\dfrac{pa^{x}+qa^{b}}{x-b}, & x\neq b\\ a^{b}\ln a, & x=b\end{cases}\quad(a>0,\ a\neq1)$$，试确定常数 $p$ 与 $q$，使 $f(x)$ 在 $x=b$ 处连续。

解：$f(x)$ 在 $x=b$ 处连续，则 $\lim\limits_{x\to b}f(x)=f(b)$，即 $\lim\limits_{x\to b}\dfrac{pa^{x}+qa^{b}}{x-b}=a^{b}\ln a$，则
$$\lim_{x\to b}(pa^{x}+qa^{b})=\lim_{x\to b}\frac{pa^{x}+qa^{b}}{x-b}\cdot(x-b)=a^{b}\ln a\cdot0=0,$$
而 $\lim\limits_{x\to b}(pa^{x}+qa^{b})=pa^{b}+qa^{b}=(p+q)a^{b}$，所以 $(p+q)a^{b}=0$，$p+q=0$。
将 $q=-p$ 代入 $\lim\limits_{x\to b}\dfrac{pa^{x}-pa^{b}}{x-b}=a^{b}\ln a$ 得 $\lim\limits_{x\to b}\dfrac{pa^{x}-pa^{b}}{x-b}=a^{b}\ln a$，而由洛必达法则则可求得 $\lim\limits_{x\to b}\dfrac{pa^{x}+qa^{b}}{x-b}=pa^{b}\ln a$，所以 $pa^{b}\ln a=a^{b}\ln a$，则 $p=1,\ q=-1$。

### 习题4（二阶导数证明极限）
题：设函数 $f(x)$ 在点 $x_0$ 处有二阶连续导数，证明：
$$\lim_{h\to0}\frac{f(x_0+h)+f(x_0-h)-2f(x_0)}{h^2}=f''(x_0).$$

解（证）：$$\lim_{h\to0}\frac{f(x_0+h)+f(x_0-h)-2f(x_0)}{h^2}\xrightarrow{\text{用洛必达法则}}\lim_{h\to0}\frac{f'(x_0+h)-f'(x_0-h)}{2h}\xrightarrow{\text{再用洛必达法则}}\frac{1}{2}\lim_{h\to0}\left[f''(x_0+h)+f''(x_0-h)\right]=f''(x_0).$$
注：题设中 $f(x)$ 在点 $x_0$ 处有二阶连续导数的条件，故有 $\lim\limits_{h\to0}f''(x_0+h)=f''(x_0)$ 和 $\lim\limits_{h\to0}f''(x_0-h)=f''(x_0)$。

### 习题5（证明极限=2）
题：设 $\lim\limits_{x\to0}\dfrac{f(x)}{x}=0$，$f''(0)=4$，证明：$\lim\limits_{x\to0}\dfrac{f(x)}{x^2}=2$。

解（注）：由于 $f(x)$ 在 $x=0$ 处有二阶导数，故 $f(x)$ 及 $f'(x)$ 在 $x=0$ 处连续、可导，所以 $f(0)=\lim\limits_{x\to0}f(x)=\lim\limits_{x\to0}\dfrac{f(x)}{x}\cdot x=0$，从而 $f'(0)=\lim\limits_{x\to0}\dfrac{f(x)-f(0)}{x}=\lim\limits_{x\to0}\dfrac{f(x)}{x}=0$。
用洛必达法则：$\lim\limits_{x\to0}\dfrac{f(x)}{x^2}=\dfrac{1}{2}\lim\limits_{x\to0}\dfrac{f'(x)}{x}=\dfrac{1}{2}\lim\limits_{x\to0}\dfrac{f'(x)-f'(0)}{x}=\dfrac{1}{2}f''(0)=2$。
注：如果 $f(x)$ 在 $x=0$ 的任意空心邻域内有二阶导数不存在的点，则极限 $\lim\limits_{x\to0}\frac{(f'(x))'}{(x^2)'}=\lim\limits_{x\to0}f''(x)$ 就不存在，因而求极限 $\lim\limits_{x\to0}\frac{f'(x)}{x}$ 时就不能用洛必达法则；如果 $f(x)$ 在 $x=0$ 的某个邻域内处处都有二阶导数，但在 $x=0$ 处 $f''(x)$ 不连续（即 $\lim\limits_{x\to0}f''(x)$ 不存在，或者 $\lim\limits_{x\to0}f''(x)$ 存在但 $\lim\limits_{x\to0}f''(x)\neq f''(0)$），因而也无法用洛必达法则证明极限 $\lim\limits_{x\to0}\frac{f'(x)}{2x}=2$。由于此题条件仅是 $f''(0)=4$，即 $f(x)$ 在 $x=0$ 处有二阶导数，结合以上分析可知：求极限 $\lim\limits_{x\to0}\frac{f'(x)}{x^2}$ 时不能用洛必达法则。
以下函数可用来说明 $\lim\limits_{x\to0}f''(x)$ 不存在，极限 $\lim\limits_{x\to0}\frac{f'(x)}{x}$ 不能用洛必达法则：
$$f(x)=\begin{cases}2x^2+x^4\sin\frac{1}{x}, & x\neq0\\ 0, & x=0.\end{cases}$$

### 思考题（连续性的讨论）
题：讨论 $$f(x)=\begin{cases}\left[\dfrac{(1+x)^{\frac{1}{x}}}{e}\right]^{\frac{1}{x}}, & x>0\\ e^{-\frac{1}{2}}, & x\le0\end{cases}$$ 在点 $x=0$ 处的连续性。

解：$f(0)=e^{-\frac{1}{2}}$，$\lim\limits_{x\to0}f(x)=\lim\limits_{x\to0^+}f(x)=\lim\limits_{x\to0^+}e^{\frac{1}{x}\ln\frac{(1+x)^{1/x}}{e}}$，
其中 $$\lim_{x\to0^+}\ln\frac{(1+x)^{\frac1x}}{e}=\lim_{x\to0^+}\frac{\ln(1+x)^{\frac1x}-1}{x}=\lim_{x\to0^+}\frac{\ln(1+x)-x}{x^2}=\lim_{x\to0^+}\frac{\frac{1}{1+x}-1}{2x}=\lim_{x\to0^+}\frac{-1}{2(1+x)}=-\frac12.$$
故 $\lim\limits_{x\to0^+}f(x)=e^{-\frac{1}{2}}$，且 $\lim\limits_{x\to0^+}f(x)=\lim\limits_{x\to0^-}f(x)=f(0)=e^{-\frac{1}{2}}$。
所以 $f(x)$ 在 $x=0$ 处连续。
## 页面：微分中值定理（info/1059/1198.htm）

（页眉：第三章 微分中值定理与导数的应用 习题选解（习题册 P45-58） 微分中值定理）

### 习题3（二阶导数为零）
题：若函数 $f(x)$ 在 $(a,b)$ 内具有二阶导数，且 $f(x_1)=f(x_2)=f(x_3)$，其中 $a<x_1<x_2<x_3<b$，证明：在 $(x_1,x_3)$ 内至少有一点 $\xi$，使得 $f''(\xi)=0$。

解：函数 $f(x)$ 在区间 $[x_1,x_2]$ 和 $[x_2,x_3]$ 上均满足罗尔定理的条件，故存在 $\xi_1\in(x_1,x_2)$ 和 $\xi_2\in(x_2,x_3)$，分别使得 $f'(\xi_1)=0$ 和 $f'(\xi_2)=0$。导函数 $f'(x)$ 在区间 $[\xi_1,\xi_2]$ 上也满足罗尔定理的条件，故存在 $\xi\in(\xi_1,\xi_2)\subset(x_1,x_3)$，使得 $f''(\xi)=0$。

### 习题4（对数不等式）
题：设 $a>b>0$，证明：$\dfrac{a-b}{a}<\ln\dfrac{a}{b}<\dfrac{a-b}{b}$。

解：设函数 $f(x)=\ln x$，则 $f(x)$ 在 $[b,a]$ 上连续，在 $(b,a)$ 内可导，则存在 $\xi\in(b,a)$，使得
$$f'(\xi)=\frac{f(a)-f(b)}{a-b}，\text{即}\ \frac{1}{\xi}=\frac{\ln a-\ln b}{a-b}.$$
由于 $b<\xi<a$，故 $\dfrac{1}{a}<\dfrac{1}{\xi}<\dfrac{1}{b}$，代入上式可得
$$\frac{1}{a}<\frac{\ln a-\ln b}{a-b}<\frac{1}{b}，\text{即}\ \frac{a-b}{a}<\ln\frac{a}{b}<\frac{a-b}{b}.$$

### 习题5（唯一正根）
题：证明方程 $x^5+x-1=0$ 只有一个正根。

解：先证明方程有正根。设函数 $f(x)=x^5+x-1$，$f(0)=-1$，$f(1)=1$，由零点定理知，故存在 $x_0\in(0,1)$，使得 $f(x_0)=0$。
再用反证法证明方程只有一个根。假设有 $x_1$ 和 $x_2$，并且 $x_1<x_2$，使得 $f(x_1)=0$，$f(x_2)=0$。由于 $f'(x)$ 在区间 $[x_1,x_2]$ 上满足罗尔定理的条件，故存在 $\xi\in(x_1,x_2)$，使得 $f'(\xi)=0$，即 $5\xi^4+1=0$，这与 $f'(x)=5x^4+1\ge0$ 矛盾。故方程 $x^5+x-1=0$ 只有一个正根。
注：此题在证明方程的根的唯一性时，应当学会利用微分中值定理证明根的唯一性。当学过了利用导数符号判别函数单调性的内容后，也可以用函数单调性判断根的唯一性。

### 习题8（存在 ξ 使 f+ξf'=0）
题：设 $f(x)$ 在 $[0,a]$ 上连续，在 $(0,a)$ 内可导，$f(a)=0$，证明：存在 $\xi\in(0,a)$ 使 $f(\xi)+\xi f'(\xi)=0$。

解：取 $F(x)=xf(x)$，$F(x)$ 在 $[0,a]$ 上连续，在 $(0,a)$ 内可导，且 $F(0)=F(a)=0$，由罗尔定理知在 $(0,a)$ 内至少存在一点 $\xi$，使 $F'(\xi)=0$，即
$$\big[xf(x)\big]\Big|_{x=\xi}=\big[f(x)+xf'(x)\big]\Big|_{x=\xi}=f(\xi)+\xi f'(\xi)=0.$$

### 习题7（行列式形式中值定理）
题：设 $f(x)$、$g(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，证明在 $(a,b)$ 内有一点 $\xi$，使
$$\begin{vmatrix}f(a)&f(b)\\ g(a)&g(b)\end{vmatrix}=(b-a)\begin{vmatrix}f(a)&f'(\xi)\\ g(a)&g'(\xi)\end{vmatrix}.$$

解：取 $F(x)=\begin{vmatrix}f(a)&f(x)\\ g(a)&g(x)\end{vmatrix}=f(a)g(x)-g(a)f(x)$。$F(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，由拉格朗日中值定理知，在 $(a,b)$ 内至少存在一点 $\xi$，使 $F(b)-F(a)=F'(\xi)(b-a)$。又
$$F(a)=\begin{vmatrix}f(a)&f(a)\\ g(a)&g(a)\end{vmatrix}=0，\quad F(b)=\begin{vmatrix}f(a)&f(b)\\ g(a)&g(b)\end{vmatrix}，$$
而 $F'(x)=f(a)g'(x)-g(a)f'(x)=\begin{vmatrix}f(a)&f'(x)\\ g(a)&g'(x)\end{vmatrix}$，因此
$$\begin{vmatrix}f(a)&f(b)\\ g(a)&g(b)\end{vmatrix}=(b-a)\begin{vmatrix}f(a)&f'(\xi)\\ g(a)&g'(\xi)\end{vmatrix}.$$
注：记号 $\begin{vmatrix}a_1&a_2\\ b_1&b_2\end{vmatrix}$ 表示二阶行列式，其定义为 $\begin{vmatrix}a_1&a_2\\ b_1&b_2\end{vmatrix}=a_1b_2-a_2b_1$。

### 习题8-2（柯西中值定理 n 阶）
题：设函数 $y=f(x)$ 在 $x=0$ 的某邻域内具有 $n$ 阶导数，且 $f(0)=f'(0)=\cdots=f^{(n-1)}(0)=0$，试用柯西中值定理证明：$\dfrac{f(x)}{x^n}=\dfrac{f^{(n)}(\theta x)}{n!}\ (0<\theta<1)$。

解：这里设函数 $g(x)=x^n$，则 $f(x)$、$g(x)$ 在 $[0,x]$（或 $[x,0]$）上满足柯西中值定理的条件，则存在 $\xi_1\in(0,x)$（或 $\xi_1\in(x,0)$），使得 $\dfrac{f(x)}{x^n}=\dfrac{f(x)-f(0)}{x^n-0}=\dfrac{f'(\xi_1)}{n\xi_1^{n-1}}$。
对此式在区间 $[0,\xi_1]$（或 $[\xi_1,0]$）上继续使用柯西中值定理，即存在 $\xi_2\in(0,\xi_1)$（或 $\xi_2\in(\xi_1,0)$），使得 $\dfrac{f'(\xi_1)}{n\xi_1^{n-1}}=\dfrac{f'(\xi_1)-0}{n\xi_1^{n-1}-0}=\dfrac{f''(\xi_2)}{n(n-1)\xi_2^{n-2}}$。
依次类推，必存在 $\xi_n\in(0,\xi_{n-1})\subset(0,x)$（或 $\xi_n\in(\xi_{n-1},0)\subset(x,0)$），使得
$$\frac{f(x)}{x^n}=\frac{f'(\xi_1)}{n\xi_1^{n-1}}=\frac{f''(\xi_2)}{n(n-1)\xi_2^{n-2}}=\cdots=\frac{f^{(n)}(\xi_n)}{n!}，\text{即}\ \frac{f(x)}{x^n}=\frac{f^{(n)}(\theta x)}{n!}\ (0<\theta<1).$$

### 习题9（两个中值）
题：设 $f(x)$ 在 $[a,b]$ 上连续（$a>0$），在 $(a,b)$ 内可导，且 $f'(x)\neq0$，求证：存在 $\xi$、$\eta\in(a,b)$，使 $f'(\xi)=\dfrac{a+b}{2\eta}f'(\eta)$。

解：设 $g(x)=x^2$，$f(x)$、$g(x)$ 在 $[a,b]$ 上连续（$a>0$），在 $(a,b)$ 内可导，由柯西中值定理，存在 $\eta\in(a,b)$，使得
$$\frac{f'(\eta)}{2\eta}=\frac{f(b)-f(a)}{b^2-a^2}.$$
由拉格朗日中值定理，存在 $\xi\in(a,b)$，使得
$$f'(\xi)=\frac{f(b)-f(a)}{b-a}.$$
所以 $\dfrac{f'(\eta)}{2\eta}=\dfrac{f(b)-f(a)}{(b-a)(b+a)}=\dfrac{f'(\xi)}{a+b}$，即 $f'(\xi)=\dfrac{a+b}{2\eta}f'(\eta)$。

### 思考题（ξ 是否连续函数）
题：拉格朗日微分中值定理 $\dfrac{f(x)-f(a)}{x-a}=f'(\xi)$ 中，$\xi$ 必定是 $x$ 的连续函数吗？

解：拉格朗日微分中值定理 $\dfrac{f(x)-f(a)}{x-a}=f'(\xi)$ 中的 $\xi$ 不具有唯一性，故而一般 $\xi$ 不是 $x$ 的单值函数，所以也不是 $x$ 的连续函数。
例如 $f(x)=\sin x\ (x\in(0,+\infty))$，取 $x=2\pi$，则必有 $\xi=\dfrac{\pi}{2}$ 和 $\xi=\dfrac{5\pi}{2}$ 都满足 $\dfrac{f(2\pi)-f(0)}{2\pi}=f'(\xi)$，说明对于 $x>0$，定理中的 $\xi$ 不是 $x$ 的单值函数。
## 页面：函数单调性、曲线凹凸性（info/1059/1199.htm）

### 习题2（证明不等式）
题：证明下列不等式：
(1) 当 $x>4$ 时，$2^x>x^2$；
(2) $x-\dfrac{1}{6}x^3<\sin x\ (x>0)$；
(3) 设 $a>0$，$b>0$，$0<c<1$，证明 $(a+b)^c\ge2^{c-1}(a^c+b^c)$。（提示：利用函数 $f(x)=x^c$ 图形的凹凸性）

解：
(1) 证：设 $f(x)=x\ln2-2\ln x\ (x>0)$，$f'(x)=\ln2-\dfrac{2}{x}$。当 $x\ge4$ 时，$x\ln2-2\ge4\ln2-2=2(\ln4-1)>0$，故而 $f'(x)\ge0$，所以 $f(x)$ 在 $[4,+\infty)$ 上单调增加，从而 $f(x)>f(4)=0$，$x\ln2>2\ln x$，即有 $2^x>x^2$。
或：设 $f(x)=2^x-x^2$，$f'(x)=2^x\ln2-2x$，$f''(x)=2^x(\ln2)^2-2$。当 $x\ge4$ 时，$f''(x)\ge f''(4)=2^4(\ln2)^2-2\ge0$，$f'(x)$ 在 $[4,+\infty)$ 上单调增加；从而 $f'(x)>f'(4)=2^4\ln2-8>0$，所以 $f(x)$ 在 $[4,+\infty)$ 上单调增加，从而 $f(x)>f(4)=2^4-4^2=0$，即有 $2^x>x^2$。

(2) 设 $f(x)=\sin x-x+\dfrac{1}{6}x^3$，$f'(x)=\cos x-1+\dfrac{1}{2}x^2=-2\sin^2\dfrac{x}{2}+\dfrac{1}{2}x^2$。当 $x>0$ 时，$\dfrac{x^2}{2}>\sin^2\dfrac{x}{2}$，故而 $f'(x)>0$，所以 $f(x)$ 在 $[0,+\infty)$ 上单调增加，从而 $f(x)>f(0)=0$，即有 $x-\dfrac{1}{6}x^3<\sin x$。
或：设 $f(x)=\sin x-x+\dfrac{1}{6}x^3$，$f'(x)=\cos x-1+\dfrac{1}{2}x^2$，$f''(x)=-\sin x+x>0$。当 $x>0$ 时，$f''(x)>0$，$f'(x)$ 在 $[0,+\infty)$ 上单调增加，$f'(x)\ge f'(0)=0$；所以 $f(x)$ 在 $[0,+\infty)$ 上单调增加，故当 $x>0$ 时，$f(x)>f(0)=0$，即有 $x-\dfrac{1}{6}x^3<\sin x$。

(3) 设 $f(x)=x^c$，$f'(x)=cx^{c-1}$，$f''(x)=c(c-1)x^{c-2}$。当 $x>0$ 时，$f''(x)<0$，故曲线 $y=x^c$ 在 $[0,+\infty)$ 上是上凸的，则对 $a>0,b>0$，有
$$\frac{1}{2}[f(a)+f(b)]\le f\left(\frac{a+b}{2}\right)，\text{即}\ \frac{1}{2}[a^c+b^c]\le\left(\frac{a+b}{2}\right)^c，$$
即有 $(a+b)^c\ge2^{c-1}(a^c+b^c)$。

### 习题3（F(x)=f(x)/x 单调）
题：设函数 $f(x)$ 二阶可微，且 $f''(x)>0$，$f(0)=0$，证明：函数 $F(x)=\begin{cases}\dfrac{f(x)}{x}, & x\neq0\\ f'(0), & x=0\end{cases}$ 是连续的单调增加函数。

解（证法一）：$x=0$ 时，$F(x)=\dfrac{f(x)}{x}$ 是连续的；由于
$$\lim_{x\to0}F(x)=\lim_{x\to0}\frac{f(x)}{x}=\lim_{x\to0}\frac{f(x)-f(0)}{x-0}=f'(0)=F(0)，$$
故 $F(x)$ 在 $x=0$ 处连续，从而 $F(x)$ 是连续函数。
$x\neq0$ 时，由拉格朗日中值定理，在 $x$ 和 $0$ 之间存在 $\xi$，使得
$$f(x)-f(0)=f'(\xi)(x-0)，\text{即}\ f(x)=xf'(\xi)。$$
故 $F'(x)=\dfrac{xf'(x)-f(x)}{x^2}=\dfrac{xf'(x)-xf'(\xi)}{x^2}=\dfrac{f'(x)-f'(\xi)}{x}$。
因为 $f''(x)>0$，$f'(x)$ 单调增加，所以
$x>0$，$\xi<x$，$f'(x)>f'(\xi)$，$F'(x)>0$，$F(x)$ 在 $(-\infty,0]$ 上单调增加；
$x<0$，$\xi>x$，$f'(x)<f'(\xi)$，$F'(x)>0$，$F(x)$ 在 $[0,+\infty)$ 上单调增加。从而 $F(x)$ 在 $(-\infty,+\infty)$ 上单调增加。
（证法二）：$x\neq0$ 时，$F'(x)=\dfrac{xf'(x)-f(x)}{x^2}$。设 $g(x)=xf'(x)-f(x)$，$g'(x)=xf''(x)$。当 $x<0$ 时，$g'(x)<0$，$g(x)>g(0)=0$；当 $x>0$ 时，$g'(x)>0$，$g(x)>g(0)=0$。所以，当 $x\neq0$ 时，$g(x)>0$，从而 $F'(x)>0$，$F(x)$ 在 $(-\infty,+\infty)$ 上单调增加。

### 习题5（确定系数）
题：试决定曲线 $y=ax^3+bx^2+cx+d$ 中的 $a$、$b$、$c$、$d$，使得曲线在 $x=-2$ 所对应的点处有水平切线，$(1,-10)$ 为曲线的拐点，且点 $(-2,44)$ 在曲线上。

解：题设的条件为：曲线 $y=ax^3+bx^2+cx+d$ 过点 $(-2,44)$，在该点导数为 0，曲线过点 $(1,-10)$，在该点二阶导数为 0，由此可得
$$\begin{cases}y\big|_{x=-2}=44\\ y'\big|_{x=-2}=0\\ y\big|_{x=1}=-10\\ y''\big|_{x=1}=0\end{cases}\text{即}\begin{cases}(ax^3+bx^2+cx+d)\big|_{x=-2}=44\\ (3ax^2+2bx+c)\big|_{x=-2}=0\\ (ax^3+bx^2+cx+d)\big|_{x=1}=-10\\ (6ax+2b)\big|_{x=1}=0\end{cases}$$
上述条件化为方程组
$$\begin{cases}-8a-4b-2c+d=44\\ 12a-4b+c=0\\ a+b+c+d=-10\\ 6a+2b=0\end{cases}$$
解得 $a=1,\ b=-3,\ c=-24,\ d=16$。

### 习题8（拐点判定）
题：设 $y=f(x)$ 在 $x=x_0$ 的某邻域内具有二阶连续导数，如果 $f''(x_0)=0$，$f'''(x_0)\neq0$，试问 $(x_0,f(x_0))$ 是否为拐点？为什么？

解：$f'''(x_0)\neq0$，不妨设 $f'''(x_0)>0$，则由二阶导数连续知，存在 $\delta>0$，当 $x\in(x_0-\delta,x_0+\delta)$ 时，$f'''(x)>0$，因此 $f''(x)$ 在 $(x_0-\delta,x_0+\delta)$ 内单调增加，又 $f''(x_0)=0$，故
$x\in(x_0-\delta,x_0)$ 时，$f''(x)<0$，则曲线 $y=f(x)$ 在 $(x_0-\delta,x_0)$ 内为上凸的；
$x\in(x_0,x_0+\delta)$ 时，$f''(x)>0$，则曲线 $y=f(x)$ 在 $(x_0,x_0+\delta)$ 内为下凸的。
所以，点 $(x_0,f(x_0))$ 为曲线 $y=f(x)$ 拐点。

### 思考题（ξ 定义单调增加函数）
题：函数 $f(x)$ 在 $[x_0,+\infty)$ 上具有一阶导数，并且 $f''(x)<0$，对于任意 $x>x_0$，由拉格朗日中值定理，存在 $x_0<\xi<x$，使得 $f(x)-f(x_0)=f'(\xi)(x-x_0)$。证明：$\xi$ 定义了 $[x_0,+\infty)$ 上的一个单调增加函数。

解：任取 $x_1,x_2\in(x_0,+\infty)$，$x_1<x_2$，由拉格朗日中值定理，存在 $\xi_1\in(x_0,x_1)$，$\xi_2\in(x_0,x_2)$，使得
$$f(x_1)-f(x_0)=f'(\xi_1)(x_1-x_0)，\quad f(x_2)-f(x_0)=f'(\xi_2)(x_2-x_0)。$$
由于 $f''(x)<0$，故 $f'(x)$ 是单调减少函数，所以 $\xi_1,\xi_2$ 均是唯一的。
现证明 $\xi_1<\xi_2$，要证明 $\xi_1<\xi_2$，只要证明 $f'(\xi_1)>f'(\xi_2)$。
由于 $\xi_1<x_1$ 时，$f'(x_1)<f'(\xi_1)$；将 $f(x)$ 在 $x_1$ 处展开为一阶泰勒公式，即存在 $\eta$（$\eta$ 介于 $x_1$ 和 $x$ 之间），使得
$$f(x)=f(x_1)+f'(x_1)(x-x_1)-\frac{f''(\eta)}{2}(x-x_1)^2。$$
取 $x=x_2$，则
$$f(x_2)-f(x_1)=f'(x_1)(x_2-x_1)-\frac{f''(\eta_2)}{2}(x_2-x_1)^2$$
$$f(x_2)-f(x_0)=f(x_1)-f(x_0)+f'(x_1)(x_2-x_1)-\frac{f''(\eta_2)}{2}(x_2-x_1)^2$$
$$f'(\xi_2)(x_2-x_0)=f'(x_1)(x_2-x_1)+f'(x_1)(x_2-x_1)-\frac{f''(\eta_2)}{2}(x_2-x_1)^2<f'(\xi_1)(x_2-x_1)$$
从而 $f'(\xi_2)(x_2-x_0)<f'(\xi_1)(x_2-x_1)<f'(\xi_1)(x_2-x_0)=f'(\xi_1)(x_2-x_0)$。
所以，$f'(\xi_2)<f'(\xi_1)$，从而证明了 $\xi_1<\xi_2$，$\xi$ 是 $(x_0,+\infty)$ 上的一个单调增加函数。
## 页面：泰勒公式（info/1059/1200.htm）

### 习题1（多项式展开与无零点）
题：设 $p(x)=x^6-2x^2-x+3$。
(1) 将 $p(x)$ 按 $(x-1)$ 的乘幂展开；
(2) 将 $p(x)$ 按 $(x+1)$ 的乘幂展开；
(3) 由此说明 $p(x)$ 在 $(-\infty,-1]$ 及 $[1,+\infty)$ 上无实零点。

解：(1) $p'(x)=6x^5-4x-1$，$p''(x)=30x^4-4$，$p'''(x)=120x^3$，$p^{(4)}(x)=360x^2$，$p^{(5)}(x)=720x$，$p^{(6)}(x)=720$，$p^{(n)}(x)=0\ (n>6)$。
$$p(x)=p(1)+p'(1)(x-1)+\frac{p''(1)}{2!}(x-1)^2+\frac{p'''(1)}{3!}(x-1)^3+\frac{p^{(4)}(1)}{4!}(x-1)^4+\frac{p^{(5)}(1)}{5!}(x-1)^5+\frac{p^{(6)}(1)}{6!}(x-1)^6$$
$$=1+(x-1)+13(x-1)^2+20(x-1)^3+15(x-1)^4+6(x-1)^5+(x-1)^6. \quad (1)$$
(2) $p(x)=p(-1)+p'(-1)(x+1)+\dfrac{p''(-1)}{2!}(x+1)^2+\dfrac{p'''(-1)}{3!}(x+1)^3+\dfrac{p^{(4)}(-1)}{4!}(x+1)^4+\dfrac{p^{(5)}(-1)}{5!}(x+1)^5+\dfrac{p^{(6)}(-1)}{6!}(x+1)^6$
$$=3-3(x+1)+13(x+1)^2-20(x+1)^3+15(x+1)^4-6(x+1)^5+(x+1)^6. \quad (2)$$
(3) 由 (2) 式，$x\le-1$ 时，$p(x)>0$；由 (1) 式，$x\ge1$ 时，$p(x)>0$。说明 $p(x)$ 在 $(-\infty,-1]$ 和 $[1,+\infty)$ 上无零点。

### 习题2（1/x 的泰勒公式）
题：求函数 $f(x)=\dfrac{1}{x}$ 按 $(x+1)$ 的幂展开的带有拉格朗日型余项的 $n$ 阶泰勒公式。

解：$f^{(n)}(x)=\dfrac{(-1)^n n!}{x^{n+1}}$，$x_0=-1$，$f^{(n)}(-1)=n!$（符号由 $(-1)^n/(-1)^{n+1}$ 定）。
$$f(x)=f(-1)+f'(-1)(x+1)+\frac{f''(-1)}{2!}(x+1)^2+\cdots+\frac{f^{(n)}(-1)}{n!}(x+1)^n+R_n(x)$$
$$=-1-(x+1)-(x+1)^2-\cdots-(x+1)^n+\frac{(-1)^{n+1}}{n+1}\cdot\frac{(x+1)^{n+1}}{(1+\theta(x+1))^{n+1}}\ (0<\theta<1).$$

### 习题4（麦克劳林公式求极限）
题：利用带有佩亚诺余项的麦克劳林公式求下列极限：
(1) $$\lim_{x\to0}\frac{\cos x-e^{-\frac{x^2}{2}}}{x^2\left[x+\ln(1-x)\right]}$$（原文记号略，分子为 $\cos x$ 与 $e$ 的级数之差）；
(2) $$\lim_{x\to+\infty}\left[x-x^2\ln\left(1+\frac{1}{x}\right)\right].$$

解：(1) 将 $\cos x$、$e^{\frac{x^2}{2}}$、$\ln(1-x)$ 表示为带佩亚诺余项的四阶麦克劳林公式：
$$\cos x=1-\frac{1}{2!}x^2+\frac{1}{4!}x^4+o(x^4)，\quad e^{\frac{x^2}{2}}=1+\frac{1}{2}x^2+\frac{1}{2\cdot2^2}x^4+o(x^4)，\quad \ln(1-x)=-x-\frac{1}{2}x^2+o(x^3).$$
从而 $\cos x-e^{\frac{x^2}{2}}=-\frac{1}{12}x^4+o(x^4)$，$x^2[x+\ln(1-x)]=x^2\left[-\frac{1}{2}x^2+o(x^3)\right]=\frac{1}{2}x^4+o(x^4)$（符号依原文）。
从而 $\lim\limits_{x\to0}\dfrac{\cos x-e^{\frac{x^2}{2}}}{x^2[x+\ln(1-x)]}=\lim\limits_{x\to0}\dfrac{-\frac{1}{12}x^4+o(x^4)}{-\frac{1}{2}x^4+o(x^4)}=\dfrac{1}{6}.$

(2) 令 $\dfrac{1}{x}=t$，当 $x\to+\infty$ 时，$t\to0^+$。所以 $x-x^2\ln\left(1+\dfrac{1}{x}\right)=\dfrac{t-\ln(1+t)}{t^2}$。
由 $\ln(1+t)$ 的带有佩亚诺余项的二阶麦克劳林公式得：$\ln(1+t)=t-\dfrac{1}{2}t^2+o(t^2)$，所以
$$\lim_{x\to+\infty}\left[x-x^2\ln\left(1+\frac{1}{x}\right)\right]=\lim_{t\to0}\frac{t-\ln(1+t)}{t^2}=\lim_{t\to0}\frac{\frac{1}{2}t^2+o(t^2)}{t^2}=\frac{1}{2}.$$
注：函数 $\ln\left(1+\dfrac{1}{x}\right)$ 在 $x=0$ 处无定义，故不能将其表示为 $x$ 的麦克劳林公式，只能用 $\ln(1+t)$ 的麦克劳林公式：$\ln(1+t)=t-\dfrac{1}{2}t^2+o(t^2)$，它在 $t=\dfrac{1}{x}\ (x\neq0)$ 时，有 $\ln\left(1+\dfrac{1}{x}\right)=\dfrac{1}{x}-\dfrac{1}{2x^2}+o\left(\dfrac{1}{x^2}\right)$。从而 $\lim\limits_{x\to\infty}\left[x-x^2\ln\left(1+\dfrac{1}{x}\right)\right]=\lim\limits_{x\to\infty}x-x^2\left[\dfrac{1}{x}-\dfrac{1}{2x^2}+o\left(\dfrac{1}{x^2}\right)\right]=\lim\limits_{x\to\infty}\left[\dfrac{1}{2}-x\cdot o\left(\dfrac{1}{x^2}\right)\right]\cdot\frac{1}{2}$，其中 $\lim\limits_{x\to\infty}x^2 o\left(\dfrac{1}{x^2}\right)=\lim\limits_{x\to\infty}\dfrac{o\left(\frac{1}{x^2}\right)}{\frac{1}{x^2}}=0$，从而上述极限为 $\dfrac{1}{2}$。

### 习题5（定常数 a,b）
题：试确定常数 $a$ 和 $b$，使 $f(x)=x-(a+b\cos x)\sin x$ 为当 $x\to0$ 时关于 $x$ 的 5 阶无穷小。

解：$f(x)=x-a\sin x-\dfrac{b}{2}\sin 2x$。用带有佩亚诺余项的麦克劳林公式：
$$\sin x=x-\frac{1}{6}x^3+\frac{1}{120}x^5+o(x^5)，\quad \sin 2x=2x-\frac{4}{3}x^3+\frac{4}{15}x^5+o(x^5).$$
$$f(x)=x-a\left[x-\frac{1}{6}x^3+\frac{1}{120}x^5+o(x^5)\right]-\frac{b}{2}\left[2x-\frac{4}{3}x^3+\frac{4}{15}x^5+o(x^5)\right]$$
$$=(1-a-b)x+\left(\frac{1}{6}a+\frac{2}{3}b\right)x^3+\left(\frac{1}{120}a+\frac{4}{15}\cdot\frac{b}{2}\cdot\frac{?}{?}\right)x^5+o(x^5).$$
要使 $f(x)$ 为当 $x\to0$ 时关于 $x$ 的 5 阶无穷小，只要极限
$$\lim_{x\to0}\frac{(1-a-b)x+\left(\frac{1}{6}a+\frac{2}{3}b\right)x^3+\left(\frac{1}{120}a+\frac{2}{15}b\right)x^5+o(x^5)}{x^5}$$
为非零常数，则 $1-a-b=0$，$\dfrac{1}{6}a+\dfrac{2}{3}b=0$，得 $a=\dfrac{4}{3}$，$b=-\dfrac{1}{3}$。

### 习题6（e^x 误差验证）
题：用泰勒公式验证：当 $0<x<\dfrac{1}{2}$ 时，若按公式 $e^x\approx1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}$ 计算 $e^x$ 的近似值时，所产生误差小于 0.01；并求 $\sqrt{e}$ 的近似值，使误差小于 0.01。

解：$e^x=1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}+R_3(x)$，$R_3(x)=\dfrac{e^{\xi}}{4!}x^4$。
$0<x<\dfrac{1}{2}$ 时，$|R_3(x)|=\left|\dfrac{e^{\xi}}{24}x^4\right|\le\dfrac{e^{1/2}}{24}\left(\dfrac{1}{2}\right)^4<\dfrac{2}{24\cdot16}=\dfrac{1}{192}<0.01.$
$\sqrt{e}\approx1+\dfrac{1}{2}+\dfrac{1}{2}\left(\dfrac{1}{2}\right)^2+\dfrac{1}{6}\left(\dfrac{1}{2}\right)^3=1+\dfrac{1}{2}+\dfrac{1}{8}+\dfrac{1}{48}\approx1.6458.$

### 习题7（凸性不等式）
题：设函数 $f(x)$ 在 $(a,b)$ 内有二阶导数，且 $f''(x)>0$，证明：对于 $(a,b)$ 内任意两点 $x_1$、$x_2$ 恒有 $\dfrac{1}{2}[f(x_1)+f(x_2)]>f\left(\dfrac{x_1+x_2}{2}\right)$。（提示：令 $x_0=\dfrac{x_1+x_2}{2}$，分别将 $f(x_1)$ 与 $f(x_2)$ 用 $x_0$ 处的一阶泰勒公式来表示）

解：取 $x_0=\dfrac{x_1+x_2}{2}$，在该点由泰勒展开式：
$$f(x)=f(x_0)+f'(x_0)(x-x_0)+\frac{f''(\xi)}{2}(x-x_0)^2.$$
因为 $f''(x)>0$，故有 $f(x)\ge f(x_0)+f'(x_0)(x-x_0)$。
对于 $x_1$、$x_2$，分别有
$$f(x_1)\ge f(x_0)+f'(x_0)(x_1-x_0)，\quad f(x_2)\ge f(x_0)+f'(x_0)(x_2-x_0).$$
所以 $f(x_1)+f(x_2)\ge2f(x_0)+f'(x_0)(x_1+x_2-2x_0)=2f(x_0)$。
即有 $\dfrac{1}{2}[f(x_1)+f(x_2)]\ge f\left(\dfrac{x_1+x_2}{2}\right)$。

### 思考题（e 是无理数）
题：试用泰勒公式证明：$e$ 是无理数。

解：假设 $e=\dfrac{q}{p}$ 为有理数，其中 $p$、$q$ 为正整数，$p\ge2$。取 $n=kp$（$k$ 为正整数），将 $e^x$ 表示为 $n$ 阶麦克劳林公式：
$$e^x=1+x+\frac{1}{2!}x^2+\cdots+\frac{1}{n!}x^n+\frac{e^{\xi}}{(n+1)!}x^{n+1}.$$
$x=1$ 时，$e=\dfrac{q}{p}=1+1+\dfrac{1}{2!}+\cdots+\dfrac{1}{n!}+\dfrac{e^{\xi}}{(n+1)!}\ \xi\in(0,1)$。
两边乘以 $n!$，则
$$\frac{q}{p}\,n!=2n!+\frac{n!}{2!}+\cdots+1+\frac{e^{\xi}}{n+1}$$
从而 $\dfrac{e^{\xi}}{n+1}=\dfrac{q}{p}\,n!-\left(2n!+\dfrac{n!}{2!}+\cdots+1\right)$。
只要取足够大的 $k$，可使得 $0<\dfrac{e^{\xi}}{n+1}<1$，而等号右端是整数，故而是矛盾的。所以 $e$ 是无理数。
## 页面：第二类换元积分法（info/1059/1206.htm）

### 习题1
题：$$\int\frac{x^2}{\sqrt{a^2-x^2}}\,\mathrm dx\quad(a>0)$$
解：令 $x=a\sin t\ \left(-\frac{\pi}{2}<t<\frac{\pi}{2}\right)$，$\sqrt{a^2-x^2}=\sqrt{a^2-a^2\sin^2 t}=a\cos t\ (\cos t>0)$。
$$\int\frac{x^2}{\sqrt{a^2-x^2}}\mathrm dx=\int\frac{a^2\sin^2 t}{a\cos t}(a\sin t)'\mathrm dt=a^2\int\sin^2 t\,\mathrm dt=\frac{a^2}{2}\left[\int(1-\cos2t)\mathrm dt\right]=\frac{a^2}{2}\left(t-\frac12\sin2t\right)+C=\frac{a^2}{2}(t-\sin t\cos t)+C.$$
$\sin t=\dfrac{x}{a}$，$\cos t=\dfrac{\sqrt{a^2-x^2}}{a}$，$t=\arcsin\dfrac{x}{a}$。所以
原式 $$=\frac{a^2}{2}\left[\arcsin\frac{x}{a}-\frac{x}{a}\cdot\frac{\sqrt{a^2-x^2}}{a}\right]+C=\frac{a^2}{2}\arcsin\frac{x}{a}-\frac12 x\sqrt{a^2-x^2}+C.$$

### 习题2
题：$$\int\frac{\mathrm dy}{\sqrt{(y^2+1)^3}}$$
解：令 $y=\tan t\ \left(-\frac{\pi}{2}<t<\frac{\pi}{2}\right)$，$\sqrt{y^2+1}=\sqrt{\tan^2 t+1}=\sec t\ (\sec t>0)$。
$$\int\frac{\mathrm dy}{(y^2+1)^{3/2}}=\int\frac{1}{\sec^3 t}(\tan t)'\mathrm dt=\int\frac{1}{\sec^3 t}\sec^2 t\,\mathrm dt=\int\cos t\,\mathrm dt=\sin t+C.$$
$\tan t=y$，$\sin t=\dfrac{y}{\sqrt{y^2+1}}$。所以 原式 $$=\frac{y}{\sqrt{y^2+1}}+C.$$

### 习题3
题：$$\int\frac{\sqrt{x^2-9}}{x}\,\mathrm dx$$
解（解法一）：注意到被积函数的定义域是 $(-\infty,-3]\cup[3,+\infty)$，因此要分段求不定积分。
当 $x\ge3$ 时，令 $x=3\sec t\ \left(0\le t<\frac{\pi}{2}\right)$，$\sqrt{x^2-9}=3\tan t$。
$$\int\frac{\sqrt{x^2-9}}{x}\mathrm dx=\int\frac{3\tan t}{3\sec t}(3\sec t)'\mathrm dt=\int\frac{3\tan t}{3\sec t}\,3\sec t\tan t\,\mathrm dt=3\int\tan^2 t\,\mathrm dt=3\int(\sec^2 t-1)\mathrm dt=3\tan t-3t+C.$$
由于 $\cos t=\dfrac{3}{x}$，故 $t=\arccos\dfrac{3}{x}$，而 $\tan t=\dfrac{\sqrt{x^2-9}}{3}$，所以
$$\int\frac{\sqrt{x^2-9}}{x}\mathrm dx=\sqrt{x^2-9}-3\arccos\frac{3}{x}+C.$$
当 $x\le-3$ 时，令 $x=-u\ (u\ge3)$，同理可得。所以，对 $|x|\ge3$，
$$\int\frac{\sqrt{x^2-9}}{x}\mathrm dx=\sqrt{x^2-9}-3\arccos\frac{3}{|x|}+C.$$
注：反余弦函数 $\arccos x$ 与 $\arccos(-x)\ (-1\le x\le1)$ 满足关系 $\arccos(-x)=\pi-\arccos x$。
解法二：$$\int\frac{\sqrt{x^2-9}}{x}\mathrm dx=\int\frac{x(x^2-9)}{x^2\sqrt{x^2-9}}\mathrm dx=\int\frac{x^2-9+9}{x^2\sqrt{x^2-9}}\mathrm dx\ \xrightarrow{u=\sqrt{x^2-9}}\ \int\frac{u^2}{u^2+9}\mathrm du=\int\left(1-\frac{9}{u^2+9}\right)\mathrm du=u-3\arctan\frac{u}{3}+C=\sqrt{x^2-9}-3\arctan\frac{\sqrt{x^2-9}}{3}+C=\sqrt{x^2-9}-3\arccos\frac{3}{x}+C.$$

### 习题4
题：$$\int\frac{\mathrm dx}{x\sqrt{x^2-1}}$$
解（解法一）：注意到被积函数的定义域是 $(-\infty,-1)\cup(1,+\infty)$，因此要分段求不定积分。
当 $x>1$ 时，令 $x=\sec t\ \left(0\le t<\frac{\pi}{2}\right)$，$\sqrt{x^2-1}=\tan t$。
$$\int\frac{\mathrm dx}{x\sqrt{x^2-1}}=\int\frac{1}{\sec t\tan t}(\sec t)'\mathrm dt=\int\frac{\sec t\tan t}{\sec t\tan t}\mathrm dt=\int\mathrm dt=t+C=\arccos\frac{1}{x}+C.$$
当 $x\le-1$ 时，令 $x=-u\ (u\ge1)$，同理。所以，对 $|x|>1$，
$$\int\frac{\mathrm dx}{x\sqrt{x^2-1}}=\arccos\frac{1}{|x|}+C.$$
解法二：当 $x>1$ 时，令 $x=\dfrac{1}{t}$，得 $=\arcsin\dfrac{1}{x}+C$；当 $x\le-1$ 时，令 $x=-u$。所以，对 $|x|>1$，
$$\int\frac{\mathrm dx}{x\sqrt{x^2-1}}=\arcsin\frac{1}{|x|}+C\ \left(\text{或}\ \arccos\frac{1}{|x|}+C\right).$$
注：函数 $\arcsin x$、$\arccos x$ 满足 $\arcsin x+\arccos x=\dfrac{\pi}{2}$。
解法三：$$\int\frac{\mathrm dx}{x\sqrt{x^2-1}}=\int\frac{x}{x^2\sqrt{x^2-1}}\mathrm dx\xrightarrow{u=\sqrt{x^2-1}}\int\frac{1}{u^2+1}\mathrm d\left(\sqrt{x^2-1}\right)=\arctan u+C=\arctan\sqrt{x^2-1}+C.$$

### 习题5
题：$$\int\frac{\mathrm dx}{x+\sqrt{1-x^2}}$$
解：令 $x=\sin t\ \left(-\frac{\pi}{2}\le t\le\frac{\pi}{2}\right)$，$\sqrt{1-x^2}=\cos t\ (\cos t\ge0)$。
$$\int\frac{1}{x+\sqrt{1-x^2}}\mathrm dx=\int\frac{\cos t}{\sin t+\cos t}\mathrm dt=\frac12\int\frac{2\cos t}{\sin t+\cos t}\mathrm dt=\frac12\int\left(1+\frac{\cos t-\sin t}{\sin t+\cos t}\right)\mathrm dt=\frac12\left(t-\ln|\sin t+\cos t|\right)+C=\frac12\left[\arcsin x-\ln\left|x+\sqrt{1-x^2}\right|\right]+C.$$

### 习题6
题：$$\int\frac{\sqrt{x}}{\sqrt{x}-\sqrt[3]{x}}\,\mathrm dx$$
解：令 $x=t^6$，则 $\sqrt{x}=t^3$，$\sqrt[3]{x}=t^2$，$\mathrm dx=6t^5\mathrm dt$。
$$\int\frac{\sqrt{x}}{\sqrt{x}-\sqrt[3]{x}}\mathrm dx=\int\frac{t^3}{t^3-t^2}\cdot6t^5\mathrm dt=6\int\frac{t^6}{t-1}\mathrm dt=6\int\left(t^5+t^4+t^3+t^2+t+1+\frac{1}{t-1}\right)\mathrm dt$$
$$=6\left(\frac{t^6}{6}+\frac{t^5}{5}+\frac{t^4}{4}+\frac{t^3}{3}+\frac{t^2}{2}+t+\ln|t-1|\right)+C=x+\frac{6}{5}x^{5/6}+\frac{3}{2}x^{2/3}+2x^{1/2}+3x^{1/3}+6x^{1/6}+6\ln\left|x^{1/6}-1\right|+C.$$

### 习题7
题：$$\int\sqrt{1+e^x}\,\mathrm dx$$
解：设 $\sqrt{1+e^x}=t$，$x=\ln(t^2-1)$。
$$\int\sqrt{1+e^x}\mathrm dx=\int\left[t\ln(t^2-1)\right]'\mathrm dt=2\int\frac{t^2}{t^2-1}\mathrm dt=2\int\left(1+\frac{1}{t^2-1}\right)\mathrm dt=2t+\ln\left|\frac{t-1}{t+1}\right|+C=2\sqrt{1+e^x}+\ln\frac{\sqrt{1+e^x}-1}{\sqrt{1+e^x}+1}+C.$$

### 习题8
题：$$\int\frac{x^3+1}{(x^2+1)^2}\,\mathrm dx$$
解：令 $x=\tan t\ \left(-\frac{\pi}{2}<t<\frac{\pi}{2}\right)$，$x^2+1=\tan^2 t+1=\sec^2 t$。
$$\int\frac{x^3+1}{(x^2+1)^2}\mathrm dx=\int\frac{\tan^3 t+1}{\sec^4 t}(\tan t)'\mathrm dt=\int\frac{\tan^3 t+1}{\sec^2 t}\mathrm dt=\int\left(\frac{\sin^3 t}{\cos t}+\cos^2 t\right)\mathrm dt=\int\frac{1-\cos^3 t}{\cos t}\mathrm d(\cos t)+\int\frac{1+\cos2t}{2}\mathrm dt$$
$$=\ln|\cos t|+\frac12\cos^2 t+\frac12 t+\frac12\sin t\cos t+C=\frac12\ln(1+x^2)+\frac12\arctan x+\frac{1+x}{2(1+x^2)}+C.$$

### 思考题（∫√(x²+x+1)dx 多种解法）
题：你能用几种方法来求 $\int\sqrt{x^2+x+1}\,\mathrm dx$？试试看！

解：$\sqrt{x^2+x+1}=\sqrt{\left(x+\frac12\right)^2+\left(\frac{\sqrt3}{2}\right)^2}$，令 $u=x+\frac12$，$\mathrm du=\mathrm dx$，并记 $a=\frac{\sqrt3}{2}$，则
$$\int\sqrt{x^2+x+1}\,\mathrm dx=\int\sqrt{u^2+a^2}\,\mathrm du.$$
下面只要考察 $\int\sqrt{u^2+a^2}\,\mathrm du$ 的解法即可。
解法一：令 $u=a\tan t\ \left(-\frac{\pi}{2}<t<\frac{\pi}{2}\right)$，$\sqrt{u^2+a^2}=a\sqrt{\tan^2 t+1}=a\sec t$。
$$\int\sqrt{u^2+a^2}\,\mathrm du=\int[a\sec t\,(a\tan t)'\mathrm dt]=a^2\int\sec^3 t\,\mathrm dt=a^2\int\frac{1}{\cos^2 t}\mathrm d(\sin t)\cdots=\frac{a^2}{2}\left(\sec t\tan t+\ln|\sec t+\tan t|\right)+C_1=\frac12\left(u\sqrt{u^2+a^2}+a^2\ln\left(u+\sqrt{u^2+a^2}\right)\right)+C.$$
注：在计算过程中 $\int\sqrt{u^2+a^2}\,\mathrm du\ne\int a^2\left|\sec^3 t\,\mathrm dt\right|$，这里 $\int\sec^3 t\,\mathrm dt$ 用分部积分法会更容易些。将 $u=x+\frac12$，$a=\frac{\sqrt3}{2}$ 代入可得
$$\int\sqrt{x^2+x+1}\,\mathrm dx=\frac12\left(x+\frac12\right)\sqrt{x^2+x+1}+\frac38\ln\left(x+\frac12+\sqrt{x^2+x+1}\right)+C.$$
解法二：直接用分部积分法。
$$\int\sqrt{u^2+a^2}\,\mathrm du=u\sqrt{u^2+a^2}-\int u\cdot\frac{u}{\sqrt{u^2+a^2}}\mathrm du=u\sqrt{u^2+a^2}-\left[\sqrt{u^2+a^2}-a^2\ln\left(u+\sqrt{u^2+a^2}\right)\right]\cdots=\frac12\left(u\sqrt{u^2+a^2}+a^2\ln\left(u+\sqrt{u^2+a^2}\right)\right)+C.$$
解法三：令 $u=a\cdot\dfrac{e^t-e^{-t}}{2}=a\sinh t$，$\sqrt{u^2+a^2}=a\sqrt{\sinh^2 t+1}=a\cosh t$。
$$\int\sqrt{u^2+a^2}\,\mathrm du=a^2\int\cosh^2 t\,\mathrm d(\sinh t)=a^2\int\cosh^2 t\,\mathrm dt=a^2\int\frac{e^{2t}+e^{-2t}+2}{4}\mathrm dt=\frac{a^2}{2}\sinh t\cosh t+\frac{a^2}{2}t+C_1=\frac12\left(u\sqrt{u^2+a^2}+a^2\ln\left(u+\sqrt{u^2+a^2}\right)\right)+C.$$
注：$y=a\sinh x=\frac{a}{2}(e^x-e^{-x})$ 为双曲正弦函数，$y=a\cosh x=\frac{a}{2}(e^x+e^{-x})$ 为双曲余弦函数，并且满足 $\cosh^2 t-\sinh^2 t=1$；$y=\sinh x$ 的反函数为 $x=\operatorname{arcsinh} y=\ln(y+\sqrt{y^2+1})$。
## 页面：有理函数的积分（info/1059/1208.htm）

### 习题1
题：$$\int\frac{x^3}{x+3}\,\mathrm dx$$
解：$$\int\frac{x^3}{x+3}\mathrm dx=\int\frac{x^3-3^3+3^3}{x+3}\mathrm dx=\int\left[(x^2-3x+9)-\frac{27}{x+3}\right]\mathrm dx=\frac{1}{3}x^3-\frac{3}{2}x^2+9x-27\ln|x+3|+C.$$

### 习题2
题：$$\int\frac{x^2}{(x+1)^2(x-1)}\,\mathrm dx$$
解：设 $\dfrac{x^2+1}{(x+1)^2(x-1)}=\dfrac{A}{x+1}+\dfrac{B}{(x+1)^2}+\dfrac{C}{x-1}$，通分比较分子的系数：$A+C=1$，$B+2C=0$，$-A+B+C=1$，解得 $A=\dfrac12$，$B=-1$，$C=\dfrac12$。
故 $$\frac{x^2+1}{(x+1)^2(x-1)}=\frac{1/2}{x+1}+\frac{-1}{(x+1)^2}+\frac{1/2}{x-1}$$
$$\int\frac{x^2+1}{(x+1)^2(x-1)}\mathrm dx=\frac12\int\frac{1}{x+1}\mathrm dx-\int\frac{1}{(x+1)^2}\mathrm dx+\frac12\int\frac{1}{x-1}\mathrm dx=\frac12\ln|x+1|+\frac{1}{x+1}+\frac12\ln|x-1|+C=\frac12\ln|x^2-1|+\frac{1}{x+1}+C.$$

### 习题3
题：$$\int\frac{\mathrm dx}{(x^2+1)(x^2+x+1)}$$
解：设 $\dfrac{1}{(x^2+1)(x^2+x+1)}=\dfrac{Ax+B}{x^2+1}+\dfrac{Cx+D}{x^2+x+1}$，通分比较分子的系数：$A+C=0$，$A+B+D=0$，$A+B+C=0$，$B+D=1$，解得（得 $A=0$ 等）。
故 $$\frac{1}{(x^2+1)(x^2+x+1)}=-\frac{x}{x^2+1}+\frac{x+1}{x^2+x+1}$$
$$\int\frac{\mathrm dx}{(x^2+1)(x^2+x+1)}=-\frac12\ln(x^2+1)+\frac12\int\frac{2x+1+1}{x^2+x+1}\mathrm dx=-\frac12\ln(x^2+1)+\frac12\ln(x^2+x+1)+\frac12\int\frac{1}{x^2+x+1}\mathrm dx$$
$$=\frac12\ln\frac{x^2+x+1}{x^2+1}+\frac{\sqrt3}{3}\arctan\frac{2x+1}{\sqrt3}+C.$$

### 习题4
题：$$\int\frac{\mathrm dx}{3+\sin^2 x}$$
解（解法一）：$$\int\frac{\mathrm dx}{3+\sin^2 x}=\int\frac{\csc^2 x\,\mathrm dx}{3\csc^2 x+1}=-\int\frac{\mathrm d(\cot x)}{3\cot^2 x+4}=-\frac{1}{\sqrt3}\int\frac{\mathrm d(\sqrt3\cot x)}{(\sqrt3\cot x)^2+2^{?}}\cdots=-\frac{1}{2\sqrt3}\arctan\frac{\sqrt3\cot x}{2}+C.$$
解法二：$$\int\frac{\mathrm dx}{3+\sin^2 x}=\int\frac{\mathrm dx}{4\cos^2 x}=\int\frac{\sec^2 x\,\mathrm dx}{4\tan^2 x+3}=\frac14\int\frac{\mathrm d(\tan x)}{\tan^2 x+\frac34}=\frac{1}{2\sqrt3}\arctan\frac{2\tan x}{\sqrt3}+C.$$
解法三：令 $u=\tan\dfrac{x}{2}$，$\sin x=\dfrac{2u}{1+u^2}$，$\mathrm dx=\dfrac{2}{1+u^2}\mathrm du$。
$$\int\frac{\mathrm dx}{3+\sin^2 x}=2\int\frac{u^2+1}{3u^4+10u^2+3}\mathrm du=2\int\left[\frac{u^2+1}{(u^2+3)(3u^2+1)}\right]\mathrm du=\frac{1}{2\sqrt3}\left[\arctan\frac{u}{\sqrt3}+\arctan\sqrt3\,u\right]+C$$
$$=\frac{1}{2\sqrt3}\left[\arctan\frac{\tan\frac{x}{2}}{\sqrt3}+\arctan\sqrt3\tan\frac{x}{2}\right]+C.$$

### 习题5
题：$$\int\frac{6}{3\sin x-4\cos x}\,\mathrm dx$$
解（解法一）：$$\int\frac{6}{3\sin x-4\cos x}\mathrm dx=5\int\frac{3\sin x+4\cos x}{9\sin^2 x-16\cos^2 x}\mathrm dx=5\int\frac{3\sin x}{9\sin^2 x-16\cos^2 x}\mathrm dx-5\int\frac{4\cos x}{28\sin^2 x-16}\mathrm dx$$
$$=\frac12\ln\left|\frac{3-5\cos x}{3+5\cos x}\right|+\frac12\ln\left|\frac{4-5\sin x}{4+5\sin x}\right|+C=\ln\left|\frac{5\cos x-3}{5\sin x+4}\right|+C.$$
解法二：记常数 $\dfrac35=\cos a$，$\dfrac45=\sin a$，则
$$\int\frac{6}{3\sin x-4\cos x}\mathrm dx=\int\frac{1}{\sin x\cos a-\cos x\sin a}\mathrm dx=\int\frac{1}{\sin(x-a)}\mathrm d(x-a)=\ln|\csc(x-a)-\cot(x-a)|+C=\ln\left|\frac{3-4\sin x-3\cos x}{3\sin x-4\cos x}\right|+C.$$
解法三：令 $u=\tan\dfrac{x}{2}$，$\sin x=\dfrac{2u}{1+u^2}$，$\cos x=\dfrac{1-u^2}{1+u^2}$，$\mathrm dx=\dfrac{2}{1+u^2}\mathrm du$。
$$\int\frac{6}{3\sin x-4\cos x}\mathrm dx=\int\frac{6}{6u-4(1-u^2)}\cdot\frac{2}{1+u^2}\cdot\frac{1+u^2}{1+u^2}\mathrm du=\int\frac{5}{2u^2+3u-2}\mathrm du=\int\left(\frac{2}{2u-1}-\frac{1}{u+2}\right)\mathrm du=\ln|2u-1|-\ln|u+2|+C=\ln\left|2\tan\frac{x}{2}-1\right|-\ln\left|\tan\frac{x}{2}+2\right|+C.$$
注：各解法形式可互相化归一致。

### 习题7
题：$$\int\frac{\mathrm dx}{\sqrt[3]{(x+1)^2(x-1)^4}}$$
解：$$\frac{1}{\sqrt[3]{(x+1)^2(x-1)^4}}=\frac{1}{(x-1)\sqrt[3]{(x+1)^2(x-1)}}=\frac{1}{x-1}\cdot\frac{\sqrt[3]{x+1}}{\sqrt[3]{x-1}}\cdot\frac{1}{?}$$
令 $t=\sqrt[3]{\dfrac{x+1}{x-1}}$，则 $$\int\frac{\mathrm dx}{\sqrt[3]{(x+1)^2(x-1)^4}}=-\frac{3}{2}\int\frac{\mathrm dt}{t}=-\frac{3}{2}t+C=-\frac{3}{2}\sqrt[3]{\frac{x+1}{x-1}}+C.$$

### 思考题（确定 A、B）
题：确定系数 $A$、$B$ 使下式成立：$\displaystyle\int\frac{\mathrm dx}{(a+b\cos x)^2}=\frac{A\sin x}{a+b\cos x}+B\int\frac{\mathrm dx}{a+b\cos x}$。

解：$$\frac{1}{(a+b\cos x)^2}=\left(\frac{-A\sin x}{a+b\cos x}+\frac{B}{a+b\cos x}\right)'=\frac{A\cos x\,(a+b\cos x)+A\sin x\,b\sin x}{(a+b\cos x)^2}+\frac{B}{a+b\cos x}$$
$$=\frac{aA\cos x+bA\cos^2 x+bA\sin^2 x+aB+bB\cos x}{(a+b\cos x)^2}=\frac{(aA+bB)\cos x+bA+aB}{(a+b\cos x)^2}.$$
则 $aA+bB=0$，$bA+aB=1$，解得
当 $a^2-b^2\neq0$ 时，$A=\dfrac{b}{b^2-a^2}$，$B=\dfrac{a}{a^2-b^2}$；$a^2-b^2=0$ 时，$A$、$B$ 无解。
## 页面：分部积分法（info/1059/1209.htm）

### 习题1（求下列不定积分：(3)(5)(7)(8)）
题：
(3) $$\int(x^2+5x+6)\cos2x\,\mathrm dx$$
(5) $$\int(\arcsin x)^2\,\mathrm dx$$
(7) $$\int\cos(\ln x)\,\mathrm dx$$
(8) $$\int\frac{xe^x}{\sqrt{1+e^x}}\,\mathrm dx$$

解：
(3) $$\int(x^2+5x+6)\cos2x\,\mathrm dx=\frac12\int(x^2+5x+6)\mathrm d(\sin2x)=\frac12(x^2+5x+6)\sin2x-\frac12\int\sin2x\,\mathrm d(x^2+5x+6)$$
$$=\frac12(x^2+5x+6)\sin2x-\frac12\int(2x+5)\sin2x\,\mathrm dx=\frac12(x^2+5x+6)\sin2x-\frac14\int(2x+5)\mathrm d(\cos2x)$$
$$=\frac12(x^2+5x+6)\sin2x+\frac14(2x+5)\cos2x-\frac14\int\cos2x\,\mathrm d(2x+5)=\frac12(x^2+5x+6)\sin2x+\frac14(2x+5)\cos2x-\frac14\sin2x+C$$
$$=\frac14(2x^2+10x+11)\sin2x+\frac14(2x+5)\cos2x+C.$$

(5) $$\int(\arcsin x)^2\mathrm dx=x(\arcsin x)^2-\int x\,\mathrm d[(\arcsin x)^2]=x(\arcsin x)^2-2\int\frac{x\arcsin x}{\sqrt{1-x^2}}\mathrm dx=x(\arcsin x)^2+2\int\arcsin x\,\mathrm d(\sqrt{1-x^2})$$
$$=x(\arcsin x)^2+2\sqrt{1-x^2}\arcsin x-2\int\sqrt{1-x^2}\,\mathrm d(\arcsin x)=x(\arcsin x)^2+2\sqrt{1-x^2}\arcsin x-2\int\frac{\sqrt{1-x^2}}{\sqrt{1-x^2}}\mathrm dx=x(\arcsin x)^2+2\sqrt{1-x^2}\arcsin x-2x+C.$$

(7) $$\int\cos(\ln x)\mathrm dx=x\cos(\ln x)+\int x\,\mathrm d[\cos(\ln x)]=x\cos(\ln x)+\int\sin(\ln x)\mathrm dx=x\cos(\ln x)+x\sin(\ln x)-\int x\,\mathrm d[\sin(\ln x)]$$
$$=x\cos(\ln x)+x\sin(\ln x)-\int\cos(\ln x)\mathrm dx.\ \text{所以}\ \int\cos(\ln x)\mathrm dx=\frac{x}{2}\left[\cos(\ln x)+\sin(\ln x)\right]+C.$$

(8) $$\int\frac{xe^x}{\sqrt{1+e^x}}\mathrm dx=\int\frac{x}{\sqrt{1+e^x}}\mathrm d(e^x)=2\int x\,\mathrm d(\sqrt{1+e^x})=2x\sqrt{1+e^x}-2\int\sqrt{1+e^x}\,\mathrm dx.$$
利用习题册 P68 页题 7 结果：$\int\sqrt{1+e^x}\,\mathrm dx=2\sqrt{1+e^x}+\ln\frac{\sqrt{1+e^x}-1}{\sqrt{1+e^x}+1}+C$，得
$$\int\frac{xe^x}{\sqrt{1+e^x}}\mathrm dx=2x\sqrt{1+e^x}-4\sqrt{1+e^x}-2\ln\frac{\sqrt{1+e^x}-1}{\sqrt{1+e^x}+1}+C.$$
或者令 $u=\sqrt{1+e^x}$，$x=\ln(u^2-1)$：
$$\int\frac{xe^x}{\sqrt{1+e^x}}\mathrm dx=\int\frac{(u^2-1)\ln(u^2-1)}{u}\cdot\frac{2u}{u^2-1}\mathrm du=2\int[\ln(u^2-1)]\mathrm du=2u\ln(u^2-1)-2\int u\,\mathrm d[\ln(u^2-1)]$$
$$=2u\ln(u^2-1)-2\int\frac{2u^2}{u^2-1}\mathrm du=2u\ln(u^2-1)-4\int\left(1+\frac{1}{u^2-1}\right)\mathrm du=2u\ln(u^2-1)-4u-2\ln\left|\frac{u-1}{u+1}\right|+C$$
$$=2x\sqrt{1+e^x}-4\sqrt{1+e^x}-2\ln\frac{\sqrt{1+e^x}-1}{\sqrt{1+e^x}+1}+C.$$

### 习题2（原函数求 ∫x f'(x)dx）
题：设 $f(x)$ 的原函数为 $\dfrac{\sin x}{x}$，求 $\displaystyle\int x f'(x)\,\mathrm dx$。

解：$f(x)$ 的原函数为 $\dfrac{\sin x}{x}$，则
$$f(x)=\left(\frac{\sin x}{x}\right)'=\frac{x\cos x-\sin x}{x^2}，\quad \int f(x)\mathrm dx=\frac{\sin x}{x}+C.$$
$$\int x f'(x)\mathrm dx=\int x\,\mathrm d[f(x)]=xf(x)-\int f(x)\mathrm dx=x\cdot\frac{x\cos x-\sin x}{x^2}-\frac{\sin x}{x}+C=\cos x-\frac{2\sin x}{x}+C.$$

### 习题3（sec 递推）
题：设 $I_n=\displaystyle\int\sec^{2n+1}x\,\mathrm dx$，证明：$n\ge1$ 时，$I_n=\dfrac{\tan x\sec^{2n-1}x}{2n}+\dfrac{2n-1}{2n}I_{n-1}$。

解：$$I_n=\int\sec^{2n+1}x\,\mathrm dx=\int\sec^{2n-1}x\cdot x\sec^2x\,\mathrm dx\ \text{（原文记号略）}=\int\sec^{2n-1}x\,\mathrm d(\tan x)$$
$$=\sec^{2n-1}x\tan x-\int\tan x\,\mathrm d(\sec^{2n-1}x)=\sec^{2n-1}x\tan x-(2n-1)\int\sec^{2n-1}x\tan^2x\,\mathrm dx$$
$$=\sec^{2n-1}x\tan x-(2n-1)\int\sec^{2n-1}x(\sec^2x-1)\mathrm dx=\sec^{2n-1}x\tan x-(2n-1)(I_n-I_{n-1}).$$
移项后并整理即有 $I_n=\dfrac{\tan x\sec^{2n-1}x}{2n}+\dfrac{2n-1}{2n}I_{n-1}$。

### 思考题（计算积分）
题：计算 $\displaystyle\int\frac{x\cos^4\frac{x}{2}}{\sin^4\frac{x}{2}}\,\mathrm dx$。

解：$$\int\frac{x\cos^4\frac{x}{2}}{\sin^4\frac{x}{2}}\mathrm dx=\frac18\int\frac{x\cos^4\frac{x}{2}}{\sin^2\frac{x}{2}\cos^2\frac{x}{2}}\mathrm dx=\frac18\int\frac{x\cos^4\frac{x}{2}}{\sin^2\frac{x}{2}}\mathrm dx$$
$$=-\frac14\int\frac{x}{\sin^4\frac{x}{2}}\mathrm d\left(\sin\frac{x}{2}\right)\cdots=-\frac18\int x\,\mathrm d\left(\sin^{-2}\frac{x}{2}\right)$$
$$=\frac18 x\csc^2\frac{x}{2}\cdot(-1)\cdots+\frac18\int\csc^2\frac{x}{2}\,\mathrm dx=-\frac18 x\csc^2\frac{x}{2}\cdot? +\frac14\cot\frac{x}{2}+C.$$
（不清：中间步骤与最终系数在原图中分辨率不足，仅保留方法框架；方法为分部积分+半角化简。）
## 页面：不定积分测验卷（info/1059/1210.htm）

### 填空选择题 1
题：若 $F(2x+1)$ 是在区间 $I$ 上连续函数 $f(x)$ 的原函数，则 $f(kx+b)\ (k\neq0)$ 的一个原函数为____。

解：$\int f(x)\mathrm dx=F(2x+1)+C$。
$$\int f(kx+b)\mathrm dx=\frac1k\int f(kx+b)\mathrm d(kx+b)=\frac1k\int f(u)\mathrm du=\frac1k F(2u+1)+C=\frac1k F(2kx+2b+1)+C.$$

### 填空选择题 2
题：积分 $\displaystyle\int e^{2\cos x+1}\sin x\,\mathrm dx=$____。

解：$$\int e^{2\cos x+1}\sin x\,\mathrm dx=-\frac12\int e^{2\cos x+1}\mathrm d(2\cos x+1)=-\frac12 e^{2\cos x+1}+C.$$

### 填空选择题 3
题：设函数 $f(x)=e^{-x}$，则不定积分 $\displaystyle\int\frac{f'(\ln x)}{x}\,\mathrm dx=$____。

解：$$\int\frac{f'(\ln x)}{x}\mathrm dx=\int f'(\ln x)\mathrm d(\ln x)=f(\ln x)+C=e^{-\ln x}+C=\frac{1}{x}+C.$$

### 填空选择题 4
题：设 $\displaystyle\int f(x)\mathrm dx=\arcsin x+C$，则 $\displaystyle\int\frac{1}{f(x)}\mathrm dx=$____。

解：$\left[\int f(x)\mathrm dx\right]'=(\arcsin x)'=f(x)=\dfrac{1}{\sqrt{1-x^2}}$，则 $\dfrac{1}{f(x)}=x\sqrt{1-x^2}$。
$$\int\frac{1}{f(x)}\mathrm dx=\int x\sqrt{1-x^2}\,\mathrm dx=-\frac12\int\sqrt{1-x^2}\,\mathrm d(1-x^2)=\frac13(1-x^2)^{3/2}+C.$$

### 填空选择题 5
题：设 $\displaystyle\int f(x)\mathrm dx=F(x)+C$，则 $\displaystyle\int x f(2x^2-1)\,\mathrm dx=$____。
A. $\dfrac14 F(2x^2-1)+C$；B. $\dfrac12 F(2x^2-1)+C$；C. $2F(2x^2-1)+C$；D. $4F(2x^2-1)+C$。

解：A。$$\int x f(2x^2-1)\mathrm dx=\frac14\int f(2x^2-1)\mathrm d(2x^2-1)=\frac14 F(2x^2-1)+C.$$

### 解答题 1
题：求不定积分 $\displaystyle\int\frac{1}{3-2x^2}\,\mathrm dx$（原文记号略，实为 $\int\frac{1}{3-2x^2}\mathrm dx$ 型）。

解：$$\int\frac{1}{3-2x^2}\mathrm dx=-\frac12\int\frac{1}{x^2-\frac32}\mathrm dx=-\frac{1}{\sqrt6}\ln\left|\frac{x-\frac{\sqrt6}{2}}{x+\frac{\sqrt6}{2}}\right|+C=-\frac{1}{\sqrt6}\ln\left|\frac{2x-\sqrt6}{2x+\sqrt6}\right|+C.$$

### 解答题 2
题：求不定积分 $\displaystyle\int e^x\left(\frac{1}{x}+\ln x\right)\mathrm dx$。

解：$$\int e^x\left(\frac1x+\ln x\right)\mathrm dx=\int\frac{e^x}{x}\mathrm dx+\int e^x\ln x\,\mathrm dx=\int e^x\mathrm d(\ln x)+\int e^x\ln x\,\mathrm dx=e^x\ln x-\int e^x\ln x\,\mathrm dx+\int e^x\ln x\,\mathrm dx=e^x\ln x+C.$$

### 解答题 3
题：求不定积分 $\displaystyle\int\frac{1}{16\sin^2 x+9\cos^2 x}\,\mathrm dx$。

解：$$\int\frac{1}{16\sin^2 x+9\cos^2 x}\mathrm dx=\int\frac{\sec^2 x}{16\tan^2 x+9}\mathrm dx=\frac{1}{12}\int\frac{1}{16\tan^2 x+1}\mathrm d(\tan x)?=\frac{1}{12}\arctan\frac{4\tan x}{3}+C.$$
（更准确地：$\int\frac{\mathrm d(\tan x)}{16\tan^2 x+9}=\frac{1}{12}\arctan\frac{4\tan x}{3}+C$。）

### 解答题 4
题：求不定积分 $\displaystyle\int\frac{x}{1+\sqrt{x+1}}\,\mathrm dx$。

解：$$\int\frac{x}{1+\sqrt{x+1}}\mathrm dx\ \xrightarrow{u=\sqrt{x+1}}\ \int\frac{u^2-1}{1+u}\cdot2u\,\mathrm du=2\int(u^2-u)\mathrm du=\frac23 u^3-u^2+C=\frac23(x+1)^{3/2}-x-1+C=\frac23(x+1)^{3/2}-x+C.$$

### 解答题 5
题：求不定积分 $\displaystyle\int(2x+1)\ln x\,\mathrm dx$。

解：$$\int(2x+1)\ln x\,\mathrm dx=\int\ln x\,\mathrm d(x^2+x)=(x^2+x)\ln x-\int(x^2+x)\mathrm d(\ln x)=(x^2+x)\ln x-\int\frac{x^2+x}{x}\mathrm dx=(x^2+x)\ln x-\int(x+1)\mathrm dx=(x^2+x)\ln x-\frac12 x^2-x+C.$$

### 解答题 6
题：求不定积分 $\displaystyle\int\sqrt{1-x^2}\cdot x^2\cdot\arcsin x\,\mathrm dx$（原文记号略）。

解：令 $x=\sin t$，$$\int\sqrt{1-x^2}\,x^2\arcsin x\,\mathrm dx=\int\sqrt{1-\sin^2 t}\cdot t\cos t\,\mathrm dt=\int\cos^3 t\cdot t\,\mathrm dt=\frac12\int(1+\cos2t)\cdot t\,\mathrm dt=\frac14 t^2+\frac14\int t\,\mathrm d(\sin2t)$$
$$=\frac14 t^2+\frac14 t\sin2t-\frac14\int\sin2t\,\mathrm dt=\frac14 t^2+\frac14 t\sin2t+\frac18\cos2t+C=\frac14(\arcsin x)^2+\frac12 x\sqrt{1-x^2}\arcsin x+\frac18(1-2x^2)+C.$$

### 解答题 7
题：设 $f(\ln x)=\dfrac{\ln(1+x)}{x}$，求 $\displaystyle\int f(x)\,\mathrm dx$。

解：$$\int f(x)\mathrm dx\xlongequal{x=\ln u}\int f(\ln u)\mathrm du=\int\frac{\ln(1+u)}{u}\mathrm du=\int\ln(1+u)\mathrm d\left(\frac{1}{u}\right)?=\frac{\ln(1+u)}{u}+\int\frac{u}{u+1}\cdot\frac{1}{u}\mathrm du?$$
$$=\frac{\ln(1+u)}{u}-\int\frac{1}{u(u+1)}\mathrm du=\frac{\ln(1+u)}{u}+\ln\left|\frac{u}{u+1}\right|+C=\frac{\ln(1+e^x)}{e^x}+\ln\frac{e^x}{e^x+1}+C=\frac{\ln(1+e^x)}{e^x}+\ln\frac{e^x}{e^x+1}+C.$$

### 解答题 8
题：求不定积分 $\displaystyle\int\frac{\arctan x}{x^2(1+x^2)}\,\mathrm dx$。

解：$$\int\frac{\arctan x}{x^2(1+x^2)}\mathrm dx=\int\arctan x\left(\frac{1}{x^2}-\frac{1}{1+x^2}\right)\mathrm dx=\int\frac{\arctan x}{x^2}\mathrm dx-\int\frac{\arctan x}{1+x^2}\mathrm dx$$
$$=-\int\arctan x\,\mathrm d\left(\frac{1}{x}\right)-\int\arctan x\,\mathrm d(\arctan x)=\frac{\arctan x}{x}+\int\frac{1}{x}\cdot\frac{1}{1+x^2}\mathrm dx-\frac12(\arctan x)^2$$
$$=\frac{\arctan x}{x}+\int\left(\frac{1}{x}-\frac{x}{1+x^2}\right)\mathrm dx-\frac12(\arctan x)^2=\frac{\arctan x}{x}+\ln|x|-\frac12\ln(1+x^2)-\frac12(\arctan x)^2+C.$$
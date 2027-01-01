# 释疑解难转录

## 页面：高阶导数（info/1057/1116.htm）

### 图1
1. 哪些初等函数的高阶导数公式是应该了解的？

### 图2
答 了解较多的初等函数的高阶导数公式对初学者是有益的．以下一些初等函数的高阶导数公式在学习过程中经常被使用．

(1) $(e^x)^{(n)}=e^x$；$(a^x)^{(n)}=a^x(\ln a)^n$；

(2) $\left(\dfrac{1}{ax+b}\right)^{(n)}=\dfrac{(-1)^n n!}{(ax+b)^{n+1}}\,a^n$；

(3) $(\ln(ax+b))^{(n)}=\dfrac{(-1)^{n-1}(n-1)!}{(ax+b)^n}\,a^n$；

(4) $(\sin(ax+\beta))^{(n)}=a^n\sin\left(ax+\beta+\dfrac{n\pi}{2}\right)$，

$(\cos(ax+\beta))^{(n)}=a^n\cos\left(ax+\beta+\dfrac{n\pi}{2}\right)$；

(5) $(x^\mu)^{(n)}=\mu(\mu-1)\cdots(\mu-n+1)x^{\mu-n}$．

## 页面：函数求导法则（info/1057/1117.htm）

### 图1
1. 如果函数 $f(x)$ 和 $g(x)$ 在点 $x_0$ 处都不可导，那么函数 $f(x)\pm g(x)$ 或 $f(x)g(x)$ 在点 $x_0$ 处是否一定不可导？

### 图2
答：不一定．就是说：$f(x)$ 和 $g(x)$ 在点 $x_0$ 处不可导，但 $f(x)\pm g(x)$ 或 $f(x)g(x)$ 在点 $x_0$ 处仍有可能是可导的．

例如：取 $f(x)=|x|$，$g(x)=-|x|$，它们在 $x=0$ 处均不可导，但 $f(x)+g(x)=|x|-|x|=0$ 在 $x=0$ 处是可导的．同样，$f(x)g(x)=-x^2$ 在 $x=0$ 处可导．

### 图3
2. 如果函数 $g(x)$ 在点 $x_0$ 处或 $f(u)$ 在点 $u_0$ 处（其中 $u_0=g(x_0)$）不可导，那么复合函数 $f[g(x)]$ 在 $x_0$ 处是否一定不可导？

### 图4
答：不一定．复合函数求导法则中关于函数 $g,f$ 的条件是保证复合函数 $f\circ g$ 可导的充分条件，而不是必要条件．因此，函数 $g$ 或 $f$ 的可导性不满足时，复合函数 $f\circ g$ 仍有可能是可导的．

例如：(1) $g(x)=|x|$ 在 $x=0$ 处不可导，$f(u)=u^2$ 在 $u=g(0)=0$ 处可导，而 $f[g(x)]=[\,|x|\,]^2=x^2$ 在 $x=0$ 处可导．

(2) $g(x)=x^2$ 在 $x=0$ 处可导，$f(u)=|u|$ 在 $u=g(0)=0$ 处不可导，而 $f[g(x)]=|x^2|=x^2$ 在 $x=0$ 处可导．

(3) $g(x)=x+|x|$ 在 $x=0$ 处不可导，$f(u)=u-|u|$ 在 $u=g(0)=0$ 处也不可导，而 $f[g(x)]=x+|x|-\,|x+|x|\,|=0$ 在 $x=0$ 处可导．

### 图5
3. 如何求复合函数 $y=\ln|f(x)|$ 的导数？

### 图6
答：由于 $y=\ln|f(x)|=\ln\sqrt{f^2(x)}$，所以可设 $y=\ln u$，$u=\sqrt{v}$，$v=w^2$，$w=f(x)$．

$$y'=\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{\mathrm{d}y}{\mathrm{d}u}\cdot\frac{\mathrm{d}u}{\mathrm{d}v}\cdot\frac{\mathrm{d}v}{\mathrm{d}w}\cdot\frac{\mathrm{d}w}{\mathrm{d}x}=\frac{1}{u}\cdot\frac{1}{2\sqrt{v}}\cdot 2w\cdot f'(x)$$

$$=\frac{1}{\sqrt{f^2(x)}}\cdot\frac{1}{2\sqrt{f^2(x)}}\cdot 2f(x)\cdot f'(x)=\frac{1}{f(x)}\,f'(x)$$，

即 $\left(\ln|f(x)|\right)'=\dfrac{1}{f(x)}\,f'(x)$．

## 页面：导数概念（info/1057/1118.htm）

### 图1
1. 函数 $y=f(x)$ 在 $x_0$ 处的左导数定义是否可表示为 $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0-\Delta x)-f(x_0)}{-\Delta x}$？

### 图2
答：不可以．函数 $y=f(x)$ 在 $x=0$ 处的左导数是由左极限 $\lim\limits_{\Delta x\to 0^-}\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$ 定义的，此处 $\Delta x<0$，而极限 $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0-\Delta x)-f(x_0)}{-\Delta x}$ 中的 $\Delta x$ 本身既可取正值，也可取负值，所以 $-\Delta x$ 仍然可正可负．上述极限 $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0-\Delta x)-f(x_0)}{-\Delta x}$ 实际上表示的还是 $y=f(x)$ 在 $x_0$ 处的导数定义，并非左导数定义．

### 图3
2. $f'_+(x_0)$ 和 $f'(x_0^+)$ 相等吗？

### 图4
答：两者的意义不同．一般并不相等．$f'_+(x_0)$ 表示函数 $f(x)$ 在 $x_0$ 处的右导数，

$$f'_+(x_0)=\lim_{\Delta x\to 0^+}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$$，

而 $f'(x_0^+)$ 表示函数 $f(x)$ 的导函数 $f'(x)$ 在 $x_0$ 处的右极限，

$$f'(x_0^+)=\lim_{x\to x_0^+}f'(x)$$．

例如：$f(x)=\begin{cases}x^2\sin\dfrac{1}{x}, & x\neq 0\\[2pt] 0, & x=0\end{cases}$，当 $x\neq 0$ 时，$f'(x)=2x\sin\dfrac{1}{x}-\cos\dfrac{1}{x}$，

$\lim\limits_{x\to 0}f'(x)$ 不存在；而 $f'_+(0)=\lim\limits_{\Delta x\to 0^+}\dfrac{f(\Delta x)-f(0)}{\Delta x}=\lim\limits_{\Delta x\to 0^+}\dfrac{\Delta x^2\sin\dfrac{1}{\Delta x}}{\Delta x}=0$．

在一定条件下，$f'_+(x_0)$ 和 $f'(x_0^+)$ 相等，即有下面的命题成立．

设函数 $f(x)$ 在 $[x_0,x_0+\delta)$ 内连续，在 $(x_0,x_0+\delta)$ 内可导（$\delta>0$），且 $\lim\limits_{x\to x_0^+}f'(x)$ 存在，则 $f'_+(x_0)=\lim\limits_{x\to x_0^+}f'(x)$，即 $f'_+(x_0)=f'(x_0^+)$．

其证明需要用拉到朗日中值定理．

### 图5
3. 如果 $f(x)$ 在区间 $(a,b)$ 内可导，$x_0\in(a,b)$，导函数 $f'(x)$ 在 $x_0$ 处不连续，那么 $x_0$ 是导函数 $f'(x)$ 的哪一类间断点．

### 图6
答：按假定，$f'(x)$ 在 $x_0$ 处不连续，则必有下列两种情形之一出现：

(1) $f'(x)$ 在点 $x_0$ 处的左、右极限 $f'_-(x_0^-)$，$f'_+(x_0^+)$ 都存在；

(2) $f'(x)$ 在点 $x_0$ 处的左、右极限至少有一个不存在．

考察(1)，由问题 2 解答中介绍的命题必有 $f'_-(x_0^-)=f'_-(x_0)$，$f'_+(x_0^+)=f'_+(x_0)$．

由假定 $f(x)$ 在 $x_0$ 处可导，则 $f'_-(x_0)=f'_+(x_0)=f'(x_0)$，故有 $f'_-(x_0^-)=f'_+(x_0^+)=f'(x_0)$，

这与 $f'(x)$ 在 $x_0$ 处不连续的假设矛盾．

故在题设条件下，情形(1)不可能出现，因此 $x_0$ 是导函数 $f'(x)$ 的第二类间断点．

### 图7
4. 有人认为，如果函数 $f(x)$ 在一点 $x_0$ 处可导，则必存在 $x_0$ 的一个邻域 $U(x_0,\delta)$，$f(x)$ 在此邻域内处处可导．这种说法正确吗？

### 图8
答：错．例如设狄立克莱函数 $D(x)=\begin{cases}1, & x\text{为无理数}\\ 0, & x\text{为有理数}\end{cases}$，狄立克莱函数是有界函数，再

设 $f(x)=x^2D(x)$，则 $\lim\limits_{x\to 0}\dfrac{f(x)-f(0)}{x}=\lim\limits_{x\to 0}\dfrac{x^2D(x)-0}{x}=\lim\limits_{x\to 0}xD(x)=0$，说明 $f(x)$ 在

$x=0$ 处可导，且 $f'(0)=0$．但如果在 $x=0$ 的任何邻域 $U(x_0,\delta)$ 内取一点 $x_0\neq 0$，则 $x_0$

为函数 $f(x)$ 的间断点，故而必不可导．

### 图9
5. 已知 $f(x)=(x-a)\varphi(x)$，$\varphi(x)$ 为连续函数，求 $f'(a)$．有人这样解：因为

$f'(x)=\varphi(x)+(x-a)\varphi'(x)$，所以 $f'(a)=\varphi(a)+(a-a)\varphi'(a)=\varphi(a)$．这样的解法正确吗？

### 图10
答：错．$\varphi(x)$ 为连续函数，未必可导，所以 $\varphi'(x)$ 无意义．

正确的解法要用一点处导数的定义：

$$f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}=\lim_{x\to a}\frac{(x-a)\varphi(x)-0}{x-a}=\lim_{x\to a}\varphi(x)=\varphi(a)$$．

### 图11
6. 若函数 $f(x)$ 处处可导，且 $\lim\limits_{x\to\infty}f(x)=C$（常数），则必有 $\lim\limits_{x\to\infty}f'(x)=0$．这是正确的吗？

### 图12
答：不一定．出现这一结论主要基于几何上的考虑，认为当 $\lim\limits_{x\to\infty}f(x)=C$（常数）时，

曲线 $y=f(x)$ 有水平渐近线，自然曲线的切线趋于水平，从而得出 $\lim\limits_{x\to\infty}f'(x)=0$．但是要注意水平渐近线不是切线，两者不能混淆．例如 $f(x)=\dfrac{1}{x}\sin\dfrac{1}{x}$，只要 $x\neq 0$，$f(x)$ 处处

可导，并且 $\lim\limits_{x\to\infty}f(x)=\lim\limits_{x\to\infty}\dfrac{1}{x}\sin x^2=0$，但是 $\lim\limits_{x\to\infty}f'(x)=\lim\limits_{x\to\infty}\left[-\dfrac{1}{x^2}\sin\dfrac{1}{x}+2\cos x^2\right]$ 不

存在，自然就不会有 $\lim\limits_{x\to\infty}f'(x)=0$．

（转录注：原图此处 sin 的宗量前后不一致——定义处为 $\sin\frac{1}{x}$，极限与导数式中出现 $\sin x^2$、$\sin\frac{1}{x}$ 混用，按原图照录。）

### 图13
7. 设函数 $y=f(x)$ 在点 $x_0$ 的一个邻域内有定义，是否可将极限

$$\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x)-f(x_0-\Delta x)}{2\Delta x}$$

作为函数 $y=f(x)$ 在点 $x_0$ 处的导数定义？

### 图14
解：不可以，事实上，当极限 $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$ 存在时，极限

$$\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x)-f(x_0-\Delta x)}{2\Delta x}=\lim_{\Delta x\to 0}\left[\frac{f(x_0+\Delta x)-f(x_0)}{2\Delta x}+\frac{f(x_0)-f(x_0-\Delta x)}{2\Delta x}\right]$$

$$=\frac{1}{2}f'(x_0)+\frac{1}{2}f'(x_0)=f'(x_0)$$．

但反之，极限 $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0+\Delta x)-f(x_0-\Delta x)}{2\Delta x}$ 存在，不能保证 $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$ 也存

在．由于前者极限存在与 $f(x)$ 在 $x_0$ 处的函数值无关，例如，对函数 $f(x)=\cos\dfrac{1}{x}$，有

$$\lim_{\Delta x\to 0}\frac{f(0+\Delta x)-f(0-\Delta x)}{2\Delta x}=\lim_{\Delta x\to 0}\frac{\cos\dfrac{1}{\Delta x}-\cos\dfrac{1}{-\Delta x}}{2\Delta x}=0$$，

但是显然 $f(x)=\cos\dfrac{1}{x}$ 在 $x=0$ 处不连续，一定不可导．即便是函数 $f(x)$ 在 $x_0$ 处连续，

极限 $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0+\Delta x)-f(x_0-\Delta x)}{2\Delta x}$ 也存在，也有可能 $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$ 不存在．

例如 $f(x)=|x|$ 在 $x=0$ 处连续，并且

$$\lim_{\Delta x\to 0}\frac{f(0+\Delta x)-f(0-\Delta x)}{2\Delta x}=\lim_{\Delta x\to 0}\frac{|\Delta x|-|-\Delta x|}{2\Delta x}=0$$，

但 $f(x)=|x|$ 在 $x=0$ 处不可导．

所以不可以将极限 $\lim\limits_{\Delta x\to 0}\dfrac{f(x_0+\Delta x)-f(x_0-\Delta x)}{2\Delta x}$ 作为函数 $y=f(x)$ 在点 $x_0$ 处的导数

定义．

## 页面：函数的微分（info/1057/1119.htm）

### 图1
1. 函数 $y=f(x)$ 的微分 $\mathrm{d}y=f'(x)\Delta x$ 中的 $\Delta x$ 是否一定要绝对值很小？

### 图2
答 按照微分的定义，并不一定要求 $|\Delta x|$ 很小，如果函数 $y=f(x)$ 在点 $x$ 处可微分，那么函数 $f(x)$ 在该点处的增量 $\Delta y=f'(x)\Delta x+o(\Delta x)$，微分 $\mathrm{d}y=f'(x)\Delta x$，它们都是 $\Delta x$ 的函数，只要在函数的定义域内，不论 $|\Delta x|$ 大小，$\Delta y=f'(x)\Delta x+o(\Delta x)$，$\mathrm{d}y=f'(x)\Delta x$ 均成立．

但在某些问题中，例如利用微分进行近似计算，以 $\mathrm{d}y$ 近似代替 $\Delta y$，此时要求 $|\Delta x|$ 比较小，否则误差 $o(\Delta x)$ 就可能较大，近似程度就比较差．

## 页面：隐函数、参数方程求导数、相关变化率（info/1057/1120.htm）

### 图1
1. 在求由参数方程 $\begin{cases}x=a\cos t,\\ y=b\sin t\end{cases}$ 确定的函数 $y=f(x)$ 的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$ 时，试

问下面这种解法对吗？

$$y'=\frac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\frac{b\cos t}{-a\sin t}=-\frac{b}{a}\cot t，\ y''=(y')'=-\frac{b}{a}(-\csc^2 t)=\frac{b}{a}\csc^2 t$$，

### 图2
答 不对．上述解法中一阶导数是正确的，而二阶导数的求法是错误的．二阶导数 $y''=\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$ 是一阶导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 关于 $x$ 的导数，而不是 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 关于 $t$ 的导数．正确的解法是：

$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\mathrm{d}}{\mathrm{d}x}\left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)=\frac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(-\dfrac{b}{a}\cot t\right)}{\dfrac{\mathrm{d}}{\mathrm{d}t}(a\cos t)}=-\frac{b}{a^2}\csc^3 t$$．

### 图3
2. 利用对数法求函数 $y=\dfrac{x\sqrt{x+1}}{(x+2)^2}$ 的导数时应注意些什么？

### 图4
答：如果等式两边取对数，则等式两边必须都大于零，故不妨两边都取绝对值，在再

取对数 $\ln|y|=\ln\left|\dfrac{x\sqrt{x+1}}{(x+2)^2}\right|=\ln|x|+\dfrac{1}{2}\ln|x+1|-2\ln|x+2|$，再两边求导，其中

$$(\ln|y|)'=\frac{1}{y}\,y'，\ (\ln|x|)'=\frac{1}{x}，\ (\ln|x+1|)'=\frac{1}{x+1}，\ (\ln|x+2|)'=\frac{1}{x+2}$$．

（参见释疑解难一栏中函数求导法则问题 3）

从而得到

$$\frac{1}{y}\,y'=\frac{1}{x}+\frac{1}{2(x+1)}-\frac{2}{x+2}$$，

$$y'=\frac{x\sqrt{x+1}}{(x+2)^2}\left[\frac{1}{x}+\frac{1}{2(x+1)}-\frac{2}{x+2}\right]=\frac{\sqrt{x+1}}{(x+2)^2}+\frac{x}{2(x+2)^2\sqrt{x+1}}-\frac{2x\sqrt{x+1}}{(x+2)^3}$$，

如果直接对等式两边取对数 $\ln y=\ln\dfrac{x\sqrt{x+1}}{(x+2)^2}$ 后两边求导，所得结果完全一致，故而

计算时可以省略取绝对值这一步．

## 页面：洛必达法则（info/1057/1121.htm）

### 图1
洛必达法则

1. 利用洛必达法则求未定式极限要注意哪些问题？

### 图2
答：(1) 考察计算的极限是不是未定式，如果不是未定式就不能使用洛必达法则．例如，$\lim\limits_{x\to 0}\dfrac{1-\cos x}{1+x^2}=\lim\limits_{x\to 0}\dfrac{(1-\cos x)'}{(1+x^2)'}=\lim\limits_{x\to 0}\dfrac{\sin x}{2x}=\dfrac{1}{2}$，这样计算是错的，因为极限

$\lim\limits_{x\to 0}\dfrac{1-\cos x}{1+x^2}$ 不是 $\dfrac{0}{0}$ 型的未定式，事实上，$\lim\limits_{x\to 0}\dfrac{1-\cos x}{1+x^2}=\dfrac{1-1}{1+1}=0$．

(2) 一般来说，在利用公式 $\lim\dfrac{f(x)}{g(x)}=\lim\dfrac{f'(x)}{g'(x)}$ 计算极限的过程中，只有公式右端

计算比左端简洁时才适合使用洛必达法则．

(3) 如果极限 $\lim\dfrac{f'(x)}{g'(x)}$ 不存在，计算极限 $\lim\dfrac{f(x)}{g(x)}$ 就不能应用洛必达法则，但是不

能说明极限 $\lim\dfrac{f(x)}{g(x)}$ 不存在．例如，极限 $\lim\limits_{x\to 0}\dfrac{x^2\sin\dfrac{1}{x}}{\sin x}$ 虽属于 $\dfrac{0}{0}$ 型，但 $\lim\limits_{x\to 0}\dfrac{\left(x^2\sin\dfrac{1}{x}\right)'}{(\sin x)'}$

$=\lim\limits_{x\to 0}\dfrac{2x\sin\dfrac{1}{x}-\cos\dfrac{1}{x}}{\cos x}$ 不存在，故求该极限时不能利用洛必达法则，实际上

$$\lim_{x\to 0}\frac{x^2\sin\dfrac{1}{x}}{\sin x}=\lim_{x\to 0}\left(\frac{x}{\sin x}\cdot x\sin\frac{1}{x}\right)=0$$．

又例如，极限 $\lim\limits_{x\to+\infty}\dfrac{x+\sin x}{x}$ 虽属于 $\dfrac{\infty}{\infty}$ 型，但 $\lim\limits_{x\to 0}\dfrac{(x+\sin x)'}{(x)'}=\lim\limits_{x\to 0}\dfrac{1+\cos x}{1}$ 不存在，故求

该极限时同样不能利用洛必达法则，而实际上 $\lim\limits_{x\to+\infty}\dfrac{x+\sin x}{x}=\lim\limits_{x\to+\infty}\left(1+\dfrac{\sin x}{x}\right)=1$．

（转录注：原图此处求导后极限的下标写作 $x\to 0$，与上下文 $x\to+\infty$ 不一致，按原图照录。）

(4) 应用洛必达法则计算未定式的极限，如果 $\lim\dfrac{f'(x)}{g'(x)}$ 仍是未定式，并满足洛必达

法则的条件，则可以继续使用洛必达法则．

(5) 在应用洛必达法则计算未定式的极限时，如果出现极限 $\lim\dfrac{f^{(n)}(x)}{g^{(n)}(x)}$ 始终是 $\dfrac{\infty}{\infty}$ 型

未定式，则不能用洛必达法则计算．例如，$\lim\limits_{x\to+\infty}\dfrac{\mathrm{e}^x-\mathrm{e}^{-x}}{\mathrm{e}^x+\mathrm{e}^{-x}}$ 是 $\dfrac{\infty}{\infty}$ 型未定式，但 $\lim\limits_{x\to+\infty}\dfrac{(\mathrm{e}^x-\mathrm{e}^{-x})'}{(\mathrm{e}^x+\mathrm{e}^{-x})'}$

$=\lim\limits_{x\to+\infty}\dfrac{\mathrm{e}^x+\mathrm{e}^{-x}}{\mathrm{e}^x-\mathrm{e}^{-x}}$ 是 $\dfrac{\infty}{\infty}$ 型未定式，$\lim\limits_{x\to+\infty}\dfrac{(\mathrm{e}^x+\mathrm{e}^{-x})'}{(\mathrm{e}^x-\mathrm{e}^{-x})'}=\lim\limits_{x\to+\infty}\dfrac{\mathrm{e}^x-\mathrm{e}^{-x}}{\mathrm{e}^x+\mathrm{e}^{-x}}$ 又回到原来形式．故需要

用其他方法解决：$\lim\limits_{x\to+\infty}\dfrac{\mathrm{e}^x-\mathrm{e}^{-x}}{\mathrm{e}^x+\mathrm{e}^{-x}}=\lim\limits_{x\to+\infty}\dfrac{1-\mathrm{e}^{-2x}}{1+\mathrm{e}^{-2x}}=1$．

(6) 应用洛必达法则计算未定式极限通常比其他方法简单，但是对于少数的未定式极

限应用洛必达法则并不简单，甚至很繁琐．例如，计算极限

$$\lim_{x\to 0}\frac{\mathrm{e}^x-\mathrm{e}^{\sin x}}{x-\sin x}=\lim_{x\to 0}\frac{\mathrm{e}^x-\mathrm{e}^{\sin x}\cos x}{1-\cos x}=\lim_{x\to 0}\frac{\mathrm{e}^x-\mathrm{e}^{\sin x}\cos^2 x+\mathrm{e}^{\sin x}\sin x}{\sin x}$$

$$=\lim_{x\to 0}\frac{\mathrm{e}^x-\mathrm{e}^{\sin x}\cos^3 x+\mathrm{e}^{\sin x}\sin 2x+\dfrac{1}{2}\mathrm{e}^{\sin x}\sin 2x+\mathrm{e}^{\sin x}\cos x}{\cos x}=1$$

如果用等价无穷小替换的方法却很简单，如

$$\lim_{x\to 0}\frac{\mathrm{e}^x-\mathrm{e}^{\sin x}}{x-\sin x}=\lim_{x\to 0}\mathrm{e}^{\sin x}\,\frac{\mathrm{e}^{x-\sin x}-1}{x-\sin x}=\lim_{x\to 0}\mathrm{e}^{\sin x}\,\frac{x-\sin x}{x-\sin x}=1$$．

显然，应用洛必达法则计算这个极限并没有达到简化计算的目的．因此，在使用洛必

达法则解题时，为了避免复杂的计算，应能化简尽可能先化简，并综合运用以下方法：函

数的连续性与极限四则运算法则；适当的恒等变形（如分子或分母有理化、三角恒等式等）；

利用已知极限和等价无穷小代换；利用换元法（即复合函数求极限）等．

### 图3
2. 可以利用洛必达法则来证明重要极限 $\lim\limits_{x\to 0}\dfrac{\sin x}{x}=1$ 吗？

### 图4
答：不可以．如果使用洛必达法则，那么有

$$\lim_{x\to 0}\frac{\sin x}{x}=\lim_{x\to 0}\frac{(\sin x)'}{(x)'}=\lim_{x\to 0}\frac{\cos x}{1}=1$$，

上述等式与结论当然是正确的，但在以上使用洛必达法则的过程中，用到了求导公式

$$(\sin x)'=\cos x$$，

而此公式在教材中正是建立在极限 $\lim\limits_{x\to 0}\dfrac{\sin x}{x}=1$ 的基础上，故利用洛必

达法则来证明这极限在逻辑上就犯了循环论证的错误．

### 图5
3. 可以用洛必达法则求数列极限吗？

### 图6
答：因为对数列来说不存在导数，所以不能直接用洛必达法则求数列的极限，但对于

"$\dfrac{0}{0}$" 及 "$\dfrac{\infty}{\infty}$" 的数列极限 $\lim\limits_{n\to\infty}\dfrac{x_n}{y_n}$，可以间接地使用洛必达法则来求它们．

例如：构造 "$\dfrac{0}{0}$" 或 "$\dfrac{\infty}{\infty}$" 的函数极限 $\lim\limits_{x\to+\infty}\dfrac{f(x)}{g(x)}$，其中 $x_n=f(n)$，$y_n=g(n)$，

（$n\in\mathbf{N}^+$）．如果该极限满足洛必达法则的条件，那么先利用洛必达法则求出极限

$\lim\limits_{x\to+\infty}\dfrac{f(x)}{g(x)}$，然后利用 $\lim\limits_{n\to\infty}\dfrac{x_n}{y_n}=\lim\limits_{n\to\infty}\dfrac{f(n)}{g(n)}=\lim\limits_{x\to+\infty}\dfrac{f(x)}{g(x)}$ 得出所求的极限．值得注意的是：

当 $\lim\limits_{x\to+\infty}\dfrac{f(x)}{g(x)}$ 不存在时，不能断定 $\lim\limits_{n\to\infty}\dfrac{x_n}{y_n}$ 也不存在．

## 页面：微分中值定理（info/1057/1122.htm）

### 图1
微分中值定理

1. 如果函数 $f(x)$ 在 $[a,b]$ 上满足罗尔定理的条件，那么在 $(a,b)$ 内至少存在一点 $\xi$，使 $f'(\xi)=0$，问 $\xi$ 是否为 $f(x)$ 的极值点？

### 图2
答：不一定．例如：函数 $f(x)=\dfrac{x^3}{4}(5-3x)$ 在 $[-1,2]$ 上满足罗尔定理的条件，若令

$$f'(x)=\frac{3x^2}{4}(5-4x)=0$$

可得 $\xi_1=0$，$\xi_2=\dfrac{5}{4}$，由 $f(x)$ 在 $(-1,\dfrac{5}{4})$ 内单调增加可知 $\xi_1=0$ 并

不是 $f(x)$ 的极值点．

事实上，罗尔定理结论中的点 $\xi$ 在 $(a,b)$ 内可以存在多个，其中有的 $\xi$ 可能是 $f(x)$ 的

极值点，但未必所有的 $\xi$ 都是 $f(x)$ 的极值点．

### 图3
2. 设函数 $f(x),F(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $F'(x)\neq 0$，$x\in(a,b)$．由

于 $f(x),F(x)$ 在 $[a,b]$ 上都满足拉格朗日中值定理的条件，故存在 $\xi\in(a,b)$，使

$$f(b)-f(a)=f'(\xi)(b-a)，\ F(b)-F(a)=F'(\xi)(b-a)$$，

又，$F'(x)\neq 0$，$x\in(a,b)$，以上两式相除，即有

$$\frac{f(b)-f(a)}{F(b)-F(a)}=\frac{f'(\xi)(b-a)}{F'(\xi)(b-a)}=\frac{f'(\xi)}{F'(\xi)}$$．

问，以上证明柯西中值定理的方法对吗？

### 图4
答：这个证明方法是错误的．因为对于两个不同的函数 $f(x),F(x)$，拉格朗日中值定

理公式中的 $\xi$ 未必相同，就是说，在 $(a,b)$ 内不一定存在同一个 $\xi$，使

$$f(b)-f(a)=f'(\xi)(b-a)，\ F(b)-F(a)=F'(\xi)(b-a)$$．例如，对于 $f(x)=x^2$，在 $[0,1]$

上使拉格朗日中值定理成立的 $\xi=\dfrac{1}{2}$，对 $F(x)=x^3$，在 $[0,1]$ 上相应的 $\xi=\dfrac{\sqrt{3}}{3}$．

### 图5
3. 当函数 $f(x)$ 在 $[a,b]$ 上满足拉格朗日中值定理条件时，对区间 $(a,b)$ 内的任一点

$\xi$，可否在区间 $(a,b)$ 内找到两点 $x_1,x_2$，使 $f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)$？

### 图6
答：一般不可能．例如函数 $f(x)=x^3$ 在 $[-1,1]$ 上满足拉格朗日中值定理的条件，且

有 $f'(x)=3x^2$．对 $\xi=0$，有 $f'(\xi)=0$．由于 $f(x)$ 在区间 $(-1,1)$ 内单调增加，从而不

存在两点 $x_1,x_2$（$x_1\neq x_2$），使 $f(x_2)=f(x_1)$，即 $f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)$ 不成立．

## 页面：泰勒公式（info/1057/1124.htm）

### 图1
泰勒公式

1. 泰勒公式的拉格朗日型余项 $R_n(x)=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$ 中的 $\xi$ 与哪些量有关？又

问当 $x$ 固定时，是否成立 $\lim\limits_{n\to\infty}R_n(x)=0$？

### 图2
答：$\xi$ 是介于 $x,x_0$ 之间的值，它与 $x,x_0$ 有关，又由于随着 $n$ 的变化，$\xi$ 也会变化，因

此可以认为 $\xi$ 与 $x,x_0,n$ 有关．

当 $x$ 固定时，等式 $\lim\limits_{n\to\infty}R_n(x)=0$ 不一定成立．例如 $f(x)=\dfrac{1}{1-x}$ 在 $(-\infty,1)$ 内有任意

阶导数，且

$$\frac{1}{1-x}=1+x+x^2+\cdots+x^n+R_n(x)$$

取 $x=-2$，则 $R_n(-2)=\dfrac{1}{3}-\left[1-2+2^2-\cdots+(-1)^n 2^n\right]=(-1)^{n+1}\dfrac{2^{n+1}}{4}$，显然

$$\lim_{n\to\infty}R_n(-2)\neq 0$$．

（转录注：原图化简结果的分母为 4；按 $R_n(-2)=\frac{(-2)^{n+1}}{3}$ 直接计算应为 3，疑为原书排版之误，按原图照录。）

### 图3
2. 函数 $f(x)=\sin x$ 麦克劳林公式可写成

$$\sin x=x-\frac{1}{3!}x^3+\frac{1}{5!}x^5-\cdots+\frac{(-1)^{2m-1}}{(2m-1)!}x^{2m-1}+\frac{\sin\left[\theta x+m\dfrac{\pi}{2}\right]}{(2m)!}x^{2m}$$　　(1)

吗？

### 图4
答：我们知道，函数 $f(x)=\sin x$ 的麦克劳林公式为

$$\sin x=x-\frac{1}{3!}x^3+\frac{1}{5!}x^5-\cdots+\frac{(-1)^{2m-1}}{(2m-1)!}x^{2m-1}+\frac{\sin\left[\theta x+(2m+1)\dfrac{\pi}{2}\right]}{(2m+1)!}x^{2m+1}$$　　(2)

事实上，公式(1)及(2)都是 $\sin x$ 的麦克劳林公式．区别在于(2)式为 $\sin x$ 的 $2m$ 阶麦克劳

林公式，而(1)式为 $\sin x$ 的 $2m-1$ 阶麦克劳林公式．用它们来近似 $\sin x$，近似值是一样的，

因为 $f^{(2m)}(0)=0$．但在估计误差时，$R_{2m}(x)$ 来估计要比用 $R_{2m-1}(x)$ 来估计所得误差要

小，所以，将 $\sin x$ 的麦克劳林公式写成(2)式，精确度提高了一阶，当然较好．
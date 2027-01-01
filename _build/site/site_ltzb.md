# 例题增补转录

> 来源:同济「高等数学同步课堂」官网 https://gaoshutongbu.tongji.edu.cn 「例题增补」栏目 8 个页面(info/1058/1147–1154.htm)。
> 页面正文为公式渲染 GIF 图(共 36 张,已存于 `ltzb\` 目录,命名 `p页码_序号.gif`),本文件为逐图人工转录。
> 转录日期:2027-01-01。题干与解答分开转录;原图中的排版笔误以「(原图如此)」标注,未作改动。

## 页面:高阶导数(info/1058/1147.htm)

### 例题1
题:* 求下列函数的 $n$ 阶导数的一般表达式:
(1) $y=\dfrac{ax+b}{cx+d}\ (ad-bc\neq 0,\ c\neq 0)$;
(2) $y=\dfrac{1}{x^2+4x-12}$;
(3) $y=\cos^4 x$.

解:
(1) $y=\dfrac{a}{c}+\dfrac{bc-ad}{c^2}\cdot\dfrac{1}{x+\dfrac{d}{c}}$,$\dfrac{\mathrm{d}^n y}{\mathrm{d}x^n}=\dfrac{bc-ad}{c^2}\cdot\dfrac{(-1)^n n!}{\left(x+\dfrac{d}{c}\right)^{n+1}}$.

(2) $y=\dfrac{1}{x^2+4x-12}=\dfrac{1}{(x-2)(x+6)}=\dfrac{1}{8}\left(\dfrac{1}{x-2}-\dfrac{1}{x+6}\right)$,

$$\frac{\mathrm{d}^n y}{\mathrm{d}x^n}=\frac{1}{8}\left[\frac{(-1)^n n!}{(x-2)^{n+1}}-\frac{(-1)^n n!}{(x+6)^{n+1}}\right]=\frac{(-1)^n n!}{8}\left[\frac{1}{(x-2)^{n+1}}-\frac{1}{(x+6)^{n+1}}\right].$$

(3) $y=\cos^4 x=\left(\dfrac{1+\cos 2x}{2}\right)^2=\dfrac{1}{4}\left[1+2\cos 2x+\dfrac{1+\cos 4x}{2}\right]=\dfrac{1}{8}(3+4\cos 2x+\cos 4x)$,

$$\frac{\mathrm{d}^n y}{\mathrm{d}x^2}\text{(原图分母如此,疑为 }\mathrm{d}x^n\text{ 之误)}=\frac{1}{8}\left[0+4\cos\left(2x+\frac{n\pi}{2}\right)\cdot 2^n+\cos\left(4x+\frac{n\pi}{2}\right)\cdot 4^n\right]$$

$$=2^{n-1}\cos\left(2x+\frac{n\pi}{2}\right)+2^{2n-3}\cos\left(4x+\frac{n\pi}{2}\right).$$

## 页面:函数求导法则(info/1058/1148.htm)

### 例题1
题:设 $f(x)=a^{a^x}+x^{a^a}+a^{x^a}$(其中 $a>0,\ a\neq 1$),求 $f'(x)$.

解:
$$f'(x)=a^{a^x}\ln a\cdot a^x\ln a+a^a x^{a^a-1}+a^{x^a}\ln a\cdot ax^{a-1}$$
$$=a^{a^x}a^x(\ln a)^2+a^a x^{a^a-1}+a^{x^a+1}x^{a-1}\ln a.$$

### 例题2
题:设 $y=\log_{\varphi(x)}f(x)$,其中 $\varphi(x)$,$f(x)$ 均为可导函数,且 $\varphi(x)>0$,$\varphi(x)\neq 1$,$f(x)>0$,求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$.

解:
$$\frac{\mathrm{d}y}{\mathrm{d}x}=\left[\frac{\ln f(x)}{\ln\varphi(x)}\right]'=\frac{f'(x)\ln\varphi(x)-\varphi'(x)\ln f(x)}{(\ln\varphi(x))^2}$$
$$=\frac{1}{\ln\varphi(x)}\left[\frac{f'(x)}{f(x)}-\frac{\varphi'(x)}{\varphi(x)}\log_{\varphi(x)}f(x)\right].$$

## 页面:导数概念(info/1058/1149.htm)

### 例题1
题:已知函数 $f(x)$ 在 $x=x_0$ 处连续,且 $\lim\limits_{x\to x_0}\dfrac{f(x)}{x-x_0}=A$($A$ 为常数),问 $f'(x_0)$ 是否存在?

解:函数 $f(x)$ 在 $x=x_0$ 处连续,则有 $\lim\limits_{x\to x_0}f(x)=f(x_0)$,又

$$\lim_{x\to x_0}f(x)=\lim_{x\to x_0}\frac{f(x)}{x-x_0}\cdot(x-x_0)=0,$$

故 $f(x_0)=0$.

从而 $f'(x_0)=\lim\limits_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}=\lim\limits_{x\to x_0}\dfrac{f(x)}{x-x_0}=A$,即 $f'(x_0)$ 存在且等于 $A$.

### 例题2
题:已知函数 $f(x)=\begin{cases} g(x)\cos\dfrac{1}{x}, & x\neq 0,\\[2mm] 0, & x=0,\end{cases}$ 函数 $g(x)$ 满足 $g(0)=0$ 及 $g'(0)=0$,试求 $f'(0)$.

解:
$$f'(0)=\lim_{x\to 0}\frac{f(x)-f(0)}{x-0}=\lim_{x\to 0}\frac{g(x)\cos\dfrac{1}{x}}{x}$$
$$=\lim_{x\to 0}\frac{g(x)-g(0)}{x-0}\cos\frac{1}{x},$$

由 $\left|\cos\dfrac{1}{x}\right|\leqslant 1$,$\lim\limits_{x\to 0}\dfrac{g(x)-g(0)}{x-0}=g'(0)=0$ 得 $f'(0)=0$.

## 页面:隐函数、参数方程求导数、相关变化率(info/1058/1150.htm)

### 例题1
题:求由方程 $\sin(xy)-\ln\dfrac{x+1}{y}=1$ 确定的隐函数在 $x=0$ 处的导数.

解:当 $x=0$ 时,$y=\mathrm{e}$,方程两端关于 $x$ 分别求导,得

$$\cos(xy)(y+xy')-\frac{1}{x+1}+\frac{1}{y}y'=0,$$

将 $x=0$,$y=\mathrm{e}$ 代入上式得

$$y'\big|_{x=0}=\mathrm{e}-\mathrm{e}^2.$$

### 例题2
题:求由参数方程 $\begin{cases}\mathrm{e}^x=3t^2+2t+1,\\[1mm] t\sin y-y+\dfrac{\pi}{2}=0\end{cases}$ 所确定的函数在对应 $t=0$ 处的导数.

解:参数方程两端关于 $t$ 分别求导,得

$$\begin{cases}\mathrm{e}^x\dfrac{\mathrm{d}x}{\mathrm{d}t}=6t+2,\\[2mm] t\cos y\dfrac{\mathrm{d}y}{\mathrm{d}t}+\sin y-\dfrac{\mathrm{d}y}{\mathrm{d}t}=0,\end{cases}\quad\text{即}\quad\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}=2\mathrm{e}^{-x}(3t+1),\\[2mm] \dfrac{\mathrm{d}y}{\mathrm{d}t}=\dfrac{\sin y}{1-t\cos y}.\end{cases}$$

因此 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\mathrm{d}y/\mathrm{d}t}{\mathrm{d}x/\mathrm{d}t}=\dfrac{\mathrm{e}^x\sin y}{2(3t+1)(1-t\cos y)}$,当 $t=0$ 时,$x=0$,$y=\dfrac{\pi}{2}$,故 $\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{t=0}=\dfrac{1}{2}$.

### 例题3
题:求由方程 $x^y+y^x=1$ 所确定隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$.

解:先将方程写成指数函数形式 $\mathrm{e}^{y\ln x}+\mathrm{e}^{x\ln y}=1$,然后在方程两端关于 $x$ 分别求导,得

$$\mathrm{e}^{y\ln x}\left(y'\ln x+\frac{y}{x}\right)+\mathrm{e}^{x\ln y}\left(\ln y+x\frac{y'}{y}\right)=0,$$

即

$$x^y\left(y'\ln x+\frac{y}{x}\right)+y^x\left(\ln y+x\frac{y'}{y}\right)=0,$$

故

$$y'=-\frac{y^x\ln y+yx^{y-1}}{x^y\ln x+xy^{x-1}},$$

其中 $y$ 由方程 $x^y+y^x=1$ 所确定.

## 页面:洛必达法则(info/1058/1151.htm)

### 例题1
题:求极限 $\lim\limits_{x\to 0}\left[\dfrac{a^{x+1}+b^{x+1}+c^{x+1}}{a+b+c}\right]^{\frac{1}{x}}$,其中常数 $a,b,c$ 均大于零且不等于 1.

解:这是未定式"$1^\infty$"型,应先化为"$\dfrac{0}{0}$"或"$\dfrac{\infty}{\infty}$"型,然后再利用洛必达法则,于是

$$\lim_{x\to 0}\left[\frac{a^{x+1}+b^{x+1}+c^{x+1}}{a+b+c}\right]^{\frac{1}{x}}=\mathrm{e}^{\lim\limits_{x\to 0}\frac{\ln(a^{x+1}+b^{x+1}+c^{x+1})-\ln(a+b+c)}{x}}$$

$$=\mathrm{e}^{\lim\limits_{x\to 0}\frac{a^{x+1}\ln a+b^{x+1}\ln b+c^{x+1}\ln c}{a^{x+1}+b^{x+1}+c^{x+1}}}$$

$$=\mathrm{e}^{\frac{a\ln a+b\ln b+c\ln c}{a+b+c}}=(a^a b^b c^c)^{\frac{1}{a+b+c}}.$$

### 例题2
题:求极限 $\lim\limits_{x\to 0}\dfrac{\sin^2 x-x^2\cos^2 x}{x^2\sin^2 x}$.

解:虽然本题是未定式"$\dfrac{0}{0}$"型,可以利用洛必达法则来求极限,但如果先将极限形式作些简化,然后再使用洛必达法则可以使求解过程简化:

$$\lim_{x\to 0}\frac{\sin^2 x-x^2\cos^2 x}{x^2\sin^2 x}=\lim_{x\to 0}\frac{(\sin x+x\cos x)(\sin x-x\cos x)}{x^4}$$

$$=\lim_{x\to 0}\left[\frac{\sin x}{x}+\cos x\right]\left[\frac{\sin x-x\cos x}{x^3}\right],$$

因为 $\lim\limits_{x\to 0}\left[\dfrac{\sin x}{x}+\cos x\right]=2$,

$$\lim_{x\to 0}\frac{\sin x-x\cos x}{x^3}=\lim_{x\to 0}\frac{\cos x-\cos x+x\sin x}{3x^2}=\lim_{x\to 0}\frac{\sin x}{3x}=\frac{1}{3},$$

故原式 $=\dfrac{2}{3}$.

## 页面:微分中值定理(info/1058/1152.htm)

### 例题1
题:* 设函数 $\varphi(x)$ 在 $[a,b]$ 上连续,在 $(a,b)$ 内可导,证明在 $(a,b)$ 内至少存在一点 $\xi$,使 $\varphi'(\xi)=\dfrac{\varphi(\xi)-\varphi(a)}{b-\xi}$.

解:分析:要证 $(b-\xi)\varphi'(\xi)-[\varphi(\xi)-\varphi(a)]=0$,即要证

$$\left\{(b-x)[\varphi(x)-\varphi(a)]'+(b-x)'[\varphi(x)-\varphi(a)]\right\}\big|_{x=\xi}=0,$$
$$=\left\{(b-x)[\varphi(x)-\varphi(a)]\right\}'\big|_{x=\xi}=0,$$

可取 $F(x)=(b-x)[\varphi(x)-\varphi(a)]$,利用罗尔定理证明.

证:取 $F(x)=(b-x)[\varphi(x)-\varphi(a)]$,$F(x)$ 在 $[a,b]$ 上连续,在 $(a,b)$ 内可导且 $F(a)=F(b)=0$,由罗尔定理知至少存在一点 $\xi\in(a,b)$ 使 $F'(\xi)=0$,即 $\varphi'(\xi)=\dfrac{\varphi(\xi)-\varphi(a)}{b-\xi}$.

### 例题2
题:* 如果 $a\cdot b>0$,证明在 $a,b$ 之间存在一点 $\xi$,使

$$a\mathrm{e}^b-b\mathrm{e}^a=(1-\xi)\mathrm{e}^{\xi}(a-b).$$

解:分析:当 $a=b$ 时等式是成立的,$a\neq b$ 时,原式可化为

$$\frac{a\mathrm{e}^b-b\mathrm{e}^a}{a-b}=\mathrm{e}^{\xi}-\xi\mathrm{e}^{\xi},$$

或

$$\frac{\dfrac{\mathrm{e}^b}{b}-\dfrac{\mathrm{e}^a}{a}}{\dfrac{1}{b}-\dfrac{1}{a}}=\frac{\dfrac{\mathrm{e}^{\xi}-\xi\mathrm{e}^{\xi}}{\xi^2}}{\dfrac{1}{\xi^2}}=\left.\frac{\left[\dfrac{\mathrm{e}^x}{x}\right]'}{\left[\dfrac{1}{x}\right]'}\right|_{x=\xi},$$

故可取 $f(x)=\dfrac{\mathrm{e}^x}{x}$,$F(x)=\dfrac{1}{x}$,利用柯西中值定理证明.

证:不妨设 $0<a<b$,取 $f(x)=\dfrac{\mathrm{e}^x}{x}$,$F(x)=\dfrac{1}{x}$,$f(x)$,$F(x)$ 在 $[a,b]$ 上连续,在 $(a,b)$ 内可导且当 $x\in(a,b)$ 时,$F'(x)=-\dfrac{1}{x^2}\neq 0$.

由柯西中值定理可知至少存在一点 $\xi\in(a,b)$,使

$$\frac{f(b)-f(a)}{F(b)-F(a)}=\frac{f'(\xi)}{F'(\xi)},$$

即

$$\frac{\dfrac{\mathrm{e}^b}{b}-\dfrac{\mathrm{e}^a}{a}}{\dfrac{1}{b}-\dfrac{1}{a}}=\left.\frac{\left[\dfrac{\mathrm{e}^x}{x}\right]'}{\left[\dfrac{1}{x}\right]'}\right|_{x=\xi}=\frac{\dfrac{\xi\mathrm{e}^{\xi}-\mathrm{e}^{\xi}}{\xi^2}}{-\dfrac{1}{\xi^2}}=\mathrm{e}^{\xi}-\xi\mathrm{e}^{\xi},$$

亦即

$$a\mathrm{e}^b-b\mathrm{e}^a=(1-\xi)\mathrm{e}^{\xi}(a-b).$$

### 例题3
题:* 设函数 $f(x)$ 在 $[-2,2]$ 上可导,且 $f(-2)=0$,$f(0)=2$,$f(2)=0$.试证曲线弧 $C:y=f(x)\ (-2\leqslant x\leqslant 2)$ 上至少有一点处的切线平行于直线 $x-2y+1=0$.

解:证:直线 $x-2y+1=0$ 的斜率为 $\dfrac{1}{2}$,要证至少存在一点 $\xi\in(-2,2)$,使 $f'(\xi)=\dfrac{1}{2}$.

设 $\varphi(x)=f(x)-\dfrac{x}{2}$,$\varphi(x)$ 在 $[0,2]$ 上连续,$\varphi(0)=2$,$\varphi(2)=-1$,由介值定理知至少存在一点 $\eta\in(0,2)$ 使 $\varphi(\eta)=1$,又 $\varphi(-2)=1$,$\varphi(x)$ 在 $[-2,\eta]$ 上满足罗尔定理条件,故至少存在一点 $\xi\in(-2,\eta)\subset(-2,2)$,使 $\varphi'(\xi)=0$,即 $f'(\xi)=\dfrac{1}{2}$.

## 页面:函数单调性、曲线凹凸性(info/1058/1153.htm)

### 例题1
题:设函数 $f(x)$,$g(x)$ 在 $[a,+\infty)$ 内具有 $n$ 阶导数,且 $f^{(k)}(a)=g^{(k)}(a)\ (k=0,1,2,\cdots,n-1)$,当 $x>a$ 时 $f^{(n)}(x)>g^{(n)}(x)$,证明当 $x>a$ 时恒有 $f(x)>g(x)$.

解:证:取 $F(x)=f(x)-g(x)$,则 $F^{(n)}(x)>0\ (x>a)$.因此 $F^{(n-1)}(x)$ 在 $[a,+\infty)$ 内单调增加,从而 $F^{(n-1)}(x)>F^{(n-1)}(a)=0$,依次类推,可得 $F(x)$ 在 $[a,+\infty)$ 内单调增加,故 $F(x)=f(x)-g(x)>F(a)=0$,即当 $x>a$ 时,恒有 $f(x)>g(x)$.

### 例题2
题:设 $f(x)$ 在 $[0,+\infty)$ 内可导,且当 $x>0$ 时 $f'(x)>k>0$,证明当 $f(0)<0$ 时,方程 $f(x)=0$ 在 $(0,+\infty)$ 内有且仅有一实根.

解:证:记 $F(x)=f(x)-kx$,则 $F'(x)=f'(x)-k>0$,所以 $F(x)>F(0)=f(0)$,即 $f(x)>kx+f(0)\ (x>0)$.

取 $x_0\in(0,+\infty)$,使 $kx_0+f(0)>0$.从而当 $x_0>-\dfrac{f(0)}{k}>0$ 时有 $f(x_0)>0$.已知 $f(0)<0$,$f(x)$ 在 $[0,x_0]$ 上连续,由零点定理知在 $(0,x_0)$ 内有一点 $\xi$,使 $f(\xi)=0$,因此方程 $f(x)=0$ 在 $(0,+\infty)$ 内至少有一实根.

由假定,当 $x>0$ 时,$f'(x)>k>0$,所以 $f(x)$ 在 $(0,+\infty)$ 内单调增加.因此方程 $f(x)=0$ 在 $(0,+\infty)$ 内至多有一实根.从而方程 $f(x)=0$ 在 $(0,+\infty)$ 内有且仅有一实根.

### 例题3
题:设函数 $f(x)$ 在 $(a,b)$ 内具有二阶导数,证明若曲线 $y=f(x)$ 在 $(a,b)$ 内是凹(凸)的,则对任意 $x_i\in(a,b)\ (i=1,2,\cdots,n)$ 恒有

$$f\left[\frac{x_1+x_2+\cdots+x_n}{n}\right]\underset{(\geqslant)}{\leqslant}\frac{1}{n}\left[f(x_1)+f(x_2)+\cdots+f(x_n)\right],$$

并利用上述结论证明

$$\frac{x_1+x_2+\cdots+x_n}{n}\underset{(\leqslant)}{\geqslant}\sqrt[n]{x_1x_2\cdots x_n}\ (x_i>0,\ i=1,2,\cdots,n).$$

解:证:函数 $f(x)$ 具有二阶导数,若曲线 $y=f(x)$ 是凹的,则必有 $f''(x)\geqslant 0$(否则若 $f''(x)\not\geqslant 0$,即 $f''(x)<0$,可知曲线 $y=f(x)$ 是凸的,矛盾).

由泰勒公式 $f(x)=f(x_0)+f'(x_0)(x-x_0)+\dfrac{f''(\xi)}{2}(x-x_0)^2$,$\xi=x_0+\theta(x-x_0)\ (0<\theta<1)$,知

$$f(x)\geqslant f(x_0)+f'(x_0)(x-x_0),$$

取 $x_0=\dfrac{1}{n}\sum\limits_{i=1}^{n}x_i\in(a,b)\ (i=1,2,\cdots,n)$,则有

$$f(x_i)\geqslant f\left[\frac{1}{n}\sum_{i=1}^{n}x_i\right]+f'\left[\frac{1}{n}\sum_{i=1}^{n}x_i\right]\left[x_i-\frac{1}{n}\sum_{i=1}^{n}x_i\right](i=1,2,\cdots,n),$$

故

$$\sum_{i=1}^{n}f(x_i)\geqslant nf\left[\frac{1}{n}\sum_{i=1}^{n}x_i\right]+f'\left[\frac{1}{n}\sum_{i=1}^{n}x_i\right]\left[\sum_{i=1}^{n}x_i-\sum_{i=1}^{n}x_i\right]$$
$$=nf\left[\frac{1}{n}\sum_{i=1}^{n}x_i\right],$$

即

$$f\left[\frac{1}{n}\sum_{i=1}^{n}x_i\right]\leqslant\frac{1}{n}\sum_{i=1}^{n}f(x_i).$$

若曲线 $y=f(x)$ 是凸的,同理可证 $f\left[\dfrac{1}{n}\sum\limits_{i=1}^{n}x_i\right]\geqslant\dfrac{1}{n}\sum\limits_{i=1}^{n}f(x_i)$.

取 $f(x)=-\ln x$,$f''(x)=\dfrac{1}{x^2}>0$,则曲线 $y=-\ln x$ 是凹的,故有

$$\frac{-\ln x_1-\ln x_2-\cdots-\ln x_n}{n}\geqslant-\ln\frac{x_1+x_2+\cdots+x_n}{n}\ (x_i>0,\ i=1,2,\cdots,n),$$

即

$$\frac{1}{n}\ln(x_1x_2\cdots x_n)\leqslant\ln\frac{x_1+x_2+\cdots+x_n}{n},$$

亦即

$$\sqrt[n]{x_1x_2\cdots x_n}\leqslant\frac{x_1+x_2+\cdots+x_n}{n}.$$

## 页面:泰勒公式(info/1058/1154.htm)

### 例题1
题:* 设函数 $f(x)$ 在 $[a,b]$ 上连续,在 $(a,b)$ 内具有二阶导数,证明存在一点 $\xi\in(a,b)$,使

$$f(a)+f(b)-2f\left\{\frac{a+b}{2}\right\}=\frac{(b-a)^2}{4}f''(\xi).$$

解:证:由泰勒公式可得

$$f(a)=f\left(\frac{a+b}{2}\right)+f'\left(\frac{a+b}{2}\right)\left[a-\frac{a+b}{2}\right]+\frac{f''(\xi_1)}{2}\left[a-\frac{a+b}{2}\right]^2\quad\left(a<\xi_1<\frac{a+b}{2}\right),$$

$$f(b)=f\left(\frac{a+b}{2}\right)+f'\left(\frac{a+b}{2}\right)\left[b-\frac{a+b}{2}\right]+\frac{f''(\xi_2)}{2}\left[b-\frac{a+b}{2}\right]^2\quad\left(\frac{a+b}{2}<\xi_2<b\right).$$

(原图中两个中值点以带线纹的 $\xi$ 记号区分,此处记作 $\xi_1,\xi_2$.)

两式相加,得

$$f(a)+f(b)-2f\left\{\frac{a+b}{2}\right\}=\frac{(b-a)^2}{4}\cdot\frac{f''(\xi_1)+f''(\xi_2)}{2},$$

又,$f''(x)$ 在 $[\xi_1,\xi_2]$ 上连续.

设 $m=\min\limits_{[\xi_1,\xi_2]}f''(x)$,$M=\max\limits_{[\xi_1,\xi_2]}f''(x)$,由 $m\leqslant\dfrac{f''(\xi_1)+f''(\xi_2)}{2}\leqslant M$,知至少存在一点 $\xi\in[\xi_1,\xi_2]\subset(a,b)$,使 $f''(\xi)=\dfrac{f''(\xi_1)+f''(\xi_2)}{2}$,因此

$$f(a)+f(b)-2f\left\{\frac{a+b}{2}\right\}=\frac{(b-a)^2}{4}f''(\xi).$$

### 例题2
题:* 设函数 $f(x)$ 在 $(-1,1)$ 内具有二阶连续导数,且 $f''(x)\neq 0$,试证对于 $(-1,1)$ 内的任一 $x\neq 0$,存在惟一的 $\theta(x)\in(0,1)$,使 $f(x)=f(0)+xf'(\theta(x)x)$ 成立,且 $\lim\limits_{x\to 0}\theta(x)=\dfrac{1}{2}$.

解:证:任取非零 $x\in(-1,1)$,由拉格朗日中值定理得

$$f(x)=f(0)+xf'(\theta(x)x)\quad(0<\theta(x)<1),$$

因为 $f''(x)$ 在 $(-1,1)$ 内连续,且 $f''(x)\neq 0$,所以 $f''(x)$ 在 $(-1,1)$ 内不变号.

不妨设 $f''(x)>0$,则 $f'(x)$ 在 $(-1,1)$ 内严格单增,故 $\theta(x)$ 惟一.

由泰勒公式得

$$f(x)=f(0)+f'(0)x+\frac{1}{2}f''(\xi)x^2,\ \xi\text{ 介于 }0\text{ 与 }x\text{ 之间},$$

所以

$$xf'(\theta(x)x)=f(x)-f(0)=f'(0)x+\frac{1}{2}f''(\xi)x^2,$$

从而

$$\theta(x)\cdot\frac{f'(\theta(x)x)-f'(0)}{\theta(x)x}=\frac{1}{2}f''(\xi).$$

由于 $\lim\limits_{x\to 0}\dfrac{f'(\theta(x)x)-f'(0)}{\theta(x)x}=f''(0)$,$\lim\limits_{x\to 0}f''(\xi)=\lim\limits_{\xi\to 0}f''(\xi)=f''(0)$,

故

$$\lim_{x\to 0}\theta(x)=\frac{1}{2}.$$
# 第五章 定积分 · 精选（习题全解指导）

## 题 5-01 ｜ 习题5-1 题11（书内页 188 / PDF 194）

题：设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\displaystyle\int_0^1 f^2(x)\,\mathrm{d}x \geqslant \left[\int_0^1 f(x)\,\mathrm{d}x\right]^2$。

解：记 $a=\displaystyle\int_0^1 f(x)\,\mathrm{d}x$，则由定积分性质 4，得

$$\int_0^1 [f(x)-a]^2\,\mathrm{d}x \geqslant 0,$$

即

$$\int_0^1 [f(x)-a]^2\,\mathrm{d}x = \int_0^1 f^2(x)\,\mathrm{d}x - 2a\int_0^1 f(x)\,\mathrm{d}x + a^2 = \int_0^1 f^2(x)\,\mathrm{d}x - \left[\int_0^1 f(x)\,\mathrm{d}x\right]^2 \geqslant 0,$$

由此结论成立。

## 题 5-02 ｜ 习题5-2 题1（书内页 189 / PDF 195）

题：试求函数 $y=\displaystyle\int_0^x \sin t\,\mathrm{d}t$ 当 $x=0$ 及 $x=\dfrac{\pi}{4}$ 时的导数。

解：$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\sin x$，因此 $\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{x=0}=0$，$\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{x=\frac{\pi}{4}}=\dfrac{\sqrt{2}}{2}$。

## 题 5-03 ｜ 习题5-2 题5（书内页 190 / PDF 196）

题：计算下列各导数：

(1) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^{x^2} \sqrt{1+t^2}\,\mathrm{d}t$；

(2) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{x^2}^{x^3} \dfrac{\mathrm{d}t}{\sqrt{1+t^4}}$；

(3) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{\sin x}^{\cos x} \cos\left(\pi t^2\right)\,\mathrm{d}t$。

解：

(1) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^{x^2} \sqrt{1+t^2}\,\mathrm{d}t = 2x\,\sqrt{1+x^4}$。

(2) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{x^2}^{x^3} \dfrac{\mathrm{d}t}{\sqrt{1+t^4}} = \dfrac{\mathrm{d}}{\mathrm{d}x}\left(\int_0^{x^3} \dfrac{\mathrm{d}t}{\sqrt{1+t^4}} - \int_0^{x^2} \dfrac{\mathrm{d}t}{\sqrt{1+t^4}}\right) = \dfrac{3x^2}{\sqrt{1+x^{12}}} - \dfrac{2x}{\sqrt{1+x^8}}$。

(3) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{\sin x}^{\cos x} \cos\left(\pi t^2\right)\,\mathrm{d}t = \dfrac{\mathrm{d}}{\mathrm{d}x}\left[\int_0^{\cos x} \cos\left(\pi t^2\right)\,\mathrm{d}t - \int_0^{\sin x} \cos\left(\pi t^2\right)\,\mathrm{d}t\right] = -\sin x\cos\left(\pi\cos^2 x\right) - \cos x\cos\left(\pi\sin^2 x\right) = -\sin x\cos\left(\pi-\pi\sin^2 x\right) - \cos x\cos\left(\pi\sin^2 x\right) = \left(\sin x-\cos x\right)\cos\left(\pi\sin^2 x\right)$。

## 题 5-04 ｜ 习题5-2 题6（书内页 190 / PDF 196）

题：证明 $f(x)=\displaystyle\int_1^x \sqrt{1+t^3}\,\mathrm{d}t$ 在 $[-1,+\infty)$ 上是单调增加函数，并求 $(f^{-1})'(0)$。

解：证　显然 $f(x)$ 在 $[-1,+\infty)$ 上可导，且当 $x>-1$ 时，$f'(x)=\sqrt{1+x^3}>0$，因此 $f(x)$ 在 $[-1,+\infty)$ 上是单调增加函数。

注意到 $f(1)=0$，故 $(f^{-1})'(0)=\dfrac{1}{f'(1)}=\dfrac{\sqrt{2}}{2}$。

## 题 5-05 ｜ 习题5-2 题12（书内页 193 / PDF 199）

题：求下列极限：

(1) $\displaystyle\lim_{x\to 0} \frac{\int_0^x \cos t^2\,\mathrm{d}t}{x}$；

(2) $\displaystyle\lim_{x\to 0} \frac{\left(\int_0^x \mathrm{e}^{t^2}\,\mathrm{d}t\right)^2}{\int_0^x t\,\mathrm{e}^{2t^2}\,\mathrm{d}t}$。

解：

(1) $\displaystyle\lim_{x\to 0} \frac{\int_0^x \cos t^2\,\mathrm{d}t}{x} = \lim_{x\to 0} \frac{\cos x^2}{1} = 1$。

(2) $\displaystyle\lim_{x\to 0} \frac{\left(\int_0^x \mathrm{e}^{t^2}\,\mathrm{d}t\right)^2}{\int_0^x t\,\mathrm{e}^{2t^2}\,\mathrm{d}t} = \lim_{x\to 0} \frac{2\mathrm{e}^{x^2}\int_0^x \mathrm{e}^{t^2}\,\mathrm{d}t}{x\,\mathrm{e}^{2x^2}} = \lim_{x\to 0} \frac{2\int_0^x \mathrm{e}^{t^2}\,\mathrm{d}t}{x} = \lim_{x\to 0} \frac{2\mathrm{e}^{x^2}}{1} = 2$。

## 题 5-06 ｜ 习题5-3 题1(6)（题干 书内页 196 / PDF 202，解 书内页 198 / PDF 204）

题：计算下列定积分：$\displaystyle\int_0^{\sqrt{2}} \sqrt{2-x^2}\,\mathrm{d}x$。

解：

$$\int_0^{\sqrt{2}} \sqrt{2-x^2}\,\mathrm{d}x \xlongequal{\,x=\sqrt{2}\sin u\,} \int_0^{\frac{\pi}{2}} 2\cos^2 u\,\mathrm{d}u = 2\cdot\frac{\pi}{4} = \frac{\pi}{2}.$$

## 题 5-07 ｜ 习题5-3 题1(20)（题干 书内页 197 / PDF 203，解 书内页 199 / PDF 205）

题：计算下列定积分：$\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} 4\cos^4 \theta\,\mathrm{d}\theta$。

解：由于被积函数为偶函数，因此

$$\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} 4\cos^4 \theta\,\mathrm{d}\theta = 2\int_0^{\frac{\pi}{2}} 4\cos^4 \theta\,\mathrm{d}\theta = 8\cdot\frac{3}{4}\cdot\frac{\pi}{4} = \frac{3}{2}\pi.$$

## 题 5-08 ｜ 习题5-3 题1(26)（题干 书内页 197 / PDF 203，解 书内页 200 / PDF 206）

题：计算下列定积分：$\displaystyle\int_0^{2\pi} \left|\sin(x+1)\right|\,\mathrm{d}x$。

解：

$$\int_0^{2\pi} \left|\sin(x+1)\right|\,\mathrm{d}x \xlongequal{\,x=u-1\,} \int_1^{2\pi+1} \left|\sin u\right|\,\mathrm{d}u,$$

由于 $|\sin x|$ 是以 $\pi$ 为周期的周期函数，因此

$$\text{上式} = 2\int_0^{\pi} \left|\sin u\right|\,\mathrm{d}u = 4.$$

## 题 5-09 ｜ 习题5-3 题2（书内页 200 / PDF 206）

题：设 $f(x)$ 在 $[a,b]$ 上连续，证明 $\displaystyle\int_a^b f(x)\,\mathrm{d}x = \int_a^b f(a+b-x)\,\mathrm{d}x$。

解：证　令 $x=a+b-u$，则

$$\int_a^b f(x)\,\mathrm{d}x = -\int_b^a f(a+b-u)\,\mathrm{d}u = \int_a^b f(a+b-u)\,\mathrm{d}u = \int_a^b f(a+b-x)\,\mathrm{d}x.$$

## 题 5-10 ｜ 习题5-3 题6（书内页 201 / PDF 207）

题：若 $f(t)$ 是连续的奇函数，证明 $\displaystyle\int_0^x f(t)\,\mathrm{d}t$ 是偶函数；若 $f(t)$ 是连续的偶函数，证明 $\displaystyle\int_0^x f(t)\,\mathrm{d}t$ 是奇函数。

解：证　记 $F(x)=\displaystyle\int_0^x f(t)\,\mathrm{d}t$，则有

$$F(-x)=\int_0^{-x} f(t)\,\mathrm{d}t \xlongequal{\,t=-u\,} -\int_0^x f(-u)\,\mathrm{d}u,$$

当 $f(t)$ 为奇函数时，$F(-x)=\displaystyle\int_0^x f(u)\,\mathrm{d}u=F(x)$，故 $\displaystyle\int_0^x f(t)\,\mathrm{d}t$ 是偶函数。

当 $f(t)$ 为偶函数时，$F(-x)=-\displaystyle\int_0^x f(u)\,\mathrm{d}u=-F(x)$，故 $\displaystyle\int_0^x f(t)\,\mathrm{d}t$ 是奇函数。

## 题 5-11 ｜ 习题5-3 题8(7)（题干 书内页 202 / PDF 208，解 书内页 203 / PDF 209）

题：计算下列定积分：$\displaystyle\int_0^{\frac{\pi}{2}} \mathrm{e}^{2x} \cos x\,\mathrm{d}x$。

解：

$$\int_0^{\frac{\pi}{2}} \mathrm{e}^{2x} \cos x\,\mathrm{d}x = \frac{1}{2}\int_0^{\frac{\pi}{2}} \cos x\,\mathrm{d}(\mathrm{e}^{2x}) = \frac{1}{2}\left[\mathrm{e}^{2x}\cos x\right]_0^{\frac{\pi}{2}} + \frac{1}{2}\int_0^{\frac{\pi}{2}} \mathrm{e}^{2x}\sin x\,\mathrm{d}x$$

$$= -\frac{1}{2} + \frac{1}{4}\int_0^{\frac{\pi}{2}} \sin x\,\mathrm{d}(\mathrm{e}^{2x}) = -\frac{1}{2} + \frac{1}{4}\left[\mathrm{e}^{2x}\sin x\right]_0^{\frac{\pi}{2}} - \frac{1}{4}\int_0^{\frac{\pi}{2}} \mathrm{e}^{2x}\cos x\,\mathrm{d}x,$$

因此有

$$\int_0^{\frac{\pi}{2}} \mathrm{e}^{2x}\cos x\,\mathrm{d}x = \frac{1}{5}\left(\mathrm{e}^{\pi}-2\right).$$

## 题 5-12 ｜ 习题5-4 题1(2)(8)（题干 书内页 205 / PDF 211，解 书内页 206 / PDF 212）

题：判定下列各反常积分的收敛性，如果收敛，计算反常积分的值：

(2) $\displaystyle\int_1^{+\infty} \frac{\mathrm{d}x}{\sqrt{x}}$；

(8) $\displaystyle\int_0^{2} \frac{\mathrm{d}x}{(1-x)^2}$。

解：

(2) $\displaystyle\int_1^{t} \frac{\mathrm{d}x}{\sqrt{x}} = \left[2\sqrt{x}\right]_1^{t} = 2\sqrt{t}-2$，当 $t\to+\infty$ 时，该极限不存在，故该反常积分发散。

(8) $\displaystyle\int_0^{t} \frac{\mathrm{d}x}{(1-x)^2} = \left[\frac{1}{1-x}\right]_0^{t} = \frac{1}{1-t}-1$，当 $t\to 1$ 时极限不存在，故原反常积分发散。

## 题 5-13 ｜ 习题5-4 题5（书内页 207 / PDF 213）

题：计算反常积分 $\displaystyle\int_0^1 \ln x\,\mathrm{d}x$。

解：

$$\int \ln x\,\mathrm{d}x = x\ln x - \int x\cdot\frac{1}{x}\,\mathrm{d}x = x\ln x - x + C,$$

因此

$$\int_0^1 \ln x\,\mathrm{d}x = \left[x\ln x - x\right]_0^1 = -1 - \lim_{x\to 0^+}(x\ln x - x) = -1.$$

## 题 5-14 ｜ \*习题5-5 题1(1)(4)（题干 书内页 207 / PDF 213，解 书内页 208 / PDF 214）

题：判定下列反常积分的收敛性：

(1) $\displaystyle\int_0^{+\infty} \frac{x^2}{x^4+x^2+1}\,\mathrm{d}x$；

(4) $\displaystyle\int_0^{+\infty} \frac{\mathrm{d}x}{1+x\,|\sin x|}$。

解：

(1) 由于 $\displaystyle\lim_{x\to+\infty} x^2\cdot\frac{x^2}{x^4+x^2+1}=1$，因此 $\displaystyle\int_0^{+\infty} \frac{x^2}{x^4+x^2+1}\,\mathrm{d}x$ 收敛。

(4) 由于当 $x\geqslant 0$ 时，$\dfrac{1}{1+x\,|\sin x|}\geqslant\dfrac{1}{1+x}$，且 $\displaystyle\int_0^{+\infty} \frac{\mathrm{d}x}{1+x}$ 发散，因此 $\displaystyle\int_0^{+\infty} \frac{\mathrm{d}x}{1+x\,|\sin x|}$ 发散。

## 题 5-15 ｜ 总习题五 题11(2)（题干 书内页 214 / PDF 220，解 书内页 215 / PDF 221）

题：计算下列积分：$\displaystyle\int_0^{\frac{\pi}{4}} \ln(1+\tan x)\,\mathrm{d}x$。

解：

$$\int_0^{\frac{\pi}{4}} \ln(1+\tan x)\,\mathrm{d}x = \int_0^{\frac{\pi}{4}} \ln\frac{\cos x+\sin x}{\cos x}\,\mathrm{d}x = \int_0^{\frac{\pi}{4}} \ln(\cos x+\sin x)\,\mathrm{d}x - \int_0^{\frac{\pi}{4}} \ln\cos x\,\mathrm{d}x,$$

而

$$\int_0^{\frac{\pi}{4}} \ln(\cos x+\sin x)\,\mathrm{d}x = \int_0^{\frac{\pi}{4}} \ln\left[\sqrt{2}\cos\left(\frac{\pi}{4}-x\right)\right]\mathrm{d}x \xlongequal{\,x=\frac{\pi}{4}-u\,} -\int_{\frac{\pi}{4}}^{0} \left(\ln\sqrt{2}+\ln\cos u\right)\mathrm{d}u = \frac{\pi\ln 2}{8} + \int_0^{\frac{\pi}{4}} \ln\cos x\,\mathrm{d}x,$$

故

$$\int_0^{\frac{\pi}{4}} \ln(1+\tan x)\,\mathrm{d}x = \frac{\pi\ln 2}{8}.$$

## 题 5-16 ｜ 总习题五 题16（书内页 218 / PDF 224，解续 书内页 219 / PDF 225）

题：设 $f(x)$ 在区间 $[a,b]$ 上连续，$g(x)$ 在区间 $[a,b]$ 上连续不变号。证明至少存在一点 $\xi\in[a,b]$，使下式成立：$\displaystyle\int_a^b f(x)g(x)\,\mathrm{d}x = f(\xi)\int_a^b g(x)\,\mathrm{d}x$（积分第一中值定理）。

解：证　不妨设 $g(x)\geqslant 0$，由定积分性质可知 $\displaystyle\int_a^b g(x)\,\mathrm{d}x\geqslant 0$。记 $f(x)$ 在 $[a,b]$ 上的最大值为 $M$、最小值为 $m$，则有

$$m\,g(x)\leqslant f(x)g(x)\leqslant M\,g(x),$$

故有

$$m\int_a^b g(x)\,\mathrm{d}x = \int_a^b m\,g(x)\,\mathrm{d}x \leqslant \int_a^b f(x)g(x)\,\mathrm{d}x \leqslant \int_a^b M\,g(x)\,\mathrm{d}x = M\int_a^b g(x)\,\mathrm{d}x.$$

当 $\displaystyle\int_a^b g(x)\,\mathrm{d}x=0$ 时，由上述不等式可知 $\displaystyle\int_a^b f(x)g(x)\,\mathrm{d}x=0$，故结论成立。

当 $\displaystyle\int_a^b g(x)\,\mathrm{d}x>0$ 时，有

$$m\leqslant \frac{\int_a^b f(x)g(x)\,\mathrm{d}x}{\int_a^b g(x)\,\mathrm{d}x}\leqslant M,$$

由闭区间上连续函数性质，知存在 $\xi\in[a,b]$，使得

$$f(\xi)=\frac{\int_a^b f(x)g(x)\,\mathrm{d}x}{\int_a^b g(x)\,\mathrm{d}x},$$

从而结论成立。
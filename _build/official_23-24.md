# 2023—2024 学年第一学期 高等数学A(上) 期末 A卷 官方答案转录

- 来源 PDF：`C:\AAA电子课本\高数期末真题\答案\2023-2024_高数A上_期末A卷_答案.pdf`
- 渲染页：
  - `C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\official_23-24-1.png`
  - `C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\official_23-24-2.png`
  - `C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\official_23-24-3.png`

## 一、单项选择题（每小题 3 分，共 24 分）

### 1
- 答案：A
- 官方解答：PDF 仅给出答案字母 [A]，未给解答过程。

### 2
- 答案：A
- 官方解答：PDF 仅给出答案字母 [A]，未给解答过程。

### 3
- 答案：D
- 官方解答：PDF 仅给出答案字母 [D]，未给解答过程。

### 4
- 答案：D
- 官方解答：PDF 仅给出答案字母 [D]，未给解答过程。

### 5
- 答案：C
- 官方解答：PDF 仅给出答案字母 [C]，未给解答过程。

### 6
- 答案：B
- 官方解答：PDF 仅给出答案字母 [B]，未给解答过程。

### 7
- 答案：B
- 官方解答：PDF 仅给出答案字母 [B]，未给解答过程。

### 8
- 答案：C
- 官方解答：PDF 仅给出答案字母 [C]，未给解答过程。

## 二、填空题（每小题 4 分，共 16 分）

### 1
- 答案：$k=-\dfrac12$
- 官方解答：PDF 只在横线后给出答案 $-\dfrac12$，未给过程。

### 2
- 答案：$y-\dfrac14=-\dfrac34(x-2)$
- 官方解答：PDF 只在横线后给出答案，未给过程。

### 3
- 答案：$\dfrac{\pi}{4}$
- 官方解答：PDF 只在横线后给出答案，未给过程。

### 4
- 答案：$y=\cos x+\sin x$
- 官方解答：PDF 只在横线后给出答案，未给过程。

## 三、解答题（每小题 8 分，共 32 分）

### 1
- 答案：$f''(0)=-\dfrac13$
- 官方解答：
  - 步骤1：$f'(0)=\lim\limits_{x\to0}\dfrac{\dfrac{\sin x}{x}-1}{x-0}=\lim\limits_{x\to0}\dfrac{\sin x-x}{x^2}=0$
  - 步骤2：$x\neq0$ 时，$f'(x)=\dfrac{x\cos x-\sin x}{x^2}$
  - 步骤3：$f''(0)=\lim\limits_{x\to0}\dfrac{\dfrac{x\cos x-\sin x}{x^2}-0}{x-0}=\lim\limits_{x\to0}\dfrac{x\cos x-\sin x}{x^3}=\lim\limits_{x\to0}\dfrac{-x\sin x}{3x^2}=-\dfrac13$
  - 结论：$f''(0)=-\dfrac13$

### 2
- 答案：极大值 $y\left(\dfrac32\right)=\dfrac12e^{-3}$；凸区间 $(-\infty,2)$，凹区间 $(2,+\infty)$；拐点 $(2,e^{-4})$
- 官方解答：
  - 步骤1：$y'=e^{-2x}-2(x-1)e^{-2x}=e^{-2x}(3-2x)$
  - 步骤2：$y'=0$，得 $x=\dfrac32$；$y''=-2e^{-2x}(3-2x)+e^{-2x}\cdot(-2)=e^{-2x}(4x-8)$，$y''=0$，得 $x=2$
  - 步骤3：$y''\left(\dfrac32\right)<0$，知 $y\left(\dfrac32\right)=\dfrac12e^{-3}$ 为极大值；
  - 结论：$(-\infty,2)$ 为凸区间，$(2,+\infty)$ 凹区间；$(2,e^{-4})$ 为拐点。

### 3
- 答案：$\int x\cos^3 x\,dx=x\left(\sin x-\dfrac13\sin^3 x\right)+\dfrac19\cos^3 x+\dfrac23\cos x+C$
- 官方解答：
  - 步骤1：$\int\cos^3 x\,dx=\int(1-\sin^2 x)\cos x\,dx=\sin x-\dfrac13\sin^3 x+C$
  - 步骤2：$\int x\cos^3 x\,dx=\int x\,d\left(\sin x-\dfrac13\sin^3 x\right)=x\left(\sin x-\dfrac13\sin^3 x\right)-\int\left(\sin x-\dfrac13\sin^3 x\right)dx$
  - 步骤3：$=x\left(\sin x-\dfrac13\sin^3 x\right)+\cos x+\dfrac13\int\sin^3 x\,dx$
  - 结论：$=x\left(\sin x-\dfrac13\sin^3 x\right)+\dfrac19\cos^3 x+\dfrac23\cos x+C$

### 4
- 答案：$\dfrac16$
- 官方解答：
  - 步骤1：记 $f(x)=\int_0^x t\sin^2(x-t)\,dt$，令 $u=x-t$，则 $f(x)=\int_x^0(x-u)\sin^2 u\,(-1)\,du=x\int_0^x\sin^2 u\,du-\int_0^x u\sin^2 u\,du$
  - 步骤2：$f'(x)=\int_0^x\sin^2 u\,du+x\sin^2 x-x\sin^2 x=\int_0^x\sin^2 u\,du$；$f''(x)=\sin^2 x$
  - 步骤3：$x\to0$ 时，$\sec x-1\sim\dfrac{x^2}{2}$
  - 步骤4：故 $\lim\limits_{x\to0}\dfrac{\int_0^x t\sin^2(x-t)\,dt}{x^2(\sec x-1)}=\lim\limits_{x\to0}\dfrac{\int_0^x t\sin^2(x-t)\,dt}{\dfrac{x^4}{2}}=\lim\limits_{x\to0}\dfrac{\int_0^x\sin^2 u\,du}{2x^3}$
  - 结论：$=\lim\limits_{x\to0}\dfrac{\sin^2 x}{6x^2}=\dfrac16$

## 四、（本题 10 分）求星形线全长以及所围图形的面积

### 1
- 答案：全长 $l=6a$；面积 $S=\dfrac38\pi a^2$
- 官方解答：
  - 全长：$l=4l_1=4\int_0^{\frac{\pi}{2}}\sqrt{(-3a\cos^2 t\sin t)^2+(3a\sin^2 t\cos t)^2}\,dt=12a\int_0^{\frac{\pi}{2}}\sin t\cos t\,dt=6a$
  - 面积：$S=4S_1=4\int_0^a y\,dx=4\int_{\frac{\pi}{2}}^{0}a\sin^3 x\cdot 3a\cos^2 t\,(-\sin t)\,dt=12a^2\int_0^{\frac{\pi}{2}}\sin^4 t\,(1-\sin^2 t)\,dt=\dfrac38\pi a^2$
  - 说明：原答案面积一步中印作 $\sin^3 x$（按上下文应为 $\sin^3 t$），此处照原样转录。

## 五A.（本题 10 分）求方程 $x^2y''-xy'-3y=x^2+3\ln x$ 的通解

### 1
- 答案：$y=\dfrac{C_1}{x}+C_2x^3-\dfrac13x^2-\ln x+\dfrac23$
- 官方解答：
  - 步骤1：作变换 $x=e^t$，原方程化为 $D(D-1)y-Dy-3y=e^{2t}+3t$，即 $D^2y-2Dy-3y=e^{2t}+3t$ 或 $y''-2y'-3y=e^{2t}+3t$
  - 步骤2：此方程对应的齐次方程的特征方程为 $r^2-2r-3=0$，解得 $r_1=-1$，$r_2=3$，其通解为 $Y=C_1e^{-t}+C_2e^{3t}$
  - 步骤3：方程 $y''-2y'-3y=e^{2t}$ 的特解可设为 $y_1^*=ae^{2t}$，代入方程，解出 $a=-\dfrac13$，$y_1^*=-\dfrac13e^{2t}$
  - 步骤4：方程 $y''-2y'-3y=3t$ 的特解 $y_2^*=bt+c$，代入方程，解出 $b=-1$，$c=\dfrac23$，$y_2^*=-t+\dfrac23$
  - 步骤5：方程 $y''-2y'-3y=e^{2t}+3t$ 的特解 $y^*=-\dfrac13e^{2t}-t+\dfrac23$
  - 结论：所求方程的通解 $y=\dfrac{C_1}{x}+C_2x^3-\dfrac13x^2-\ln x+\dfrac23$

## 五B.（本题 10 分）求方程 $y''+2y'-3y=e^{2x}+3x$ 的通解

### 1
- 答案：$y=C_1e^x+C_2e^{-3x}+\dfrac15e^{2x}-x-\dfrac23$
- 官方解答：
  - 步骤1：对应齐次方程的特征方程为 $r^2+2r-3=0$，解得 $r_1=1$，$r_2=-3$，其通解为 $Y=C_1e^x+C_2e^{-3x}$
  - 步骤2：方程 $y''+2y'-3y=e^{2x}$ 的特解可设为 $y_1^*=ae^{2x}$，代入方程，解出 $a=\dfrac15$，$y_1^*=\dfrac15e^{2x}$
  - 步骤3：方程 $y''+2y'-3y=3x$ 的特解可设为 $y_2^*=bx+c$，代入方程，解出 $b=-1$，$c=-\dfrac23$，$y_2^*=-x-\dfrac23$
  - 结论：所求方程通解为 $y=C_1e^x+C_2e^{-3x}+\dfrac15e^{2x}-x-\dfrac23$

## 六、（本题 8 分，每小题各 4 分）数列收敛性证明与求极限

### 1
- 答案：(1) 数列 $\{x_n\}_{n=1}^{\infty}$ 单调下降且有下界，故收敛；(2) $\lim\limits_{n\to\infty}x_n=0$
- 官方解答：
  - (1) 证：由已知，$e^{x_2}=\dfrac{e^{x_1}-1}{x_1}$；
  - 对 $y=e^x$ 在区间 $[0,x_1]$ 上用中值定理可知，$\exists\xi\in(0,x_1)$，使得 $\dfrac{e^{x_1}-1}{x_1}=e^{\xi}$；
  - 故有 $e^{x_2}=e^{\xi}$，从而 $x_2=\xi$，所以 $0<x_2<x_1$；
  - 假设 $0<x_{n+1}<x_n$，则 $e^{x_{n+2}}=\dfrac{e^{x_{n+1}}-1}{x_{n+1}}=e^{\eta}$，其中 $0<\eta<x_{n+1}$，即有 $0<x_{n+2}<x_{n+1}$；
  - 故数列 $\{x_n\}_{n=1}^{\infty}$ 单调下降且有下界，所以收敛；
  - (2) 设 $\lim\limits_{n\to\infty}x_n=a$，由已知条件可得 $ae^a=e^a-1$，易知 $a=0$ 为其解；
  - 作函数 $f(x)=xe^x-e^x+1$，因 $f'(x)=xe^x$，故函数 $f(x)$ 在 $[0,+\infty)$ 上单调增加，所以 $a=0$ 为方程 $ae^a=e^a-1$ 在 $[0,+\infty)$ 上的唯一解；
  - 结论：故 $\lim\limits_{n\to\infty}x_n=0$。
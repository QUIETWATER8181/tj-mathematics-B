# 2021—2022 学年第一学期 高等数学AB(上) 期末 A卷 官方答案转录

- 来源 PDF：`C:\AAA电子课本\高数期末真题\答案\2021-2022_高数AB上_期末A卷_答案.pdf`
- 渲染页：
  - `C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\official_21-22-1.png`
  - `C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\official_21-22-2.png`
  - `C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\official_21-22-3.png`

## 一、选择题（每小题 3 分，共 15 分）

### 1
- 答案：D
- 官方解答：PDF 仅在横线处给出答案字母 D，未给解答过程。

### 2
- 答案：C
- 官方解答：PDF 仅在横线处给出答案字母 C，未给解答过程。

### 3
- 答案：C
- 官方解答：PDF 仅在横线处给出答案字母 C，未给解答过程。

### 4
- 答案：A
- 官方解答：PDF 仅在横线处给出答案字母 A，未给解答过程。

### 5
- 答案：D
- 官方解答：PDF 仅在横线处给出答案字母 D，未给解答过程。

## 二、填空题（每小题 3 分，共 15 分）

### 1
- 答案：$3$
- 官方解答：PDF 只在横线后给出答案，未给过程。

### 2
- 答案：$\dfrac12$
- 官方解答：PDF 只在横线后给出答案，未给过程。

### 3
- 答案：$12$
- 官方解答：PDF 只在横线后给出答案，未给过程。
- 说明：答案 PDF 上印的题干为「设 $f(x)$ 连续，$\lim\limits_{x\to2}\dfrac{f(x)-3}{x^3-8}=-1$，则 $\lim\limits_{n\to\infty}n\displaystyle\int_{\frac{2n-3}{n}}^{\frac{2n+1}{n}}f(x)\,dx=$」，与题目 md（$\dfrac{f(x)}{x^3-8}$、积分限 $2n-\dfrac1n$ 至 $2n+\dfrac1n$）不一致；此处照答案 PDF 原样转录。

### 4
- 答案：$3\pi^2$
- 官方解答：PDF 只在横线后给出答案，未给过程。

### 5
- 答案：$64\pi$
- 官方解答：PDF 只在横线后给出答案，未给过程。

## 三、计算题（每小题 8 分，共 40 分）

### 1
- 答案：$y'(1)=-\dfrac{\pi}{e}$
- 官方解答：
  - 步骤1：当 $x=1$ 时，$y=1$；
  - 步骤2：令 $t=xu$，则 $\int_1^y e^{x^2u^2}\,du=\dfrac1x\int_x^{xy}e^{t^2}\,dt$；
  - 步骤3：$\int_x^{xy}e^{t^2}\,dt=\sin(\pi x)$ 两边对 $x$ 求导，得 $e^{x^2y^2}(y+xy')-e^{x^2}=\pi\cos(\pi x)$；
  - 步骤4：代入 $x=1$ 时，$y=1$，得 $y'(1)=-\dfrac{\pi}{e}$。

### 2
- 答案：$I=\dfrac{\pi}{12}$
- 官方解答：
  - 步骤1：$I=\dfrac12\int_{3\sqrt2}^{+\infty}\dfrac{dx^2}{x^2\sqrt{x^2-9}}=\dfrac12\int_{18}^{+\infty}\dfrac{dt}{t\sqrt{t-9}}$
  - 步骤2：令 $u=\sqrt{t-9}$，则 $I=\int_3^{+\infty}\dfrac{du}{u^2+9}$
  - 结论：$=\left[\dfrac13\arctan\dfrac u3\right]_3^{+\infty}=\dfrac{\pi}{12}$

### 3
- 答案：$I=\dfrac{3}{16}\pi^2$
- 官方解答：
  - 步骤1：令 $x=\cos t$，则 $I=\int_\pi^0\dfrac{t\cos^4 t}{\sin t}\,d\cos t=\int_0^\pi t\cos^4 t\,dt$
  - 步骤2：$=\dfrac{\pi}{2}\int_0^\pi\cos^4 t\,dt$
  - 结论：$=\pi\int_0^{\frac{\pi}{2}}\cos^4 t\,dt=\dfrac{3}{16}\pi^2$

### 4
- 答案：以 $y$ 为自变量的通解 $x=\dfrac{y^4}{3}\ln y-\dfrac{y^4}{9}+Cy$
- 官方解答：
  - 步骤1：以 $y$ 为自变量，则 $\dfrac{dx}{dy}-\dfrac{x}{y}=y^3\ln y$
  - 步骤2：$x=e^{-\int\frac{-1}{y}\,dy}\left(\int y^3\ln y\cdot e^{\int\frac{-1}{y}\,dy}\,dy+C\right)=y\left(\int y^2\ln y\,dy+C\right)$
  - 结论：$=\dfrac{y^4}{3}\ln y-\dfrac{y^4}{9}+Cy$

### 5A
- 答案：$y=\dfrac{C_1}{x}+C_2\sqrt x+\left(2\ln x+\dfrac12\right)x$
- 官方解答：
  - 步骤1：令 $x=e^t$，得 $2\dfrac{d^2y}{dt^2}+\dfrac{dy}{dt}-y=(4t+11)e^t$
  - 步骤2：$2r^2+r-1=0$，得 $\bar y=C_1e^{-t}+C_2e^{\frac12 t}$
  - 步骤3：设 $y^*=(at+b)e^t$，得 $y^*=\left(2t+\dfrac12\right)e^t$
  - 结论：所以 $y=\dfrac{C_1}{x}+C_2\sqrt x+\left(2\ln x+\dfrac12\right)x$

### 5B
- 答案：$y=C_1e^{-x}+C_2e^{\frac12 x}+\left(2x+\dfrac12\right)e^x$
- 官方解答：
  - 步骤1：$2r^2+r-1=0$
  - 步骤2：$\bar y=C_1e^{-x}+C_2e^{\frac12 x}$
  - 步骤3：设 $y^*=(ax+b)e^x$，得 $y^*=\left(2x+\dfrac12\right)e^x$
  - 结论：$y=C_1e^{-x}+C_2e^{\frac12 x}+\left(2x+\dfrac12\right)e^x$（原答案此行标注「8 分」）

## 四、（本题 10 分）含参积分函数的最小值

### 1
- 答案：最小值 $f(0)=e-1$
- 官方解答：
  - 步骤1：$f(x)=\int_{-1}^{x^3}(x^3-u)e^{u^2}\,du+\int_{x^3}^{1}(u-x^3)e^{u^2}\,du$
  - 步骤2：$f'(x)=3x^2\int_{-1}^{x^3}e^{u^2}\,du-3x^2\int_{x^3}^{1}e^{u^2}\,du=3x^2\int_{-1}^{x^3}e^{u^2}\,du+3x^2\int_{-x^3}^{-1}e^{t^2}\,dt=3x^2\int_{-x^3}^{x^3}e^{u^2}\,du$
  - 步骤3：$x=0$ 唯一驻点；$x<0$ 时 $f'(x)<0$，$x>0$ 时 $f'(x)>0$，故 $x=0$ 是最小值点
  - 结论：最小值 $f(0)=2\int_0^1 ue^{u^2}\,du=e-1$

## 五、（本题 10 分）平面图形面积与旋转体体积

### 1
- 答案：(1) $S=\dfrac{11}{2}$；(2) $V_x=\pi(21-\ln 4)$；(3) $V_y=\dfrac{98}{3}\pi$
- 官方解答：
  - (1) $S=\int_1^4\left(x-\dfrac{1}{\sqrt x}\right)dx=\left[\dfrac{x^2}{2}-2\sqrt x\right]_1^4=\dfrac{11}{2}$
  - (2) $V_x=\pi\int_1^4\left(x^2-\dfrac1x\right)dx=\pi\left[\dfrac{x^3}{3}-\ln x\right]_1^4=\pi(21-\ln 4)$
  - (3) $V_y=2\pi\int_1^4 x\left(x-\dfrac{1}{\sqrt x}\right)dx=2\pi\left[\dfrac{x^3}{3}-\dfrac23x^{\frac32}\right]_1^4=\dfrac{98}{3}\pi$

## 六、（本题 10 分）数列和式的极限

### 1
- 答案：$\dfrac{\pi}{2}$
- 官方解答：
  - 步骤1：$\sum\limits_{j=1}^{n^2}\dfrac{n}{n^2+j^2}=\dfrac1n\sum\limits_{j=1}^{n^2}\dfrac{1}{1+\left(\dfrac{j}{n}\right)^2}$
  - 步骤2：$\int_{\frac1n}^{n+\frac1n}\dfrac{dx}{1+x^2}<\dfrac1n\sum\limits_{j=1}^{n^2}\dfrac{1}{1+\left(\dfrac{j}{n}\right)^2}<\int_0^n\dfrac{dx}{1+x^2}$
  - 结论：$\lim\limits_{n\to\infty}\sum\limits_{j=1}^{n^2}\dfrac{n}{n^2+j^2}=\int_0^{+\infty}\dfrac{dx}{1+x^2}=\dfrac{\pi}{2}$
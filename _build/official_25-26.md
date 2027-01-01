# 2025—2026 学年第一学期 高等数学AB(上) 期末 A卷 官方答案转录

- 来源 PDF：C:\AAA电子课本\高数期末真题\答案\2025-2026_高数AB上_期末A卷_答案.pdf
- 渲染页：C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\25-26-1.png、C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\25-26-2.png、C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\25-26-3.png
- 说明：答案卷上选择题、填空题的答案以黄色高亮标出；卷面只标答案，未给选择、填空的推导过程。计算、解答、证明题卷面给出带评分点的完整过程，下文照录。

## 一、选择题（每小题 3 分，共 24 分）

### 1A
- 答案：A
- 官方解答：卷面仅高亮标出选项 A，未给过程。

### 1B
- 答案：A
- 官方解答：卷面仅高亮标出选项 A，未给过程。

### 2
- 答案：D
- 官方解答：卷面仅高亮标出选项 D，未给过程。

### 3
- 答案：A
- 官方解答：卷面仅高亮标出选项 A，未给过程。

### 4
- 答案：C
- 官方解答：卷面仅高亮标出选项 C，未给过程。

### 5
- 答案：B
- 官方解答：卷面仅高亮标出选项 B，未给过程。

### 6
- 答案：B
- 官方解答：卷面仅高亮标出选项 B，未给过程。

### 7
- 答案：D
- 官方解答：卷面仅高亮标出选项 D，未给过程。

### 8
- 答案：C
- 官方解答：卷面仅高亮标出选项 C，未给过程。

## 二、填空题（每小题 3 分，共 18 分）

### 1
- 答案：$y=2x$
- 官方解答：卷面仅高亮给出答案，未给过程。

### 2
- 答案：$4$
- 官方解答：卷面仅高亮给出答案，未给过程。

### 3
- 答案：$15$
- 官方解答：卷面仅高亮给出答案，未给过程。
- 备注：PDF 卷面题干为「设 $f(x)$ 为连续函数，$\lim\limits_{x\to 1}\dfrac{f(x)-5}{x-1}=2$，则 $\lim\limits_{n\to\infty} n\displaystyle\int_{n-\frac1n}^{n+\frac2n} f(x)\,\mathrm{d}x=$＿＿」，与题目 md 略有出入（md 缺 $-5$ 与因子 $n$），此处按 PDF 转录。

### 4
- 答案：$3e$
- 官方解答：卷面仅高亮给出答案，未给过程。
- 备注：PDF 卷面题干积分写作 $\displaystyle\int_0^x u f(x-u)\,\mathrm{d}u=x(e^x-1)$（与 md 的 $(x-u)f(u)$ 经换元等价）。

### 5
- 答案：$8-2\pi$
- 官方解答：卷面仅高亮给出答案，未给过程。

### 6
- 答案：$12\pi^3$
- 官方解答：卷面仅高亮给出答案，未给过程。

## 三、计算题（每小题 9 分，共 18 分）

### 1
- 答案：$I=1+\dfrac{2}{e}$
- 官方解答：
  - 步骤1（拆项，2 分）：$I=\displaystyle\int_e^{+\infty}\left(\dfrac{1}{x\ln^2 x}+\dfrac{\ln x}{x^2}\right)\mathrm{d}x$
  - 步骤2（求原函数代限，6 分）：$=\left[-\dfrac{1}{\ln x}+\left(-\dfrac{\ln x}{x}-\dfrac{1}{x}\right)\right]_e^{+\infty}$
  - 结论（9 分）：$=1+\dfrac{2}{e}$

### 2
- 答案：$y=x\left(\sqrt{x-1}-\arctan\sqrt{x-1}+\dfrac{\pi}{4}\right)$
- 官方解答：
  - 步骤1（化标准形）：$\dfrac{\mathrm{d}y}{\mathrm{d}x}-\dfrac{1}{x}y=\dfrac{\sqrt{x-1}}{2}$
  - 步骤2（通解公式，4 分）：$y=e^{\int\frac1x\,\mathrm{d}x}\left(\displaystyle\int\dfrac{\sqrt{x-1}}{2}e^{-\int\frac1x\,\mathrm{d}x}\,\mathrm{d}x+C\right)$
  - 步骤3（8 分）：$y=x\left(\displaystyle\int\dfrac{\sqrt{x-1}}{2x}\,\mathrm{d}x+C\right)=x\left(\sqrt{x-1}-\arctan\sqrt{x-1}+C\right)$
  - 步骤4（定常数）：卷面印作「代入 $y(2)=\dfrac{\pi}{4}$，得 $C=\dfrac{\pi}{4}$」。按：题干条件为 $y(2)=2$，此行数值与题干不符，疑为原卷排版笔误；最终结果与 $y(2)=2$ 自洽。
  - 结论（9 分）：$y=x\left(\sqrt{x-1}-\arctan\sqrt{x-1}+\dfrac{\pi}{4}\right)$

## 四、解答题（每小题 10 分，共 20 分）

### 1
- 答案：极小值点 $x=-1,\ x=1$；极大值点 $x=0$
- 官方解答：
  - 步骤1（2 分）：$f'(x)=\dfrac{2x(x^{16}-1)}{e^{x^2}+1}$
  - 步骤2（5 分）：驻点 $x=-1,\ 0,\ 1$
  - 步骤3（符号分析，7 分）：当 $x<-1$ 时，$f'(x)<0$；当 $-1<x<0$ 时，$f'(x)>0$；当 $0<x<1$ 时，$f'(x)<0$；当 $x>1$ 时，$f'(x)>0$
  - 结论（9、10 分）：极小值点：$x=-1,\ 1$；极大值点：$x=0$

### 2A
- 答案：$y=\dfrac{C_1\cos(2\ln x)+C_2\sin(2\ln x)}{x^2}+x\ln x$
- 官方解答：
  - 步骤1（2 分）：令 $x=e^t$，则 $\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}+4\dfrac{\mathrm{d}y}{\mathrm{d}t}+8y=(6+13t)e^t$
  - 步骤2（4 分）：$r^2+4r+8=0$，$r=-2\pm 2i$，$\bar{y}=e^{-2t}(C_1\cos 2t+C_2\sin 2t)$
  - 步骤3（6 分）：令 $y^*=(at+b)e^t$
  - 步骤4（8 分）：代入方程，得 $y^*=te^t$
  - 结论（10 分）：$y=e^{-2t}(C_1\cos 2t+C_2\sin 2t)+te^t=\dfrac{C_1\cos(2\ln x)+C_2\sin(2\ln x)}{x^2}+x\ln x$

### 2B
- 答案：$y=e^{-2x}(C_1\cos 2x+C_2\sin 2x)+xe^x$
- 官方解答：
  - 步骤1（2 分）：$r^2+4r+8=0$，$r=-2\pm 2i$
  - 步骤2（4 分）：$\bar{y}=e^{-2x}(C_1\cos 2x+C_2\sin 2x)$
  - 步骤3（6 分）：令 $y^*=(ax+b)e^x$
  - 步骤4（8 分）：代入方程，得 $y^*=xe^x$
  - 结论（10 分）：通解 $y=e^{-2x}(C_1\cos 2x+C_2\sin 2x)+xe^x$

## 五、解答、证明题（每小题 10 分，共 20 分）

### 1
- 答案：$V=\dfrac{\pi^4}{384}+\dfrac{\pi^3}{64}-\dfrac{\pi}{8}$
- 官方解答：
  - 步骤1（2 分）：$V=\pi\displaystyle\int_0^1\dfrac{\arctan^2 x}{(1+x^2)^2}\,\mathrm{d}x$
  - 步骤2（4 分）：$=\pi\displaystyle\int_0^{\frac{\pi}{4}}\dfrac{t^2}{\sec^4 t}\sec^2 t\,\mathrm{d}t\quad(t=\arctan x)$
  - 步骤3：$=\pi\displaystyle\int_0^{\frac{\pi}{4}}t^2\cos^2 t\,\mathrm{d}t=\dfrac{\pi}{2}\int_0^{\frac{\pi}{4}}t^2(1+\cos 2t)\,\mathrm{d}t$
  - 步骤4：$=\dfrac{\pi^4}{384}+\dfrac{\pi}{2}\displaystyle\int_0^{\frac{\pi}{4}}t^2\cos 2t\,\mathrm{d}t$
  - 结论（10 分，对一个给 2 分）：$=\dfrac{\pi^4}{384}+\dfrac{\pi^3}{64}-\dfrac{\pi}{8}$

### 2
- 答案：(1)、(2) 得证（见官方证明）
- 官方解答：
  - (1) 由题设条件得 $(x+1)f'(x)+(x+1)f(x)=\displaystyle\int_0^x f(t)\,\mathrm{d}t$
  - 求导，得 $(x+1)f''(x)+(x+2)f'(x)=0$（2 分）
  - 解得 $f'(x)=\dfrac{Ce^{-x}}{1+x}$（4 分）
  - 由 $f'(0)=-1$，得 $C=-1$，故 $f'(x)=-\dfrac{e^{-x}}{1+x}<0$（6 分），$f(x)$ 在 $(-1,+\infty)$ 上单调减少。
  - (2) 故当 $x>0$ 时，$f'(x)>-e^{-x}$（8 分）
  - $f(x)\geq f(0)-\displaystyle\int_0^x e^{-t}\,\mathrm{d}t=e^{-x}$（10 分），证毕。
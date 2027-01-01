# 2024—2025 学年第一学期 高等数学B(上) 期末 A卷 官方答案转录

- 来源 PDF：C:\AAA电子课本\高数期末真题\答案\2024-2025_高数B上_期末A卷_答案.pdf
- 渲染页：C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\24-25-1.png、C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\24-25-2.png、C:\AAA电子课本\01 数学\高等数学\高数B期末冲刺\_build\24-25-3.png
- 说明：本卷答案卷上选择题、填空题的答案直接印在题号后的【 】或横线上（无高亮），卷面只标答案，未给选择、填空的推导过程。计算、解答、证明题卷面给出完整过程，下文照录。

## 一、选择题（每小题 3 分，共 24 分）

### 1
- 答案：D
- 官方解答：卷面仅在【 】中标出选项 D，未给过程。

### 2
- 答案：D
- 官方解答：卷面仅在【 】中标出选项 D，未给过程。

### 3
- 答案：B
- 官方解答：卷面仅在【 】中标出选项 B，未给过程。

### 4
- 答案：C
- 官方解答：卷面仅在【 】中标出选项 C，未给过程。

### 5
- 答案：C
- 官方解答：卷面仅在【 】中标出选项 C，未给过程。

### 6
- 答案：B
- 官方解答：卷面仅在【 】中标出选项 B，未给过程。

### 7
- 答案：B
- 官方解答：卷面仅在【 】中标出选项 B，未给过程。

### 8
- 答案：A
- 官方解答：卷面仅在【 】中标出选项 A，未给过程。

## 二、填空题（每小题 3 分，共 18 分）

### 1
- 答案：$-1$
- 官方解答：卷面仅给出答案，未给过程。

### 2
- 答案：$1$
- 官方解答：卷面仅给出答案，未给过程。

### 3
- 答案：$-9$
- 官方解答：卷面仅给出答案，未给过程。

### 4
- 答案：$\dfrac{3}{2}$
- 官方解答：卷面仅给出答案，未给过程。

### 5
- 答案：$\dfrac{1}{3}$
- 官方解答：卷面仅给出答案，未给过程。

### 6
- 答案：$e^{x^2}-1$
- 官方解答：卷面仅给出答案，未给过程。

## 三、计算题（每小题 9 分，共 18 分）

### 1
- 答案：$I=\dfrac{1}{2}\sec x\tan x+\dfrac{1}{2}\ln|\sec x+\tan x|+C$
- 官方解答：
  - 步骤1：$I=\displaystyle\int\sec x\,\mathrm{d}\tan x$
  - 步骤2：$=\sec x\tan x-\displaystyle\int\sec^3 x\,\mathrm{d}x+\int\sec x\,\mathrm{d}x$
  - 结论：$=\dfrac{1}{2}\sec x\tan x+\dfrac{1}{2}\ln|\sec x+\tan x|+C$

### 2
- 答案：$I=\dfrac{\sqrt{2}}{3}$
- 官方解答：
  - 步骤1（换元）：令 $t=\sqrt{\dfrac{1+x}{2-x}}$
  - 步骤2：则 $I=\dfrac{2}{3}\displaystyle\int_{\frac{\sqrt{2}}{2}}^{\sqrt{2}}\dfrac{1}{t^2}\,\mathrm{d}t$
  - 结论：$=\dfrac{\sqrt{2}}{3}$

## 四、解答题（每小题 10 分，共 20 分）

### 1
- 答案：$I=-\dfrac{\pi}{8}-\dfrac{\ln 2}{4}$
- 官方解答：
  - 备注：PDF 卷面题干为「设 $f(x)=\displaystyle\int_{\sqrt{\frac{\pi}{4}}}^{\sqrt{x}}\dfrac{1}{1+\tan(u^2)}\,\mathrm{d}u$，已知反常积分 $I=\displaystyle\int_0^{\frac{\pi}{4}}\dfrac{f(x)}{\sqrt{x}}\,\mathrm{d}x$ 收敛，计算 $I$」，积分限与题目 md（$\sqrt{x}$ 到 $\sqrt{\pi}$）不一致，此处按 PDF 转录。
  - 步骤1：$I=2\displaystyle\int_0^{\frac{\pi}{4}}f(x)\,\mathrm{d}\sqrt{x}$
  - 步骤2（分部积分）：$=2\left[\sqrt{x}\cdot f(x)\right]_0^{\frac{\pi}{4}}-\displaystyle\int_0^{\frac{\pi}{4}}\dfrac{1}{1+\tan x}\,\mathrm{d}x$
  - 结论：$=-\dfrac{\pi}{8}-\dfrac{\ln 2}{4}$

### 2(B)
- 答案：$y=C_1e^x+C_2e^{3x}-\dfrac{1}{4}x(x+1)e^x$
- 官方解答：
  - 步骤1（特征方程）：$r^2-4r+3=0$
  - 步骤2（齐次通解）：$Y=C_1e^x+C_2e^{3x}$
  - 步骤3：设 $y^*=x(Ax+B)e^x$
  - 步骤4（代入解得）：$A=B=-\dfrac{1}{4}$
  - 结论：通解 $y=C_1e^x+C_2e^{3x}-\dfrac{1}{4}x(x+1)e^x$

### 2(A)
- 答案：$y=C_1x+C_2x^3-\dfrac{1}{4}x(\ln x+\ln^2 x)$
- 官方解答：
  - 步骤1（欧拉方程变换）：作变换 $x=e^t$，得 $D^2y-4Dy+3y=te^t$
  - 步骤2（齐次通解）：$Y=C_1e^t+C_2e^{3t}$
  - 步骤3：设 $y^*=t(At+B)e^t$
  - 步骤4（代入解得）：$A=B=-\dfrac{1}{4}$
  - 结论：通解 $y=C_1x+C_2x^3-\dfrac{1}{4}x(\ln x+\ln^2 x)$

## 五、解答、证明题（每小题 10 分，共 20 分）

### 1
- 答案：$I=\dfrac{3}{13}$
- 官方解答：
  - 步骤1：$I=-\dfrac{1}{2}\displaystyle\int_0^{+\infty}\sin 3x\,\mathrm{d}e^{-2x}$
  - 步骤2：$=\dfrac{3}{2}\displaystyle\int_0^{+\infty}\dfrac{\cos 3x}{e^{2x}}\,\mathrm{d}x$
  - 步骤3：$=-\dfrac{3}{4}\displaystyle\int_0^{+\infty}\cos 3x\,\mathrm{d}e^{-2x}$
  - 步骤4：$=\dfrac{3}{4}-\dfrac{9}{4}\displaystyle\int_0^{+\infty}\dfrac{\sin 3x}{e^{2x}}\,\mathrm{d}x$
  - 结论：$\therefore I=\dfrac{3}{13}$

### 2
- 答案：(1) 得证；(2) 极限为 $\dfrac{5}{6}$
- 官方解答：
  - (1) 证明：令 $f(x)=x-\ln(1+x)$，$g(x)=\ln(1+x)-\left(x-\dfrac{1}{2}x^2\right)$
  - 则 $x>0$ 时，$f'(x)>0$，$g'(x)>0$
  - 从而 $f(x)>0$，$g(x)>0$，即证。
  - (2) 解：令 $S_n=\displaystyle\sum_{k=1}^{n}\left[\dfrac{n+k}{n}\cdot\ln\left(1+\dfrac{k}{n^2}\right)\right]$（按：题目 md 中写作 $\ln\left(1+\frac kn\right)$，PDF 卷面为 $\ln\left(1+\frac{k}{n^2}\right)$，此处按 PDF 转录）
  - 则 $A_n=\displaystyle\sum_{k=1}^{n}\left[\dfrac{n+k}{n}\cdot\left(\dfrac{k}{n^2}-\dfrac{1}{2}\dfrac{k^2}{n^4}\right)\right]\leq S_n\leq\sum_{k=1}^{n}\left[\dfrac{n+k}{n}\cdot\dfrac{k}{n^2}\right]=B_n$
  - 而 $\lim\limits_{n\to\infty}A_n=\lim\limits_{n\to\infty}B_n=\displaystyle\int_0^1 x(1+x)\,\mathrm{d}x=\dfrac{5}{6}$
  - 所以 $\lim\limits_{n\to\infty}S_n=\dfrac{5}{6}$
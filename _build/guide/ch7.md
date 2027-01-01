# 第七章 微分方程 · 精选（习题全解指导）

> 来源：《高等数学 第8版 习题全解指导 上册》（同济高数八版习题全解，扫描版）。只抄录书上内容。
> 页码换算：书内页 = PDF 页 − 6。

## 题 7-01 ｜ 习题7-2 题1(1)（书内页 p251–252 / PDF p257–258）
题：求下列微分方程的通解：(1) $xy'-y\ln y=0$。
解：原方程为 $x\dfrac{\mathrm{d}y}{\mathrm{d}x}-y\ln y=0$，分离变量得 $\dfrac{\mathrm{d}y}{y\ln y}=\dfrac{\mathrm{d}x}{x}$，两端积分得 $\ln|\ln y|=\ln|x|+\ln C_1=\ln|C_1x|\ (C_1>0)$，即 $\ln y=\pm C_1x$，故通解为 $\ln y=Cx$，即 $y=e^{Cx}$。
（书内脚注①：由于 $y\equiv 1$ 也是原方程 $xy'-y\ln y=0$ 的解，因此方程的解 $\ln y=\pm C_1x$ 中 $C_1$ 可以取作 0，从而通解为 $\ln y=Cx$（$C$ 是任意常数），即 $y=e^{Cx}$。）

## 题 7-02 ｜ 习题7-2 题2(1)（书内页 p253–254 / PDF p259–260）
题：求下列微分方程满足所给初值条件的特解：(1) $y'=e^{2x-y}$，$y\big|_{x=0}=0$。
解：分离变量，得 $e^y\mathrm{d}y=e^{2x}\mathrm{d}x$，两端积分得 $e^y=\dfrac{1}{2}e^{2x}+C$，由 $y\big|_{x=0}=0$，得 $1=e^0=\dfrac{1}{2}e^0+C$，故 $C=\dfrac{1}{2}$，即得 $e^y=\dfrac{1}{2}\left(e^{2x}+1\right)$，于是所求特解为 $y=\ln\dfrac{e^{2x}+1}{2}$。

## 题 7-03 ｜ 习题7-2 题2(3)（书内页 p253–254 / PDF p259–260）
题：求下列微分方程满足所给初值条件的特解：(3) $y'\sin x=y\ln y$，$y\big|_{x=\frac{\pi}{2}}=e$。
解：分离变量，得 $\dfrac{\mathrm{d}y}{y\ln y}=\dfrac{\mathrm{d}x}{\sin x}$，两端积分得 $\ln|\ln y|=\ln\left|\tan\dfrac{x}{2}\right|+\ln C_1$，即 $\ln y=C\tan\dfrac{x}{2}$。代入初值条件 $x=\dfrac{\pi}{2}$，$y=e$，得 $1=C$，于是 $y=e^{\tan\frac{x}{2}}$ 为所求特解。

## 题 7-04 ｜ 习题7-4 题1(3)（书内页 p266–267 / PDF p272–273）
题：求下列微分方程的通解：(3) $y'+y\cos x=e^{-\sin x}$。
解：$y=e^{-\int\cos x\,\mathrm{d}x}\left(\int e^{-\sin x}\cdot e^{\int\cos x\,\mathrm{d}x}\mathrm{d}x+C\right)=e^{-\sin x}\left(\int e^{-\sin x}\cdot e^{\sin x}\mathrm{d}x+C\right)=e^{-\sin x}(x+C)$。

## 题 7-05 ｜ 习题7-4 题2(4)（书内页 p268–269 / PDF p274–275）
题：求下列微分方程满足所给初值条件的特解：(4) $\dfrac{\mathrm{d}y}{\mathrm{d}x}+3y=8$，$y\big|_{x=0}=2$。
解：$y=e^{-\int3\,\mathrm{d}x}\left(\int8e^{\int3\,\mathrm{d}x}\mathrm{d}x+C\right)=e^{-3x}\left(\int8e^{3x}\mathrm{d}x+C\right)=e^{-3x}\left(\dfrac{8}{3}e^{3x}+C\right)=\dfrac{8}{3}+Ce^{-3x}$，代入初值条件 $x=0$，$y=2$，得 $C=-\dfrac{2}{3}$，故所求特解为 $y=\dfrac{2}{3}\left(4-e^{-3x}\right)$。

## 题 7-06 ｜ 习题7-5 题1(4)（书内页 p275–276 / PDF p281–282）
题：求下列各微分方程的通解：(4) $y''=1+y'^2$。
解：令 $y'=p$，则 $y''=p'$，且原方程化为 $p'=1+p^2$。分离变量，得 $\dfrac{\mathrm{d}p}{1+p^2}=\mathrm{d}x$，积分得 $\arctan p=x+C_1$，即 $p=y'=\tan(x+C_1)$，再积分得通解 $y=\int\tan(x+C_1)\,\mathrm{d}x=-\ln|\cos(x+C_1)|+C_2$。

## 题 7-07 ｜ 习题7-5 题1(6)（书内页 p276 / PDF p282）
题：求下列各微分方程的通解：(6) $xy''+y'=0$。
解：令 $y'=p$，则 $y''=p'$，且原方程化为 $xp'+p=0$，分离变量，得 $\dfrac{\mathrm{d}p}{p}=-\dfrac{\mathrm{d}x}{x}$，积分得 $\ln|p|=\ln\left|\dfrac{1}{x}\right|+\ln C_1$，即 $p=\dfrac{C_1}{x}$。再积分，得通解 $y=\int\dfrac{C_1}{x}\,\mathrm{d}x=C_1\ln|x|+C_2$。

## 题 7-08 ｜ 习题7-5 题1(7)（书内页 p276 / PDF p282）
题：求下列各微分方程的通解：(7) $yy''+2y'^2=0$。
解：令 $y'=p$，则 $y''=p'=\dfrac{\mathrm{d}p}{\mathrm{d}y}\cdot\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\mathrm{d}p}{\mathrm{d}y}p$，且原方程化为 $yp\dfrac{\mathrm{d}p}{\mathrm{d}y}+2p^2=0$。分离变量，得 $\dfrac{\mathrm{d}p}{p}=-2\,\dfrac{\mathrm{d}y}{y}$，积分得 $\ln|p|=\ln\dfrac{1}{y^2}+\ln C_0$，即 $y'=p=\dfrac{C_0}{y^2}$，分离变量，得 $y^2\mathrm{d}y=C_0\mathrm{d}x$，积分得 $y^3=3C_0x+C_2$，即通解为 $y^3=C_1x+C_2$。

## 题 7-09 ｜ 习题7-7 题2(1)（书内页 p290 / PDF p296）
题：求下列微分方程的通解：(1) $y''+y'-2y=0$。
解：特征方程为 $r^2+r-2=0$，解得 $r_1=1$，$r_2=-2$，故方程的通解为 $y=C_1e^{x}+C_2e^{-2x}$。

## 题 7-10 ｜ 习题7-7 题2(4)（书内页 p290 / PDF p296）
题：求下列微分方程的通解：(4) $y''+6y'+13y=0$。
解：特征方程为 $r^2+6r+13=0$，解得 $r_{1,2}=-3\pm2\mathrm{i}$，故方程的通解为 $y=e^{-3x}(C_1\cos2x+C_2\sin2x)$。

## 题 7-11 ｜ 习题7-7 题2(5)（书内页 p290 / PDF p296）
题：求下列微分方程的通解：(5) $4\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}-20\dfrac{\mathrm{d}x}{\mathrm{d}t}+25x=0$。
解：特征方程为 $4r^2-20r+25=0$，解得 $r_1=r_2=\dfrac{5}{2}$，故方程的通解为 $x=(C_1+C_2t)e^{\frac{5}{2}t}$。

## 题 7-12 ｜ 习题7-8 题1(4)（书内页 p294、p296 / PDF p300、p302）
题：求下列各微分方程的通解：(4) $y''+3y'+2y=3xe^{-x}$。
解：由 $r^2+3r+2=0$ 解得 $r_1=-1$，$r_2=-2$，故对应的齐次方程的通解为 $Y=C_1e^{-x}+C_2e^{-2x}$。因 $f(x)=3xe^{-x}$，$\lambda=-1$ 是特征方程的单根，故可设 $y^*=xe^{-x}(ax+b)=e^{-x}(ax^2+bx)$ 是原方程的一个特解，代入方程并消去 $e^{-x}$，得 $2ax+(2a+b)=3x$。比较系数，得 $a=\dfrac{3}{2}$，$b=-3$，即 $y^*=e^{-x}\left(\dfrac{3}{2}x^2-3x\right)$。故原方程的通解为 $y=Y+y^*=C_1e^{-x}+C_2e^{-2x}+e^{-x}\left(\dfrac{3}{2}x^2-3x\right)$。

## 题 7-13 ｜ 习题7-8 题1(5)（书内页 p295–296 / PDF p301–302）
题：求下列各微分方程的通解：(5) $y''-2y'+5y=e^x\sin2x$。
解：由 $r^2-2r+5=0$，解得 $r_{1,2}=1\pm2\mathrm{i}$，故对应的齐次方程的通解为 $Y=e^x(C_1\cos2x+C_2\sin2x)$。因 $f(x)=e^x\sin2x=e^x(0\cdot\cos2x+1\cdot\sin2x)$，$\lambda+\mathrm{i}\omega=1+2\mathrm{i}$ 是特征方程的单根，故可设 $y^*=xe^x(a\cos2x+b\sin2x)$ 是原方程的一个特解，代入方程并消去 $e^x$，得 $4b\cos2x-4a\sin2x=\sin2x$。比较系数，得 $a=-\dfrac{1}{4}$，$b=0$，即 $y^*=xe^x\left(-\dfrac{1}{4}\cos2x\right)=-\dfrac{1}{4}xe^x\cos2x$。故原方程的通解为 $y=Y+y^*=e^x(C_1\cos2x+C_2\sin2x)-\dfrac{1}{4}xe^x\cos2x$。

## 题 7-14 ｜ 习题7-8 题1(8)（书内页 p295、p297–298 / PDF p301、p303–304）
题：求下列各微分方程的通解：(8) $y''+4y=x\cos x$。
解：由 $r^2+4=0$ 解得 $r_{1,2}=\pm2\mathrm{i}$，故对应的齐次方程的通解为 $Y=C_1\cos2x+C_2\sin2x$。因 $f(x)=x\cos x$，$\lambda+\mathrm{i}\omega=\mathrm{i}$ 不是特征方程的根，故可设 $y^*=(ax+b)\cos x+(cx+d)\sin x$ 是原方程的一个特解，代入方程，得 $(3ax+3b+2c)\cos x+(3cx+3d-2a)\sin x=x\cos x$。比较系数有 $\begin{cases}3a=1,\\ 3b+2c=0,\\ 3c=0,\\ 3d-2a=0,\end{cases}$ 解得 $\begin{cases}a=\dfrac{1}{3},\\ b=0,\\ c=0,\\ d=\dfrac{2}{9},\end{cases}$ 即 $y^*=\dfrac{1}{3}x\cos x+\dfrac{2}{9}\sin x$。故原方程的通解为 $y=Y+y^*=C_1\cos2x+C_2\sin2x+\dfrac{1}{3}x\cos x+\dfrac{2}{9}\sin x$。

## 题 7-15 ｜ *习题7-9 题1（书内页 p305 / PDF p311）
题：求下列欧拉方程的通解：1. $x^2y''+xy'-y=0$。
解：令 $x=e^t$，记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则原方程化为 $[D(D-1)+D-1]y=0$ ①，特征方程为 $r(r-1)+r-1=0$，即 $r^2-1=0$，有特征根 $r_{1,2}=\pm1$，故方程①有通解 $y=C_1e^{t}+C_2e^{-t}$，即原方程的通解为 $y=C_1x+\dfrac{C_2}{x}$。

## 题 7-16 ｜ *习题7-9 题2（书内页 p305 / PDF p311）
题：求下列欧拉方程的通解：2. $y''-\dfrac{y'}{x}+\dfrac{y}{x^2}=\dfrac{2}{x}$。
解：原方程可改写成 $x^2y''-xy'+y=2x$。令 $x=e^t$，记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则方程化为 $[D(D-1)-D+1]y=2e^t$ ②。方程②对应的齐次方程的特征方程为 $r(r-1)-r+1=0$，即 $r^2-2r+1=0$，有特征根 $r_{1,2}=1$。故方程②对应的齐次方程的通解为 $Y=e^t(C_1+C_2t)$。因 $f(t)=2e^t$，$\lambda=1$ 是特征（二重）根。设 $y^*=At^2e^t$，则 $Dy=A(t^2+2t)e^t$，$D^2y=A(t^2+4t+2)e^t$，代入方程②中可得 $A=1$，即 $y^*=t^2e^t$，故方程②的通解为 $y=e^t(C_1+C_2t)+t^2e^t$，即原方程的通解为 $y=x(C_1+C_2\ln x)+x\ln^2x$。
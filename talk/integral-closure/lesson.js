/* Each row pairs one proof step with one state of the illustration. */
window.lesson = (() => {
const pages=[];
const add=(id,title,ref,min,fig,lead,...steps)=>pages.push({id,title,ref,min,fig,lead,steps});
const s=String.raw;
add('start','整闭包与有限扩张','代数学 I',1,'cover','');
add('integral','整元与首一方程','定义 1.1',3,'powers',
 s`本讲只讨论交换整环，子环与原环有相同的单位元。设 $R\subseteq S$，取 $u\in S$。`,
 s`若存在 $d\ge1$ 及 $a_i\in R$，使得§u^d+a_{d-1}u^{d-1}+\cdots+a_0=0`,
 s`就称 $u$ 在 $R$ 上整。若 $S$ 的每个元素都在 $R$ 上整，则称 $S$ 在 $R$ 上整。首一性给出§u^d=-a_{d-1}u^{d-1}-\cdots-a_0.`,
 s`再乘 $u$，反复代入。所有高次幂都能用这 $d$ 项的 $R$ 线性组合表示。§1,\ u,\ \ldots,\ u^{d-1}`
);
add('closure','整闭包取决于所选的域','定义 1.2 · 1.3',4,'inside',
 s`设 $L$ 是包含整环 $R$ 的域。`,
 s`在 $L$ 中收集所有在 $R$ 上整的元素，称为 $R$ 在 $L$ 中的整闭包。§\bar R^{\,L}=\{u\in L:u\text{ 在 } R \text{ 上整}\}.`,
 s`通常把范围限定在 $R$ 自己的分式域中，简记为§\bar R=\bar R^{\,Q(R)}.`,
 s`若分式域中每个在 $R$ 上整的元素都属于 $R$，就称 $R$ 为整闭整环。§\bar R=R`
);
add('fractions','中间环的分式域','引理 1.4',2,'field',
 s`设 $B$ 是 $Q(R)$ 中包含 $R$ 的子环。`,
 s`每个 $R$ 中的分式也可以看成 $B$ 中的分式。§R\subseteq B\ \Longrightarrow\ Q(R)\subseteq Q(B).`,
 s`反过来，取 $a,b\in B$，$b\ne 0$。域 $Q(R)$ 对除法封闭。§a,b\in Q(R)\ \Longrightarrow\ a/b\in Q(R).`,
 s`因此在分式域内添入分式，分式域保持不变。§Q(B)=Q(R)`
);
add('ufd','唯一分解整环都是整闭的','定理 1.5',4,'denominator',
 s`设 $R$ 为唯一分解整环。取在 $R$ 上整的 $u=a/b$，其中 $a,b$ 互素且 $b\ne 0$。`,
 s`取在 $R$ 上整的 $u\in Q(R)$。写成 $u=a/b$，其中 $a,b\in R$ 互素，$b\ne0$。代入首一方程，两边乘以 $b^d$，得§a^d+c_{d-1}a^{d-1}b+\cdots+c_0b^d=0.`,
 s`除首项外每一项都含有 $b$。若 $b$ 有素因子 $p$，则§p\mid b\mid a^d\ \Longrightarrow\ p\mid a.`,
 s`这与互素矛盾。由唯一分解，$b$ 只能是单位。§u=ab^{-1}\in R\quad\Longrightarrow\quad \bar R=R.`
);
add('finite','有限扩张中的“有限”','定义 2.1',3,'span',
 s`设 $R\subseteq S$ 为整环。把 $S$ 中元素看成可以用 $R$ 中系数相加的对象。`,
 s`若存在 $e_1,\ldots,e_m\in S$，使每个元素都可写成§s=r_1e_1+\cdots+r_me_m,\quad r_i\in R,`,
 s`就称 $S$ 是 $R$ 的有限扩张，即 $S$ 是有限生成的 $R$ 模。系数允许不唯一。§S=Re_1+\cdots+Re_m.`,
 s`例如多项式环 $R[T]$ 作为代数只需 $T$。有限多个多项式的 $R$ 线性组合有次数上界，无法得到全部幂。`
);
add('test','单个整元的三个等价条件','定理 2.2',4,'test',
 s`设 $R\subseteq S$ 为整环，$u\in S$。`,
 s`条件一　$u$ 在 $R$ 上整。用首一方程降次可得§R[u]=R+Ru+\cdots+Ru^{d-1}.`,
 s`条件二　$R[u]$ 是 $R$ 的有限扩张。取 $A=R[u]$ 就满足下面的条件。`,
 s`条件三　有一个中间环 $A$，它包含 $u$，且作为 $R$ 模有限生成。§R\subseteq R[u]\subseteq A\subseteq S.`
);
add('determinant','从有限个生成元得到首一方程','定理 2.2 · 证明',5,'matrix',
 s`设中间环 $A=Re_1+\cdots+Re_m$ 含有 $u$。记 $E=(e_1,\ldots,e_m)^{\mathsf T}$。`,
 s`令 $E=(e_1,\ldots,e_m)^{\mathsf T}$。将各 $ue_i$ 写成生成元的线性组合，得 $uE=ME$，其中 $M\in M_m(R)$。记 $P(T)=\det(TI_m-M)$。§B=uI_m-M=(b_{ij}),\qquad BE=0.`,
 s`记 $C_{ki}$ 为 $b_{ki}$ 的代数余子式，则 $\operatorname{adj}(B)_{ik}=C_{ki}$。按列展开，$\sum_k C_{ki}b_{kj}$ 在 $i=j$ 时为 $\det B$，否则因两列相同而为零。故§0=\operatorname{adj}(B)BE=\det(B)E.`,
 s`$P(T)\in R[T]$ 是 $m$ 次首一多项式。因 $P(u)=\det B$，故 $P(u)E=0$。由 $1=\sum_i r_i e_i$，$r_i\in R$，得§P(u)=\sum_i r_i P(u)e_i=0.`
);
add('generators','把每个指数限制在有限范围内','定理 2.3',4,'grid',
 s`整环扩张 $R\subseteq S$ 有限，当且仅当 $S$ 是有限生成的 $R$ 代数且在 $R$ 上整。`,
 s`若扩张有限，模生成元也生成代数。对任意 $u\in S$，取定理 2.2 中的 $A=S$，知 $u$ 在 $R$ 上整。`,
 s`反过来，取有限个代数生成元。先看 $S=R[u,v]$ 的情形。若 $u,v$ 分别满足 $m,n$ 次首一方程，分别降次得§S=\sum_{0\le i<m,\ 0\le j<n} R\,u^iv^j.`,
 s`同理，$k$ 个满足 $d_i$ 次首一方程的生成元，至多需要 $d_1\cdots d_k$ 个单项式。§u_1^{i_1}\cdots u_k^{i_k},\qquad 0\le i_j<d_j.`
);
add('subring','整元组成一个环','定理 3.1',3,'subring',
 s`设 $R$ 是域 $L$ 的子环。取 $u,v\in\bar R^{\,L}$，分别满足 $m,n$ 次首一方程。`,
 s`每个 $r\in R$ 都满足 $T-r=0$。所以 $R\subseteq\bar R^{\,L}$。`,
 s`设 $u,v$ 满足的首一方程次数分别为 $m,n$。分别降次，得到一个有限扩张。§A=R[u,v]=\sum_{0\le i<m,\,0\le j<n} R\,u^iv^j.`,
 s`差与积都在 $A$ 中。由定理 2.2 的第三个条件，两者都在 $R$ 上整，故整元组成子环。§u-v,\ uv\in A\subseteq\bar R^{\,L}.`
);
add('coefficients','整性的传递从有限个系数开始','定理 3.2',4,'coeff',
 s`设 $R\subseteq A\subseteq L$，其中 $L$ 为域，$A$ 在 $R$ 上整。设 $z\in L$ 在 $A$ 上整。`,
 s`因 $z$ 在 $A$ 上整，取一个以 $z$ 为根的首一方程，系数 $c_i$ 属于 $A$。§z^n+c_{n-1}z^{n-1}+\cdots+c_0=0.`,
 s`只用到了 $A$ 中的 $n$ 个系数。在 $A$ 中取子环§C=R[c_0,\ldots,c_{n-1}].`,
 s`每个 $c_i$ 在 $R$ 上整。设它满足 $d_i$ 次首一方程，由定理 2.3，$C$ 是 $R$ 的有限扩张。原方程的系数全在 $C$ 中，故 $z$ 在 $C$ 上整。`
);
add('transitivity','写出两次降次后的生成元','定理 3.2',5,'stack',
 s`令 $C=R[c_0,\ldots,c_{n-1}]$。先对系数降次。`,
 s`设 $z$ 的首一方程次数为 $n$，系数 $c_k$ 满足 $d_k$ 次首一方程。降次得 $C=R[c_0,\ldots,c_{n-1}]$ 的一组 $R$ 模生成元。§c_0^{i_0}\cdots c_{n-1}^{i_{n-1}},\qquad 0\le i_k<d_k.`,
 s`再用 $z$ 的首一方程把 $z$ 的次数降到 $n$ 以下，$C[z]$ 的一组 $R$ 模生成元为§c_0^{i_0}\cdots c_{n-1}^{i_{n-1}}z^j,\qquad 0\le j<n.`,
 s`这些生成元可以有关系。$C[z]$ 是含 $z$ 的有限扩张，由定理 2.2 的条件三，$z$ 在 $R$ 上整。§R\subseteq C\subseteq C[z]\subseteq L.`
);
add('route','一个有限扩张的三种用法','第一课时 · 归纳',3,'route',
 s`定理 2.2 把“有首一方程”和“属于某个有限扩张”联系起来。`,
 s`判断一个元素是否整，可以用降次把所有幂收进有限个生成元中。§u^d\in R+Ru+\cdots+Ru^{d-1}.`,
 s`要同时处理两个整元，就把它们放进同一个有限扩张。§u-v,\ uv\in R[u,v].`,
 s`要处理整性的传递，只需把方程中出现的系数和根放在一起。§z\in R[c_0,\ldots,c_{n-1},z].`
);
add('pause','课间休息','第一课时结束',0,'pause','');
add('closed','整闭包本身就是整闭整环','引理 3.3',3,'closed',
 s`设 $L$ 为包含整环 $R$ 的域，令 $A=\bar R^{\,L}$。`,
 s`令 $A=\bar R^{\,L}$。由定理 3.1，$A$ 是域 $L$ 的子环，故为整环，且§R\subseteq A\subseteq Q(A)\subseteq L.`,
 s`任取在 $A$ 上整的 $z\in Q(A)$。因 $A$ 在 $R$ 上整，由整性的传递，$z$ 在 $R$ 上整。`,
 s`又 $z\in L$，按整闭包的定义，$z$ 已经属于 $A$。§z\in\bar R^{\,L}=A,\qquad\bar A=A.`
);
add('minimal','分式域内的最小性','引理 3.4',3,'minimal',
 s`回到 $L=Q(R)$。设 $B$ 是 $Q(R)$ 中包含 $R$ 的任一整闭子环。`,
 s`由引理 3.3，$\bar R$ 整闭。任取 $Q(R)$ 中包含 $R$ 的整闭子环 $B$。由引理 1.4，§Q(B)=Q(R).`,
 s`若 $u\in\bar R$，使 $u$ 成为根的首一方程的系数也属于 $B$。于是 $u$ 在 $B$ 上整。`,
 s`因为 $u\in Q(B)$ 且 $B$ 整闭，故 $u\in B$。结合引理 3.3，$\bar R$ 就是其中最小的整闭子环。§R\subseteq\bar R\subseteq B\subseteq Q(R).`
);
add('criterion','如何认出全部整元','判别法 3.5',3,'criterion',
 s`设 $B$ 是分式域 $Q(R)$ 中包含 $R$ 的子环。`,
 s`第一步，证明 $B$ 在 $R$ 上整。若 $B$ 由有限多个整元生成，此步由定理 2.3 得到。§B\subseteq\bar R.`,
 s`第二步，证明 $B$ 自己整闭。例如证明它是唯一分解整环。最小性给出§\bar R\subseteq B.`,
 s`反过来，整闭包满足这两个条件。因此§B=\bar R\ \Longleftrightarrow\ B\text{ 在 }R\text{ 上整且 }B\text{ 整闭}.`
);
add('finiteness','整扩张与有限扩张的边界','定理 3.6',3,'tower',
 s`若 $R$ 是域或 $\mathbb Z$ 上的有限生成代数，且为整环，则它在 $Q(R)$ 中的整闭包是 $R$ 的有限扩张。`,
 s`在 $\mathbb Z$ 上整的复数称为代数整数。它们组成环§A=\overline{\mathbb Z}^{\,\mathbb C}.`,
 s`对每个正整数 $n$，取 $\alpha_n=\sqrt[n]{2}$。由艾森斯坦判别法，$T^n-2$ 在 $\mathbb Q$ 上不可约，故§[\mathbb Q(\alpha_n):\mathbb Q]=n.`,
 s`若 $A$ 由 $m$ 个元素作为 $\mathbb Z$ 模生成，则其中任意 $m+1$ 个元素都在 $\mathbb Q$ 上线性相关。取 $n>m$，则 $1,\alpha_n,\ldots,\alpha_n^{n-1}$ 线性无关，矛盾。故 $A$ 在 $\mathbb Z$ 上整，却不是有限扩张。`
);
add('basis','添加一个代数整数','命题 4.2',3,'basis',
 s`设 $\alpha$ 为代数整数，$f$ 为它在 $\mathbb Q$ 上的首一最小多项式，$d=\deg f$。`,
 s`$\alpha$ 是代数整数，故有首一的 $F\in\mathbb Z[T]$ 使 $F(\alpha)=0$。最小多项式 $f$ 在 $\mathbb Q[T]$ 中整除 $F$。由高斯引理，首一因子 $f$ 也在 $\mathbb Z[T]$ 中。`,
 s`设 $g\in\mathbb Z[T]$ 的首项为 $a_nT^n$，$n\ge d$。因 $f$ 的首项是 $T^d$，用 $a_nT^{n-d}$ 乘 $f$ 就得到相同的首项。两式相减，首项抵消。§g_1=g-a_nT^{n-d}f.`,
 s`$a_n$ 是整数，$f$ 的系数也都是整数，故 $g_1$ 仍是整系数多项式。若 $g_1\ne0$，则 $\deg g_1<n$。次数仍不低于 $d$ 时，重复这一步。`,
 s`次数逐次下降，故有限步后余式为零或次数小于 $d$。把各步乘在 $f$ 前的单项式相加得到商 $q$。若无需消项，就取 $q=0$，$r=g$。§g=qf+r,\qquad q,r\in\mathbb Z[T].`,
 s`代入 $T=\alpha$。由 $f(\alpha)=0$，整项 $q(\alpha)f(\alpha)$ 消失。余式只含次数小于 $d$ 的幂，故§g(\alpha)=r(\alpha)=a_0+a_1\alpha+\cdots+a_{d-1}\alpha^{d-1}.`,
 s`代入同态 $\varphi:g\mapsto g(\alpha)$ 的像是 $\mathbb Z[\alpha]$。若 $g(\alpha)=0$，则 $r(\alpha)=0$。由 $f$ 的最小性，必有 $r=0$，故 $g=qf$。反之，$f$ 的倍式都在核中。由环同态基本定理得§\mathbb Z[T]/\ker\varphi=\mathbb Z[T]/(f)\cong\mathbb Z[\alpha].`,
 s`若下面的整数线性组合为零，就得到一个次数小于 $d$ 的多项式在 $\alpha$ 处取零值。由最小性，它只能是零多项式。因此表示唯一。§\sum_{i=0}^{d-1}b_i\alpha^i=0\ \Longrightarrow\ b_0=\cdots=b_{d-1}=0.`
);
add('integers','数域中的整数环','命题 4.3',3,'integers',
 s`设 $\alpha$ 为代数整数，$R=\mathbb Z[\alpha]$。把 $\mathbb Q(\alpha)$ 中的全体代数整数记作 $\mathcal O_{\mathbb Q(\alpha)}$。`,
 s`$Q(R)=\mathbb Q(\alpha)$ 中的代数整数构成整数环。每个代数整数满足的整系数首一方程也是 $R$ 系数首一方程。§\mathcal O_{\mathbb Q(\alpha)}\subseteq\bar R.`,
 s`反过来，$R$ 在 $\mathbb Z$ 上整。若 $u\in\bar R$，由整性传递，$u$ 在 $\mathbb Z$ 上整。§\bar R=\mathcal O_{\mathbb Q(\alpha)}.`,
 s`由定理 3.6，这是有限扩张。下面取 $s=\sqrt{-3}$，求出这个整数环。§R=\mathbb Z[s],\qquad Q(R)=\mathbb Q(s).`
);
add('lattice','二次整数环缺少的格点','算例 · 讲义第 6 页',4,'lattice',
 s`设 $s=\sqrt{-3}$，$R=\mathbb Z+\mathbb Zs$。`,
 s`每个元素对应复平面上一个格点。以 $1,s$ 为基，两个坐标都是整数。§a+bs,\qquad a,b\in\mathbb Z.`,
 s`取矩形中心 $\omega=(1+s)/2$，它属于 $Q(R)$，两个坐标都是 $1/2$，故 $\omega\notin R$。但它在 $R$ 上整。§\omega^2-\omega+1=\frac{s^2+3}{4}=0.`,
 s`令 $B=R[\omega]$。由 $s=2\omega-1$ 和 $\omega^2=\omega-1$，全部新格点恰为 $R$ 的一个平移。§B=\mathbb Z+\mathbb Z\omega=R\sqcup(\omega+R).`
);
add('norm','用格点做带余除法','算例 · 欧几里得范数',4,'norm',
 s`在 $B=\mathbb Z[\omega]$ 中取 $\alpha,\beta$，$\beta\ne0$。令 $N(a+b\omega)=a^2+ab+b^2$。`,
 s`以 $1,\omega$ 为基，$N(a+b\omega)=a^2+ab+b^2$。将商写成斜坐标。§z=\alpha/\beta=x+y\omega,\quad x,y\in\mathbb Q.`,
 s`将 $x,y$ 分别舍入最近的整数 $m,n$。记 $u=x-m,\ v=y-n$，则 $|u|,|v|\le1/2$。§q=m+n\omega,\quad r=\alpha-\beta q.`,
 s`由下式，$B$ 为欧几里得整环，故整闭。又 $B=R+R\omega$ 为有限扩张，由判别法 3.5，$\bar R=B=\mathbb Z[\omega]$。§\frac{N(r)}{N(\beta)}=u^2+uv+v^2\le\frac34<1.`
);
add('cusp','尖点曲线的参数','实例二 · 讲义第 7 页',3,'cusp',
 s`令 $R=\mathbb R[X,Y]/(Y^2-X^3)$，$x,y$ 是 $X,Y$ 的剩余类。`,
 s`把坐标写成一个实参数的多项式。代入曲线方程，两边都得到 $t^6$。§x=t^2,\qquad y=t^3.`,
 s`当 $x\ne0$ 时，可由曲线上的点恢复参数。原点的原像只有 $t=0$。§t=y/x\quad(x\ne0).`,
 s`当 $t$ 从两侧趋于 $0$，割线斜率都趋于 $0$，两侧有同一条切线。§y/x=t\ \longrightarrow\ 0.`
);
add('cusp-ring','尖点处缺少一次项','实例二 · 坐标环',3,'parity',
 s`考察代入同态 $\mathbb R[X,Y]\to\mathbb R[t]$，其中 $X\mapsto t^2$，$Y\mapsto t^3$。`,
 s`令 $R=\mathbb R[X,Y]/(Y^2-X^3)$。按 $Y$ 除以 $Y^2-X^3$，余式形如 $A(X)+YB(X)$。代入得§A(t^2)+t^3B(t^2).`,
 s`前项只含偶次幂，后项只含奇次幂。和为零则 $A=B=0$，故核恰为 $(Y^2-X^3)$。§R\simeq\mathbb R[t^2,t^3].`,
 s`所有次数至少为 $2$ 的单项式都在像中，唯独缺少一次项。因此 $t\notin R$。§R=\mathbb R+t^2\mathbb R[t]=\{F:F'(0)=0\}.`
);
add('cusp-normal','把参数添回坐标环','实例二 · 整闭包',3,'cuspNormal',
 s`识别 $R=\mathbb R[t^2,t^3]$ 后，取 $B=\mathbb R[t]$。`,
 s`先看分式域。因为参数可以用分式表示，故§t=\frac{y}{x}\in Q(R),\qquad Q(R)=\mathbb R(t).`,
 s`令 $B=\mathbb R[t]$。因 $t^2=x$，可按奇偶次幂分组。§B=R[t]=R+Rt.`,
 s`域上的一元多项式环是唯一分解整环，因而整闭。由判别法 3.5，§\overline{\mathbb R[t^2,t^3]}=\mathbb R[t].`
);
add('node','结点的两条分支','实例三 · 讲义第 8 页',3,'node',
 s`令 $R=\mathbb R[X,Y]/(Y^2-X^2(X+1))$，记 $x,y$ 为 $X,Y$ 的剩余类。`,
 s`在 $x\ne0$ 处令 $t=y/x$。由 $t^2=x+1$，得多项式参数化§x=t^2-1,\qquad y=t(t^2-1).`,
 s`原点对应两个不同的参数。它们在参数轴上相隔两个单位，却落在同一个点。§\nu(-1)=\nu(1)=(0,0).`,
 s`沿两支趋近原点，$y/x$ 分别趋于 $-1$ 和 $1$。两条切线不同。§y=-x,\qquad y=x.`
);
add('node-ring','在两个参数处取值','实例三 · 坐标环',3,'values',
 s`仍按 $Y$ 作带余除法。余式代入后为 $A(t^2-1)+t(t^2-1)B(t^2-1)$。`,
 s`按 $Y$ 带余除法，余式代入后为 $A(t^2-1)+t(t^2-1)B(t^2-1)$。奇偶次项不能相消，故可识别曲线的坐标环§R\simeq\mathbb R[t^2-1,t(t^2-1)].`,
 s`记 $x=t^2-1$，$y=tx$。将多项式分成奇偶两部分，得 $x\mathbb R[t]\subseteq R$。而 $x,y$ 在 $\pm1$ 处都取零值。§R=\mathbb R+(t^2-1)\mathbb R[t].`,
 s`若 $F(-1)=F(1)=c$，则 $F-c$ 被 $t^2-1$ 整除。反向显然，而 $t$ 在两点的取值不同。§R=\{F\in\mathbb R[t]:F(-1)=F(1)\}.`
);
add('node-normal','整闭包分开结点的两支','实例三 · 正规化',2,'nodeNormal',
 s`令 $B=\mathbb R[t]$。函数 $t$ 在 $-1,1$ 处取值不同，所以 $t\notin R$。`,
 s`函数 $t$ 在 $\pm1$ 处取值不同，故 $t\notin R$。但 $t=y/x$ 属于分式域，且满足 $t^2=x+1$。§R\subseteq R[t]\subseteq Q(R)=\mathbb R(t).`,
 s`由 $t^2=x+1$ 降次。$B=\mathbb R[t]$ 是整闭整环，由判别法 3.5 得§\bar R=B=R+Rt.`,
 s`在参数直线上，$t$ 能区分结点上方的两点。环的包含对应相反方向的几何映射。§t\longmapsto(t^2-1,t(t^2-1)).`
);
add('compare','同一个整闭包，不同的奇点','第二课时 · 归纳',2,'compare',
 s`两个坐标环都嵌入 $\mathbb R[t]$，都可添入同一个分式 $t=y/x$。`,
 s`尖点处的函数缺少一次项。添入参数后，原点上方仍只有一个点。§F'(0)=0\qquad(t=0)`,
 s`结点处的函数无法区分两个参数。添入参数后，原点上方有两个点。§F(-1)=F(1)\qquad(t=-1,1)`,
 s`两次计算都用到同一判别法。先在分式域内找到整元，再证明添入它所得的环整闭。§\bar R=R[t]=\mathbb R[t].`
);
return pages;
})();

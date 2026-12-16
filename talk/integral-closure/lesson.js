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
 s`取 $a,b\in R$，$b\ne0$。因为 $R\subseteq B$，所以 $a,b\in B$，同一个分式 $a/b$ 也属于 $Q(B)$。§Q(R)\subseteq Q(B).`,
 s`取 $a,b\in B$，$b\ne0$。因 $B\subseteq Q(R)$，且 $Q(R)$ 是域，故 $b^{-1}\in Q(R)$，从而 $a/b\in Q(R)$。§Q(B)\subseteq Q(R).`,
 s`合并两个包含关系，得到§Q(B)=Q(R).`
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
 s`由 $u$ 满足的 $d$ 次首一方程反复降次，得§R[u]=R+Ru+\cdots+Ru^{d-1}.`,
 s`取 $C=R[u]$。它包含 $u$，且作为 $R$ 模有限生成。`,
 s`设 $C=Re_1+\cdots+Re_m$。将各 $ue_i$ 用生成元表示，所得系数矩阵 $M$ 给出首一方程 $\det(uI_m-M)=0$。`
);
add('determinant','从有限个生成元得到首一方程','定理 2.2 · 证明',5,'matrix',
 s`设中间环 $C=Re_1+\cdots+Re_m$ 含有 $u$。记 $E=(e_1,\ldots,e_m)^{\mathsf T}$。`,
 s`令 $E=(e_1,\ldots,e_m)^{\mathsf T}$。将各 $ue_i$ 写成生成元的线性组合，得 $uE=ME$，其中 $M\in M_m(R)$。§A=uI_m-M,\qquad AE=0.`,
 s`记 $P(T)=\det(TI_m-M)$。由伴随矩阵恒等式和 $AE=0$，得§P(u)E=\det(A)E=0.`,
 s`由 $1\in C$，可写 $1=\sum_i r_i e_i$，其中 $r_i\in R$。故 $P(u)=\sum_i r_iP(u)e_i=0$。又 $P(T)$ 是 $m$ 次首一多项式，所以 $u$ 在 $R$ 上整。`
);
add('generators','把每个指数限制在有限范围内','定理 2.3',4,'grid',
 s`整环扩张 $R\subseteq S$ 有限，当且仅当 $S$ 是有限生成的 $R$ 代数且在 $R$ 上整。`,
 s`若扩张有限，模生成元也生成代数。对每个 $u\in S$，在定理 2.2（iii）中取 $C=S$，知 $u$ 在 $R$ 上整。`,
 s`若 $S=R[u,v]$，且 $u,v$ 分别满足 $m,n$ 次首一方程，分别降次得§S=\sum_{0\le i<m,\ 0\le j<n}R\,u^iv^j.`,
 s`一般地，设 $S=R[u_1,\ldots,u_k]$，各 $u_j$ 满足 $d_j$ 次首一方程。逐个降次，以下有限多个单项式生成 $R$ 模 $S$。§u_1^{i_1}\cdots u_k^{i_k},\quad 0\le i_j<d_j.`
);
add('subring','整元组成一个环','定理 3.1',3,'subring',
 s`设 $R$ 是域 $L$ 的子环。取 $u,v\in\bar R^{\,L}$，分别满足 $m,n$ 次首一方程。`,
 s`每个 $r\in R$ 都是 $T-r$ 的根，故 $R\subseteq\bar R^{\,L}$。`,
 s`取 $u,v\in\bar R^{\,L}$，分别满足 $m,n$ 次首一方程。逐个降次，得有限扩张§A=R[u,v]=\sum_{0\le i<m,\,0\le j<n}R\,u^iv^j.`,
 s`由定理 2.2（iii），$A$ 中每个元素都在 $R$ 上整。特别地，差与积仍是整元，故整元组成子环。§u-v,\ uv\in A\subseteq\bar R^{\,L}.`
);
add('coefficients','整性的传递从有限个系数开始','定理 3.2',4,'coeff',
 s`设 $R\subseteq A\subseteq L$，其中 $L$ 为域，$A$ 在 $R$ 上整。设 $z\in L$ 在 $A$ 上整。`,
 s`因 $z$ 在 $A$ 上整，取一个以 $z$ 为根的首一方程，系数 $c_i$ 属于 $A$。§z^n+c_{n-1}z^{n-1}+\cdots+c_0=0.`,
 s`只用到了 $A$ 中的 $n$ 个系数。在 $A$ 中取子环§C=R[c_0,\ldots,c_{n-1}].`,
 s`每个 $c_i$ 在 $R$ 上整。设它满足 $d_i$ 次首一方程，由定理 2.3，$C$ 是 $R$ 的有限扩张。原方程的系数全在 $C$ 中，故 $z$ 在 $C$ 上整。`
);
add('transitivity','写出两次降次后的生成元','定理 3.2',5,'stack',
 s`令 $C=R[c_0,\ldots,c_{n-1}]$。先对系数降次。`,
 s`设 $z$ 的 $n$ 次首一方程的系数为 $c_k$，各 $c_k$ 满足 $R$ 上的 $d_k$ 次首一方程。于是 $C=R[c_0,\ldots,c_{n-1}]$ 由下列单项式作为 $R$ 模生成。§m_{\mathbf i}=c_0^{i_0}\cdots c_{n-1}^{i_{n-1}},\quad 0\le i_k<d_k.`,
 s`因 $z$ 在 $C$ 上整，把 $z$ 的指数降到 $n$ 以下，得§C[z]=\sum_{\mathbf i}\sum_{j=0}^{n-1}R\,m_{\mathbf i}z^j.`,
 s`故 $C[z]$ 是包含 $z$ 的有限扩张。由定理 2.2（iii），$z$ 在 $R$ 上整。`
);
add('route','一个有限扩张的三种用法','第一课时 · 归纳',3,'route',
 s`定理 2.2 把“有首一方程”和“属于某个有限扩张”联系起来。`,
 s`判断一个元素是否整，可以用降次把所有幂收进有限个生成元中。§u^d\in R+Ru+\cdots+Ru^{d-1}.`,
 s`要同时处理两个整元，就把它们放进同一个有限扩张。§u-v,\ uv\in R[u,v].`,
 s`要处理整性的传递，只需把方程中出现的系数和根放在一起。§z\in R[c_0,\ldots,c_{n-1},z].`
);
add('pause','课间休息','第一课时结束',0,'pause','');
add('closed','整闭包本身就是整闭整环','引理 3.3',2,'closed',
 s`设 $L$ 为包含整环 $R$ 的域，令 $A=\bar R^{\,L}$。`,
 s`令 $A=\bar R^{\,L}$。由定理 3.1，$A$ 是域 $L$ 的子环，故为整环，且§R\subseteq A\subseteq Q(A)\subseteq L.`,
 s`任取在 $A$ 上整的 $z\in Q(A)$。因 $A$ 在 $R$ 上整，由整性的传递，$z$ 在 $R$ 上整。`,
 s`又 $z\in L$，按整闭包的定义，$z$ 已经属于 $A$。§z\in\bar R^{\,L}=A,\qquad\bar A=A.`
);
add('minimal','分式域内的最小性','引理 3.4',2,'minimal',
 s`回到 $L=Q(R)$。设 $B$ 是 $Q(R)$ 中包含 $R$ 的任一整闭子环。`,
 s`由引理 3.3，$\bar R$ 整闭。任取 $Q(R)$ 中包含 $R$ 的整闭子环 $B$。由引理 1.4，§Q(B)=Q(R).`,
 s`若 $u\in\bar R$，使 $u$ 成为根的首一方程的系数也属于 $B$。于是 $u$ 在 $B$ 上整。`,
 s`因为 $u\in Q(B)$ 且 $B$ 整闭，故 $u\in B$。结合引理 3.3，$\bar R$ 就是其中最小的整闭子环。§R\subseteq\bar R\subseteq B\subseteq Q(R).`
);
add('criterion','如何认出全部整元','判别法 3.5',3,'criterion',
 s`设 $B$ 是分式域 $Q(R)$ 中包含 $R$ 的子环。`,
 s`若 $B$ 在 $R$ 上整，因 $B\subseteq Q(R)$，由整闭包的定义，$B\subseteq\bar R$。`,
 s`若 $B$ 还整闭，由引理 3.4 的最小性，$\bar R\subseteq B$。两边合并即得 $B=\bar R$。`,
 s`反之，若 $B=\bar R$，则由定义 $B$ 在 $R$ 上整，由引理 3.3 知 $B$ 整闭。`
);
add('finiteness','整扩张与有限扩张的边界','定理 3.6',2,'tower',
 s`若 $R$ 是域或 $\mathbb Z$ 上的有限生成代数，且为整环，则它在 $Q(R)$ 中的整闭包是 $R$ 的有限扩张。`,
 s`定理 3.6 在此引用。若把分式域 $\mathbb Q$ 换成 $\mathbb C$，$\mathbb Z$ 的整闭包是全体代数整数构成的环§A=\overline{\mathbb Z}^{\,\mathbb C}.`,
 s`令 $\alpha_n=\sqrt[n]{2}$。由艾森斯坦判别法，$T^n-2$ 在 $\mathbb Q$ 上不可约，故§[\mathbb Q(\alpha_n):\mathbb Q]=n.`,
 s`若 $A$ 作为 $\mathbb Z$ 模有 $m$ 个生成元，则其 $\mathbb Q$ 线性张成空间的维数至多为 $m$。取 $n>m$，但 $A$ 中的 $1,\alpha_n,\ldots,\alpha_n^{n-1}$ 线性无关，矛盾。故此整扩张不有限。`
);
add('basis','添加一个代数整数','命题 4.2',3,'basis',
 s`设 $\alpha$ 为代数整数，$f$ 为它在 $\mathbb Q$ 上的首一最小多项式，$d=\deg f$。`,
 s`取首一的 $F\in\mathbb Z[T]$ 使 $F(\alpha)=0$。在 $\mathbb Q[T]$ 中 $f\mid F$，由高斯引理，首一因子 $f\in\mathbb Z[T]$。`,
 s`设 $g\in\mathbb Z[T]$ 的首项为 $a_nT^n$，$n\ge d$。因 $f$ 的首项为 $T^d$，$a_nT^{n-d}f$ 与 $g$ 首项相同。§g_1=g-a_nT^{n-d}f\in\mathbb Z[T].`,
 s`相减只用整数运算。若 $g_1\ne0$，则 $\deg g_1<n$。若次数仍不低于 $d$，重复消项。`,
 s`次数严格下降，故有限步后停止。把各次乘在 $f$ 前的单项式相加得到商 $q$，无须消项时取 $q=0$。§g=qf+r,\quad q,r\in\mathbb Z[T],\quad r=0\ \text{或}\ \deg r<d.`,
 s`因 $f(\alpha)=0$，代入 $T=\alpha$ 后只剩余式。§g(\alpha)=r(\alpha)=b_0+\cdots+b_{d-1}\alpha^{d-1}.`,
 s`代入同态 $\varphi:g\mapsto g(\alpha)$ 的像为 $\mathbb Z[\alpha]$。若 $g(\alpha)=0$，由 $f$ 的最小性，$r=0$，故 $f\mid g$。反之显然。§\ker\varphi=(f),\qquad\mathbb Z[T]/(f)\cong\mathbb Z[\alpha].`,
 s`若两种表示相等，相减就得到次数低于 $d$ 且以 $\alpha$ 为根的多项式。由最小性，各系数之差均为零，故表示唯一。`
);
add('integers','数域中的整数环','命题 4.3',2,'integers',
 s`设 $\alpha$ 为代数整数，$R=\mathbb Z[\alpha]$。把 $\mathbb Q(\alpha)$ 中的全体代数整数记作 $\mathcal O_{\mathbb Q(\alpha)}$。`,
 s`在 $Q(R)=\mathbb Q(\alpha)$ 中，每个代数整数满足的整系数首一方程也是 $R$ 系数首一方程。§\mathcal O_{\mathbb Q(\alpha)}\subseteq\bar R.`,
 s`由命题 4.2，$R$ 在 $\mathbb Z$ 上有限，故为整扩张。若 $u\in\bar R$，由整性传递，$u$ 在 $\mathbb Z$ 上整。§\bar R\subseteq\mathcal O_{\mathbb Q(\alpha)}.`,
 s`两边相等。又 $R=\mathbb Z[\alpha]$ 是有限生成的 $\mathbb Z$ 代数，由定理 3.6，$\bar R$ 是 $R$ 的有限扩张。`
);
add('lattice','二次整数环缺少的格点','算例 · 讲义第 6 页',3,'lattice',
 s`设 $s=\sqrt{-3}$，$R=\mathbb Z+\mathbb Zs$。`,
 s`每个元素对应复平面上一个格点。以 $1,s$ 为基，两个坐标都是整数。§a+bs,\qquad a,b\in\mathbb Z.`,
 s`取矩形中心 $\omega=(1+s)/2$，它属于 $Q(R)$，两个坐标都是 $1/2$，故 $\omega\notin R$。但它在 $R$ 上整。§\omega^2-\omega+1=\frac{s^2+3}{4}=0.`,
 s`令 $B=R[\omega]$。由 $s=2\omega-1$ 和 $\omega^2=\omega-1$，全部新格点恰为 $R$ 的一个平移。§B=\mathbb Z+\mathbb Z\omega=R\sqcup(\omega+R).`
);
add('norm','用格点做带余除法','算例 · 欧几里得范数',3,'norm',
 s`在 $B=\mathbb Z[\omega]$ 中取 $\alpha,\beta$，$\beta\ne0$。令 $N(a+b\omega)=a^2+ab+b^2$。`,
 s`以 $1,\omega$ 为基，$N(a+b\omega)=a^2+ab+b^2$。将商写成斜坐标。§z=\alpha/\beta=x+y\omega,\quad x,y\in\mathbb Q.`,
 s`将 $x,y$ 分别舍入最近的整数 $m,n$。记 $u=x-m,\ v=y-n$，则 $|u|,|v|\le1/2$。§q=m+n\omega,\quad r=\alpha-\beta q.`,
 s`由下式，$B$ 为欧几里得整环，故整闭。又 $B=R+R\omega$ 为有限扩张，由判别法 3.5，$\bar R=B=\mathbb Z[\omega]$。§\frac{N(r)}{N(\beta)}=u^2+uv+v^2\le\frac34<1.`
);
add('primitive','数域的单扩张定理','定理 4.4',2,'primitive',
 s`设 $\alpha_1,\ldots,\alpha_n$ 是代数整数，$R=\mathbb Z[\alpha_1,\ldots,\alpha_n]$，$K=Q(R)$。`,
 s`设 $\alpha_i$ 为代数整数，$R=\mathbb Z[\alpha_1,\ldots,\alpha_n]$，$K=Q(R)$。$K/\mathbb Q$ 是有限扩张，且特征为零，因而可分，故存在 $\gamma\in K$ 使§K=\mathbb Q(\alpha_1,\ldots,\alpha_n)=\mathbb Q(\gamma).`,
 s`$\mathbb Q[\alpha_1,\ldots,\alpha_n]$ 是有限维整环，故为域，即 $K$。将 $\gamma$ 写成各 $\alpha_i$ 的多项式，清去系数的分母，得 $\beta=d\gamma\in R$，其中 $d$ 为正整数。仍有 $K=\mathbb Q(\beta)$。`,
 s`两环都在 $\mathbb Z$ 上整。由整性传递，整闭包只取决于数域 $K$。§\overline{\mathbb Z[\beta]}=\bar R=\mathcal O_K.`
);
add('nonmonogenic','整数环未必由一个元素生成','反例 4.5 · 戴德金',2,'nonmonogenic',
 s`取 $\theta^3+\theta^2-2\theta+8=0$，$K=\mathbb Q(\theta)$，$R=\mathbb Z[\theta]$。`,
 s`下面的环同构直接引用。右边按坐标运算。§\mathcal O_K/2\mathcal O_K\simeq\mathbb F_2\times\mathbb F_2\times\mathbb F_2.`,
 s`若 $\mathcal O_K=\mathbb Z[\beta]$，则每个三元组都能写成 $f(b)$，其中 $b$ 是 $\beta$ 的像，$f\in\mathbb F_2[T]$。`,
 s`三个坐标只有两种取值，必有 $b_i=b_j$，$i\ne j$。于是所有 $f(b)$ 的第 $i,j$ 个坐标都相等，无法得到这两个坐标不同的三元组。矛盾。`
);
add('valuation','用赋值判断代数整数','定义 4.6 · 离散赋值',2,'valuation',
 s`设 $K$ 为数域，$\mathfrak p$ 为 $\mathcal O_K$ 的非零素理想。`,
 s`$\mathcal O_K$ 是一维诺特整闭整环，故每个非零理想都能唯一分解为素理想的乘积。在 $\mathbb Z$ 中，赋值记录素因子出现的次数。`,
 s`相乘时指数相加，相除时指数相减。在 $12/5$ 中，分子不含因子 $5$，分母中恰有一个。§v_5(12/5)=v_5(12)-v_5(5)=0-1=-1.`,
 s`给定 $x\in K$，只要有一处赋值为负，就能断定它不在整数环中。§x\in\mathcal O_K\iff v_{\mathfrak p}(x)\ge0\quad(\forall\,\mathfrak p\ne0).`
);
add('cusp-ring','从商环到多项式子环','实例二 · 坐标环',3,'parity',
 s`设 $x,y$ 分别为 $X,Y$ 在商环中的剩余类。`,
 s`取不定元 $t$。代入 $X=t^2$、$Y=t^3$，有 $(t^3)^2=(t^2)^3$，故代入同态在商环上有定义。`,
 s`按 $Y$ 除以首一多项式 $Y^2-X^3$。余式 $A(X)+YB(X)$ 的像为§A(t^2)+t^3 B(t^2).`,
 s`两项分别只含偶次幂和奇次幂。和为零必有 $A=B=0$，故映射单射。像含所有次数至少为 $2$ 的幂，唯独缺少一次项。§R\simeq\mathbb R+t^2\mathbb R[t].`
);
add('cusp-normal','添入分式得到整闭包','实例二 · 整闭包',3,'cuspNormal',
 s`在 $R=\mathbb R[t^2,t^3]$ 中，记 $x=t^2$，$y=t^3$。`,
 s`$R$ 中没有一次项，故 $t\notin R$。但 $x\ne0$，所以 $t=y/x\in Q(R)$。结合 $R\subseteq\mathbb R[t]$，得§Q(R)=\mathbb R(t).`,
 s`$t$ 满足首一方程 $T^2-x=0$，在 $R$ 上整。按奇偶次幂分组，得有限扩张§B=R[t]=R+Rt=\mathbb R[t].`,
 s`域上的一元多项式环是唯一分解整环，故 $B$ 整闭。由判别法 3.5，§\overline{\mathbb R[t^2,t^3]}=\mathbb R[t].`
);
add('cusp','整闭包对应的几何映射','实例二 · 尖点曲线',3,'cusp',
 s`由坐标环的包含得到参数映射。`,
 s`包含 $R\subseteq\bar R=\mathbb R[t]$ 把 $x,y$ 写成 $t$ 的多项式。反过来，给定实数 $t$，就得到曲线上的点§\nu(t)=(t^2,t^3).`,
 s`当 $x\ne0$ 时，可由 $t=y/x$ 恢复参数。原点上方也只有一个点，因为 $t^2=0$ 只能有 $t=0$。§\nu^{-1}(0,0)=\{0\}.`,
 s`当 $t$ 从两侧趋于 $0$，割线斜率都趋于 $0$，两侧有同一条切线。§y/x=t\ \longrightarrow\ 0.`
);
add('node-ring','第二个商环及其整闭包','实例三 · 坐标环与整闭包',2,'nodeAlgebra',
 s`设 $x,y$ 为 $X,Y$ 在商环中的剩余类。`,
 s`代入后关系式成立。按 $Y$ 降次，余式为 $A(X)+YB(X)$。代入后两项分别只含偶次幂和奇次幂。和为零必有 $A=B=0$，故代入给出单射。`,
 s`因 $x\ne0$，有 $t=y/x\in Q(R)$。又 $R\subseteq\mathbb R[t]$，故 $Q(R)=\mathbb R(t)$。`,
 s`由首一方程 $t^2=x+1$ 降次，$R[t]=R+Rt$ 在 $R$ 上有限。又 $\mathbb R[t]$ 是唯一分解整环，故整闭。由判别法 3.5 得 $\bar R=\mathbb R[t]$。`
);
add('node-values','原环里的多项式不能区分两个参数','实例三 · 两点取值',2,'values',
 s`在 $\mathbb R[t]$ 中识别 $R$。`,
 s`$x=t^2-1$ 和 $y=tx$ 在 $\pm1$ 处都取零值。因此每个 $F\in R$ 在这两点取值相同。`,
 s`由 $t^2=x+1$，每个多项式都能写成 $A(x)+tB(x)$。乘以 $x$ 后得到 $xA(x)+yB(x)\in R$，故§R=\mathbb R+(t^2-1)\mathbb R[t].`,
 s`若 $F(-1)=F(1)=c$，则 $F-c$ 被 $t^2-1$ 整除，故 $F\in R$。而 $t$ 在两点取值不同，所以 $t\in\bar R\setminus R$。`
);
add('node','结点的两条分支','实例三 · 结点曲线',2,'node',
 s`由坐标环的包含得到参数映射。`,
 s`将环包含 $R\subseteq\mathbb R[t]$ 中的 $x,y$ 同时在实数 $t$ 处取值，得到§\nu(t)=(t^2-1,t(t^2-1)).`,
 s`原点要求 $t^2-1=0$。参数轴上的两个点对应同一个原点。§\nu(-1)=\nu(1)=(0,0).`,
 s`沿两支趋近原点，$y/x=t$ 分别趋于 $-1$ 和 $1$。两条切线不同。§y=-x,\qquad y=x.`
);
add('node-normal','正规化分开结点的两支','实例三 · 正规化',2,'nodeNormal',
 s`把 $t$ 作为第三个坐标。`,
 s`在原平面上，两个参数的前两个坐标完全相同。§\nu(-1)=\nu(1)=(0,0).`,
 s`把整闭包中新增的 $t$ 作为第三个坐标。原点上方的两个点便分开了。§(0,0,-1),\qquad (0,0,1).`,
 s`忘掉第三个坐标，就把两个点投影到原点。这个映射与环包含的方向相反。§\mathbb R[t^2-1,t(t^2-1)]\ \subseteq\ \mathbb R[t].`
);
add('compare','同一个整闭包，不同的奇点','第二课时 · 归纳',2,'compare',
 s`两个坐标环都嵌入 $\mathbb R[t]$，都可添入同一个分式 $t=y/x$。`,
 s`尖点处的函数缺少一次项。添入参数后，原点上方仍只有一个点。§F'(0)=0\qquad(t=0)`,
 s`结点处的函数无法区分两个参数。添入参数后，原点上方有两个点。§F(-1)=F(1)\qquad(t=-1,1)`,
 s`两次计算都用到同一判别法。先在分式域内找到整元，再证明添入它所得的环整闭。§\bar R=R[t]=\mathbb R[t].`
);
return pages;
})();

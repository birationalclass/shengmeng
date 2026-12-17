(() => {
const {s,b,r}=window.cqData;

s('cover',0,0,'cover','复动力系统的双有理几何','Birational Geometry for Complex Dynamics','',b());

s('orbits',1,1,'circle','周期点与预周期点','Periodic and preperiodic points','',
 b('前向轨道','Forward orbit',
    r`f\colon\mathbb P^1(\mathbb C)\to\mathbb P^1(\mathbb C),\quad z_{n+1}=f(z_n)`,
    r`设 $f$ 是次数至少为 $2$ 的有理函数。点 $z_0$ 的前向轨道为 $\mathcal O_f(z_0)=\{f^n(z_0)\mid n\ge 0\}$。`,
    r`Let $f$ be a rational map of degree at least two. The forward orbit of $z_0$ is $\mathcal O_f(z_0)=\{f^n(z_0)\mid n\ge 0\}$.`),
 b('周期点','Periodic point',
    r`f^n(z_0)=z_0,\quad n\in\mathbb Z_{>0}`,
    r`若轨道回到起点，则称 $z_0$ 为周期点。满足上式的最小正整数 $n$ 称为周期。周期为 $1$ 的点称为不动点。`,
    r`A point is periodic if its orbit returns to it. The least positive such $n$ is the period. A fixed point has period one.`),
 b('预周期点','Preperiodic point',
    r`f^{m+n}(z_0)=f^m(z_0),\qquad m\ge0,\quad n\ge1`,
    r`若存在上述整数 $m,n$，则称 $z_0$ 为预周期点，等价地，其前向轨道有限。若最小的 $m>0$，则称它为严格预周期点。`,
    r`A point is preperiodic if such integers exist, or equivalently if its forward orbit is finite. It is strictly preperiodic when the least possible $m$ is positive.`)
);
const quartic=r`f(z)=\frac{(z^2+1)^2}{4z(z^2-1)}`;
window.cqData.systems={
 power:{name:['幂映射','Power map'],eq:r`f(z)=z^2`,cases:[
  [r`写 $z_0=e^{2\pi i\theta}$。在单位圆上，平方就是把辐角加倍，$\theta\mapsto 2\theta\bmod 1$。`,r`Write $z_0=e^{2\pi i\theta}$. On the unit circle, squaring doubles the angle, so $\theta\mapsto 2\theta\bmod 1$.`],
  [r`取 $z_0=e^{2\pi i/7}$。指数模 $7$ 依次为 $1\to2\to4\to1$，故周期为 $3$。`,r`For $z_0=e^{2\pi i/7}$, the exponents modulo $7$ run through $1\to2\to4\to1$. The period is three.`],
  [r`取 $z_0=e^{2\pi i/12}$。指数模 $12$ 依次为 $1\to2\to4\to8\to4$。前周期为 $2$，周期为 $2$。`,r`For $z_0=e^{2\pi i/12}$ the exponents modulo $12$ give $1\to2\to4\to8\to4$. Both preperiod and period are two.`]
 ]},
 basilica:{name:['二次多项式','Quadratic'],eq:r`f(z)=z^2-1`,cases:[
  [r`右图近似描出轨道有界的点组成的填充 Julia 集 $K_f$。它的边界是 Julia 集 $J_f$。临界点 $0$ 的轨道会去哪里？`,r`The filled Julia set $K_f$ consists of points with bounded orbits in the plane. Its boundary is the Julia set $J_f$. Where does the critical point $0$ go?`],
  [r`取 $z_0=0$，得到 $0\mapsto-1\mapsto0$。又因 $f'(0)=0$，这个二周期的乘子 $(f^2)'(0)=0$，故它是超吸引的。`,r`The orbit $0\mapsto-1\mapsto0$ has period two. Since $f'(0)=0$, its multiplier $(f^2)'(0)$ vanishes. This cycle is superattracting.`],
  [r`取 $z_0=\sqrt 2$，得到 $\sqrt 2\mapsto1\mapsto0\mapsto-1\mapsto0$。两步后进入二周期，起点不会再出现。`,r`Starting at $\sqrt2$ gives $\sqrt2\mapsto1\mapsto0\mapsto-1\mapsto0$. The orbit enters a two-cycle after two steps and never returns to the starting point.`]
 ]},
 lattes:{name:['Lattès 映射','Lattès'],eq:quartic,cases:[
  [r`在 $E\colon y^2=x^3-x$ 上取 $\pi(P)=x(P)$。倍点公式给出 $f\circ\pi=\pi\circ[2]$。用方形环面坐标 $u$ 表示 $P$，则 $\pi(u)=\pi(-u)$。`,r`Take $\pi(P)=x(P)$ on $E\colon y^2=x^3-x$. Duplication gives $f\circ\pi=\pi\circ[2]$. In square torus coordinates $u$ for $P$, we have $\pi(u)=\pi(-u)$.`],
  [r`在 $E\simeq\mathbb C/(\mathbb Z+i\mathbb Z)$ 上取 $u=\tfrac15$，令 $z_0=\pi(u)$。因 $4u\equiv-u$ 而 $2u\not\equiv\pm u$，商上的周期恰为 $2$。`,r`Take $u=\tfrac15$ on $E\simeq\mathbb C/(\mathbb Z+i\mathbb Z)$ and $z_0=\pi(u)$. Since $4u\equiv-u$ but $2u\not\equiv\pm u$, the period on the quotient is two.`],
  [r`令 $z_0=\pi(\tfrac1{20})$。两次倍乘使点的阶从 $20$ 降至 $10$，再到 $5$。正负识别保持阶数，因此恰好两步后进入二周期。`,r`Let $z_0=\pi(\tfrac1{20})$. Doubling reduces the order from $20$ to $10$ and then to $5$. Identifying opposite points preserves order, so the preperiod is exactly two.`]
 ]}
};

s('closures',1,3,'plane','收敛的轨道，稠密的轨道','One orbit, two topologies','',
  b('通常拓扑下的极限','The ordinary limit',
    r`\begin{gathered}f[x:y:z]=[x^2:y^2:z^2],\\ P=(a^2,a^3),\quad f^k(P)=(a^{2\cdot2^k},a^{3\cdot2^k})\end{gathered}`,
    r`转到 $\mathbb P^2$，在 $z=1$ 的仿射图上取 $0<a<1$。两个坐标都趋于零，轨道有无穷多个不同的点，唯一的聚点是原点。`,
    r`In $\mathbb P^2$ take $0<a<1$ in the affine chart $z=1$. Both coordinates tend to zero. The orbit has infinitely many distinct points and only one accumulation point, the origin.`),
  b('整条尖点曲线','The entire cuspidal cubic',
    r`\overline{\mathcal O_f(P)}^{\,\mathrm{Zar}}=V(y^2-x^3)\subset\mathbb A^2`,
    r`每个轨道点都满足 $y^2=x^3$。不可约代数曲线的真闭子集只有有限多个点，因此这条轨道在尖点曲线上 Zariski 稠密。`,
    r`Every iterate satisfies $y^2=x^3$. Each proper closed subset of an irreducible algebraic curve is finite. Thus the orbit is Zariski dense in the cuspidal cubic.`),
  b('改变两个指数','Varying the exponents',
    r`P=(a^m,a^n),\qquad y^m=x^n`,
    r`取互素正整数 $m,n$。参数化 $t\mapsto(t^m,t^n)$ 给出这条不可约曲线。迭代对应于 $t\mapsto t^2$，轨道依然稠密。`,
    r`For coprime positive integers $m,n$, the map $t\mapsto(t^m,t^n)$ parametrizes this irreducible curve. Iteration squares $t$, so the same density argument applies.`)
);

s('space',1,5,'space','从空间曲线到不变曲面','From space curves to an invariant surface','',
  b('扭三次曲线','A twisted cubic',
    r`F(x,y,z)=(x^2,y^2,z^2+2z)`,
    r`在 $\mathbb P^3$ 的 $w=1$ 图中，$z+1$ 也按平方迭代。在曲线 $(s^2,s^3,s-1)$ 上，参数 $s$ 变为 $s^2$。`,
    r`In the chart $w=1$ of $\mathbb P^3$, the coordinate $z+1$ is also squared. On the twisted cubic $(s^2,s^3,s-1)$ the map $F$ therefore sends the parameter $s$ to $s^2$.`),
  b('固定一个平面','An invariant plane',
    r`z=0,\qquad (s^2,s^3,0)\mapsto(s^4,s^6,0)`,
    r`平面 $z=0$ 在 $F$ 下不变。把扭三次曲线投影到这个平面，像曲线在原点有尖点，两条曲线的参数都按平方迭代。`,
    r`The plane $z=0$ is invariant. Projecting the twisted cubic onto this plane produces a cusp at the origin. Both curves carry the same squaring map on their parameter.`),
  b('让两个参数独立变化','Two independent parameters',
    r`X=V(x^3-y^2w),\qquad L=V(x,y)`,
    r`不变曲面 $X$ 沿直线 $L$ 奇异，因而不正规。在 $w=1$ 图上，正规化为 $(u,v)\mapsto(u^2,u^3,v-1)$，提升将两个参数分别平方。`,
    r`The invariant surface $X$ is singular along $L$, so it is not normal. On $w=1$ its normalization is $(u,v)\mapsto(u^2,u^3,v-1)$. The lift squares both parameters.`)
);

s('polarized',1,7,'embed','极化与轨道闭包','Polarization and orbit closures','N. Fakhruddin · E. Amerik–F. Campana',
  b('极化自态射','Polarized endomorphisms',
    r`f^*H\sim qH,\qquad q\in\mathbb Z_{>1}`,
    r`若射影簇 $X$ 的满自态射 $f$ 对某个丰沛 Cartier 除子 $H$ 满足上式，就称其为 $q$-极化的。上例中超平面截面给出 $F|_X$ 的 $2$-极化。`,
    r`A surjective endomorphism $f$ of a projective variety $X$ is $q$-polarized if this holds for some ample Cartier divisor $H$. A hyperplane section gives a $2$-polarization for $F|_X$ above.`),
  b('等变嵌入','Equivariant embedding',
    r`\iota\colon X\hookrightarrow\mathbb P^N,\qquad F\circ\iota=\iota\circ f`,
    r`Fakhruddin 的嵌入定理说明，选取 $H$ 的适当正倍数给出嵌入后，可将 $f$ 延拓为 $\mathbb P^N$ 上代数次数为 $q$ 的自态射 $F$。`,
    r`Fakhruddin’s theorem gives an embedding by a suitable multiple of $H$ such that $f$ extends to an endomorphism $F$ of algebraic degree $q$ on $\mathbb P^N$.`),
  b('一个点怎样找回整个簇','Recovering the variety from one point',
    r`\overline{\mathcal O_F(\iota(P))}^{\,\mathrm{Zar}}=\iota(X)`,
    r`极化排除了非常数不变有理函数。由 Amerik–Campana 定理，在 $\mathbb C$ 上，不可约簇 $X$ 的非常一般点 $P$ 有 Zariski 稠密轨道。`,
    r`Polarization rules out nonconstant invariant rational functions. By Amerik–Campana, over $\mathbb C$ a very general point $P$ of irreducible $X$ has a Zariski dense orbit.`)
);

s('node',2,9,'node','一个结点，两条分支','One node, two branches','',
  b('原点处的两个方向','Two directions at the origin',
    r`C\colon y^2=x^2(x+1),\qquad O=(0,0)`,
    r`在原点，方程的最低次齐次项是 $y^2-x^2$。它分解为两个不同的线性因子，给出切线 $y=x$ 和 $y=-x$。`,
    r`At the origin the lowest homogeneous part is $y^2-x^2$. It factors into two distinct linear forms, giving the tangent lines $y=x$ and $y=-x$.`),
  b('爆破原点','Blowing up the origin',
    r`y=xt,\qquad x^2(t^2-x-1)=0`,
    r`爆破平面，在这张仿射图上用 $t$ 记录方向。去掉例外因子 $x^2$ 后，严格变换 $t^2=x+1$ 与例外直线相交于 $t=\pm1$ 两点。`,
    r`In this blowup chart, $t$ records the slope. Removing the exceptional factor $x^2$ leaves the strict transform $t^2=x+1$. It meets the exceptional line at $t=\pm1$.`),
  b('正规化','Normalization',
    r`\nu(t)=(t^2-1,\,t(t^2-1)),\qquad \nu(\pm1)=O`,
    r`函数 $t=y/x$ 满足首一方程 $t^2-x-1=0$。添入 $t$ 得到整闭环 $\mathbb C[t]$。原来相交的两支在正规化上分开了。`,
    r`The function $t=y/x$ satisfies the monic equation $t^2-x-1=0$. Adjoining it gives the integrally closed ring $\mathbb C[t]$. The two branches now meet the fibre over $O$ at distinct points.`)
);

s('normalize',2,11,'norm','动力系统随正规化提升','Lifting to the normalization','',
  b('正规化的泛性质','The universal property',
    r`\nu\circ f^\nu=f\circ\nu,\qquad \nu\colon X^\nu\to X`,
    r`设 $X$ 为整簇，$f$ 为支配自态射。因 $X^\nu$ 正规，支配态射 $f\circ\nu$ 唯一地经 $\nu$ 分解，得到提升 $f^\nu$。`,
    r`Let $X$ be integral and $f$ dominant. Since $X^\nu$ is normal, the dominant morphism $f\circ\nu$ factors uniquely through $\nu$, giving a lift $f^\nu$.`),
  b('极化也随之提升','The polarization lifts as well',
    r`(f^\nu)^*\nu^*H=\nu^*f^*H\sim q\,\nu^*H`,
    r`若 $X$ 射影且 $f^*H\sim qH$，由于 $\nu$ 有限，丰沛除子 $H$ 的拉回仍然丰沛。因此 $f^\nu$ 仍是 $q$-极化的。光滑化也能如此吗？`,
    r`If $X$ is projective and $f$ is $q$-polarized by $H$, finiteness of $\nu$ makes $\nu^*H$ ample. The same $q$ works upstairs. Can we lift further to a smooth model?`)
);

s('kummer',2,12,'kummer','为什么不能总取光滑模型？','Why not always use a smooth model?',['张德祺 · 2002','D.-Q. Zhang · 2002'],
  b('奇异的 Kummer 曲面','A singular Kummer surface',
    r`A=E\times E,\quad X=A/\{\pm1\},\quad f([P])=[2P]`,
    r`取复椭圆曲线 $E$。取负变换固定 $A[2]$ 中的 $16$ 个点，它们在商曲面上给出 $16$ 个结点。倍二映射诱导 $4$-极化自态射 $f$。`,
    r`Take a complex elliptic curve $E$. Negation fixes the $16$ points of $A[2]$, whose images are the nodes of $X$. Doubling induces a $4$-polarized endomorphism $f$.`),
  b('逆像的增长','Counting preimages',
    r`\#A[2^n]=16^n,\qquad \# f^{-n}([P])\geq 16^n/2`,
    r`方程 $2^n Q=P$ 的解构成 $A[2^n]$ 的一个陪集。模去正负号至多两点合一，因此每个点的逆像数都无界增长。`,
    r`The solutions of $2^nQ=P$ form a coset of $A[2^n]$. The sign quotient identifies at most two points, so every point has arbitrarily many iterated preimages.`),
  b('等变解消的障碍','The obstruction to equivariant resolution',
    r`f^{-r}(S)\subseteq S,\qquad 0<\# S<\infty`,
    r`若 $f^r$ 能提升到射影解消，提升是有限态射，例外曲线的逆像仍由例外曲线组成。它们在 $X$ 上的像集 $S$ 须满足上式，与逆像增长矛盾。`,
    r`A lift of $f^r$ to a projective resolution would be finite. Preimages of exceptional curves would still be exceptional, forcing their image set $S$ to satisfy this impossible inclusion.`)
);

s('model',2,14,'small','等变的对数典范小模型','Equivariant log canonical small models',
  ['陈俊杰、孟晟 · 研究中','J. Chen–S. Meng · Work in progress'],
  b('小双有理态射','Small birational morphism',
    r`\operatorname{codim}_Y\operatorname{Exc}(\pi)\geq 2`,
    r`正规簇间的射影双有理态射 $\pi\colon Y\to X$ 若不收缩任何素除子，就称为小态射。曲面上它只能是同构，三维时则可将曲线收缩到点。`,
    r`A projective birational morphism $\pi\colon Y\to X$ of normal varieties is small if it contracts no prime divisor. On surfaces it must be an isomorphism. In dimension three it may contract curves to points.`),
  b('等变提升','Equivariant lift',
    r`\pi\colon Y\to X,\qquad \pi\circ g=f^r\circ\pi`,
    r`设正规射影簇 $X$ 上的 $f$ 是 $q$-极化的。存在 $r\ge1$ 和小射影双有理态射 $\pi$，使 $Y$ 为 lc 且 $g$ 为 $q^r$-极化提升。`,
    r`Let $f$ be a $q$-polarized endomorphism of a normal projective variety $X$. Some iterate $f^r$ has a $q^r$-polarized lift $g$ along a small projective birational morphism $\pi$ with $Y$ log canonical.`));
})();

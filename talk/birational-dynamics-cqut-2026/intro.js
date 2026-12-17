(() => {
const {s,b,r}=window.cqData;

s('cover',0,0,'cover','复动力系统的双有理几何','Birational Geometry for Complex Dynamics','',b());

s('orbits',1,1,'circle','从一个点出发','Starting from a point','',
  b('平方映射','The squaring map',
    r`f[x:y:z]=[x^2:y^2:z^2]`,
    r`在复射影平面的直线 $y=z$ 上取 $P=[u:1:1]$。每次迭代都将 $u$ 平方。若 $|u|=1$，辐角就加倍。`,
    r`On the line $y=z$ in the complex projective plane take $P=[u:1:1]$. Each iterate squares $u$, doubling the angle on the unit circle.`),
  b('三步回到起点','A cycle of length three',
    r`u=e^{2\pi i/7},\qquad 1\to2\to4\to1`,
    r`前向轨道是 $\mathcal O_f(P)=\{f^n(P)\mid n\geq 0\}$。把指数模 $7$ 化简，第三步首次回到 $P$。`,
    r`The forward orbit is $\mathcal O_f(P)=\{f^n(P)\mid n\geq 0\}$. Reducing exponents modulo $7$ shows that the first return to $P$ occurs after three steps.`),
  b('先走两步，再进入循环','Two steps before the cycle',
    r`u=e^{2\pi i/12},\qquad 1\to2\to4\to8\to4`,
    r`这次把指数模 $12$ 化简。轨道在第二步进入一个二周期。起点是预周期点，却永远不会再出现。`,
    r`Now reduce the exponents modulo $12$. After two steps the orbit enters a cycle of length two. The starting point is preperiodic and never returns.`)
);

s('closures',1,3,'plane','收敛的轨道，稠密的轨道','One orbit, two topologies','',
  b('通常拓扑下的极限','The ordinary limit',
    r`P=(a^2,a^3),\qquad f^k(P)=(a^{2\cdot 2^k},a^{3\cdot 2^k})`,
    r`在 $z=1$ 的仿射图上取 $0<a<1$。两个坐标都趋于零，轨道有无穷多个不同的点，唯一的聚点是原点。`,
    r`Take $0<a<1$ in the affine chart $z=1$. Both coordinates tend to zero. The orbit has infinitely many distinct points and only one accumulation point, the origin.`),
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

s('kummer',2,12,'kummer','为什么不能总取光滑模型？','Why not always use a smooth model?','D.-Q. Zhang · 2002',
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
  ['J. Chen–S. Meng · 研究中','J. Chen–S. Meng · Work in progress'],
  b('主结果','Main result',
    r`\pi\colon Y\to X,\qquad \pi\circ g=f^r\circ\pi`,
    r`设正规射影簇 $X$ 上的 $f$ 是 $q$-极化的。存在 $r\ge1$ 和小射影双有理态射 $\pi$，使 $Y$ 为 lc 且 $g$ 为 $q^r$-极化提升。`,
    r`Let $f$ be a $q$-polarized endomorphism of a normal projective variety $X$. Some iterate $f^r$ has a $q^r$-polarized lift $g$ along a small projective birational morphism $\pi$ with $Y$ log canonical.`),
  b('小态射不收缩除子','No divisors are contracted',
    r`\operatorname{codim}_Y\operatorname{Exc}(\pi)\geq 2`,
    r`小双有理态射在余维一处是同构。曲面上它只能是同构。三维时可以把曲线收缩到点，仍然保留所有素除子。`,
    r`A small birational morphism is an isomorphism in codimension one. On normal surfaces it is an isomorphism. In dimension three it may contract curves to points while preserving every prime divisor.`)
);
})();

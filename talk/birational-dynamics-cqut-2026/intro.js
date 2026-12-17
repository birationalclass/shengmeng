(() => {
const {s,b,r,q}=window.cqData;
s('cover',0,0,'复动力系统的双有理几何','Birational Geometry for Complex Dynamics',q([]));
const sys=b('def','射影动力系统','Projective dynamical system',r`f\colon X\longrightarrow X,\qquad f^0=\mathrm{id}_X`,r`设 $X$ 为复射影簇，$f$ 为自态射，$x\in X(\mathbb C)$。`,r`Let $X$ be a complex projective variety, $f$ an endomorphism and $x\in X(\mathbb C)$.`);
const orb=b('def','向前轨道','Forward orbit',r`O_f(x)=\{f^n(x)\mid n\ge 0\}`);
const zcl=b('def','Zariski 闭包','Zariski closure',r`\overline{O_f(x)}=\bigcap_{\substack{Z\subseteq X\ \mathrm{closed}\\O_f(x)\subseteq Z}}Z`);
const zero=b('fact','零维轨道闭包','Zero-dimensional closure',r`\dim\overline{O_f(x)}=0\iff \#O_f(x)<\infty`);
const cls=b('topic','按轨道闭包的维数分类','Classify orbits by the dimension of their closure',r`\dim\overline{O_f(x)}=0,1,2,\ldots`);
const bare=c=>({...c,style:'bare'});
const secondary=c=>({...c,style:'white'});
const fin=[
 b('def','不动点','Fixed point','f(x)=x','周期为 1。','The period is one.'),
 b('def','周期点','Periodic point',r`f^n(x)=x,\qquad f^j(x)\ne x\quad(0<j<n)`,r`这里取最小周期 $n>1$。`,r`Here the least period is $n>1$.`),
 b('def','预周期点','Preperiodic point',r`f^{m+n}(x)=f^m(x),\qquad m\ge0,\quad n>0`,r`经过有限次迭代后进入周期，允许 $m=0$。`,r`The orbit eventually becomes periodic, possibly at $m=0$.`)
];
const orbitSteps=[secondary(sys),orb,
 secondary(b('example','前六次迭代','Six iterates',r`x_n=f^n(x_0),\qquad 0\le n\le6`)),secondary(zcl)];
const finiteSteps=fin.map(secondary);
s('orbits',1,1,'轨道与闭包','Orbits and their closures',
 q(orbitSteps.slice(0,1)),q(orbitSteps,'freeOrbit',{at:1,preview:true}),
 q(orbitSteps,'freeOrbit',{spot:2,at:2}),q(orbitSteps,'freeOrbit',{spot:3,at:2}),
 q(orbitSteps,'',{side:[bare(cls),secondary(zero)]}),
 ...finiteSteps.map((_,j)=>q(finiteSteps,'orbits',{at:4+j,spot:j})),
 q([bare(b('topic','Julia 集','Julia set',r`J_f=\overline{\mathrm{Per}_{\mathrm{rep}}(f)}^{\,\mathrm{an}}`,
 '排斥周期点在 Julia 集中稠密（通常拓扑）。','Repelling periodic points are dense in the Julia set in the ordinary topology.'))],'orbits',{at:7}));
const one=b('fact','曲线上的无限轨道','Infinite orbits',r`O_f(P)\subset C,\quad\#O_f(P)=\infty\ \Longrightarrow\ \overline{O_f(P)}=C`,'设 $C$ 是不可约曲线。它的真闭子集只有有限多个点。','Every proper closed subset of an irreducible curve is finite.');
const saddle=[b('example','二维闭包 · 双曲抛物面','Dimension two · Saddle',r`\begin{gathered}
 F(x,y,z)=\left(\begin{array}{c}2x^2-1\\2y^2-1\\4z^2-2x^2-2y^2+1\end{array}\right)\\[.65em]
 P=\left(\tfrac35,\tfrac5{13},\tfrac3{13}\right)
 \end{gathered}`)];
const xie=secondary(b('thm','轨道闭包的不可约性','Irreducible orbit closures','',
 r`存在正整数 $m$ 和 adelic 开稠密集 $U\subseteq X(k)$，使得对每个 $P\in U$，轨道闭包 $\overline{O_{f^m}(P)}^{\,\mathrm{Zar}}$ 都不可约。`,
 r`There exist an integer $m\geq 1$ and an adelic open dense set $U\subseteq X(k)$ such that $\overline{O_{f^m}(P)}^{\,\mathrm{Zar}}$ is irreducible for every $P\in U$.`,
 ['谢俊逸 · 2025','J. Xie · 2025']));
s('closures',1,5,'从闭包曲线到闭包曲面','Orbit closures in dimensions one and two',
 q([b('def','一维轨道闭包','Dimension one',r`\dim\overline{O_f(P)}=1`),one]),
 q([b('example','尖点三次曲线','A cuspidal cubic',r`\begin{gathered} f(x,y)=(x^2,y^2),\quad P=(a^2,a^3)\\ f^n(P)=(a^{2\cdot2^n},a^{3\cdot2^n})\end{gathered}`,
 r`取 $0<a<1$。轨道在通常拓扑下趋于原点，却在整条曲线上 Zariski 稠密。`,r`For $0<a<1$ the orbit tends to the origin in the ordinary topology, yet is Zariski dense in the curve.`),
 b('fact','维数为一','Dimension one',r`\overline{O_f(P)}\cap\mathbb A^2=V(y^2-x^3)`)],'closures'),
 q([b('example','结点三次曲线','A nodal cubic',r`\begin{gathered}
 f(x,y)=(2x^2-1,\,2y^2-1)\\
 P(a)=(2a^2-1,\,4a^3-3a)
 \end{gathered}`),
 b('fact','参数迭代','Parameter dynamics',r`f(P(a))=P(2a^2-1),\qquad a_0=\tfrac13`,
 r`从 $1/3$ 出发，既约分母逐次平方，故轨道无限。`,r`Starting at $1/3$, the reduced denominator squares at each step. Hence the orbit is infinite.`)],'closures'),
 q(saddle,'closures'),
 q(saddle,'closures',{at:3,popup:xie}));
const pn=b('def','射影空间自态射','Projective endomorphisms',r`f\colon\mathbb P^n_{\mathbb C}\longrightarrow\mathbb P^n_{\mathbb C},\qquad f^*\mathcal O(1)\simeq\mathcal O(q)`,r`设 $f$ 满射。由于 $\operatorname{Pic}(\mathbb P^n)=\mathbb Z[\mathcal O(1)]$，有 $q\in\mathbb Z_{>0}$。`,r`Assume $f$ is surjective. Since $\operatorname{Pic}(\mathbb P^n)=\mathbb Z[\mathcal O(1)]$, we have $q\in\mathbb Z_{>0}$.`);
const pol=b('def','极化自态射 (polarized endomorphism)','Polarized endomorphism',r`g^*L\simeq L^{\otimes q},\qquad q>1`,r`射影簇 $Y$ 上的满自态射 $g$ 若对某个丰沛线丛 $L$ 满足上式，就称为 $q$-极化的。`,r`A surjective endomorphism $g$ of a projective variety $Y$ is $q$-polarized if this holds for an ample line bundle $L$.`);
const restriction=b('fact','限制到闭包','Restriction',r`\begin{gathered}Y=\overline{O_f(x)},\quad g=f|_Y\\ L=\mathcal O(1)|_Y,\quad g^*L\simeq L^{\otimes q}\end{gathered}`,r`先考虑 $Y$ 不可约且 $f(Y)=Y$ 的情形。一般可略去有限初段，取迭代后分别考察周期分支。`,r`Take an irreducible closure with $f(Y)=Y$. In general discard a finite initial segment and pass to an iterate on each periodic component.`);
const embedding=b('thm','等变嵌入','Equivariant embedding',r`\iota\colon Y\hookrightarrow\mathbb P^N,\qquad F\iota=\iota g`,
 r`选取 $L$ 的适当正幂给出嵌入后，$g$ 可延拓为代数次数 $q$ 的自态射 $F$。`,r`An embedding by a suitable power of $L$ extends $g$ to an endomorphism $F$ of algebraic degree $q$.`,'Fakhruddin · 2003');
const perspectives=b('fact','两种视角','Two viewpoints',r`\overline{O_F(\iota(x))}=\iota\big(\overline{O_g(x)}\big)`,
 r`允许更换嵌入并取迭代后，研究射影空间上次数大于一的映射的轨道，等价于研究射影簇上的极化动力系统。`,r`Up to re-embedding and iteration, orbit problems in projective space of degree above one and polarized dynamics on projective varieties are equivalent.`,'','gold');
const embedded=[pol,secondary(embedding)];
s('polarized',1,8,'为什么研究极化自态射？','Why polarized endomorphisms?',
 q([pn]),q([pn,b('fact','代数次数','Algebraic degree',r`q=1\ \Longrightarrow\ f\in\mathrm{PGL}_{n+1}(\mathbb C),\qquad q>1\ \Longrightarrow\ \deg f=q^n`,'一次映射是线性自同构。以下考虑代数次数大于一的情形。','Degree one gives a linear automorphism. We now take algebraic degree greater than one.')]),
 q([pol,restriction],'restrict'),
 q(embedded,'embed'),
 q(embedded,'embed',{at:3,popup:perspectives}));
const nodeQ=b('question','只看光滑闭包？','Only smooth orbit closures?',r`X=\overline{O_f(P)}\subset\mathbb P^2`);
const norm=b('thm','等变正规化','Equivariant normalization',r`\nu\circ f^\nu=f\circ\nu`,r`整簇 $X$ 的支配自态射 $f$ 唯一提升到正规化 $X^\nu$。`,r`A dominant endomorphism of an integral variety lifts uniquely to its normalization $X^\nu$.`,'','gold');
s('node',2,10,'轨道闭包的正规化','Normalizing the orbit closure',
 q([nodeQ]),
 q([nodeQ],'node',{at:2}),
 q([nodeQ],'node',{at:3}),
 q([nodeQ],'node',{at:4}),
 q([nodeQ,norm],'node',{at:5}));
const kum=b('example','Kummer 曲面','Kummer surface',r`A=E^2,\quad X=A/\{\pm1\},\quad f([P])=[2P]`,
 r`取 $E$ 为 $u^2=x^4-6x^2+1$ 的光滑完备化，以分支点为原点。倍二映射诱导 $4$-极化自态射。`,
 r`Let $E$ be the smooth completion of $u^2=x^4-6x^2+1$ with a branch point as origin. Doubling induces a $4$-polarized endomorphism.`,['张德祺 · 2002','D.-Q. Zhang · 2002']);
const nodes=b('fact','十六个结点','Sixteen nodes',
 r`\operatorname{Sing}(X)=A[2]/\{\pm1\},\quad \#A[2]=2^4`,
 r`若某次迭代提升到光滑解消，例外曲线的像集有限且逆向不变。再取迭代，必有 $f^{-s}(P_j)=\{P_j\}$。`,
 r`A smooth lift of an iterate gives a finite backward invariant set of exceptional images. Hence $f^{-s}(P_j)=\{P_j\}$ for a further iterate.`);
const count=b('fact','逆像数目','Counting preimages',r`\# f^{-s}(P_j)\ge 16^s/2>1`,
 r`但 $[2]\colon A\to A$ 是次数 $16$ 的 étale 映射。取商至多合并两个点，矛盾。`,
 r`Yet doubling on $A$ is étale of degree $16$. The quotient identifies at most two points, a contradiction.`);
s('kummer',2,13,'光滑解消的障碍','The obstruction to a smooth lift',
 q([kum],'kummer',{at:0}),q([kum,nodes],'kummer',{at:1}),q([kum,nodes,count],'kummer',{at:2}));
// The identity has a fixed place in the theorem from the first build.
// The square is drawn around it when the first definition is introduced.
const relation=r`<span class="lift-map">
 <span class="lift-law">$\pi\circ g=f^r\circ\pi$</span>
 <span class="lift-frame">
  <span class="lift-y0">$Y$</span><span class="lift-y1">$Y$</span>
  <span class="lift-x0">$X$</span><span class="lift-x1">$X$</span>
  <span class="lift-upper">$g$</span><span class="lift-lower">$f^r$</span>
  <span class="lift-left">$\pi$</span><span class="lift-right">$\pi$</span>
  <i class="lift-edge lift-h top-edge"></i><i class="lift-edge lift-h bottom-edge"></i>
  <i class="lift-edge lift-v left-edge"></i><i class="lift-edge lift-v right-edge"></i>
 </span></span>`;
const morphisms=r`<span class="lift-pair">$\pi\colon Y\longrightarrow X,\qquad g\colon Y\longrightarrow Y$</span>`;
const main=b('main','等变 LC 小模型','Equivariant small LC model','',
 r`设 $f\colon X\to X$ 是正规射影簇 $X$ 上的 $q$-极化自态射。<br>则存在正整数 $r$ 及态射`+morphisms+
 r`其中 $Y$ 为 LC，$\pi$ 是小射影双有理态射，$g$ 是 $q^r$-极化自态射。`+relation,
 r`Let $f\colon X\to X$ be a $q$-polarized endomorphism of a normal projective variety. There exist an integer $r\ge1$ and morphisms`+morphisms+
 r`such that $Y$ is LC, $\pi$ is small, projective and birational, and $g$ is <span style="white-space:nowrap">$q^r$-polarized.</span>`+relation,
 ['陈俊杰–孟晟','J. Chen–S. Meng'],'gold');
const small=b('def','小态射','Small morphism',r`\operatorname{codim}_Y\operatorname{Exc}(\pi)\ge2`,'不收缩任何素除子。','No prime divisor is contracted.');
const lcCondition=b('def','LC','LC',r`K_Y\ \mathbb Q\text{-Cartier},\qquad a(E,Y,0)\ge-1`,
 r`对 $Y$ 上方的每个素除子 $E$ 都成立。`,r`The inequality holds for every prime divisor $E$ over $Y$.`);
s('model',2,15,'用什么模型替代光滑解消？','What can replace a resolution?',
 q([main]),q([main,small]),q([main,small,lcCondition]));
})();

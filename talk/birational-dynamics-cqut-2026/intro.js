(() => {
const {s,b,r,q}=window.cqData;
s('cover',0,0,'复动力系统的双有理几何','Birational Geometry for Complex Dynamics',q([]));
const sys=b('def','射影动力系统','Projective dynamical system',r`f\colon X\longrightarrow X,\qquad f^0=\mathrm{id}_X`,r`设 $X$ 为复射影簇，$f$ 为自态射，$x\in X(\mathbb C)$。`,r`Let $X$ be a complex projective variety, $f$ an endomorphism and $x\in X(\mathbb C)$.`);
const orb=b('def','向前轨道','Forward orbit',r`O_f(x)=\{f^n(x)\mid n\ge 0\}`);
const zcl=b('def','Zariski 闭包','Zariski closure',r`\overline{O_f(x)}=\bigcap_{\substack{Z\subseteq X\ \mathrm{closed}\\O_f(x)\subseteq Z}}Z`);
const cls=b('topic','轨道闭包的维数','Dimension of the orbit closure',
 r`\dim\overline{O_f(x)}\in\{0,1,2,\ldots\}`);
const zeroDimension=r`$\dim\overline{O_f(x)}=0\iff \#O_f(x)<\infty$`;
const bare=c=>({...c,style:'bare'});
const secondary=c=>({...c,style:'white'});
const fin=[
 b('def','不动点','Fixed point','f(x)=x','周期为 1。','The period is one.'),
 b('def','周期点','Periodic point',r`f^n(x)=x,\qquad f^j(x)\ne x\quad(0<j<n)`,r`这里取最小周期 $n>1$。`,r`Here the least period is $n>1$.`),
 b('def','预周期点','Preperiodic point',r`f^{m+n}(x)=f^m(x),\qquad m\ge0,\quad n>0`,r`经过有限次迭代后进入周期，允许 $m=0$。`,r`The orbit eventually becomes periodic, possibly at $m=0$.`)
];
const orbitSteps=[secondary(sys),orb,secondary(zcl),bare(cls)];
const finiteSteps=fin.map(secondary);
s('orbits',1,1,'零维轨道','Zero-dimensional orbits',
 q(orbitSteps.slice(0,1)),
 q(orbitSteps,'freeOrbit',{visible:2}),
 q(orbitSteps,'freeOrbit',{visible:3,spot:2}),
 q(orbitSteps,'freeOrbit',{visible:4,spot:3}),
 ...finiteSteps.map((_,j)=>q(finiteSteps,'orbits',{assumption:zeroDimension,at:4+j,spot:j})),
 q(finiteSteps,'orbits',{assumption:zeroDimension,at:7}));
const closureExamples=[
 b('example','一维 · 尖点三次曲线','Dimension one · Cuspidal cubic',r`\begin{gathered}
 f(x,y)=(x^2,y^2),\quad P=(a^2,a^3),\quad 0<a<1\\
 f^n(P)=(a^{2\cdot2^n},a^{3\cdot2^n})\longrightarrow(0,0)
 \end{gathered}`,
 '轨道趋于原点，却在整条曲线上 Zariski 稠密。','The orbit tends to the origin yet is Zariski dense in the curve.'),
 b('example','一维 · 结点三次曲线','Dimension one · Nodal cubic',r`\begin{gathered}
 f(x,y)=(2x^2-1,\,2y^2-1)\\
 P(a)=(2a^2-1,\,4a^3-3a),\quad f(P(a))=P(2a^2-1)
 \end{gathered}`,
 r`从 $a_0=1/3$ 出发，既约分母逐次平方，故轨道无限。`,
 r`For $a_0=1/3$, the reduced denominator squares at each step, so the orbit is infinite.`),
 b('example','二维 · 双曲抛物面','Dimension two · Saddle',r`\begin{gathered}
 f(x,y,z)=(2x^2-1,\,2y^2-1,\,4z^2-2x^2-2y^2+1)\\
 P=\left(\tfrac35,\tfrac5{13},\tfrac3{13}\right),\qquad z=xy
 \end{gathered}`)
].map(secondary);
s('closures',1,5,'正维轨道闭包','Orbit closures in positive dimension',
 ...closureExamples.map((_,spot)=>q(closureExamples,'closures',{at:spot+1,spot})));
const pn=b('def','射影空间自态射','Projective endomorphisms',r`f\colon\mathbb P^n_{\mathbb C}\longrightarrow\mathbb P^n_{\mathbb C},\qquad f^*\mathcal O(1)\simeq\mathcal O(q)`,r`设 $f$ 满射。由于 $\operatorname{Pic}(\mathbb P^n)=\mathbb Z[\mathcal O(1)]$，有 $q\in\mathbb Z_{>0}$。`,r`Assume $f$ is surjective. Since $\operatorname{Pic}(\mathbb P^n)=\mathbb Z[\mathcal O(1)]$, we have $q\in\mathbb Z_{>0}$.`);
const pol={...b('def','极化自态射 (polarized endomorphism)','Polarized endomorphism',[
  r`g^*L\simeq L^{\otimes q}.`,
  r`g^*L\simeq L^{\otimes q}\quad\text{for some ample }L\in\operatorname{Pic}(Y).`
 ]),
 lead:[
  r`设 $Y$ 为射影簇，$q>1$ 为整数。称满自态射 $g\colon Y\to Y$ 为 <em class="term">$q$-极化自态射</em>，若 $Y$ 上存在丰沛线丛 $L$ 满足`,
  r`We say $g\colon Y\to Y$ is <em class="term">$q$-polarized</em> <span style="white-space:nowrap">$(q>1)$ if</span>`
 ]};
const restriction=b('fact','限制到闭包','Restriction',r`\begin{gathered}Y=\overline{O_f(x)},\quad g=f|_Y\\ L=\mathcal O(1)|_Y,\quad g^*L\simeq L^{\otimes q}\end{gathered}`,r`先考虑 $Y$ 不可约且 $f(Y)=Y$ 的情形。一般可略去有限初段，取迭代后分别考察周期分支。`,r`Take an irreducible closure with $f(Y)=Y$. In general discard a finite initial segment and pass to an iterate on each periodic component.`);
const xie=secondary(b('thm','轨道闭包的不可约性','Irreducible orbit closures','',
 r`存在正整数 $m$ 和 adelic 开稠密集 $U\subseteq X(k)$，使得对每个 $P\in U$，轨道闭包 $\overline{O_{f^m}(P)}^{\,\mathrm{Zar}}$ 都不可约。`,
 r`There exist an integer $m\geq 1$ and an adelic open dense set $U\subseteq X(k)$ such that $\overline{O_{f^m}(P)}^{\,\mathrm{Zar}}$ is irreducible for every $P\in U$.`,
 ['谢俊逸 · 2025','J. Xie · 2025']));
const embedding=b('thm','等变嵌入','Equivariant embedding',r`\iota\colon Y\hookrightarrow\mathbb P^N,\qquad F\iota=\iota g`,
 r`选取 $L$ 的适当正幂给出嵌入后，$g$ 可延拓为代数次数 $q$ 的自态射 $F$。`,r`An embedding by a suitable power of $L$ extends $g$ to an endomorphism $F$ of algebraic degree $q$.`,'Fakhruddin · 2003');
const perspectives=b('fact','两种视角','Two viewpoints',r`\overline{O_F(\iota(x))}=\iota\big(\overline{O_g(x)}\big)`,
 r`<span class="viewpoints"><span>$\mathbb P^n$ 上的 $q$ 次自态射</span>$\longleftrightarrow$<span>$Y$ 上的 $q$-极化自态射</span></span><span class="view-note">$q>1$ · 允许重新嵌入与取迭代</span>`,
 r`<span class="viewpoints"><span>Degree-$q$ maps on $\mathbb P^n$</span>$\longleftrightarrow$<span>$q$-polarized maps on $Y$</span></span><span class="view-note">$q>1$ · up to re-embedding and iteration</span>`,'','gold');
const restricted=[pol,restriction];
const embedded=[...restricted,secondary(embedding)];
s('polarized',1,8,'为什么研究极化自态射？','Why polarized endomorphisms?',
 q([pn]),q([pn,b('fact','代数次数','Algebraic degree',r`q=1\ \Longrightarrow\ f\in\mathrm{PGL}_{n+1}(\mathbb C),\qquad q>1\ \Longrightarrow\ \deg f=q^n`,'一次映射是线性自同构。以下考虑代数次数大于一的情形。','Degree one gives a linear automorphism. We now take algebraic degree greater than one.')]),
 q(restricted,'restrict'),
 q(restricted,'restrict',{popup:xie}),
 q(embedded,'embed'),
 q(embedded,'embed',{at:3,popup:perspectives}));
const nodeQ=b('question','只研究光滑情形？','Only smooth dynamics?','',
 '能否通过选取等变双有理模型，将极化动力系统的研究归结到光滑射影簇上？',
 'Can we lift polarized dynamics to a smooth model?');
const norm=b('thm','等变正规化','Equivariant normalization',r`\nu\circ f^\nu=f\circ\nu`,r`整簇 $X$ 的支配自态射 $f$ 唯一提升到正规化 $X^\nu$。`,r`A dominant endomorphism of an integral variety lifts uniquely to its normalization $X^\nu$.`,'','gold');
s('node',2,10,'等变模型与正规化','Equivariant models and normalization',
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
const count={...b('fact','阿贝尔曲面上的矛盾','Contradiction on $A$',
 r`f^{-s}(P_j)=\{P_j\}\implies [2^s]^{-1}(Q_j)=\{Q_j\}`,
 r`但 $[2^s]$ 是次数 $16^s>1$ 的 étale 映射。每个点都有 $16^s$ 个原像。`,
 r`But $[2^s]$ is étale of degree $16^s>1$, so every point has $16^s$ preimages.`),
 lead:[r`设 $Q_j\in A[2]$ 是结点 $P_j$ 上方唯一的点。于是`,r`Let $Q_j\in A[2]$ be the unique point over $P_j$. Then`]};
s('kummer',2,13,'光滑解消的障碍','The obstruction to a smooth lift',
 q([kum],'kummer',{at:0}),q([kum,nodes],'kummer',{at:1}),q([kum,nodes,count],'kummer',{at:2}));
// The identity has a fixed place in the theorem from the first build.
// The entire square is part of the theorem from its first appearance.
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
const main=b('main','等变 lc 小模型','Equivariant small lc model','',
 r`设 $f\colon X\to X$ 是正规射影簇 $X$ 上的 $q$-极化自态射。<br>则存在正整数 $r$ 及态射`+morphisms+
 r`其中 $Y$ 为 lc，$\pi$ 是小射影双有理态射，$g$ 是 $q^r$-极化自态射。`+relation,
 r`Let $f\colon X\to X$ be a $q$-polarized endomorphism of a normal projective variety. <br>For some integer $r\ge1$, $f^r$ admits a $q^r$-polarized lift $g$ to an lc variety $Y$`+morphisms+
 r`where $\pi$ is small, projective, birational and <span style="white-space:nowrap">$f^r$-equivariant</span>.`+relation,
 ['陈俊杰–孟晟','J. Chen–S. Meng'],'gold');
const small=b('def','小态射','Small morphism',r`\operatorname{codim}_Y\operatorname{Exc}(\pi)\ge2`,'不收缩任何素除子。','No prime divisor is contracted.');
const lcCondition=b('def','sub-lc / lc = log canonical','sub-lc / lc = log canonical',r`\begin{gathered}
K_Y+\Delta\ \mathbb Q\text{-Cartier},\qquad \mu\colon\widetilde Y\to Y\\
K_{\widetilde Y}=\mu^*(K_Y+\Delta)+\sum\nolimits_E a(E,Y,\Delta)\,E
\end{gathered}`,
 r`sub-lc 要求对 $Y$ 上方任意素除子 $E$，$a(E,Y,\Delta)\ge-1$。lc 还要求 $\Delta\ge0$。定理中 $\Delta=0$。`,
 r`sub-lc requires $a(E,Y,\Delta)\ge-1$ for every prime divisor $E$ over $Y$. lc also requires $\Delta\ge0$. Here $\Delta=0$.`);
s('model',2,15,'用什么模型替代光滑解消？','What can replace a resolution?',
 q([main]),q([main,small]),q([main,small,lcCondition]));
})();

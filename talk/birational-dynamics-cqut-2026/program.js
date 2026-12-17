(() => {
const {s,b,q,r}=window.cqData;
const established=b('proof','主定理回顾','Main theorem',r`\begin{gathered}\pi\colon Y\to X\ \text{small},\qquad \pi\circ g=f^r\circ\pi\\Y\ \mathrm{lc},\quad K_Y\ \mathbb Q\text{-Cartier}\end{gathered}`,
 r`取正迭代后，已在同一模型上得到极化自态射和对数典范奇点。`,r`After iteration the same model carries a polarized endomorphism and has log canonical singularities.`,'','gold');
const missing=b('question','还差什么？','What is missing?',r`Y\ \mathrm{lc}\ \not\Rightarrow\ Y\ \mathbb Q\text{-factorial klt}`,'主定理的证明至此完成。若要进一步分类，怎样在这个模型上运行等变 MMP？','This proves the main theorem. To classify the dynamics, how can we run an equivariant MMP on this model?');
const surgeries=[
 b('def','除子收缩','Divisorial contraction',r`\varphi\colon X\to Z,\qquad \operatorname{Exc}(\varphi)=E`,
   r`双有理极端收缩，例外集 $E$ 是素除子。`,r`A birational extremal contraction with a prime divisor $E$ as its exceptional locus.`,'','white'),
 b('def','翻转','Flip',r`X\xrightarrow{\ \varphi\ }Z\xleftarrow{\ \varphi^+\ }X^+`,
   r`两侧都是小收缩。$-K_X$ 与 $K_{X^+}$ 分别相对丰沛。`,r`Both contractions are small. The divisors $-K_X$ and $K_{X^+}$ are relatively ample on their respective sides.`,'','white'),
 b('def','Fano 型收缩','Fano contraction',r`\varphi\colon X\to A,\qquad \dim A<\dim X`,
   r`相对 Picard 数为 $1$，且 $-K_X$ 相对丰沛。`,r`The relative Picard number is one and $-K_X$ is relatively ample.`,'','white')
];
s('mmp',4,30,'从主定理走向等变 MMP','From the main theorem to the equivariant MMP',
 q(surgeries,'',{side:[established,missing]}),
 ...surgeries.map((c,j)=>q(surgeries,'mmp',{at:j+1,spot:j})));
const mrl=['孟晟–张德祺 · 2020','Meng–Zhang · 2020'];
const finite=b('thm','可收缩极端射线','Contractible rays',
 r`R_1,\ldots,R_N\subset\overline{\mathrm{NE}}(X),\qquad N<\infty`,
 r`若射影簇 $X$ 有极化或 int-amplified 自态射，则可收缩的极端射线只有有限条。此处无需假设 $K_X$ 为 $\mathbb Q$-Cartier。`,
 r`A projective variety with a polarized or int-amplified endomorphism has only finitely many contractible extremal rays, even without a $\mathbb Q$-Cartier canonical class.`,mrl);
s('emmp',4,33,'如何让收缩等变？','Why are the contractions equivariant?',
 q([finite]),q([finite,b('fact','取正迭代','Pass to an iterate',r`(f^s)_*R=R\quad\Longrightarrow\quad \varphi f^s=g\varphi`,
 '满自态射置换这有限条射线。取置换阶数的倍数，映射便沿收缩下降。','The endomorphism permutes these rays. A multiple of the permutation order fixes the ray, so the map descends.')],'contraction'),
 q([b('thm','有限段 MMP','Finite MMP',r`X_0\dashrightarrow X_1\dashrightarrow\cdots\dashrightarrow X_n`,
 r`若 $X_0$ 还正规且 $\mathbb Q$-分解，则任意给定的有限段 MMP 都对某个有限指数子幺半群等变。对单个 $f$，取共同的正迭代即可。`,
 r`If $X_0$ is also normal and $\mathbb Q$-factorial, any fixed finite MMP is equivariant for a finite-index submonoid. For one map a common iterate suffices.`,mrl),
 b('thm','经典终点','Classical endpoint',r`A\xrightarrow{\ \tau\ } X_n`,r`在 $\mathbb Q$-分解的 klt 情形，可到达具有阿贝尔簇有限拟 étale 覆盖的基底。`,
 r`In the $\mathbb Q$-factorial klt case one can reach a $\mathbb Q$-abelian base, with a finite quasi-étale cover by an abelian variety $A$.`,['孟晟–张德祺 · 2018','Meng–Zhang · 2018'])],'emmp',{at:0}));
const torsion=b('prop','典范类为挠','Torsion',r`[K_X]\in\overline{\mathrm{Eff}}(X)\quad\Longrightarrow\quad K_X\sim_{\mathbb Q}0`,
 r`设 $X$ 为正维射影 lc 簇，$f$ 是 $q$-极化自态射。由反典范有效性，取 $-K_X\sim_{\mathbb Q}D\ge0$。`,
 r`Let $X$ be projective lc of positive dimension with a $q$-polarized endomorphism. By anticanonical effectivity write $-K_X\sim_{\mathbb Q}D\ge0$.`,['孟晟–张德祺 · 2022','Meng–Zhang · 2022']);
s('torsion',4,35,'当典范类伪有效时','When the canonical class is pseudo-effective',
 q([torsion]),q([torsion,b('proof','与丰沛类相交','Ample intersection',r`0\le K_X H^{n-1}=-DH^{n-1}\le0`,
 r`因此 $D=0$。`,r`Thus $D=0$.`)],'balance',{at:0}),
 q([b('fact','分歧消失','Ramification vanishes',r`K_X\sim f^*K_X+R_f,\qquad R_f\ge0`,r`因 $K_X\sim_{\mathbb Q}0$，有 $R_f=0$。故 $f$ 在余维一处 étale。`,r`Since $K_X\sim_{\mathbb Q}0$, we get $R_f=0$. Thus $f$ is étale in codimension one.`),
 b('question','进一步分类？','Further classification?','',r`若只假设 lc，$X$ 是否仍然是 $\mathbb Q$-阿贝尔簇？`,r`Does log canonicity suffice to make $X$ a $\mathbb Q$-abelian variety?`)],'balance',{at:1}));
const red=['陈泽龙 + AI','Zelong Chen + AI'];
const join=b('counter','椭圆曲线的连接簇','Join of elliptic curves',r`\begin{gathered}X=V(F_1(x),F_2(y))\subset\mathbb P^5\\K_X\sim(-6+3+3)H=0\end{gathered}`,
 r`在互补平面内取光滑三次曲线 $E_1,E_2$。连接两曲线上各对点的直线扫出三维完全交。`,
 r`Choose smooth cubics $E_1,E_2$ in complementary planes. The lines joining their points sweep out a complete-intersection threefold.`,red,'red');
s('join',4,37,'lc 情形的反例','A counterexample in the lc case',
 q([join]),q([join],'join',{at:0}),
 q([join,b('fact','倍乘诱导极化','Polarization from doubling',r`[2]^*L_i\simeq L_i^4,\qquad [s:t]\mapsto[s^4:t^4]`,
 r`以拐点为原点，$L_i=\mathcal O_{E_i}(1)$。在对应的源、目标纤维坐标下，连接线映到新端点的连接线。`,
 r`Use flex origins and $L_i=\mathcal O_{E_i}(1)$. In compatible fibre coordinates a joining line maps to the line through the doubled endpoints.`)],'join',{at:1}),
 q([b('counter','lc 但非 klt','lc but not klt',r`K_W+S_1+S_2\sim_{\mathbb Q}\pi^*K_X`,
 r`在 $E_1\times E_2$ 上的射影直线丛中，两截面 $S_1,S_2$ 分别收缩到椭圆曲线，差异数均为 $-1$。因此 $X$ 不可能是 $\mathbb Q$-阿贝尔簇。`,r`Two sections of the projective line bundle over $E_1\times E_2$ contract to elliptic curves. Both have discrepancy $-1$, ruling out a $\mathbb Q$-abelian variety.`,red,'red')],'join',{at:2}));
const hh=b('thm',r`Non-$\mathbb Q$-factorial MMP`,r`Non-$\mathbb Q$-factorial MMP`,r`K_V\notin\overline{\mathrm{Eff}}(V)\quad\Longrightarrow\quad V\dashrightarrow V_\ell\longrightarrow B`,
 r`设 $V$ 为射影 lc 簇，$A$ 丰沛，$(V,A)$ 为 lc 且 $K_V+A$ 为 nef。存在一条以 $A$ 为标度的 $K_V$-MMP，终止于 Mori 纤维空间。无需假设 $\mathbb Q$-分解。`,
 r`Let $V$ be projective lc, $A$ ample, $(V,A)$ lc and $K_V+A$ nef. Some $K_V$-MMP with scaling of $A$ terminates in a Mori fibre space. No $\mathbb Q$-factoriality is required.`,
 ['Hashizume–胡正宇 · 2020','Hashizume–Hu · 2020'],'gold');
const equivariance=b('fact','等变性','Equivariance',r`(f^s)_*R=R,\qquad \dim B<\dim V_\ell`,
 r`由可收缩极端射线的有限性，取正迭代后收缩等变。<br>若目标不是 LC 的，可再用等变 LC 小模型定理。`,
 r`Finiteness of contractible extremal rays makes the contraction equivariant after iteration. If the target is not LC, apply the equivariant LC small model theorem again.`,['孟晟–张德祺 · 2020','Meng–Zhang · 2020']);
s('program',4,40,'当典范类非伪有效时','When the canonical class is not pseudo-effective',q([hh]),
 q([hh,equivariance],'descent'));
s('discussion',4,43,'谢谢','Thank you',q([]));
})();

(() => {
const {s,b,r,q}=window.cqData;
const paper=['陈俊杰–孟晟','J. Chen–S. Meng'];
const nat=b('def','自然拉回','Natural pullback',r`\mathcal O_Y(-\pi^\natural D)=(\mathcal O_X(-D)\cdot\mathcal O_Y)^{\vee\vee}`,r`设 $\pi\colon Y\to X$ 是正规簇之间的射影双有理态射，$D$ 是整 Weil 除子。`,r`Let $\pi\colon Y\to X$ be projective birational between normal varieties and $D$ an integral Weil divisor.`,'de Fernex–Hacon · 2009');
const asym=b('def','渐近拉回','Asymptotic pullback',r`\pi^*D=\lim_{m\to\infty}\frac{\pi^\natural(mD)}{m}`,r`系数逐项取极限。对 $\mathbb Q$-Cartier 除子，这就是通常的拉回。`,r`Take the limit coefficientwise. This agrees with ordinary pullback for $\mathbb Q$-Cartier divisors.`,'de Fernex–Hacon · 2009');
s('pullback',2,17,'Weil 除子怎样拉回？','Pulling back a Weil divisor',q([nat]),q([nat,asym],'weil',{at:1}),q([nat,asym,b('fact','次可加性','Subadditivity',r`\pi^*D+\pi^*(-D)\ge0`,r`一般不能把负号移出拉回。`,r`In general, the minus sign cannot be pulled out.`)],'weil',{at:2}));
const d1=b('def','Pseudo-lc','Pseudo-lc',r`a_E=\operatorname{coeff}_E(K_Y-\pi^*K_X)\ge-1`,r`要求对 $X$ 上方所有素除子 $E$ 成立。`,r`Require this for every prime divisor $E$ over $X$.`);
const d2=b('def','Valuative-lc','Valuative-lc',r`a_E^+=\operatorname{coeff}_E(K_Y+\pi^*(-K_X))\ge-1`,r`由次可加性，$a_E\le a_E^+$。`,r`Subadditivity gives $a_E\le a_E^+$.`);
const slc=b('def','Sub-lc','Sub-lc',r`a(E,X,\Delta)=\operatorname{coeff}_E\!\left(K_Y-\pi^*(K_X+\Delta)\right)\ge-1`,r`要求 $K_X+\Delta$ 为 $\mathbb Q$-Cartier，且不等式对所有 $E$ 成立。允许 $\Delta$ 有负系数。`,r`Require $K_X+\Delta$ to be $\mathbb Q$-Cartier and the inequality to hold for every $E$. Negative coefficients are allowed.`);
const knownResults=[b('thm',r`$\mathbb Q$-Gorenstein`,r`$\mathbb Q$-Gorenstein`,r`K_X\ \mathbb Q\text{-Cartier}\Longrightarrow a_E=a_E^+\ge-1`,r`设正规射影簇 $X$ 有极化自态射。若 $K_X$ 为 $\mathbb Q$-Cartier，则 $X$ 为 lc。`,r`A normal projective $\mathbb Q$-Gorenstein variety with a polarized endomorphism is lc.`,'Broustet–Höring · 2014'),
 b('thm','一般情形','General case',r`a_E^+\ge-1`,r`还需要控制较小的 $a_E$。`,r`We still need to bound the smaller discrepancy $a_E$.`,'Yoshikawa · 2022')];
s('discrepancy',2,18,'两种差异数','Two discrepancies',
 q([d1]),q([d1,d2]),q([d1,d2],'',{side:knownResults}),
 q([d1,d2,slc],'',{side:[...knownResults,b('def','对数典范对','Log canonical pair',r`(X,\Delta)\ \mathrm{lc}\ \iff\ (X,\Delta)\ \mathrm{sub\text{-}lc}\ \text{ and }\ \Delta\ge0`)]}));
const goal=b('lemma','Pseudo-lc','Pseudo-lc',r`a_E=\operatorname{coeff}_E(K_Y-\pi^*K_X)\ge-1`,
 r`设 $f\colon X\to X$ 为正规射影簇上的极化自态射。上式对 $X$ 上方任意素除子 $E$ 成立。`,r`Let $f\colon X\to X$ be a polarized endomorphism of a normal projective variety. The bound holds for every prime divisor $E$ over $X$.`,paper,'gold');
const ram=b('formula','分歧除子','Ramification divisor',r`\begin{gathered}K_X\sim f^*K_X+R_f\\ R_f=\sum_P\!\left(f^*P-(f^*P)_{\rm red}\right)=\sum_Q(e_Q-1)Q\ge0\end{gathered}`,
 r`$P$ 遍历目标上的素除子，$Q$ 遍历源上的素除子，$e_Q$ 为分歧指数。`,r`Here $P$ and $Q$ range over primes on the target and source respectively, and $e_Q$ is the ramification index.`);
const delta=b('choice',r`$\Delta$ · 保证 sub-lc`,r`$\Delta$ · A sub-lc pair`,r`K_X+\Delta=0,\qquad (X,\Delta)\ \mathrm{sub\text{-}lc}`,r`在光滑解消上选顶次有理微分形式，仅沿光滑除子有至多一阶极点。用同一形式在 $X$ 上取 $\Delta=-K_X$。`,r`Choose a rational top form on a resolution with at most simple poles along a smooth divisor. Use its canonical divisor downstairs and set $\Delta=-K_X$.`);
const avg=b('prop','有限推前保持 sub-lc','Finite pushforward preserves sub-lc',r`\Gamma=\frac{f_*(\Delta+R_f)}d,\qquad d=\deg f`,
 r`若 $(X,\Delta)$ 为 sub-lc，则 $(X,\Gamma)$ 也为 sub-lc。范数给出 $d(K_X+\Gamma)\sim f_*(K_X+\Delta)$。沿 $f$ 作正规化基变换，设 $E_j$ 位于 $E$ 之上，$b_j$ 为剩余域次数。`,
 r`If $(X,\Delta)$ is sub-lc, so is $(X,\Gamma)$. The norm gives $d(K_X+\Gamma)\sim f_*(K_X+\Delta)$. After normalized base change let $E_j$ lie above $E$ with residue degrees $b_j$.`);
s('average',3,20,'第一步 · 证明 pseudo-lc','Step 1 · Proving pseudo-lc',
 q([goal]),q([goal,ram]),q([goal,ram],'',{side:[delta,b('choice',r`$C$ · 补偿负部`,r`$C$ · Cover the negative part`,r`C\ge0\ \text{Cartier},\qquad \Delta+C\ge0`)]}),
 q([goal,avg,b('fact','差异数平均','Averaging',r`1+a(E,X,\Gamma)=\frac1d\sum_j b_j\big(1+a(E_j,X,\Delta)\big)\ge0`,r`$\sum_j e_j b_j=d$。`,r`Here $\sum_j e_j b_j=d$.`,'Kollár–Mori · 1998')],'trace',{at:1}));
const di=b('choice',r`$\Delta_i$ · 保持 sub-lc`,r`$\Delta_i$ · Preserve sub-lc`,r`\Delta_i=\frac{(f^i)_*(\Delta+R_{f^i})}{d^i}`);
const ci=b('choice',r`$C_i$ · 控制负部`,r`$C_i$ · Bound the negative part`,r`C_i=\frac{(f^i)_*C}{d^i},\qquad\Delta_i+C_i\ge0`);
const bound=[b('lemma','固定赋值','Fix a valuation',r`0\le C_i\le M_i,\quad c_{i,E}=\operatorname{coeff}_E\pi^*M_i\to0`,
 r`取有效 $\mathbb Q$-Cartier 上界 $M_i$，其丰沛次数趋于零。在固定模型上，拉回的各系数也趋于零。`,r`Choose effective $\mathbb Q$-Cartier majorants $M_i$ with ample degree tending to zero. Their pullback coefficients on a fixed model tend to zero.`),
 b('fact','差异数下界','Lower bound',r`a_E\ge a(E,X,\Delta_i)-c_{i,E}\ge-1-c_{i,E}`)];
s('error',3,22,'误差如何消失？','How does the error disappear?',
 q([di,ci]),q([di,ci,b('example',r`$\mathbb P^1$ 上的除子`,r`Divisors on $\mathbb P^1$`,r`\begin{gathered} f(z)=z^2,\quad\zeta=e^{2\pi i/3}\\D=[0]+[\infty],\quad R_{f^i}=(2^i-1)D\\\Delta=D+[1]-[\zeta],\quad C=[\zeta]\end{gathered}`,
 r`取 $\omega=\frac{z-\zeta}{z(z-1)}\,dz$，则 $K_X=\operatorname{div}(\omega)=-\Delta$。`,
 r`Take $\omega=\frac{z-\zeta}{z(z-1)}\,dz$. Then $K_X=\operatorname{div}(\omega)=-\Delta$.`)],'divisor'),
 q([di,ci,b('fact','极化给出衰减','Decay from polarization',r`C_i\cdot H^{n-1}=q^{-i}(C\cdot H^{n-1})`)],'divisor'),
 q(bound,'divisor'),
 q([...bound,b('proof','引理得证','Lemma proved',r`\forall E,\quad a_E\ge-1\quad\Longrightarrow\quad X\ \mathrm{pseudo\text{-}lc}`,r`固定 $E$ 令 $i\to\infty$，再遍历所有素除子。`,r`Pass to the limit for each prime divisor $E$ over $X$.`,'','gold')],'divisor',{at:3}));
const sm=b('thm','LC 小模型','Small lc model',r`\pi_0\colon Y_0=\operatorname{Proj}_X\bigoplus_{m\ge0}\mathcal O_X(mK_X)\longrightarrow X`,r`在主定理的假设下，典范代数有限生成，$\pi_0$ 是小射影双有理态射，$Y_0$ 为 lc，$K_{Y_0}$ 相对丰沛。`,r`Under the main theorem’s hypotheses the canonical algebra is finitely generated, $\pi_0$ is small projective birational, $Y_0$ is lc and $K_{Y_0}$ is relatively ample.`,paper);
const extension=b('fact','延拓','Extension',r`U=\{x\mid K_X\text{ is }\mathbb Q\text{-Cartier at }x\}`,
 r`中心引理保证相关 lc 层的像与 $U$ 相交。在解消上延拓相对典范模型。`,
 r`A centre lemma ensures that the relevant lc strata meet the inverse image of $U$. Extend the relative canonical model from there.`,'Hacon–Xu · 2013');
s('canonical',3,24,'第二步 · 让典范除子成为 ℚ-Cartier','Step 2 · Making the canonical divisor ℚ-Cartier',
 q([sm]),q([sm,extension],'canonical'),
 q([sm,extension,b('question','是否等变？','Equivariant?',r`\pi_0^*(f^*K_X)\quad\mathbb Q\text{-Cartier}\ ?`,
 r`$K_{Y_0}=\pi_0^*K_X$ 已是 $\mathbb Q$-Cartier。此时还不能保证 $f$ 能提升到 $Y_0$。`,
 r`$K_{Y_0}=\pi_0^*K_X$ is $\mathbb Q$-Cartier. We do not yet have a lift of $f$ to $Y_0$.`)],'canonical'));
const span=b('def','轨道张成空间','Orbit span',r`V=\langle [H],[(f^j)^*K_X]\mid j\ge0\rangle_{\mathbb Q}`,
 r`取极化除子 $H$，在 Weil 数值类子空间 $V$ 中选取一组基。作小修改，使这些代表的严格变换同时成为 $\mathbb Q$-Cartier。`,r`Use a polarization $H$ and choose a basis of the numerical Weil-class space $V$. A small modification makes the strict transforms of these representatives simultaneously $\mathbb Q$-Cartier.`);
const fact=b('fact','丰沛类回返','Recurrence',r`q^{-r_j}(f^{r_j})^*[A]\longrightarrow[A],\qquad r_j\to\infty`,r`极化使归一化拉回沿子列回返。丰沛锥是开的，故某个正迭代的拉回仍丰沛。`,r`Openness of the ample cone makes the pullback ample for a suitable iterate.`,['孟晟–张德祺 · 2018','Meng–Zhang · 2018']);
const common=b('fact','同一个模型','One common model',r`Y\longrightarrow Y_0\longrightarrow X,\qquad [A]\in V\cap\operatorname{Amp}(Y)`,
 r`在小的 lc 模型 $Y$ 上选取这样的丰沛类。`,r`Choose such an ample class on the small lc model $Y$.`);
const graph=b('def','图的正规化','Normalized graph',r`\begin{gathered}g_r=\pi^{-1}\circ f^r\circ\pi,\quad A_r=p_*h^*A\\D=p^*A_r-h^*A\end{gathered}`,
 r`$A_r$ 是丰沛 $\mathbb Q$-Cartier 除子。因 $\pi$ 小且 $f^r$ 有限，$p$ 的例外素除子也对 $h$ 例外。故 $D$ 在两侧都例外。`,r`$A_r$ is ample and $\mathbb Q$-Cartier. Smallness of $\pi$ and finiteness of $f^r$ make every $p$-exceptional prime $h$-exceptional. Thus $D$ is exceptional on both sides.`);
s('cartier',3,26,'第三步 · 从回返到等变','Step 3 · From recurrence to a lift',
 q([span,common]),
 q([span,common,fact],'return'),
 q([graph],'return'),
 q([graph,b('lemma','两次负性引理','Negativity on both sides',r`\begin{gathered}-D\ \text{is }p\text{-nef},\qquad D\ \text{is }h\text{-nef}\\D=0\ \Longrightarrow\ p^*A_r=h^*A\end{gathered}`,r`对 $h$ 使用 Stein 分解的双有理部分。$h$ 收缩 $p$ 的纤维，故 $g_r$ 下降为态射。`,r`Use the birational part of the Stein factorization of $h$. Then $h$ contracts the fibres of $p$, so $g_r$ descends to a morphism.`),
 b('fact','提升极化','Lifting polarization',r`\pi\circ g_r=f^r\circ\pi,\qquad g_r\ \text{is }q^r\text{-polarized}`,'','',['孟晟–张德祺 · 2018','Meng–Zhang · 2018'],'gold')],'return'),
 q([fact,b('proof','回返的理由','Why the class returns',r`q^{-1}f^*[H]=[H],\qquad q^{-r_j}(f^{r_j})^*|_{V}\to\mathrm{id}_{V}`,
 r`归一化拉回双向保持伪有效锥，且固定内点 $[H]$，因而对锥范数等距。等距群的紧性给出回返。`,r`The normalized pullback preserves the pseudo-effective cone in both directions and fixes its interior point $[H]$. It is an isometry for the cone norm. Compactness yields recurrence.`)]));
})();

(() => {
const {s,b,r,q}=window.cqData;
const nat=b('def','自然拉回','Natural pullback',r`\mathcal O_Y(-\pi^\natural D)=(\mathcal O_X(-D)\cdot\mathcal O_Y)^{\vee\vee}`,r`设 $\pi\colon Y\to X$ 是正规簇之间的射影双有理态射，$D$ 是整 Weil 除子。`,r`Let $\pi\colon Y\to X$ be projective birational between normal varieties and $D$ an integral Weil divisor.`,'de Fernex–Hacon · 2009');
const asym=b('def','渐近拉回','Asymptotic pullback',r`\pi^*D=\lim_{m\to\infty}\frac{\pi^\natural(mD)}{m}`,r`系数逐项取极限。对 $\mathbb Q$-Cartier 除子，这就是通常的拉回。`,r`Take the limit coefficientwise. This agrees with ordinary pullback for $\mathbb Q$-Cartier divisors.`,'de Fernex–Hacon · 2009');
s('pullback',2,17,'Weil 除子怎样拉回？','Pulling back a Weil divisor',q([nat]),q([nat,asym],'weil',{at:1}),q([nat,asym,b('fact','次可加性','Subadditivity',r`\pi^*D+\pi^*(-D)\ge0`,r`一般不能把负号移出拉回。`,r`In general, the minus sign cannot be pulled out.`)],'weil',{at:2}));
const slc=b('def','sub-lc / lc','sub-lc / lc',r`a(E,X,\Delta)=\operatorname{coeff}_E\!\left(K_Y-\pi^*(K_X+\Delta)\right)\ge-1`,
 r`$K_X+\Delta$ 为 $\mathbb Q$-Cartier，对所有 $E$ 满足上式。<br>lc 还要求 $\Delta\ge0$。`,
 r`$K_X+\Delta$ is $\mathbb Q$-Cartier and the bound holds for all $E$.<br>lc also requires $\Delta\ge0$.`,'','white');
const valuative=b('def','valuative-lc','valuative-lc',r`a_E^+=\operatorname{coeff}_E\!\left(K_Y+\pi^*(-K_X)\right)\ge-1\quad(\forall E)`);
const pseudo=b('def','pseudo-lc','pseudo-lc',r`a_E=\operatorname{coeff}_E\!\left(K_Y-\pi^*K_X\right)\ge-1\quad(\forall E)`,
 r`由次可加性，$a_E\le a_E^+$。`,r`Subadditivity gives $a_E\le a_E^+$.`);
const setting=[r`$X$ 为正规射影簇，$f\colon X\to X$ 为极化自态射。`,
 r`$X$ normal projective, $f\colon X\to X$ polarized.`];
const bh=b('thm','','',r`K_X\ \mathbb Q\text{-Cartier}\quad\Longrightarrow\quad X\ \mathrm{lc}`,
 '','','Broustet–Höring · 2014');
const yosh=b('thm','','',r`X\ \mathrm{valuative\text{-}lc}`,
 r`无需 $K_X$ 为 $\mathbb Q$-Cartier。`,r`No $\mathbb Q$-Cartier assumption on $K_X$.`,'Yoshikawa · 2022');
s('discrepancy',2,18,'三种 lc 条件','Three lc conditions',
 q([slc]),q([slc],'',{setting,side:[bh]}),q([slc,valuative],'',{setting,side:[bh,yosh]}),
 q([slc,valuative,pseudo],'',{setting,side:[bh,yosh]}));
const goal=b('lemma','pseudo-lc','pseudo-lc','',
 r`设 $f\colon X\to X$ 是正规射影簇上的极化自态射，则 $X$ 是 pseudo-lc。`,
 r`Let $f\colon X\to X$ be a polarized endomorphism of a normal projective variety. Then $X$ is pseudo-lc.`);
const ram=b('formula','分歧除子','Ramification divisor',r`\begin{gathered}K_X\sim f^*K_X+R_f\\ R_f=\sum_P\!\left(f^*P-(f^*P)_{\rm red}\right)=\sum_Q(e_Q-1)Q\ge0\end{gathered}`,
 r`$P$ 遍历目标上的素除子，$Q$ 遍历源上的素除子，$e_Q$ 为分歧指数。`,r`Here $P$ and $Q$ range over primes on the target and source respectively, and $e_Q$ is the ramification index.`);
const delta=b('choice',r`$\Delta$ · 保证 sub-lc`,r`$\Delta$ · A sub-lc pair`,r`(X,\Delta)\ \mathrm{sub\text{-}lc},\quad K_X+\Delta\ \mathbb Q\text{-Cartier}`,
 r`允许 $\Delta$ 有负系数。`,r`Negative coefficients of $\Delta$ are allowed.`);
const avg=b('prop','有限推前保持 sub-lc','Finite pushforward',r`\begin{gathered}
 \Gamma=\frac{f_*(\Delta+R_f)}{\deg f}\\
 (X,\Delta)\ \mathrm{sub\text{-}lc}\ \Longrightarrow\ (X,\Gamma)\ \mathrm{sub\text{-}lc}
\end{gathered}`);
const averageFact=b('fact','差异数平均','Averaging',r`\begin{aligned}
 &1+a(E,X,\Gamma)\\
 &=\frac{1}{\deg f}\sum_j\deg(E_j\to E)\bigl(1+a(E_j,X,\Delta)\bigr)\ge0
\end{aligned}`);
s('average',3,20,'第一步 · 证明 pseudo-lc','Step 1 · Proving pseudo-lc',
 q([goal]),q([goal,ram]),q([goal,ram],'',{side:[delta,b('choice',r`$C$ · 补偿负部`,r`$C$ · Cover the negative part`,r`C\ge0\ \text{Cartier},\qquad \Delta+C\ge0`)]}),
 q([goal,avg,averageFact],'trace',{at:1}));
const di=b('choice',r`$\Delta_i$ · 保持 sub-lc`,r`$\Delta_i$ · Preserve sub-lc`,r`\Delta_i=\frac{(f^i)_*(\Delta+R_{f^i})}{\deg(f^i)}`,'','','','white');
const ci=b('choice',r`$C_i$ · 控制负部`,r`$C_i$ · Bound the negative part`,r`C_i=\frac{(f^i)_*C}{\deg(f^i)},\qquad\Delta_i+C_i\ge0`,'','','','white');
const divisorExample=b('example',r`$\mathbb P^1,\quad f(x)=x^2$`,r`$\mathbb P^1,\quad f(x)=x^2$`,r`\begin{aligned}
 \xi&=e^{2\pi\mathrm{i}/3}\\
 \Delta&=[0]+[\infty]+[1]-[\xi]\\
 C&=2[\xi]+[\xi^2]\\
 R_{f^i}&=(2^i-1)\bigl([0]+[\infty]\bigr)
\end{aligned}`);
const discrepancyLimit={...b('proof',r`$X$ 是 pseudo-lc`,r`$X$ is pseudo-lc`,r`\begin{aligned}
 a(E,X,0)&\ge a(E,X,\Delta_i)-\operatorname{coeff}_E(\pi^*C_i)\\
         &\ge -1-\operatorname{coeff}_E(\pi^*C_i).
\end{aligned}`,
 r`由极化性，$\pi^*C_i$ 的各项系数趋于零。<br>故对任意 $E$，都有 $a(E,X,0)\ge-1$。`,
 r`By polarization, $\pi^*C_i\to0$ coefficientwise.<br>Thus $a(E,X,0)\ge-1$ for every $E$.`),
 lead:[r`任取模型 $\pi\colon Y\to X$ 上的素除子 $E$。`,r`Fix a prime divisor $E$ on a model $\pi\colon Y\to X$.`]};
s('error',3,22,'动力系统治愈奇点','Dynamics Heals Singularities',
 q([di,ci]),
 q([di,ci,divisorExample],'divisor'),
 q([di,ci,divisorExample],'divisor'),
 q([di,ci,discrepancyLimit],'divisor'));
const sm={...b('thm','lc 小模型','Small lc model',r`\pi_0\colon Y_0=\operatorname{Proj}_X\mathcal R\longrightarrow X`,
 r`$\pi_0$ 是小射影双有理态射，$Y_0$ 是 lc，$K_{Y_0}$ 相对丰沛。`,
 r`$\pi_0$ is small, projective and birational. $Y_0$ is lc and $K_{Y_0}$ is $\pi_0$-ample.`,'Hashizume · 2020'),
 lead:[r`若 $X$ 是 pseudo-lc，则 $\mathcal R=\bigoplus_{m\ge0}\mathcal O_X(mK_X)$ 是有限生成的 $\mathcal O_X$-代数。`,
       r`If $X$ is pseudo-lc, then $\mathcal R=\bigoplus_{m\ge0}\mathcal O_X(mK_X)$ is finitely generated over $\mathcal O_X$.`]};
const extension=b('fact','延拓','Extension',r`U=\{x\mid K_X\text{ is }\mathbb Q\text{-Cartier at }x\}`,
 r`中心引理保证相关 lc 层的像与 $U$ 相交。在解消上延拓相对典范模型。`,
 r`A centre lemma ensures that the relevant lc strata meet the inverse image of $U$. Extend the relative canonical model from there.`,'Hacon–Xu · 2013');
s('canonical',3,24,'第二步 · 让典范除子成为 ℚ-Cartier','Step 2 · Making the canonical divisor ℚ-Cartier',
 q([sm]),q([sm,extension],'canonical'),
 q([sm,extension,b('question','是否等变？','Equivariant?',r`\pi_0^*(f^*K_X)\quad\mathbb Q\text{-Cartier}\ ?`,
 r`$K_{Y_0}=\pi_0^*K_X$ 已是 $\mathbb Q$-Cartier。此时还不能保证 $f$ 能提升到 $Y_0$。`,
 r`$K_{Y_0}=\pi_0^*K_X$ is $\mathbb Q$-Cartier. We do not yet have a lift of $f$ to $Y_0$.`)],'canonical'));
const span=b('def','轨道张成空间','Orbit span',
 r`V=\big\langle [H],[(f^j)^*K_X]\mid j\ge0\big\rangle_{\mathbb Q}\subseteq\operatorname{Cl}(X)_{\mathbb Q}`,
 r`<span class="orbit-invariant"><span>有限维拉回不变子空间</span><span>$f^*V=V$</span></span>取极化除子 $H$，选取 $V$ 的一组基。`,
 r`<span class="orbit-invariant"><span>Finite-dimensional invariant subspace</span><span>$f^*V=V$</span></span>Choose a polarization $H$ and a basis of $V$.`);
const fact=b('fact','丰沛类回返','Recurrence',r`q^{-r_j}(f^{r_j})^*[A]\longrightarrow[A],\qquad r_j\to\infty`,r`丰沛锥是开的，故某个正迭代的拉回仍丰沛。`,r`Openness of the ample cone makes the pullback ample for a suitable iterate.`,['孟晟–张德祺 · 2018','Meng–Zhang · 2018']);
const common=b('fact','同一个模型','One common model',r`Y=Y_s\longrightarrow\cdots\longrightarrow Y_0\longrightarrow X,\quad [A]\in V\cap\operatorname{Amp}(Y)`,
 r`记复合小态射为 $\pi_i\colon Y_i\to X$。逐步使各基元的严格变换成为 $\mathbb Q$-Cartier，并保留此前的结果。`,r`Write $\pi_i\colon Y_i\to X$ for the composite. Make the basis transforms $\mathbb Q\text{-Cartier}$ one at a time, preserving earlier ones.`);
const pullbackNote=(first,warning)=>`<span class="pullback-list" role="list">
 <span role="listitem"><span aria-hidden="true" class="pullback-dot"></span><span>`+first+`</span></span>
 <span role="listitem" class="pullback-warning"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3Z"/><path d="M12 9v5M12 17.3v.1"/></svg><span>`+warning+`</span></span>
</span>`;
const graph=b('def','有理拉回','Rational pullback',r`\begin{gathered}
 g_r=\pi^{-1}\circ f^r\circ\pi\colon Y\dashrightarrow Y\\
 A_r:=g_r^*A=(p_1)_*p_2^*A
\end{gathered}`,
 pullbackNote(r`$\pi$ 小，$f^r$ 有限 $\Longrightarrow$ $g_r$ 不收缩素除子。`,
   r`有理拉回未必保持 $\mathbb Q\text{-Cartier}$ 性。`),
 pullbackNote(r`$\pi$ small, $f^r$ finite $\Longrightarrow$ $g_r$ contracts no prime divisor.`,
   r`Rational pullback need not preserve $\mathbb Q\text{-Cartier}$ness.`));
const regularity=b('lemma','处处有定义','Everywhere defined',
 r`A,\ g_r^*A\ \text{ample}\quad\Longrightarrow\quad g_r\colon Y\longrightarrow Y`,
 r`取丰沛除子 $A$。由回返可选 $r>0$ 使 $g_r^*A$ 仍丰沛。此时 $g_r$ 是有限态射。`,
 r`For our ample divisor $A$, recurrence gives some $r>0$ with $g_r^*A$ ample. Then $g_r$ is a finite morphism.`);
s('cartier',3,26,'第三步 · 从回返到等变','Step 3 · From recurrence to a lift',
 q([span,common],'modelTower'),
 q([span,common,fact],'return'),
 q([graph],'return'),
 q([graph,regularity,
 b('fact','提升保持极化','Polarization preserved',r`\pi\circ g_r=f^r\circ\pi\quad\Longrightarrow\quad g_r\ \text{is }q^r\text{-polarized}`,'','',['孟晟–张德祺 · 2018','Meng–Zhang · 2018'],'gold')],'return'));
})();

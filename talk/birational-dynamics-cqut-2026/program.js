(() => {
const {s,b,r}=window.cqData;
s('mmp',4,30,'mmp','极小模型纲领中的三种操作','Three operations in the MMP','',
 b('除子收缩','Divisorial contraction',r`\operatorname{Bl}_0\mathbb A^3\longrightarrow\mathbb A^3,\quad E\simeq\mathbb P^2\mapsto 0`,
 r`局部环面模型的矩图中，切去顶角后出现的三角面代表例外除子。把这个面缩回一个点，三维空间的维数保持不变。`,
 r`In the local toric picture, the triangular facet cutting off the corner represents the exceptional divisor. Shrinking it to a point preserves the dimension of the threefold.`),
 b('小收缩与换母线','Small contractions and rulings',r`C\longleftarrow \mathbb P^1\times\mathbb P^1\longrightarrow C^+`,
 r`图示是 Atiyah flop，两边 $K$ 在被收缩曲线上都为零。一般的 flip 也越过同一底空间，但 $K$ 的相对符号从负变正。`,
 r`The illustration is the Atiyah flop, where $K$ has degree zero on both contracted curves. In a flip the relative sign of $K$ changes from negative to positive.`),
 b('纤维型收缩','Fibre type contraction',r`\mathbb P^1\times A\longrightarrow A,\qquad 3\to2`,
 r`这里 $A$ 是阿贝尔曲面。每条射影直线都被压到一个点，新的动力系统在较低维的底空间上运行。`,
 r`Here $A$ is an abelian surface. Each projective line collapses to a point. The descended dynamics now run on a lower-dimensional base.`));
s('emmp',4,33,'emmp','怎样让每一步都等变？','Equivariance at every step',['孟晟、张德祺 · 2018, 2020','Meng–Zhang · 2018, 2020'],
 b('经典情形','The classical case',r`X_0\dashrightarrow X_1\dashrightarrow\cdots\dashrightarrow X_n`,
 r`设 $X_0$ 是 $\mathbb Q$-分解的 klt 射影簇，$f$ 极化。对任意给定的有限段 MMP，可取一个共同的正迭代，使每个方块都交换。`,
 r`Let $X_0$ be projective, $\mathbb Q$-factorial and klt, with $f$ polarized. For any fixed finite run, a common positive iterate makes every square commute.`),
 b('到达伪有效的底','Reach a pseudo-effective base',r`A\xrightarrow{\ \tau\ } X_n,\qquad \tau f_A=f_n\tau`,
 r`可以选取一条有限路线到达 $K_{X_n}$ 伪有效的底。这个底是 $\mathbb Q$-阿贝尔簇，即有来自阿贝尔簇的有限满射，在余维一处 étale。`,
 r`One can reach a base with $K_{X_n}$ pseudo-effective. It is $\mathbb Q$-abelian, with a finite cover by an abelian variety that is étale in codimension one.`));
s('torsion',4,35,'balance','当典范类伪有效时','When the canonical class is pseudo-effective','',
 b('一个交数的两侧','Two signs for one intersection number',r`0\le K_X\cdot H^{n-1}=-D\cdot H^{n-1}\le0`,
 r`设 $X$ 是带极化自态射的正维射影 lc 簇。由反典范有效性 $-K_X\sim_{\mathbb Q}D\ge0$。若 $K_X$ 伪有效，则上式强迫 $D=0$，所以 $K_X\sim_{\mathbb Q}0$。`,
 r`For a positive-dimensional projective lc variety with a polarized endomorphism, use $-K_X\sim_{\mathbb Q}D\ge0$. Pseudo-effectivity forces $D=0$, hence $K_X\sim_{\mathbb Q}0$.`),
 b('分歧消失','Ramification vanishes',r`K_X\sim f^*K_X+R_f,\qquad R_f\ge0`,
 r`同理，$R_f\sim_{\mathbb Q}0$ 推出 $R_f=0$，即 $f$ 在余维一处 étale。若只知道 lc，能否继续推出 $X$ 是 $\mathbb Q$-阿贝尔簇？`,
 r`Similarly $R_f\sim_{\mathbb Q}0$ forces $R_f=0$, so $f$ is quasi-étale. If the variety is only lc, must it still be $\mathbb Q$-abelian?`));
s('join',4,37,'join','两条椭圆曲线的连接簇','The join of two elliptic curves',['例子 · 陈泽龙','Example · Zelong Chen'],
 b('连接两条平面三次曲线','Join two plane cubics',r`X=V(F_1(x),F_2(y))\subset\mathbb P^5`,
 r`取互补平面内的光滑三次曲线 $E_1,E_2$。连接各对点的直线扫出三维完全交。由伴随公式，$K_X\sim(-6+3+3)H=0$。`,
 r`Take smooth plane cubics $E_1,E_2$ in complementary planes. Their joining lines sweep out a threefold complete intersection. Adjunction gives $K_X\sim(-6+3+3)H=0$.`),
 b('沿连接线的极化映射','A polarized map along the lines',r`[2]^*L_i\simeq L_i^4,\quad [s:t]\mapsto[s^4:t^4]`,
 r`以拐点为原点，取 $L_i=\mathcal O_{E_i}(1)$。底上同时做倍乘，连接线映到新端点的连接线。图中固定源和目标纤维的坐标。`,
 r`Use flex origins and $L_i=\mathcal O_{E_i}(1)$. Doubling moves both endpoints, sending each line to the line of their images. The display uses chosen fibre coordinates.`),
 b('两个差异数为 −1 的截面','Two sections of discrepancy −1',r`K_W+S_1+S_2\sim_{\mathbb Q}\pi^*K_X`,
 r`在 $E_1\times E_2$ 上的射影直线丛中，两个截面分别收缩到两条曲线，差异数均为 $-1$。因此 $X$ 是 lc 但非 klt，也就不可能是 $\mathbb Q$-阿贝尔簇。`,
 r`The two sections of the projective line bundle over $E_1\times E_2$ contract to the two curves, each with discrepancy $-1$. Thus $X$ is lc but not klt, so $X$ cannot be $\mathbb Q$-abelian.`));
s('program',4,40,'program','增广的等变极小模型纲领','An augmented equivariant MMP',['拟议的等变纲领 · 研究进行中','Proposed equivariant program · Work in progress'],
 b('收缩后再取小模型','Repair after a contraction',r`V_i\longrightarrow X_{i+1}\longleftarrow V_{i+1}`,
 r`当 $K_{V_i}$ 非伪有效时，收缩一条负极端射线。除子收缩的目标可能失去 $\mathbb Q$-Gorenstein 性，在其上取小的相对典范模型。`,
 r`When $K_{V_i}$ is not pseudo-effective, contract a negative extremal ray. A divisorial target may fail to be $\mathbb Q$-Gorenstein. Take a small relative canonical model over it.`),
 b('控制同维的步骤','Control steps in a fixed dimension',r`r(V)=\rho(\widetilde V)-\#\operatorname{Exc}_{\rm div}(\widetilde V/V)`,
 r`在光滑解消上计算这个整数。小修改保持它，除子收缩使它下降。因它有下界，同维路线中只有有限次除子收缩。之后还需用带标度的 MMP 处理翻转的终止问题。`,
 r`Compute the integer on a smooth resolution. Small changes preserve it and divisorial steps decrease it. A lower bound leaves only finitely many divisorial steps in this dimension. Termination of flips still requires an MMP with scaling.`),
 b('降维后重新开始','Restart in lower dimension',r`V_k\to X_{k+1},\quad\dim X_{k+1}<\dim V_k`,
 r`到达 Mori 纤维空间后，在底上重新判断伪有效性。若到达典范类挠的 lc 模型，回到经典纲领还需要额外的等变 klt 模型输入。`,
 r`After a Mori fibre space, test pseudo-effectivity again on the base. At a torsion lc endpoint, rejoining the classical program requires an additional equivariant klt-model input.`));
s('discussion',4,43,'closing','谢谢','Thank you','',b());
})();

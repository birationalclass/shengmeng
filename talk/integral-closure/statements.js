/* A self-contained statement, with optional clauses for multi-part results.
   § introduces a displayed formula, ¦ separates successive reading cues. */
window.formalStatements = {
 integral:[
  '设 $R\\subseteq S$ 为含同一单位元的交换整环，$u\\in S$。',
  '若存在整数 $d\\ge1$ 和 $a_0,\\ldots,a_{d-1}\\in R$，使',
  '§u^d+a_{d-1}u^{d-1}+\\cdots+a_0=0,',
  '则称 $u$ 在 $R$ 上整。若每个 $u\\in S$ 都在 $R$ 上整，则称 $S$ 在 $R$ 上整。'
 ],
 closure:[
  '设 $R$ 是域 $L$ 的子环。$R$ 在 $L$ 中的整闭包为',
  '§\\bar R^{\\,L}=\\{u\\in L:u\\text{ 在 }R\\text{ 上整}\\}.',
  '取 $L$ 为 $R$ 的分式域 $Q(R)$，简记为§\\bar R=\\bar R^{\\,Q(R)}.',
  '若 $\\bar R=R$，则称 $R$ 为整闭整环。'
 ],
 fractions:[
  '设 $R$ 为整环，$B$ 为分式域 $Q(R)$ 中含 $R$ 的子环，则§Q(B)=Q(R).'
 ],
 ufd:[
  '设 $R$ 为唯一分解整环，则 $R$ 是整闭整环。'
 ],
 finite:[
  '设 $R\\subseteq S$ 为整环。若 $S$ 作为 $R$ 模有限生成，即存在 $e_1,\\ldots,e_m\\in S$ 使',
  '§S=Re_1+\\cdots+Re_m,',
  '则称 $S$ 为 $R$ 的有限扩张。'
 ],
 test:[
  '设 $R\\subseteq S$ 为整环，$u\\in S$。以下三条等价。',
  '（i）$u$ 在 $R$ 上整。',
  '（ii）$R[u]$ 是 $R$ 的有限扩张。',
  '（iii）存在中间环 $R\\subseteq C\\subseteq S$，使得 $u\\in C$ 且 $C$ 是有限生成的 $R$ 模。'
 ],
 determinant:[
  '设 $R\\subseteq C$ 为整环，$C=Re_1+\\cdots+Re_m$，$u\\in C$。<br>要证 $u$ 在 $R$ 上整。'
 ],
 generators:[
  '设 $R\\subseteq S$ 为整环。$S$ 是 $R$ 的有限扩张，当且仅当 $S$ 是有限生成的 $R$ 代数且在 $R$ 上整。'
 ],
 subring:[
  '设 $R$ 是域 $L$ 的子环，则 $\\bar R^{\\,L}$ 是 $L$ 中包含 $R$ 的子环。'
 ],
 coefficients:[
  '设 $R\\subseteq A\\subseteq L$，其中 $L$ 为域。若 $A$ 在 $R$ 上整，且 $z\\in L$ 在 $A$ 上整，则 $z$ 在 $R$ 上整。'
 ],
 transitivity:[
  '设 $R\\subseteq A\\subseteq L$，其中 $L$ 为域。若 $A$ 在 $R$ 上整，且 $z\\in L$ 在 $A$ 上整，则 $z$ 在 $R$ 上整。'
 ],
 route:[
  '设 $R$ 是域 $L$ 的子环。由有限扩张判别法可得',
  '（i）$u\\in L$ 在 $R$ 上整，当且仅当 $R[u]$ 是有限生成的 $R$ 模。',
  '（ii）若 $u,v$ 在 $R$ 上整，则 $u-v,uv$ 在 $R$ 上整。',
  '（iii）若中间环 $A$ 在 $R$ 上整，$z\\in L$ 在 $A$ 上整，则 $z$ 在 $R$ 上整。'
 ],
 closed:[
  '设 $R$ 是域 $L$ 的子环，则 $\\bar R^{\\,L}$ 是整闭整环。'
 ],
 minimal:[
  '设 $R$ 为整环，则 $\\bar R$ 是 $Q(R)$ 中包含 $R$ 的最小整闭子环。'
 ],
 criterion:[
  '设 $R$ 为整环，$B$ 是 $Q(R)$ 中包含 $R$ 的子环。¦则 $B=\\bar R$ 当且仅当以下两条同时成立。',
  '（i）$B$ 在 $R$ 上整。',
  '（ii）$B$ 是整闭整环。'
 ],
 finiteness:[
  '若整环 $R$ 是某个域或 $\\mathbb Z$ 上的有限生成代数，则 $R$ 在 $Q(R)$ 中的整闭包 $\\bar R$ 是 $R$ 的有限扩张。'
 ],
 basis:[
  '设 $\\alpha$ 为代数整数，$f$ 为它在 $\\mathbb Q$ 上的首一最小多项式，$d=\\deg f$。¦则 $f\\in\\mathbb Z[T]$，且',
  '§\\mathbb Z[\\alpha]\\cong\\mathbb Z[T]/(f),',
  '§\\mathbb Z[\\alpha]=\\bigoplus_{i=0}^{d-1}\\mathbb Z\\alpha^i.'
 ],
 integers:[
  '设 $\\alpha$ 为代数整数，$R=\\mathbb Z[\\alpha]$，记 $\\mathbb Q(\\alpha)$ 的整数环为 $\\mathcal O_{\\mathbb Q(\\alpha)}$。则',
  '§\\bar R=\\mathcal O_{\\mathbb Q(\\alpha)},',
  '且 $\\bar R$ 是 $R$ 的有限扩张。'
 ],
 lattice:[
  '设 $s=i\\sqrt3$，$R=\\mathbb Z[s]$。令 $\\omega=(1+s)/2\\in Q(R)$。',
  '在基 $1,s$ 下，$\\omega$ 的两个坐标均为 $1/2$，故 $\\omega\\notin R$。',
  '但 $\\omega^2-\\omega+1=0$，故 $R$ 不整闭。并且',
  '§R[\\omega]=\\mathbb Z[\\omega]=R\\sqcup(\\omega+R).'
 ],
 norm:[
  '设 $s=i\\sqrt3$，$R=\\mathbb Z[s]$，$\\omega=(1+s)/2$，$B=R[\\omega]=\\mathbb Z[\\omega]$。',
  '以 $N(z)=|z|^2$ 为欧几里得函数。对 $\\alpha,\\beta\\in B$，$\\beta\\ne0$，存在 $q,r\\in B$，使',
  '§\\alpha=\\beta q+r,\\qquad N(r)\\le\\tfrac34N(\\beta).',
  '因此 $B$ 是欧几里得整环，且 $B=\\bar R$。'
 ],
 valuation:[
  '设 $K$ 为数域，$\\mathfrak p$ 为 $\\mathcal O_K$ 的非零素理想。约定 $\\mathfrak p^0=\\mathcal O_K$。对非零的 $a,b\\in\\mathcal O_K$，定义§\\begin{gathered}v_{\\mathfrak p}(a)=\\max\\{n\\in\\mathbb Z_{\\ge 0}\\mid a\\in\\mathfrak p^n\\},\\\\[.32em]v_{\\mathfrak p}(a/b)=v_{\\mathfrak p}(a)-v_{\\mathfrak p}(b),\\quad v_{\\mathfrak p}(0)=+\\infty.\\end{gathered}'
 ],
 'valuation-ring':[
  '设 $v$ 是域 $K$ 上的离散赋值，$A=\\{x\\in K\\mid v(x)\\ge 0\\}$ 是它的赋值环。对 $a,b\\in K^\\times$，有§v(a)=v(b)\\iff a/b\\in A^\\times.'
 ],
 'cusp-ring':[
  '记 $x,y$ 为 $X,Y$ 在商环中的像。§\\begin{gathered}R=\\mathbb R[X,Y]/(Y^2-X^3)\\\\[.38em]\\varphi:R\\xrightarrow{\\sim}\\mathbb R[t^2,t^3]\\subset\\mathbb R[t]\\\\[.3em]x\\longmapsto t^2,\\qquad y\\longmapsto t^3\\\\[.47em]t=\\frac{t^3}{t^2}=\\frac{y}{x}\\in Q(R)\\\\[.38em]t^2-x=0,\\qquad t\\text{ 在 }R\\text{ 上整。}\\end{gathered}'
 ],
 'node-ring':[
  '记 $x,y$ 为 $X,Y$ 在商环中的像。§\\begin{gathered}R=\\mathbb R[X,Y]/(Y^2-X^2(X+1))\\\\[.38em]\\varphi:R\\xrightarrow{\\sim}\\mathbb R[t^2-1,t(t^2-1)]\\subset\\mathbb R[t]\\\\[.3em]x\\longmapsto t^2-1,\\qquad y\\longmapsto t(t^2-1)\\\\[.47em]t=\\frac{t(t^2-1)}{t^2-1}=\\frac{y}{x}\\in Q(R)\\\\[.38em]t^2-(x+1)=0,\\qquad t\\text{ 在 }R\\text{ 上整。}\\end{gathered}'
 ]
};

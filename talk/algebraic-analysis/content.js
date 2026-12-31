/* Chain and form degrees match in every integration pairing. */
window.makeTalk = (en,triangle=false) => {
 const L=(a,b)=>en?b:a;
 const chapters=L(['链与微分模','积分配对','多项式 Stokes 公式','延拓与剖分'],['Chains and forms','Integration','Polynomial Stokes','Extension & meshes']);
 const pages=[{id:'start',ch:0,title:L('代数学视角下的数学分析','Mathematical Analysis through Algebra')}];
 function page(id,ch,zh,eng,eq){
   const [kind,title,lead,end,more]=L(zh,eng);
   const num=ch+'.'+(1+pages.filter(o=>o.ch===ch).length);
   pages.push({id,ch,kind,num,title,lead,eq,end,more});
 }
 page('boundary',1,[
  "定义",
  "标准单形与定向边界",
  "在 $\\mathbb R^n$ 中按 $V_0,V_1,\\ldots,V_n$ 的次序定向。取 $V_0=0$，$V_i=e_i$ 为第 $i$ 个标准基向量。",
  "取下标递增的有向 $k$ 维面为基，得到实链空间 $C_k(\\Delta^n)$。交换两个顶点，符号取反。令 $\\partial_0=0$，当 $k\\ge1$ 时按线性延拓定义$$\\partial_k[W_0,\\ldots,W_k]=\\sum_{j=0}^k(-1)^j[W_0,\\ldots,\\widehat{W_j},\\ldots,W_k].$$每对顶点按两种次序删去，符号相反，故 $\\partial^2=0$。",
  "$\\Delta^0$ 是一个点。$\\Delta^1$ 的有序顶点为 $0,1$，$\\Delta^2$ 的有序顶点为 $(0,0),(1,0),(0,1)$。一般地，$$\\Delta^n=[0,e_1,\\ldots,e_n],\\qquad\\dim C_k(\\Delta^n)=\\binom{n+1}{k+1}.$$同样的边界公式适用于任意仿射无关的有序顶点。帽号表示删去该顶点。我们得到链复形$$0\\to C_n(\\Delta^n)\\xrightarrow{\\partial_n}\\cdots\\xrightarrow{\\partial_2}C_1(\\Delta^n)\\xrightarrow{\\partial_1}C_0(\\Delta^n)\\to0.$$|一个 $k$-链是有向 $k$ 维面的实线性组合。每选出 $k+1$ 个顶点就得到一个基向量，反向只改变系数的符号。特别地，$$C_0(\\Delta^n)=\\bigoplus_{i=0}^n\\mathbb R\\cdot[V_i],\\qquad C_n(\\Delta^n)=\\mathbb R\\cdot\\Delta^n.$$边界映射 $\\partial_k:C_k(\\Delta^n)\\to C_{k-1}(\\Delta^n)$ 在基上给定。若 $i<j$，先删 $i$ 再删 $j$ 的符号为 $(-1)^{i+j-1}$，反过来为 $(-1)^{i+j}$，所以 $\\partial_{k-1}\\partial_k=0$。"
 ],[
  "Definition",
  "The standard simplex and its oriented boundary",
  "Orient the simplex in $\\mathbb R^n$ by the order $V_0,V_1,\\ldots,V_n$. Take $V_0=0$ and $V_i=e_i$, the $i$th standard basis vector.",
  "The oriented $k$-faces in increasing order form a basis for $C_k(\\Delta^n)$ over $\\mathbb R$. A transposition reverses the sign. Set $\\partial_0=0$. For $k\\ge1$, extend by linearity from$$\\partial_k[W_0,\\ldots,W_k]=\\sum_{j=0}^k(-1)^j[W_0,\\ldots,\\widehat{W_j},\\ldots,W_k].$$The two orders of deleting a pair of vertices give opposite signs, so $\\partial^2=0$.",
  "$\\Delta^0$ is a point. The ordered vertices of $\\Delta^1$ are $0,1$, and those of $\\Delta^2$ are $(0,0),(1,0),(0,1)$. In general,$$\\Delta^n=[0,e_1,\\ldots,e_n],\\qquad\\dim C_k(\\Delta^n)=\\binom{n+1}{k+1}.$$The same boundary rule works for any ordered affinely independent vertices. A hat omits the indicated vertex. We obtain the chain complex$$0\\to C_n(\\Delta^n)\\xrightarrow{\\partial_n}\\cdots\\xrightarrow{\\partial_2}C_1(\\Delta^n)\\xrightarrow{\\partial_1}C_0(\\Delta^n)\\to0.$$|A $k$-chain is a real linear combination of oriented $k$-faces. Each choice of $k+1$ vertices gives one basis vector. Reversing its orientation negates the coefficient. In particular,$$C_0(\\Delta^n)=\\bigoplus_{i=0}^n\\mathbb R\\cdot[V_i],\\qquad C_n(\\Delta^n)=\\mathbb R\\cdot\\Delta^n.$$For $i<j$, deleting $i$ first and then $j$ gives the sign $(-1)^{i+j-1}$. The reverse order gives $(-1)^{i+j}$. Hence $\\partial_{k-1}\\partial_k=0$."
 ],["V_0=(0,\\ldots,0),\\quad V_1=(1,0,\\ldots,0),\\quad\\ldots,\\quad V_n=(0,\\ldots,0,1).","\\Delta^n=[V_0,\\ldots,V_n]=\\left\\{x\\in\\mathbb R^n:x_i\\ge0,\\ \\sum_{i=1}^n x_i\\le1\\right\\}."]);
 page('module',1,[
  "定义",
  "微分模的泛性质",
  ["设 $R$ 为交换 $\\mathbb R$-代数，$M$ 为 $R$-模。称 $D:R\\to M$ 为 $\\mathbb R$-导子，若对任意 $f,g\\in R$ 和 $a\\in\\mathbb R$ 有",["<b>加法性</b>　$D(f+g)=D(f)+D(g)$。","<b>在底域上为零</b>　$D\\rvert_{\\mathbb R}=0$，即 $D(a1_R)=0$。","<b>乘积法则</b>　$D(fg)=fD(g)+gD(f)$。"],"<b>Kähler 微分模</b>　由一个 $R$-模 $\\Omega^1_{R/\\mathbb R}$ 和一个满足以下泛性质的 $\\mathbb R$-导子 $d:R\\to\\Omega^1_{R/\\mathbb R}$ 组成。|<b>泛性质</b>　对任意 $R$-模 $M$ 及任意 $\\mathbb R$-导子 $D:R\\to M$，存在唯一的 $R$-线性映射"],
  "",
  "由乘积法则，$D(af)=D((a1_R)f)=aD(f)+fD(a1_R)=aD(f)$，所以 $D$ 是实线性映射。|取以符号 $[f]$（$f\\in R$）为基的自由 $R$-模，商去由以下元素生成的子模，其中 $a\\in \\mathbb R$。$$[f+g]-[f]-[g],\\qquad [af]-a[f],$$$$[fg]-f[g]-g[f].$$令 $df$ 为 $[f]$ 的像。上述关系恰好使 $d$ 成为 $\\mathbb R$-导子。|对任意 $\\mathbb R$-导子 $D:R\\to M$，令 $[f]\\mapsto D(f)$。这个 $R$-线性映射消去所有关系，故诱导 $\\varphi(df)=D(f)$。因全体 $df$ 生成商模，$\\varphi$ 唯一。|若另有一对 $(\\Omega^\\prime,d^\\prime)$ 满足泛性质，分别分解 $d$ 与 $d^\\prime$ 得到两个方向的映射。由唯一性，两个复合都是恒等映射。"
 ],[
  "Definition",
  "The universal property of differentials",
  ["Let $R$ be a commutative $\\mathbb R$-algebra and $M$ an $R$-module. A map $D:R\\to M$ is an $\\mathbb R$-derivation if for all $f,g\\in R$ and $a\\in\\mathbb R$ it satisfies",["<b>Additivity.</b> $D(f+g)=D(f)+D(g)$.","<b>Vanishing on scalars.</b> $D\\rvert_{\\mathbb R}=0$, i.e. $D(a1_R)=0$.","<b>Leibniz rule.</b> $D(fg)=fD(g)+gD(f)$."],"<b>Kähler differentials.</b> The module of differentials of $R$ over $\\mathbb R$ is an $R$-module $\\Omega^1_{R/\\mathbb R}$ with an $\\mathbb R$-derivation $d:R\\to\\Omega^1_{R/\\mathbb R}$ satisfying the following universal property.|<b>Universal property.</b> For every $R$-module $M$ and every $\\mathbb R$-derivation $D:R\\to M$, there exists a unique $R$-linear map"],
  "",
  "By the Leibniz rule, $D(af)=D((a1_R)f)=aD(f)+fD(a1_R)=aD(f)$. Together with additivity this gives real linearity.|Start with the free $R$-module on symbols $[f]$ for $f\\in R$. Take its quotient by the submodule generated by the following relations for $a\\in \\mathbb R$.$$[f+g]-[f]-[g],\\qquad [af]-a[f],$$$$[fg]-f[g]-g[f].$$Write $df$ for the image of $[f]$. The relations make $d$ an $\\mathbb R$-derivation.|For every $\\mathbb R$-derivation $D:R\\to M$, the $R$-linear extension of $[f]\\mapsto D(f)$ kills all the relations. It therefore induces $\\varphi(df)=D(f)$. The elements $df$ generate the quotient, proving uniqueness.|If another pair has the same property, factor each universal derivation through the other. Uniqueness makes both composites identities."
 ],["\\varphi:\\Omega^1_{R/\\mathbb R}\\longrightarrow M,\\qquad D=\\varphi\\circ d."]);
 page('forms',1,[
  "定义",
  "多项式微分形式与面的限制",
  "对定向 $n$ 维单形 $\\Delta$，取 $R=\\mathbb R[x_1,\\ldots,x_n]$。单形 $\\Delta$ 上的多项式微分形式由环境空间 $\\mathbb R^n$ 上的多项式微分形式限制而来。记",
  "对每个面 $\\sigma$，记其仿射包为 $H_\\sigma$，包含映射为 $\\iota_\\sigma:H_\\sigma\\hookrightarrow\\mathbb R^n$。函数的限制给出环同态。由微分模的泛性质及外幂的函子性，得到$$\\omega\\rvert_\\sigma:=\\iota_\\sigma^*\\omega,\\qquad \\iota_\\sigma^*(df)=d(f\\rvert_\\sigma).$$",
  "点 $P\\in\\Delta$ 唯一写作 $P=\\sum_i t_iV_i$，其中 $t_i\\ge0$ 且 $\\sum_i t_i=1$。这些 $t_i$ 是重心坐标。单形有非空内部，多项式在其上恒为零就恒为零。故限制到 $\\Delta$ 不产生新的多项式关系。|在面 $\\sigma$ 上，对所有不属于它的顶点 $V_i$，有 $t_i\\rvert_\\sigma=0$ 和 $dt_i\\rvert_\\sigma=0$。一般地，$$\\iota_\\sigma^*(f\\,dg_1\\wedge\\cdots\\wedge dg_k)$$$$=(f\\circ\\iota_\\sigma)\\,d(g_1\\circ\\iota_\\sigma)\\wedge\\cdots\\wedge d(g_k\\circ\\iota_\\sigma).$$取一个仿射投影 $\\pi:\\mathbb R^n\\to H_\\sigma$，使 $\\pi\\circ\\iota_\\sigma$ 为恒等映射。于是 $\\iota_\\sigma^*\\pi^*=\\mathrm{id}$，所以面上的每个多项式形式都可延拓到环境空间。"
 ],[
  "Definition",
  "Polynomial forms and restriction to a face",
  "On an oriented $n$-simplex $\\Delta$ take $R=\\mathbb R[x_1,\\ldots,x_n]$. Polynomial forms on $\\Delta$ are restrictions of polynomial forms on the ambient space $\\mathbb R^n$. Write",
  "For a face $\\sigma$, let $\\iota_\\sigma:H_\\sigma\\hookrightarrow\\mathbb R^n$ include its affine span. Restriction of functions is a ring map. The universal property and exterior powers give$$\\omega\\rvert_\\sigma:=\\iota_\\sigma^*\\omega,\\qquad \\iota_\\sigma^*(df)=d(f\\rvert_\\sigma).$$",
  "Every $P\\in\\Delta$ has unique barycentric coordinates $P=\\sum_i t_i V_i$ with $t_i\\ge0$ and $\\sum_i t_i=1$. A polynomial vanishing on the simplex vanishes identically since the simplex has nonempty interior.|If $V_i$ lies outside a face $\\sigma$, then both $t_i$ and $dt_i$ restrict to zero there. In general,$$\\iota_\\sigma^*(f\\,dg_1\\wedge\\cdots\\wedge dg_k)$$$$=(f\\circ\\iota_\\sigma)\\,d(g_1\\circ\\iota_\\sigma)\\wedge\\cdots\\wedge d(g_k\\circ\\iota_\\sigma).$$An affine projection $\\pi:\\mathbb R^n\\to H_\\sigma$ with $\\pi\\circ\\iota_\\sigma=\\mathrm{id}$ gives $\\iota_\\sigma^*\\pi^*=\\mathrm{id}$. Thus every polynomial form on the face extends to the ambient space."
 ],["\\Omega^0=R,\\qquad\\Omega^1=\\Omega^1_{R/\\mathbb R},","\\Omega^k=\\bigwedge_R^k\\Omega^1_{R/\\mathbb R}\\quad(1\\le k\\le n)."]);
 page('polynomial',1,[
  "命题",
  "多项式环的微分模",
  "设 $R=\\mathbb R[x_1,\\ldots,x_n]$。则 $\\Omega^1_{R/\\mathbb R}$ 是秩为 $n$ 的自由 $R$-模，且",
  "取自由模 $F=\\bigoplus_i R e_i$，令 $\\delta f=\\sum_i(\\partial f/\\partial x_i)e_i$。由乘积法则，$\\delta$ 是 $\\mathbb R$-导子。对任意 $\\mathbb R$-导子 $D:R\\to M$，有$$D(f)=\\sum_{i=1}^n\\frac{\\partial f}{\\partial x_i}D(x_i).$$令 $e_i\\mapsto D(x_i)$，即得唯一的 $R$-线性映射 $\\varphi:F\\to M$ 使得 $D=\\varphi\\circ\\delta$。故 $(F,\\delta)$ 满足泛性质。",
  "由 $D(1)=2D(1)$ 及实线性可知 $D$ 在常数上为零。记 $x^\\alpha=\\prod_i x_i^{\\alpha_i}$，用乘积法则归纳得到$$D(x^\\alpha)=\\sum_{i:\\,\\alpha_i>0}\\alpha_i x^{\\alpha-e_i}D(x_i).$$其中 $e_i$ 为第 $i$ 个标准多重指标。再由实线性得到一般公式。|因 $\\delta x_i=e_i$，分解 $D=\\varphi\\circ\\delta$ 强制 $\\varphi(e_i)=D(x_i)$。按这些值唯一确定的映射确实给出所需分解，故 $e_i$ 对应 $dx_i$。"
 ],[
  "Proposition",
  "Differentials of a polynomial ring",
  "For $R=\\mathbb R[x_1,\\ldots,x_n]$, the module $\\Omega^1_{R/\\mathbb R}$ is free of rank $n$ and",
  "Take $F=\\bigoplus_i R e_i$ and set $\\delta f=\\sum_i(\\partial f/\\partial x_i)e_i$. The product rule makes $\\delta$ an $\\mathbb R$-derivation. Every $\\mathbb R$-derivation $D:R\\to M$ satisfies$$D(f)=\\sum_{i=1}^n\\frac{\\partial f}{\\partial x_i}D(x_i).$$Sending $e_i$ to $D(x_i)$ gives the unique $R$-linear map $\\varphi:F\\to M$ with $D=\\varphi\\circ\\delta$. Thus $(F,\\delta)$ has the universal property.",
  "The identity $D(1)=2D(1)$ and real linearity imply that $D$ kills constants. Write $x^\\alpha=\\prod_i x_i^{\\alpha_i}$. The product rule and induction give$$D(x^\\alpha)=\\sum_{i:\\,\\alpha_i>0}\\alpha_i x^{\\alpha-e_i}D(x_i).$$Here $e_i$ denotes the $i$th unit multi-index. Extend by linearity.|Since $\\delta x_i=e_i$, the factorization forces $\\varphi(e_i)=D(x_i)$. These images determine a unique map, which gives the required factorization by the monomial identity. Thus $e_i$ corresponds to $dx_i$."
 ],["\\Omega^1_{R/\\mathbb R}=\\bigoplus_{i=1}^{n}R\\,dx_i,\\qquad df=\\sum_{i=1}^n\\frac{\\partial f}{\\partial x_i}\\,dx_i."]);
 page('wedge',1,[
  "引理",
  "多项式微分形式复形的正合性",
  "外微分由下式按实线性延拓。$$d(f\\,dx_{i_1}\\wedge\\cdots\\wedge dx_{i_k})=df\\wedge dx_{i_1}\\wedge\\cdots\\wedge dx_{i_k}.$$在任意 $n$ 维实仿射空间上，以下复形正合，第一支箭头把实数送到常数多项式。",
  "设 $k>0$，$d\\alpha=0$，先设 $\\alpha$ 的系数均为 $m$ 次齐次多项式。取 $E=\\sum_i x_i\\partial_{x_i}$，记 $\\iota_E$ 为把 $E$ 代入形式第一个变量的内乘。由乘积法则，$$d\\iota_E\\alpha+\\iota_E d\\alpha=(m+k)\\alpha.$$故 $\\alpha=d\\big(\\iota_E\\alpha/(m+k)\\big)$。一般情形按系数的齐次次数分解即可。",
  "形式偏导可交换，外积反对称，故 $d^2=0$。零次时 $df=0$ 当且仅当 $f$ 为常数。|在仿射坐标中，$\\iota_E(dx_i)=x_i$，$\\iota_E(f)=0$，且内乘满足分次乘积法则。展开可知 $L=d\\iota_E+\\iota_Ed$ 满足普通乘积法则。对 $m$ 次齐次多项式 $f$，逐个单项式可验 $L(f)=\\sum_i x_i\\partial_i f=mf$。又 $L(dx_i)=dx_i$，故$$d\\iota_E\\alpha+\\iota_E d\\alpha=(m+k)\\alpha.$$微分将系数次数降低一，闭形式的每个齐次部分都闭。分别取原形式再相加即可。|限制到任一面时，在该面的仿射包上用同一证明。由拉回的定义和 $d^2=0$，有 $(d\\eta)\\rvert_\\sigma=d(\\eta\\rvert_\\sigma)$。"
 ],[
  "Lemma",
  "Exactness of the polynomial de Rham complex",
  "Extend the following rule by real linearity.$$d(f\\,dx_{i_1}\\wedge\\cdots\\wedge dx_{i_k})=df\\wedge dx_{i_1}\\wedge\\cdots\\wedge dx_{i_k}.$$On affine $n$-space the following complex is exact. The first map includes the constants.",
  "Take a closed $k$-form $\\alpha$ with $k>0$ and homogeneous coefficients of degree $m$. Insert $E=\\sum_i x_i\\partial_{x_i}$ in its first slot, writing this operation as $\\iota_E$. The product rule gives$$d\\iota_E\\alpha+\\iota_E d\\alpha=(m+k)\\alpha.$$Hence $\\alpha=d(\\iota_E\\alpha/(m+k))$. Apply this to each homogeneous part.",
  "Mixed partials commute and exterior products alternate, so $d^2=0$. In degree zero $df=0$ precisely for constants.|Contraction satisfies $\\iota_E(dx_i)=x_i$, $\\iota_E(f)=0$ and the graded product rule. Thus $L=d\\iota_E+\\iota_Ed$ has the ordinary product rule. For a homogeneous polynomial $f$ of degree $m$, the monomial formula gives $L(f)=\\sum_i x_i\\partial_i f=mf$. Since $L(dx_i)=dx_i$, we get$$d\\iota_E\\alpha+\\iota_E d\\alpha=(m+k)\\alpha.$$Differentiation lowers coefficient degree by one, so each homogeneous part of a closed form is closed. Add their primitives.|The same proof applies on the affine span of any face. The definition of pullback and $d^2=0$ give $(d\\eta)\\rvert_\\sigma=d(\\eta\\rvert_\\sigma)$."
 ],["0\\to\\mathbb R\\longrightarrow\\Omega^0\\xrightarrow{d}\\Omega^1\\xrightarrow{d}\\cdots\\xrightarrow{d}\\Omega^n\\to0."]);
 page('pairing',2,[
  "定义",
  "单形上的积分配对与 Stokes 性质",
  "在定向 $n$ 维单形 $\\Delta=[V_0,\\ldots,V_n]$ 上，取 $R=\\mathbb R[x_1,\\ldots,x_n]$，$\\Omega^k=\\bigwedge_R^k\\Omega^1_{R/\\mathbb R}$。称一族实双线性映射$$\\langle\\cdot,\\cdot\\rangle_k:C_k(\\Delta)\\times\\Omega^k\\longrightarrow\\mathbb R,\\quad 0\\le k\\le n$$为多项式积分配对，若满足以下三个条件。|<b>顶点求值</b>　$\\langle[V_i],f\\rangle_0=f(V_i)$。|<b>面上限制</b>　$\\langle\\sigma,\\omega\\rangle_k$ 只依赖于 $\\omega$ 在有向 $k$ 维面 $\\sigma$ 上的限制。|<b>Stokes 性质</b>　对 $1\\le k\\le n$、$c\\in C_k(\\Delta)$ 和 $\\eta\\in\\Omega^{k-1}$，有",
  "记 $\\int_c\\omega:=\\langle c,\\omega\\rangle_k$。在 $\\Delta^1=[0,1]$ 上，$\\partial[0,1]=[1]-[0]$，故$$\\int_{[0,1]}df=f(1)-f(0).$$",
  "$\\Omega^k$ 表示环境空间上的多项式 $k$-形式。限制条件等价于$$\\omega\\rvert_\\sigma=0\\ \\Longrightarrow\\ \\langle\\sigma,\\omega\\rangle_k=0.$$若两形式在面上的拉回相同，它们的差在该面上的拉回为零。|在标准单形上，记 $\\delta_i:\\Delta^{n-1}\\to\\Delta^n$ 为按顶点次序参数化第 $i$ 个面的仿射映射，即略去 $V_i$。把 Stokes 性质用于最高维链，得$$\\langle\\Delta^n,d\\eta\\rangle_n=\\sum_{i=0}^n(-1)^i\\langle[V_0,\\ldots,\\widehat{V_i},\\ldots,V_n],\\eta\\rangle_{n-1}.$$其中每一项只用到对应面上的限制。"
 ],[
  "Definition",
  "Integration on a simplex and the Stokes property",
  "On an oriented $n$-simplex $\\Delta=[V_0,\\ldots,V_n]$, put $R=\\mathbb R[x_1,\\ldots,x_n]$ and $\\Omega^k=\\bigwedge_R^k\\Omega^1_{R/\\mathbb R}$. A polynomial integration pairing is a family of real bilinear maps$$\\langle\\cdot,\\cdot\\rangle_k:C_k(\\Delta)\\times\\Omega^k\\longrightarrow\\mathbb R,\\quad 0\\le k\\le n$$satisfying three conditions.|<b>Vertex values.</b> $\\langle[V_i],f\\rangle_0=f(V_i)$.|<b>Restriction.</b> $\\langle\\sigma,\\omega\\rangle_k$ depends only on the restriction of $\\omega$ to the oriented $k$-face $\\sigma$.|<b>Stokes property.</b> For $1\\le k\\le n$, $c\\in C_k(\\Delta)$ and $\\eta\\in\\Omega^{k-1}$,",
  "Write $\\int_c\\omega:=\\langle c,\\omega\\rangle_k$. On $\\Delta^1=[0,1]$ the boundary is $[1]-[0]$, so$$\\int_{[0,1]}df=f(1)-f(0).$$",
  "Here $\\Omega^k$ denotes ambient polynomial $k$-forms. Restriction is equivalent to$$\\omega\\rvert_\\sigma=0\\ \\Longrightarrow\\ \\langle\\sigma,\\omega\\rangle_k=0.$$Two forms with the same pullback have a difference restricting to zero.|On the standard simplex let $\\delta_i:\\Delta^{n-1}\\to\\Delta^n$ parametrize the face omitting $V_i$ in vertex order. The Stokes property in top degree reads$$\\langle\\Delta^n,d\\eta\\rangle_n=\\sum_{i=0}^n(-1)^i\\langle[V_0,\\ldots,\\widehat{V_i},\\ldots,V_n],\\eta\\rangle_{n-1}.$$Each term uses only the restriction to the corresponding face."
 ],["\\langle c,d\\eta\\rangle_k=\\langle\\partial c,\\eta\\rangle_{k-1}."]);
 page('construction',2,[
  "定理",
  "多项式积分配对的存在与唯一性",
  "在任意定向 $n$ 维单形上，存在唯一的多项式积分配对。对每个有向 $k$ 维面 $\\sigma$，$k\\ge1$，取 $\\eta\\in\\Omega^{k-1}$ 使 $(d\\eta)\\rvert_\\sigma=\\omega\\rvert_\\sigma$。则",
  "<b>存在性</b>　从顶点求值出发，按 $k$ 归纳。$\\omega\\rvert_\\sigma$ 是最高次形式，故闭。由正合性取原形式，再沿仿射投影延拓为 $\\eta$。|两种选择之差限制到 $\\sigma$ 上是闭形式。$k=1$ 时它是常数，端点差为零。$k>1$ 时它在面上等于 $d\\xi$，由归纳假设，$$\\langle\\partial\\sigma,d\\xi\\rangle_{k-1}=\\langle\\partial^2\\sigma,\\xi\\rangle_{k-2}=0.$$故上式给出良定义的配对，按线性延拓到链。|<b>唯一性</b>　面上限制和 Stokes 性质强制上式成立，右边已由低一维的配对确定。",
  "<b>证明</b>　对 $k$ 归纳。$k=0$ 时，在顶点上求值并按实线性延拓。|<b>构造</b>　设 $k\\ge1$，且低次配对已构造。给定有向 $k$ 维面 $\\sigma$ 和 $\\omega\\in\\Omega^k$。在 $\\sigma$ 的仿射包上，$\\omega\\rvert_\\sigma$ 为最高次形式，所以闭。由多项式微分形式复形的正合性，它有多项式原形式。沿仿射投影拉回，将原形式延拓为环境空间中的 $\\eta$，使 $(d\\eta)\\rvert_\\sigma=\\omega\\rvert_\\sigma$。规定$$\\langle\\sigma,\\omega\\rangle_k:=\\langle\\partial\\sigma,\\eta\\rangle_{k-1}.$$<b>与选择无关</b>　若另取 $\\eta'$，则 $(\\eta-\\eta')\\rvert_\\sigma$ 闭。若 $k=1$，该差在边上为常数，端点差为零。若 $k>1$，由正合性和仿射延拓，在 $\\sigma$ 上该差可写成 $d\\xi$。对 $\\partial\\sigma$ 的每个面用限制条件，再用归纳假设，得到$$\\langle\\partial\\sigma,\\eta-\\eta'\\rangle_{k-1}=\\langle\\partial^2\\sigma,\\xi\\rangle_{k-2}=0.$$<b>存在性</b>　原形式可按线性组合选取，故上式对 $\\omega$ 线性。将其从定向基面按实线性延拓到链，得到双线性映射。若 $\\omega\\rvert_\\sigma=0$，可取 $\\eta=0$。若 $\\omega=d\\eta$，构造式即为 Stokes 公式。|<b>唯一性</b>　对任何满足三条条件的配对，先用限制条件，再用 Stokes 公式，必有$$\\langle\\sigma,\\omega\\rangle_k=\\langle\\sigma,d\\eta\\rangle_k=\\langle\\partial\\sigma,\\eta\\rangle_{k-1}.$$右边已由归纳假设唯一确定。"
 ],[
  "Theorem",
  "Existence and uniqueness of polynomial integration",
  "Every oriented $n$-simplex has a unique polynomial integration pairing. For an oriented $k$-face $\\sigma$ with $k\\ge1$, take $\\eta\\in\\Omega^{k-1}$ such that $(d\\eta)\\rvert_\\sigma=\\omega\\rvert_\\sigma$. Then",
  "<b>Existence.</b> Start with evaluation at vertices and induct on $k$. The top form $\\omega\\rvert_\\sigma$ is closed. Exactness gives a primitive. Pull it back by an affine projection to extend it to $\\eta$.|Two choices differ by a closed form on $\\sigma$. For $k=1$ it is constant and the endpoint difference vanishes. For $k>1$ it restricts to $d\\xi$ on the face. By induction,$$\\langle\\partial\\sigma,d\\xi\\rangle_{k-1}=\\langle\\partial^2\\sigma,\\xi\\rangle_{k-2}=0.$$This gives a well-defined rule. Extend linearly to chains.|<b>Uniqueness.</b> Restriction and Stokes force the displayed rule. The pairing in lower degree determines its right side.",
  "<b>Proof.</b> Induct on $k$. In degree zero, evaluate at each vertex and extend linearly.|<b>Construction.</b> Assume the lower degrees have been constructed. On the affine span of an oriented $k$-face $\\sigma$, the restriction of $\\omega\\in\\Omega^k$ is a top-degree form and hence closed. Exactness gives a polynomial primitive. Pull it back by an affine projection to obtain an ambient form $\\eta$ with $(d\\eta)\\rvert_\\sigma=\\omega\\rvert_\\sigma$. Set$$\\langle\\sigma,\\omega\\rangle_k:=\\langle\\partial\\sigma,\\eta\\rangle_{k-1}.$$<b>Independence of the primitive.</b> For another choice $\\eta'$, the difference restricts to a closed form. When $k=1$, the difference is constant along the edge, so its endpoint difference vanishes. For $k>1$, exactness and extension give a form $\\xi$ with $\\eta-\\eta'=d\\xi$ on $\\sigma$. Apply restriction on each face of $\\partial\\sigma$, then Stokes in lower degree, to get$$\\langle\\partial\\sigma,\\eta-\\eta'\\rangle_{k-1}=\\langle\\partial^2\\sigma,\\xi\\rangle_{k-2}=0.$$<b>Existence.</b> Linear combinations of primitives yield primitives of the corresponding linear combinations. Extend linearly from the oriented basis faces to chains. This gives a bilinear map. For zero restriction take $\\eta=0$. For $\\omega=d\\eta$ the construction gives Stokes immediately.|<b>Uniqueness.</b> Any such pairing satisfies$$\\langle\\sigma,\\omega\\rangle_k=\\langle\\sigma,d\\eta\\rangle_k=\\langle\\partial\\sigma,\\eta\\rangle_{k-1}.$$The right side is unique by induction."
 ],["\\langle\\sigma,\\omega\\rangle_k=\\langle\\partial\\sigma,\\eta\\rangle_{k-1}."]);
 page('beta',2,[
  "引理",
  "由 Stokes 性质降一维",
  "记 $dV_n=dx_1\\wedge\\cdots\\wedge dx_n$，$dV_0=1$。写 $y=(x_2,\\ldots,x_n)\\in\\Delta^{n-1}$，令 $h(y)=1-\\sum_{j=2}^n x_j$。对多项式 $Q$ 有",
  "取 $\\eta=Q\\,dx_2\\wedge\\cdots\\wedge dx_n$，则 $d\\eta=(\\partial_1Q)\\,dV_n$。在面 $x_j=0$ 上，若 $j\\ge2$，则 $dx_j$ 的拉回为零。只剩两个面。$$\\begin{aligned}+ [V_1,\\ldots,V_n]&\\quad x_1=h(y),\\\\ - [V_0,V_2,\\ldots,V_n]&\\quad x_1=0.\\end{aligned}$$按上述顶点次序，两面上的 $dx_2\\wedge\\cdots\\wedge dx_n$ 都拉回为 $dV_{n-1}$。",
  "先说明为何可在标准单形上计算任意面的积分。设 $\\sigma:\\Delta^k\\to F$ 按给定顶点次序仿射参数化一个 $k$ 维面。对 $F$ 及其子面，拉回后计算的配对满足顶点求值、面上限制和 Stokes 性质，因为 $d\\sigma^*=\\sigma^*d$ 且 $\\sigma$ 保持顶点次序。由唯一性，$$\\langle F,\\omega\\rangle_k=\\langle\\Delta^k,\\sigma^*\\omega\\rangle_k.$$|在交错边界公式中，删去 $V_0$ 对应 $y\\mapsto(h(y),y)$，符号为正。删去 $V_1$ 对应 $y\\mapsto(0,y)$，符号为负。其余各面拉回为零。故$$\\langle\\partial\\Delta^n,\\eta\\rangle_{n-1}=\\int_{\\Delta^{n-1}}\\big(Q(h(y),y)-Q(0,y)\\big)\\,dV_{n-1}.$$当 $n=1$ 时，空外积取 $1$，得到 $\\int_{[0,1]}Q'(t)\\,dt=Q(1)-Q(0)$。"
 ],[
  "Lemma",
  "Reducing the dimension by Stokes",
  "Set $dV_n=dx_1\\wedge\\cdots\\wedge dx_n$ and $dV_0=1$. Write $y=(x_2,\\ldots,x_n)\\in\\Delta^{n-1}$ and $h(y)=1-\\sum_{j=2}^n x_j$. For any polynomial $Q$,",
  "Take $\\eta=Q\\,dx_2\\wedge\\cdots\\wedge dx_n$. Then $d\\eta=(\\partial_1Q)\\,dV_n$. On $x_j=0$ for $j\\ge2$, the pullback of $dx_j$ vanishes. Two faces remain.$$\\begin{aligned}+ [V_1,\\ldots,V_n]&\\quad x_1=h(y),\\\\ - [V_0,V_2,\\ldots,V_n]&\\quad x_1=0.\\end{aligned}$$With these vertex orders, $dx_2\\wedge\\cdots\\wedge dx_n$ pulls back to $dV_{n-1}$ on both faces.",
  "Let $\\sigma:\\Delta^k\\to F$ be the affine parametrization of a $k$-face in vertex order. Pulling back on $F$ and its subfaces preserves vertex values, restriction and Stokes, since $d\\sigma^*=\\sigma^*d$ and $\\sigma$ respects the ordered faces. By uniqueness,$$\\langle F,\\omega\\rangle_k=\\langle\\Delta^k,\\sigma^*\\omega\\rangle_k.$$|Deleting $V_0$ gives the positive face $y\\mapsto(h(y),y)$. Deleting $V_1$ gives the negative face $y\\mapsto(0,y)$. All other pullbacks vanish. Hence$$\\langle\\partial\\Delta^n,\\eta\\rangle_{n-1}=\\int_{\\Delta^{n-1}}\\big(Q(h(y),y)-Q(0,y)\\big)\\,dV_{n-1}.$$For $n=1$ the empty exterior product is $1$, giving $\\int_{[0,1]}Q'(t)\\,dt=Q(1)-Q(0)$."
 ],["\\int_{\\Delta^n}(\\partial_1Q)\\,dV_n=\\int_{\\Delta^{n-1}}\\big(Q(h(y),y)-Q(0,y)\\big)\\,dV_{n-1}."]);
 page('moments',2,[
  "推论",
  "标准单形上单项式微分形式的积分",
  "在 $\\Delta^n=[0,e_1,\\ldots,e_n]$ 上取重心坐标 $t_0=1-\\sum_{i=1}^n x_i$，$t_i=x_i$（$i\\ge1$）。对非负整数 $a_0,\\ldots,a_n$，由 Stokes 性质得到",
  "令 $a_0=0$，便得到实向量空间的基元素 $x_1^{a_1}\\cdots x_n^{a_n}\\,dV_n$ 与 $\\Delta^n$ 的配对。所有指数为零时，$\\langle\\Delta^n,dV_n\\rangle_n=1/n!$。一维和二维的情形分别为$$\\int_{[0,1]}t^a\\,dt=\\frac1{a+1},\\qquad\\int_{\\Delta^2}x^ay^b\\,dx\\wedge dy=\\frac{a!\\,b!}{(a+b+2)!}.$$",
  "记 $M_n(a)=\\langle\\Delta^n,t_0^{a_0}\\cdots t_n^{a_n}\\,dV_n\\rangle_n$。当 $n=0$ 时 $t_0=1$，故 $M_0(a_0)=1$。|对 $n\\ge1$，在降维公式中取$$Q=t_0^{a_0}x_1^{a_1+1}\\prod_{j=2}^n x_j^{a_j}.$$在 $x_1=0$ 处 $Q=0$。若 $a_0>0$，则斜面上也有 $Q=0$。若 $a_0=0$，则斜面上的 $x_1=h(y)$ 正是低一维的第一个重心坐标。由 $\\partial_1t_0=-1$ 与乘积法则，得到$$\\begin{aligned}(a_1+1)M_n(a)&=a_0M_n(a_0-1,a_1+1,a_2,\\ldots,a_n)&& (a_0>0),\\\\(a_1+1)M_n(a)&=M_{n-1}(a_1+1,a_2,\\ldots,a_n)&& (a_0=0).\\end{aligned}$$第一式使 $a_0$ 减一，第二式使维数降一。对 $n$ 归纳，在每个维数内再对 $a_0$ 归纳，代入即得阶乘公式。"
 ],[
  "Corollary",
  "Integrating monomial forms on the standard simplex",
  "On $\\Delta^n=[0,e_1,\\ldots,e_n]$ take barycentric coordinates $t_0=1-\\sum_{i=1}^n x_i$ and $t_i=x_i$ for $i\\ge1$. For nonnegative integers $a_0,\\ldots,a_n$, the Stokes property gives",
  "Setting $a_0=0$ pairs the real basis element $x_1^{a_1}\\cdots x_n^{a_n}\\,dV_n$ with $\\Delta^n$. Taking all exponents zero gives $\\langle\\Delta^n,dV_n\\rangle_n=1/n!$. In dimensions one and two,$$\\int_{[0,1]}t^a\\,dt=\\frac1{a+1},\\qquad\\int_{\\Delta^2}x^ay^b\\,dx\\wedge dy=\\frac{a!\\,b!}{(a+b+2)!}.$$",
  "Write $M_n(a)=\\langle\\Delta^n,t_0^{a_0}\\cdots t_n^{a_n}\\,dV_n\\rangle_n$. For $n=0$, $t_0=1$, so $M_0(a_0)=1$.|For $n\\ge1$ use the dimension reduction identity with$$Q=t_0^{a_0}x_1^{a_1+1}\\prod_{j=2}^n x_j^{a_j}.$$At $x_1=0$ we have $Q=0$. If $a_0>0$, it also vanishes on the opposite face. For $a_0=0$, the value $x_1=h(y)$ there is the first barycentric coordinate in one dimension lower. Since $\\partial_1t_0=-1$, the product rule gives$$\\begin{aligned}(a_1+1)M_n(a)&=a_0M_n(a_0-1,a_1+1,a_2,\\ldots,a_n)&& (a_0>0),\\\\(a_1+1)M_n(a)&=M_{n-1}(a_1+1,a_2,\\ldots,a_n)&& (a_0=0).\\end{aligned}$$The first relation lowers $a_0$, the second lowers the dimension. Induct on $n$ and then on $a_0$ in each dimension to obtain the factorial formula."
 ],["\\left\\langle\\Delta^n,t_0^{a_0}\\cdots t_n^{a_n}\\,dV_n\\right\\rangle_n=\\frac{a_0!\\cdots a_n!}{(n+a_0+\\cdots+a_n)!}."]);
 page('pullback',2,[
  "例",
  "标准三角形的链空间与边上积分",
  "取 $n=2$。记 $A=(0,0)$、$B=(1,0)$、$C=(0,1)$，$\\Delta=\\Delta^2=[ABC]$，$C_k=C_k(\\Delta)$。",
  "设 $\\omega=P\\,dx+Q\\,dy$。沿 $\\partial\\Delta=[AB]+[BC]+[CA]$ 依次拉回，得$$\\begin{aligned}{}[AB]&:\\ (t,0) &&\\longmapsto P(t,0)\\,dt,\\\\ {}[BC]&:\\ (1-t,t) &&\\longmapsto (Q-P)(1-t,t)\\,dt,\\\\ {}[CA]&:\\ (0,1-t) &&\\longmapsto -Q(0,1-t)\\,dt.\\end{aligned}$$例如在 $[BC]$ 上，若 $f'(t)=(Q-P)(1-t,t)$，则$$\\langle[BC],\\omega\\rangle_1=\\langle[C]-[B],f(y)\\rangle_0=f(1)-f(0).$$",
  "这里 $[A]$、$[AB]$、$[ABC]$ 分别是顶点、边、面对应的基向量。由 $[AC]=-[CA]$，$$\\partial\\Delta=[BC]-[AC]+[AB],$$$$\\partial^2\\Delta=([B]-[A])+([C]-[B])+([A]-[C])=0.$$平面上 $R=\\mathbb R[x,y]$，$\\Omega^1=R\\,dx\\oplus R\\,dy$，$\\Omega^2=R(dx\\wedge dy)$。$$d(P\\,dx+Q\\,dy)=(Q_x-P_y)\\,dx\\wedge dy.$$|在 $[BC]$ 上取 $t=y$，则 $x=1-t$。坐标代入给出环同态$$\\mathbb R[x,y]\\longrightarrow\\mathbb R[t],\\qquad P(x,y)\\longmapsto P(1-t,t).$$由微分模的泛性质，$dx$ 映到 $d(1-t)=-dt$，$dy$ 映到 $dt$，故$$P\\,dx+Q\\,dy\\longmapsto (Q-P)(1-t,t)\\,dt.$$取 $f'(t)=(Q-P)(1-t,t)$，则 $d(f(y))$ 与 $\\omega$ 在 $[BC]$ 上的限制相同。由面上限制和 Stokes 性质，$$\\begin{aligned}\\langle[BC],\\omega\\rangle_1&=\\langle[BC],d(f(y))\\rangle_1\\\\&=\\langle[C]-[B],f(y)\\rangle_0=f(1)-f(0).\\end{aligned}$$在 $[AB]$ 上，$x=t,y=0$，故 $dx=dt,dy=0$。在 $[CA]$ 上，$x=0,y=1-t$，故 $dx=0,dy=-dt$。"
 ],[
  "Example",
  "Chains and edge integrals on the standard triangle",
  "Set $A=(0,0)$, $B=(1,0)$, $C=(0,1)$, $\\Delta=\\Delta^2=[ABC]$ and $C_k=C_k(\\Delta)$.",
  "Pull back $\\omega=P\\,dx+Q\\,dy$ along $\\partial\\Delta=[AB]+[BC]+[CA]$.$$\\begin{aligned}{}[AB]&:\\ (t,0) &&\\longmapsto P(t,0)\\,dt,\\\\ {}[BC]&:\\ (1-t,t) &&\\longmapsto (Q-P)(1-t,t)\\,dt,\\\\ {}[CA]&:\\ (0,1-t) &&\\longmapsto -Q(0,1-t)\\,dt.\\end{aligned}$$For example, on $[BC]$ choose $f$ with $f'(t)=(Q-P)(1-t,t)$. Then$$\\langle[BC],\\omega\\rangle_1=\\langle[C]-[B],f(y)\\rangle_0=f(1)-f(0).$$",
  "The symbols $[A],[AB],[ABC]$ denote basis vectors of degrees zero, one and two. Since $[AC]=-[CA]$,$$\\partial\\Delta=[BC]-[AC]+[AB],$$$$\\partial^2\\Delta=([B]-[A])+([C]-[B])+([A]-[C])=0.$$Here $R=\\mathbb R[x,y]$, $\\Omega^1=R\\,dx\\oplus R\\,dy$ and $\\Omega^2=R(dx\\wedge dy)$.$$d(P\\,dx+Q\\,dy)=(Q_x-P_y)\\,dx\\wedge dy.$$|On $[BC]$ put $t=y$, so $x=1-t$. Substitution gives the ring map$$\\mathbb R[x,y]\\longrightarrow\\mathbb R[t],\\qquad P(x,y)\\longmapsto P(1-t,t).$$By the universal property of differentials, $dx$ maps to $d(1-t)=-dt$ and $dy$ to $dt$. Thus$$P\\,dx+Q\\,dy\\longmapsto (Q-P)(1-t,t)\\,dt.$$Choose $f'(t)=(Q-P)(1-t,t)$. Then $d(f(y))$ and $\\omega$ agree on $[BC]$. By restriction and Stokes,$$\\begin{aligned}\\langle[BC],\\omega\\rangle_1&=\\langle[BC],d(f(y))\\rangle_1\\\\&=\\langle[C]-[B],f(y)\\rangle_0=f(1)-f(0).\\end{aligned}$$On $[AB]$, $x=t,y=0$, so $dx=dt,dy=0$. On $[CA]$, $x=0,y=1-t$, so $dx=0,dy=-dt$."
 ],["C_0=\\mathbb R\\cdot[A]\\oplus\\mathbb R\\cdot[B]\\oplus\\mathbb R\\cdot[C]\\simeq\\mathbb R^3,","C_1=\\mathbb R\\cdot[AB]\\oplus\\mathbb R\\cdot[BC]\\oplus\\mathbb R\\cdot[CA]\\simeq\\mathbb R^3,","C_2=\\mathbb R\\,\\Delta\\simeq\\mathbb R."]);
 page('affine',2,[
  "例",
  "一般三角形的积分配对",
  "从标准单形 $\\Delta^2$ 到有向三角形 $T=[ABC]$。",
  "拖动顶点，或选中顶点后按方向键。",
  "将标准三角形 $\\Delta^2$ 的三个顶点 $(0,0),(1,0),(0,1)$ 依次映到 $A,B,C$。令$$(X,Y)=\\sigma(u,v)=A+u(B-A)+v(C-A).$$坐标代入给出环同态 $\\mathbb R[x,y]\\to\\mathbb R[u,v]$，把 $x,y$ 分别送到 $X,Y$。由微分模的泛性质及取外幂，$$\\sigma^*(dx\\wedge dy)=dX\\wedge dY=D\\,du\\wedge dv,$$其中 $D=\\det(B-A,C-A)$。仿射拉回与限制及外微分相容，也保持对应顶点的求值。由积分配对的唯一性，对 $\\omega=F(x,y)\\,dx\\wedge dy$ 有$$\\langle T,\\omega\\rangle_2=\\langle\\Delta^2,\\sigma^*\\omega\\rangle_2=D\\,\\langle\\Delta^2,F(X,Y)\\,du\\wedge dv\\rangle_2.$$交换 $B,C$ 会交换 $u,v$。单项式公式关于这两个变量对称，而 $D$ 变号。三点共线时 $D=0$，拉回的 $2$-形式为零。|记 $A=(x_A,y_A)$、$B=(x_B,y_B)$、$C=(x_C,y_C)$。下标 $i,j$ 取遍 $A,B,C$。令 $(\\lambda_A,\\lambda_B,\\lambda_C)=(1-u-v,u,v)$，则 $X=\\sum_i x_i\\lambda_i$，$Y=\\sum_i y_i\\lambda_i$。由单项式公式，$$\\int_{\\Delta^2}du\\wedge dv=\\tfrac12,\\quad \\int_{\\Delta^2}\\lambda_i\\,du\\wedge dv=\\tfrac16,\\quad \\int_{\\Delta^2}\\lambda_i\\lambda_j\\,du\\wedge dv=\\tfrac{1+\\delta_{ij}}{24}.$$因此 $F=1,x,xy$ 对应的积分依次为$$\\frac{D}{2},\\qquad\\frac{D}{6}\\sum_i x_i,$$$$\\frac{D}{24}\\left(\\Big(\\sum_i x_i\\Big)\\Big(\\sum_i y_i\\Big)+\\sum_i x_i y_i\\right).$$"
 ],[
  "Example",
  "Integration on an arbitrary triangle",
  "From $\\Delta^2$ to the oriented triangle $T=[ABC]$.",
  "Drag a vertex or focus it and use the arrow keys.",
  "Map $(0,0),(1,0),(0,1)$ in $\\Delta^2$ to $A,B,C$, respectively. Set$$(X,Y)=\\sigma(u,v)=A+u(B-A)+v(C-A).$$Substitution gives a ring homomorphism $\\mathbb R[x,y]\\to\\mathbb R[u,v]$ taking $x,y$ to $X,Y$. The universal property of differentials and the exterior product give$$\\sigma^*(dx\\wedge dy)=dX\\wedge dY=D\\,du\\wedge dv,$$where $D=\\det(B-A,C-A)$. Affine pullback preserves vertex evaluation and commutes with restriction and exterior differentiation. By uniqueness of the pairing, for $\\omega=F(x,y)\\,dx\\wedge dy$ we have$$\\langle T,\\omega\\rangle_2=\\langle\\Delta^2,\\sigma^*\\omega\\rangle_2=D\\,\\langle\\Delta^2,F(X,Y)\\,du\\wedge dv\\rangle_2.$$Swapping $B,C$ exchanges $u,v$. The monomial formula is symmetric in these variables, while $D$ changes sign. For collinear vertices $D=0$ and the pulled-back two-form vanishes.|Write $A=(x_A,y_A)$, $B=(x_B,y_B)$ and $C=(x_C,y_C)$. Let $i,j$ range over $A,B,C$. Put $(\\lambda_A,\\lambda_B,\\lambda_C)=(1-u-v,u,v)$. Then $X=\\sum_i x_i\\lambda_i$ and $Y=\\sum_i y_i\\lambda_i$. The monomial rule gives$$\\int_{\\Delta^2}du\\wedge dv=\\tfrac12,\\quad \\int_{\\Delta^2}\\lambda_i\\,du\\wedge dv=\\tfrac16,\\quad \\int_{\\Delta^2}\\lambda_i\\lambda_j\\,du\\wedge dv=\\tfrac{1+\\delta_{ij}}{24}.$$Thus the integrals for $F=1,x,xy$, respectively, are$$\\frac{D}{2},\\qquad\\frac{D}{6}\\sum_i x_i,$$$$\\frac{D}{24}\\left(\\Big(\\sum_i x_i\\Big)\\Big(\\sum_i y_i\\Big)+\\sum_i x_i y_i\\right).$$"
 ],["\\sigma(u,v)=A+u(B-A)+v(C-A)","\\langle T,\\omega\\rangle_2=\\langle\\Delta^2,\\sigma^*\\omega\\rangle_2"]);
 page('simplex',3,[
  "例",
  "三角形上的多项式 Stokes 公式",
  "在 $\\Delta=[ABC]$ 上，令 $\\omega=P\\,dx+Q\\,dy$。则",
  "取 $\\omega=x^2y\\,dy$。只有 $BC$ 有贡献。代入 $(x,y)=(1-t,t)$，得$$\\begin{aligned}\\langle\\partial\\Delta,\\omega\\rangle_1&=\\int_{[0,1]}(1-t)^2t\\,dt=\\frac{2!\\,1!}{4!}=\\frac1{12},\\\\\\langle\\Delta,d\\omega\\rangle_2&=\\int_{\\Delta}2xy\\,dx\\wedge dy=2\\cdot\\frac{1!\\,1!}{4!}=\\frac1{12}.\\end{aligned}$$",
  "由一维重心坐标的积分公式，记$$B_{a,b}=\\int_{[0,1]}(1-t)^at^b\\,dt=\\frac{a!\\,b!}{(a+b+1)!}.$$|两边都对 $\\omega$ 实线性。作为实向量空间，$\\Omega^1$ 有基 $x^ay^b\\,dy$ 与 $x^ay^b\\,dx$，其中 $a,b\\ge0$。|一、取 $\\omega=x^ay^b\\,dy$。若 $a>0$，底边上 $dy=0$，左边上 $x=0$，仅斜边有贡献。$$\\langle\\Delta,d\\omega\\rangle=a\\int_\\Delta x^{a-1}y^b\\,dx\\wedge dy$$$$=\\frac{a!\\,b!}{(a+b+1)!}=B_{a,b}=\\langle\\partial\\Delta,\\omega\\rangle.$$若 $a=0$，则 $d\\omega=0$，斜边与左边的贡献为 $1/(b+1)$ 与 $-1/(b+1)$。|二、取 $\\omega=x^ay^b\\,dx$。若 $b>0$，底边上 $y=0$，左边上 $dx=0$，斜边上 $dx=-dt$。$$\\langle\\Delta,d\\omega\\rangle=-b\\int_\\Delta x^ay^{b-1}\\,dx\\wedge dy$$$$=-B_{a,b}=\\langle\\partial\\Delta,\\omega\\rangle.$$若 $b=0$，则 $d\\omega=0$，底边与斜边贡献相消。|由线性性即得结论。对一般三角形 $T$，取仿射参数化 $\\sigma:\\Delta\\to T$。因 $\\sigma$ 将三条有向边依次映到对应的有向边，且 $d\\sigma^*=\\sigma^*d$，故$$\\langle T,d\\omega\\rangle=\\langle\\Delta,d(\\sigma^*\\omega)\\rangle$$$$=\\langle\\partial\\Delta,\\sigma^*\\omega\\rangle=\\langle\\partial T,\\omega\\rangle.$$"
 ],[
  "Example",
  "Polynomial Stokes on a triangle",
  "On $\\Delta=[ABC]$, let $\\omega=P\\,dx+Q\\,dy$. Then",
  "Take $\\omega=x^2y\\,dy$. On $AB$ we have $dy=0$ and on $CA$ we have $x=0$. Only $BC$ contributes. Substituting $(x,y)=(1-t,t)$ along $BC$ gives$$\\begin{aligned}\\langle\\partial\\Delta,\\omega\\rangle_1&=\\int_{[0,1]}(1-t)^2t\\,dt=\\frac{2!\\,1!}{4!}=\\frac1{12},\\\\\\langle\\Delta,d\\omega\\rangle_2&=\\int_{\\Delta}2xy\\,dx\\wedge dy=2\\cdot\\frac{1!\\,1!}{4!}=\\frac1{12}.\\end{aligned}$$",
  "By the barycentric formula in dimension one, write$$B_{a,b}=\\int_{[0,1]}(1-t)^at^b\\,dt=\\frac{a!\\,b!}{(a+b+1)!}.$$|Both sides are $\\mathbb R$-linear. An $\\mathbb R$-basis consists of $x^ay^b\\,dy$ and $x^ay^b\\,dx$ for $a,b\\ge0$.|First take $\\omega=x^ay^b\\,dy$. For $a>0$, the bottom edge has $dy=0$ and the left edge has $x=0$. Only $BC$ contributes.$$\\langle\\Delta,d\\omega\\rangle=a\\int_\\Delta x^{a-1}y^b\\,dx\\wedge dy$$$$=\\frac{a!\\,b!}{(a+b+1)!}=B_{a,b}=\\langle\\partial\\Delta,\\omega\\rangle.$$If $a=0$, then $d\\omega=0$ and the contributions of $BC$ and $CA$ are $1/(b+1)$ and $-1/(b+1)$.|Next take $\\omega=x^ay^b\\,dx$. For $b>0$, the bottom edge has $y=0$, the left edge has $dx=0$ and on $BC$ we have $dx=-dt$.$$\\langle\\Delta,d\\omega\\rangle=-b\\int_\\Delta x^ay^{b-1}\\,dx\\wedge dy$$$$=-B_{a,b}=\\langle\\partial\\Delta,\\omega\\rangle.$$If $b=0$, the bottom and sloping edges cancel and $d\\omega=0$.|Linearity finishes the proof. For an arbitrary triangle $T$, its affine parametrization $\\sigma:\\Delta\\to T$ carries each oriented edge to the corresponding edge. Since $d\\sigma^*=\\sigma^*d$,$$\\langle T,d\\omega\\rangle=\\langle\\Delta,d(\\sigma^*\\omega)\\rangle$$$$=\\langle\\partial\\Delta,\\sigma^*\\omega\\rangle=\\langle\\partial T,\\omega\\rangle.$$"
 ],["\\langle\\Delta,d\\omega\\rangle_2=\\int_\\Delta(Q_x-P_y)\\,dx\\wedge dy,","\\langle\\partial\\Delta,\\omega\\rangle_1=\\langle[AB],\\omega\\rangle_1+\\langle[BC],\\omega\\rangle_1+\\langle[CA],\\omega\\rangle_1.","\\langle\\Delta,d\\omega\\rangle_2=\\langle\\partial\\Delta,\\omega\\rangle_1."]);
 page('dual',3,[
  "推论",
  "Stokes 性质给出复形之间的映射",
  "对任意定向 $n$ 维单形 $\\Delta$，令 $C^k=\\operatorname{Hom}_{\\mathbb R}(C_k(\\Delta),\\mathbb R)$，$\\partial^\\vee\\lambda=\\lambda\\circ\\partial$。定义积分余链$$I_k(\\eta)(c)=\\langle c,\\eta\\rangle_k,\\qquad I_k:\\Omega^k\\longrightarrow C^k.$$则下图对每个 $0\\le k<n$ 交换。",
  "由 Stokes 性质，对任意 $\\eta\\in\\Omega^k$ 和 $c\\in C_{k+1}(\\Delta)$，$$I_{k+1}(d\\eta)(c)=\\langle c,d\\eta\\rangle_{k+1}=\\langle\\partial c,\\eta\\rangle_k=(\\partial^\\vee I_k(\\eta))(c).$$",
  "由 $\\partial^2=0$，有 $(\\partial^\\vee)^2=0$，故余链也构成复形。|从图的左上角出发，先向右再向下表示先求外微分再积分。先向下再向右，表示先得到积分余链，求值时将链换成其边界。两条路径给出同一个余链。$$I_{k+1}\\circ d=\\partial^\\vee\\circ I_k.$$对于 $k=0$，这就是有向边的端点差公式。对于 $k=1$，这就是每个三角形上的多项式 Stokes 公式。"
 ],[
  "Corollary",
  "Stokes makes integration a cochain map",
  "On an oriented $n$-simplex $\\Delta$, set $C^k=\\operatorname{Hom}_{\\mathbb R}(C_k(\\Delta),\\mathbb R)$ and $\\partial^\\vee\\lambda=\\lambda\\circ\\partial$. Define the integration cochain by$$I_k(\\eta)(c)=\\langle c,\\eta\\rangle_k,\\qquad I_k:\\Omega^k\\longrightarrow C^k.$$The following diagram commutes for every $0\\le k<n$.",
  "Take $\\eta\\in\\Omega^k$ and $c\\in C_{k+1}(\\Delta)$. The Stokes property gives$$\\begin{aligned}I_{k+1}(d\\eta)(c)&=\\langle c,d\\eta\\rangle_{k+1}\\\\&=\\langle\\partial c,\\eta\\rangle_k=(\\partial^\\vee I_k(\\eta))(c).\\end{aligned}$$",
  "Since $\\partial^2=0$, we have $(\\partial^\\vee)^2=0$, so the cochains form a complex.|The upper path differentiates a form and then integrates. The lower path takes its integration cochain and evaluates it on the boundary. Both give the same cochain.$$I_{k+1}\\circ d=\\partial^\\vee\\circ I_k.$$For $k=0$ this is the endpoint identity. For $k=1$ it is polynomial Stokes on every triangle."
 ],["\\begin{array}{ccc}\\Omega^k &\\xrightarrow{\\ d\\ }&\\Omega^{k+1}\\\\ \\downarrow I_k &&\\downarrow I_{k+1}\\\\ C^k&\\xrightarrow{\\ \\partial^\\vee\\ }&C^{k+1}\\end{array}"]);
 page('extension',4,[
  "定理",
  "积分配对的唯一连续延拓",
  "取系数的一致范数。对 $0\\le k\\le n$，积分配对唯一连续延拓到连续微分形式模$$\\Omega^k_{\\mathrm{cont}}(\\Delta)=C(\\Delta)\\otimes_R\\Omega^k.$$若多项式 $k$-形式 $\\omega_m$ 一致收敛到 $\\omega$，则对每个 $c\\in C_k(\\Delta)$ 有",
  "<b>有界性</b>　在 $\\Delta^k$ 上若 $p\\ge0$，取 $\\partial_1 Q=p$。由中值定理，$Q(h(y),y)-Q(0,y)\\ge0$。从顶点求值出发，按降维公式归纳得 $\\langle\\Delta^k,p\\,dV_k\\rangle_k\\ge0$。将此用于 $\\|p\\|_\\infty\\pm p$，得$$\\left\\lvert\\langle\\Delta^k,p\\,dV_k\\rangle_k\\right\\rvert\\le\\frac{\\|p\\|_\\infty}{k!}.$$<b>存在性</b>　逐面拉回给出 $\\lvert\\langle c,\\omega\\rangle_k\\rvert\\le C_c\\|\\omega\\|_\\infty$。多项式形式稠密，实数完备，故极限存在且与逼近列无关。|<b>唯一性</b>　任何连续延拓都必须取此极限。",
  "令 $\\omega=\\sum_I f_I\\,dx_I$，其中 $I$ 为递增多重指标。取 $\\|\\omega\\|_\\infty=\\max_I\\sup_{x\\in\\Delta}\\lvert f_I(x)\\rvert$。连续形式模由连续系数与多项式微分形式的基 $dx_I$ 构成。|<b>标准单形上的估计</b>　当 $k=0$ 时，配对即求值。若 $p\\ge0$，逐项取关于 $x_1$ 的原多项式 $Q$。沿每条坐标线段，$Q$ 单调不减。由降维公式，$$\\int_{\\Delta^k}p\\,dV_k=\\int_{\\Delta^{k-1}}\\big(Q(h(y),y)-Q(0,y)\\big)\\,dV_{k-1}\\ge0.$$又 $\\langle\\Delta^k,dV_k\\rangle_k=1/k!$，故得所需估计。|<b>推广到任意链</b>　对每个有向 $k$ 维面 $\\sigma$ 取仿射参数化 $\\varphi_\\sigma$。由唯一性，$$\\langle\\sigma,\\omega\\rangle_k=\\langle\\Delta^k,\\varphi_\\sigma^*\\omega\\rangle_k,\\qquad\\varphi_\\sigma^*\\omega=p\\,dV_k.$$其导数矩阵为常矩阵，故 $\\|p\\|_\\infty\\le C_\\sigma\\|\\omega\\|_\\infty$。对 $c=\\sum_\\sigma a_\\sigma\\sigma$ 按线性相加，取 $C_c=\\sum_\\sigma\\lvert a_\\sigma\\rvert C_\\sigma/k!$，得$$\\lvert\\langle c,\\omega\\rangle_k\\rvert\\le C_c\\|\\omega\\|_\\infty.$$<b>取极限</b>　由 Stone–Weierstrass 定理逐个逼近系数，取多项式形式 $\\omega_m\\to\\omega$。由$$\\lvert\\langle c,\\omega_m\\rangle_k-\\langle c,\\omega_\\ell\\rangle_k\\rvert\\le C_c\\|\\omega_m-\\omega_\\ell\\|_\\infty.$$及实数完备性，极限存在。两列逼近同一形式时，其差趋于零，故极限相同。取极限保留双线性和上界。任何连续延拓都在稠密子空间上相同，故处处相同。"
 ],[
  "Theorem",
  "Unique continuous extension of the pairing",
  "For $0\\le k\\le n$, the pairing extends uniquely by continuity in the uniform norm on coefficients to$$\\Omega^k_{\\mathrm{cont}}(\\Delta)=C(\\Delta)\\otimes_R\\Omega^k.$$For polynomial $k$-forms $\\omega_m$ tending uniformly to $\\omega$ and any $c\\in C_k(\\Delta)$,",
  "<b>Bound.</b> For $p\\ge0$ take $\\partial_1Q=p$. The mean value theorem gives $Q(h(y),y)-Q(0,y)\\ge0$. Starting at vertices, dimension reduction gives $\\langle\\Delta^k,p\\,dV_k\\rangle_k\\ge0$. Apply this to $\\|p\\|_\\infty\\pm p$ to get$$\\left\\lvert\\langle\\Delta^k,p\\,dV_k\\rangle_k\\right\\rvert\\le\\frac{\\|p\\|_\\infty}{k!}.$$<b>Existence.</b> Face pullbacks give $\\lvert\\langle c,\\omega\\rangle_k\\rvert\\le C_c\\|\\omega\\|_\\infty$. Density and completeness give a well-defined limit.|<b>Uniqueness.</b> Continuity forces this limit.",
  "For $\\omega=\\sum_I f_I\\,dx_I$ with increasing indices, put $\\|\\omega\\|_\\infty=\\max_I\\sup_{x\\in\\Delta}\\lvert f_I(x)\\rvert$. Continuous forms have continuous coefficients in the basis $dx_I$ of polynomial forms.|<b>Standard simplex.</b> In degree zero we evaluate at a point. For $p\\ge0$ take a polynomial primitive $Q$ in $x_1$ term by term. On each coordinate segment $Q$ is nondecreasing. Dimension reduction gives$$\\int_{\\Delta^k}p\\,dV_k=\\int_{\\Delta^{k-1}}\\big(Q(h(y),y)-Q(0,y)\\big)\\,dV_{k-1}\\ge0.$$Use $\\langle\\Delta^k,dV_k\\rangle_k=1/k!$ to obtain the estimate.|<b>General chains.</b> Parametrize each oriented $k$-face $\\sigma$ by an affine map $\\varphi_\\sigma$. By uniqueness,$$\\langle\\sigma,\\omega\\rangle_k=\\langle\\Delta^k,\\varphi_\\sigma^*\\omega\\rangle_k,\\qquad\\varphi_\\sigma^*\\omega=p\\,dV_k.$$The derivative matrix is constant, so $\\|p\\|_\\infty\\le C_\\sigma\\|\\omega\\|_\\infty$. For $c=\\sum_\\sigma a_\\sigma\\sigma$ take $C_c=\\sum_\\sigma\\lvert a_\\sigma\\rvert C_\\sigma/k!$. By linearity,$$\\lvert\\langle c,\\omega\\rangle_k\\rvert\\le C_c\\|\\omega\\|_\\infty.$$<b>Limit.</b> Apply Stone–Weierstrass to the coefficients to get polynomial forms $\\omega_m\\to\\omega$. We have$$\\lvert\\langle c,\\omega_m\\rangle_k-\\langle c,\\omega_\\ell\\rangle_k\\rvert\\le C_c\\|\\omega_m-\\omega_\\ell\\|_\\infty.$$Completeness gives the limit. Two approximations have difference tending to zero, so their limits agree. Bilinearity and the bound pass to the limit. Two continuous extensions agree on the dense subspace and hence everywhere."
 ],["\\langle c,\\omega\\rangle_k=\\lim_{m\\to\\infty}\\langle c,\\omega_m\\rangle_k."]);
 page('smooth',4,[
  "定理",
  "单形上 C¹ 微分形式的 Stokes 公式",
  "设 $n\\ge1$，$\\eta$ 为 $\\Delta^n$ 的邻域上的 $C^1$ 微分 $(n-1)$-形式。记 $\\delta_j$ 为略去 $V_j$ 的有序面映射，则",
  "只需考虑 $\\eta=Q\\,dx_2\\wedge\\cdots\\wedge dx_n$，其余项由置换坐标得到。记 $D Q(y)=Q(h(y),y)-Q(0,y)$。|取多项式 $q_m$ 一致逼近 $\\partial_1Q$，再取多项式 $F_m$ 使 $\\partial_1F_m=q_m$。沿 $x_1$ 方向用中值定理，$$\\|D F_m-D Q\\|_\\infty\\le\\|q_m-\\partial_1Q\\|_\\infty\\to0.$$对多项式形式的降维公式取极限，得$$\\int_{\\Delta^n}(\\partial_1 Q)\\,dV_n=\\int_{\\Delta^{n-1}}D Q\\,dV_{n-1}.$$",
  "将 $\\eta$ 分解为如下形式的和。$$\\eta_i=(-1)^{i-1}Q\\,dx_1\\wedge\\cdots\\wedge\\widehat{dx_i}\\wedge\\cdots\\wedge dx_n.$$则 $d\\eta_i=\\partial_i Q\\,dV_n$。固定其余坐标，记 $D_iQ$ 为 $Q$ 在 $x_i=1-\\sum_{j\\ne i}x_j$ 与 $x_i=0$ 两端的值之差。|只有删去 $V_0$ 和 $V_i$ 的两个面有贡献。斜面上把 $V_i$ 移到首位产生 $(-1)^{i-1}$，与 $\\eta_i$ 的符号相消。坐标面上边界符号 $(-1)^i$ 与该符号相乘为 $-1$。故边界积分是 $\\int_{\\Delta^{n-1}}D_iQ\\,dV_{n-1}$。换向变号对连续形式由多项式情形一致延拓得到。|取 $q_m\\to\\partial_iQ$ 一致收敛及 $\\partial_iF_m=q_m$。每条坐标线段长至多为 $1$，对 $F_m-Q$ 用中值定理得$$\\|D_iF_m-D_i Q\\|_\\infty\\le\\|q_m-\\partial_iQ\\|_\\infty\\to0.$$在多项式的降维公式中取极限得$$\\int_{\\Delta^n}(\\partial_iQ)\\,dV_n=\\int_{\\Delta^{n-1}}D_iQ\\,dV_{n-1}.$$对各项求和即得结论。|当 $n=2$ 时，对 $\\eta=P\\,dx+Q\\,dy$ 得到三角形上的公式。通常积分也满足相同的降维公式和零维初值，故在多项式形式上与上述配对相同，再由连续延拓的唯一性可知在连续系数上也相同。"
 ],[
  "Theorem",
  "Stokes for C¹ forms on a simplex",
  "Let $n\\ge1$ and let $\\eta$ be a $C^1$ form of degree $n-1$ near $\\Delta^n$. Let $\\delta_j$ be the ordered face map omitting $V_j$. Then",
  "Consider $\\eta=Q\\,dx_2\\wedge\\cdots\\wedge dx_n$. Coordinate permutations give the other terms. Write $D Q(y)=Q(h(y),y)-Q(0,y)$.|Choose polynomials $q_m\\to\\partial_1Q$ uniformly and polynomials $F_m$ with $\\partial_1F_m=q_m$. The mean value theorem along $x_1$ gives$$\\|D F_m-D Q\\|_\\infty\\le\\|q_m-\\partial_1Q\\|_\\infty\\to0.$$Pass to the limit in the dimension reduction formula for polynomial forms to obtain$$\\int_{\\Delta^n}(\\partial_1 Q)\\,dV_n=\\int_{\\Delta^{n-1}}D Q\\,dV_{n-1}.$$",
  "Write $\\eta$ as a sum of terms of the form$$\\eta_i=(-1)^{i-1}Q\\,dx_1\\wedge\\cdots\\wedge\\widehat{dx_i}\\wedge\\cdots\\wedge dx_n.$$Then $d\\eta_i=\\partial_i Q\\,dV_n$. Fix all other coordinates and write $D_iQ$ for the value at $x_i=1-\\sum_{j\\ne i}x_j$ minus that at $x_i=0$.|Only the faces omitting $V_0$ and $V_i$ contribute. On the sloping face, moving $V_i$ to the front contributes $(-1)^{i-1}$, cancelling the sign of $\\eta_i$. On the coordinate face, the boundary sign $(-1)^i$ gives a net minus. Thus the boundary integral is $\\int_{\\Delta^{n-1}}D_iQ\\,dV_{n-1}$. Orientation reversal for continuous forms follows by uniform approximation.|Take $q_m\\to\\partial_iQ$ uniformly and $\\partial_iF_m=q_m$. Each segment has length at most one. Apply the mean value theorem to $F_m-Q$ to obtain$$\\|D_iF_m-D_i Q\\|_\\infty\\le\\|q_m-\\partial_iQ\\|_\\infty\\to0.$$Pass to the limit in dimension reduction for polynomials to get$$\\int_{\\Delta^n}(\\partial_iQ)\\,dV_n=\\int_{\\Delta^{n-1}}D_iQ\\,dV_{n-1}.$$Sum over $i$ to finish.|For $n=2$ this gives the triangle formula for $\\eta=P\\,dx+Q\\,dy$. Ordinary integration has the same dimension reduction and degree-zero value, so it agrees with our pairing on polynomial forms. Uniqueness gives equality on continuous coefficients."
 ],["\\int_{\\Delta^n}d\\eta=\\sum_{j=0}^n(-1)^j\\int_{\\Delta^{n-1}}\\delta_j^*\\eta=\\int_{\\partial\\Delta^n}\\eta."]);
 page('cochain',4,[
  "命题",
  "剖分上的积分余链",
  "取 $n=2$，记 $\\Delta=\\Delta^2$。设紧定向光滑曲面 $M$ 有与边界相容的有限光滑三角剖分 $\\mathcal T$。取实系数链复形$$C_2(\\mathcal T)\\xrightarrow{\\partial}C_1(\\mathcal T)\\xrightarrow{\\partial}C_0(\\mathcal T).$$|对 $C^1$ 的 $1$-形式 $\\omega$ 和连续 $2$-形式 $\\eta$，按线性延拓定义积分余链",
  "对每个定向面 $T$，取保定向的参数化 $\\sigma_T:\\Delta\\to T$。由 $d\\sigma_T^*=\\sigma_T^*d$ 和三角形公式，$$I_2(d\\omega)([T])=\\int_\\Delta d(\\sigma_T^*\\omega)$$$$=\\int_{\\partial\\Delta}\\sigma_T^*\\omega=I_1(\\omega)(\\partial[T]).$$因 $(\\partial^\\vee I_1(\\omega))(c)=I_1(\\omega)(\\partial c)$，而各面生成 $C_2(\\mathcal T)$，故命题成立。",
  "取所有顶点、边和面，各选定一次方向。边界算子与单个三角形相同，按实线性延拓。$$C_2(\\mathcal T)\\xrightarrow{\\partial_2}C_1(\\mathcal T)\\xrightarrow{\\partial_1}C_0(\\mathcal T),\\qquad\\partial_1\\partial_2=0.$$记 $C_k(\\mathcal T)^\\vee=\\operatorname{Hom}_{\\mathbb R}(C_k(\\mathcal T),\\mathbb R)$。一个 $k$-余链是从 $C_k(\\mathcal T)$ 到 $\\mathbb R$ 的实线性映射。对 $1$-余链 $\\lambda$，定义 $(\\partial^\\vee\\lambda)(c)=\\lambda(\\partial c)$。|第 3 节的交换关系在这里写成$$\\begin{array}{ccc}\\Omega^1_{C^1}(M)&\\xrightarrow{\\ d\\ }&\\Omega^2_{C^0}(M)\\\\ \\downarrow I_1&&\\downarrow I_2\\\\ C_1(\\mathcal T)^\\vee&\\xrightarrow{\\ \\partial^\\vee\\ }&C_2(\\mathcal T)^\\vee\\end{array}$$面参数化光滑至边界，故 $\\sigma_T^*\\omega$ 是标准三角形上的 $C^1$ 形式。面上的积分为 $\\int_\\Delta\\sigma_T^*\\eta$，每条边上的积分由限制到相应有向边的参数化计算。换向时积分变号，所以这些赋值给出余链。|若 $c=\\sum_T a_T[T]$，将每个面的等式乘以 $a_T$ 再求和，得到$$I_2(d\\omega)(c)=\\sum_T a_T I_1(\\omega)(\\partial[T])=I_1(\\omega)(\\partial c).$$"
 ],[
  "Proposition",
  "Integration cochains on a triangulation",
  "Take $n=2$ and write $\\Delta=\\Delta^2$. Let $\\mathcal T$ be a finite smooth triangulation of a compact oriented smooth surface $M$, compatible with its boundary. Use the real chain complex$$C_2(\\mathcal T)\\xrightarrow{\\partial}C_1(\\mathcal T)\\xrightarrow{\\partial}C_0(\\mathcal T).$$|For a $C^1$ one-form $\\omega$ and a continuous two-form $\\eta$, define the integration cochains by",
  "On each face use an oriented parametrization $\\sigma_T:\\Delta\\to T$ and the triangle formula.$$I_2(d\\omega)([T])=\\int_\\Delta d(\\sigma_T^*\\omega)$$$$=\\int_{\\partial\\Delta}\\sigma_T^*\\omega=I_1(\\omega)(\\partial[T]).$$Now $(\\partial^\\vee I_1(\\omega))(c)=I_1(\\omega)(\\partial c)$ and the faces span $C_2(\\mathcal T)$.",
  "Orient each edge and face. Extend the usual triangle boundary maps by linearity.$$C_2(\\mathcal T)\\xrightarrow{\\partial_2}C_1(\\mathcal T)\\xrightarrow{\\partial_1}C_0(\\mathcal T),\\qquad\\partial_1\\partial_2=0.$$A $k$-cochain is a real linear map from $C_k(\\mathcal T)$ to $\\mathbb R$. Write $C_k(\\mathcal T)^\\vee=\\operatorname{Hom}_{\\mathbb R}(C_k(\\mathcal T),\\mathbb R)$. For a one-cochain $\\lambda$ put $(\\partial^\\vee\\lambda)(c)=\\lambda(\\partial c)$.|The commutative square from Section 3 becomes$$\\begin{array}{ccc}\\Omega^1_{C^1}(M)&\\xrightarrow{\\ d\\ }&\\Omega^2_{C^0}(M)\\\\ \\downarrow I_1&&\\downarrow I_2\\\\ C_1(\\mathcal T)^\\vee&\\xrightarrow{\\ \\partial^\\vee\\ }&C_2(\\mathcal T)^\\vee\\end{array}$$The face parametrizations are smooth up to the edges and corners, so $\\sigma_T^*\\omega$ is $C^1$ on the standard triangle. Integrate $\\eta$ on a face by integrating $\\sigma_T^*\\eta$ on $\\Delta$, and use the restricted parametrizations for the edges. Reversing orientation changes the sign, so the integrals define cochains.|For $c=\\sum_T a_T[T]$, multiply each face identity by $a_T$ and sum to get$$I_2(d\\omega)(c)=\\sum_T a_T I_1(\\omega)(\\partial[T])=I_1(\\omega)(\\partial c).$$"
 ],["I_1(\\omega)([e])=\\int_e\\omega,\\qquad I_2(\\eta)([T])=\\int_T\\eta.","I_2(d\\omega)=\\partial^\\vee I_1(\\omega)."]);
 page('assembly',4,[
  "引理",
  "剖分的内边为何抵消",
  "所有面取曲面诱导的定向。把边界链视为剖分中的链，记 $c_M=\\sum_T[T]$。",
  "每条内边出现两次，符号相反。每条外边按诱导方向只出现一次。",
  "两个面取相容的定向 $[ABC]$ 与 $[ACD]$。于是$$\\partial([ABC]+[ACD])$$$$=[AB]+[BC]+[CA]+[AC]+[CD]+[DA].$$沿公共边 $AC$，第一个面的边界含 $[CA]$，第二个面的边界含 $[AC]$。由 $[CA]=-[AC]$ 得到抵消。|一般地，给每条内边任选一个方向，边界上的边取诱导方向。记 $\\varepsilon(T,e)$ 为 $T$ 在 $e$ 上诱导的方向与选定方向相同时的 $+1$，反向时为 $-1$。按边收集系数，$$\\partial c_M=\\sum_{e}\\left(\\sum_{T\\supset e}\\varepsilon(T,e)\\right)[e].$$内边的系数是 $1-1=0$，外边的系数是 $1$，故 $\\partial c_M=c_{\\partial M}$。若曲面没有边界，所有边都抵消。"
 ],[
  "Lemma",
  "Why interior edges cancel",
  "Orient the faces by $M$ and set $c_M=\\sum_T[T]$. Regard boundary chains as chains of the triangulation.",
  "Interior edges occur twice with opposite signs. Each boundary edge occurs once with its induced orientation.",
  "For the compatibly oriented faces $[ABC]$ and $[ACD]$,$$\\partial([ABC]+[ACD])$$$$=[AB]+[BC]+[CA]+[AC]+[CD]+[DA].$$The shared edge occurs as $[CA]$ on the first face and $[AC]$ on the second. These cancel because $[CA]=-[AC]$.|In general choose an orientation for each interior edge and use the induced orientation on the boundary. Put $\\varepsilon(T,e)=1$ if the induced direction agrees with the chosen one and $-1$ otherwise. Collecting coefficients gives$$\\partial c_M=\\sum_{e}\\left(\\sum_{T\\supset e}\\varepsilon(T,e)\\right)[e].$$Every interior edge has coefficient $1-1=0$ and each boundary edge has coefficient $1$. Thus $\\partial c_M=c_{\\partial M}$. If the surface has no boundary, every edge cancels."
 ],["\\partial c_M=c_{\\partial M}"]);
 page('mesh',4,[
  "定理",
  "三角剖分与曲面上的 Stokes 公式",
  "设 $M$ 是带相容有限光滑三角剖分的紧定向光滑曲面，$i:\\partial M\\hookrightarrow M$ 为包含映射。边界取诱导定向。对每个 $C^1$ 微分 $1$-形式 $\\omega$，有",
  "将积分余链等式 $I_2(d\\omega)=\\partial^\\vee I_1(\\omega)$ 用于整张曲面的 $2$-链 $c_M=\\sum_T[T]$，再用 $\\partial c_M=c_{\\partial M}$，得到$$\\begin{aligned}\\int_M d\\omega&=I_2(d\\omega)(c_M)\\\\&=(\\partial^\\vee I_1(\\omega))(c_M)\\\\&=I_1(\\omega)(\\partial c_M)\\\\&=I_1(\\omega)(c_{\\partial M})\\\\&=\\int_{\\partial M}i^*\\omega.\\end{aligned}$$",
  "连续延拓得到的积分与通常积分一致。由积分对有限剖分的可加性，$\\int_M d\\omega=\\sum_T\\int_T d\\omega$。逐片使用三角形上的公式，得到$$\\sum_T\\int_T d\\omega=\\sum_T\\int_{\\partial T}\\omega$$$$=\\sum_{e\\subset\\partial M}\\int_e\\omega=\\int_{\\partial M}i^*\\omega.$$这里将边界链看作 $M$ 上的链。在每条内边上，两份线积分方向相反，恰好相消。剩下的边积分只用到 $\\omega$ 在边界切向量上的取值，这正是 $i^*\\omega$。"
 ],[
  "Theorem",
  "Stokes on a triangulated surface",
  "Let $M$ be a compact oriented smooth surface with a compatible finite smooth triangulation and $i:\\partial M\\hookrightarrow M$ the boundary inclusion. With the induced orientation, every $C^1$ one-form $\\omega$ satisfies",
  "Evaluate $I_2(d\\omega)=\\partial^\\vee I_1(\\omega)$ on the surface chain $c_M=\\sum_T[T]$ and use $\\partial c_M=c_{\\partial M}$.$$\\begin{aligned}\\int_M d\\omega&=I_2(d\\omega)(c_M)\\\\&=(\\partial^\\vee I_1(\\omega))(c_M)\\\\&=I_1(\\omega)(\\partial c_M)\\\\&=I_1(\\omega)(c_{\\partial M})\\\\&=\\int_{\\partial M}i^*\\omega.\\end{aligned}$$",
  "The continuous extensions agree with ordinary integrals. Finite additivity gives $\\int_M d\\omega=\\sum_T\\int_T d\\omega$. Applying the formula face by face yields$$\\sum_T\\int_T d\\omega=\\sum_T\\int_{\\partial T}\\omega$$$$=\\sum_{e\\subset\\partial M}\\int_e\\omega=\\int_{\\partial M}i^*\\omega.$$View the boundary chain as a chain in $M$. Opposite orientations cancel the two integrals on every interior edge. On the remaining edges only the tangential values of $\\omega$ enter, precisely its pullback $i^*\\omega$."
 ],["\\int_M d\\omega=\\int_{\\partial M}i^*\\omega."]);
 page('surface',4,[
  "例",
  "固定边界的曲面",
  "取向上定向的曲面 $M_a$，由单位正方形参数化为$$\\sigma_a(u,v)=(u,v,a\\sin(\\pi u)\\sin(\\pi v)).$$令 $\\omega=x\\,dy$，则 $d\\omega=dx\\wedge dy$，且 $\\sigma_a^*d\\omega=du\\wedge dv$。故",
  "边界上只有右边贡献 $1$。曲面的实际面积会改变，$dx\\wedge dy$ 测得的有向投影面积始终为 $1$。",
  "曲面带角，可沿参数域的对角线分成两片。设$$\\sigma_a(u,v)=(u,v,a\\sin(\\pi u)\\sin(\\pi v)).$$取 $0\\le u,v\\le1$。由于 $\\sigma_a^*(dx\\wedge dy)=du\\wedge dv$，两个标准三角形各贡献 $1/2$。|在边界上，上下边 $dy=0$，左边 $x=0$。右边 $x=1$，且 $y$ 从 $0$ 增至 $1$，故积分为 $1$。"
 ],[
  "Example",
  "A surface with fixed boundary",
  "Orient $M_a$ upwards and parametrize it on the unit square by$$\\sigma_a(u,v)=(u,v,a\\sin(\\pi u)\\sin(\\pi v)).$$For $\\omega=x\\,dy$, we have $d\\omega=dx\\wedge dy$ and $\\sigma_a^*d\\omega=du\\wedge dv$. Thus",
  "Only the right edge contributes. The area of the surface changes, while its signed projected area remains $1$.",
  "Split the parameter square into two triangles. With $0\\le u,v\\le1$ set$$\\sigma_a(u,v)=(u,v,a\\sin(\\pi u)\\sin(\\pi v)).$$Since $\\sigma_a^*(dx\\wedge dy)=du\\wedge dv$, each triangle contributes $1/2$.|On the boundary the horizontal edges have $dy=0$ and the left edge has $x=0$. The right edge has $x=1$ and $y$ increases from $0$ to $1$, giving the integral $1$."
 ],["\\int_{M_a}dx\\wedge dy=\\int_{\\partial M_a}x\\,dy=1."]);
 pages.push({id:'map',ch:chapters.length+1,title:L('证明关系图','Proof map')});
 if(triangle) trianglePages(pages,en);
 return {chapters,pages};
};

window.proofMap=(en,triangle=false)=>{
 const l=(a,b)=>en?b:a;
 const nodes=[
  ["boundary",l("单形的链复形","Chains of a simplex"),l("$\\Delta^n=[0,e_1,\\ldots,e_n]$","$\\Delta^n=[0,e_1,\\ldots,e_n]$"),"C_n\\xrightarrow{\\partial}\\cdots\\xrightarrow{\\partial} C_0",l("以顶点下标递增的有向 $k$ 维面为基，得 $\\dim C_k=\\binom{n+1}{k+1}$。交错删去顶点给出边界，且 $\\partial^2=0$。","The oriented $k$-faces in increasing vertex order give $\\dim C_k=\\binom{n+1}{k+1}$. Alternating deletion gives the boundary and $\\partial^2=0$.")],
  ["module",l("多项式微分形式","Polynomial forms"),"$R=\\mathbb R[x_1,\\ldots,x_n]$","\\Omega^0\\xrightarrow{d}\\cdots\\xrightarrow{d}\\Omega^n",l("微分模的泛性质确定 $d$。在每个面的仿射包上，正次数的闭多项式形式都有多项式原形式。","The universal property determines $d$. On the affine span of each face, every closed polynomial form of positive degree has a polynomial primitive.")],
  ["construction",l("积分配对的存在与唯一性","Unique integration pairing"),l("$k$-链与多项式 $k$-形式。","$k$-chains and polynomial $k$-forms."),"\\langle\\cdot,\\cdot\\rangle_k:C_k\\times\\Omega^k\\to\\mathbb R",l("顶点求值、面上限制和 Stokes 公式唯一确定这一族实双线性映射。","Vertex evaluation, restriction to faces and Stokes uniquely determine the family of real bilinear maps.")],
  ["dual",l("多项式 Stokes 公式","Polynomial Stokes formula"),l("$0\\le k<n$，$I_k$ 为积分余链。","Integration cochains for $0\\le k<n$."),"I_{k+1}\\circ d=\\partial^\\vee\\circ I_k",l("积分配对在每个面上满足 Stokes 性质。对任意链求值，得到多项式形式复形到单形余链复形的映射。","The Stokes property on faces extends to all chains and makes integration a map of complexes.")],
  ["smooth",l("C¹ 形式的 Stokes 公式","Stokes for C¹ forms"),l("$\\Delta^n$ 上的 $C^1$ 微分 $(n-1)$-形式。","A $C^1$ form of degree $n-1$ on $\\Delta^n$."),"\\int_{\\Delta^n}d\\eta=\\int_{\\partial\\Delta^n}\\eta",l("有界性与多项式稠密性给出唯一连续延拓。再一致逼近所需偏导数，控制端点差，得到 $C^1$ 形式的等式。","Boundedness and density give the unique continuous extension. Then approximate the partial derivatives uniformly and control the endpoint differences.")],
  ["mesh",l("曲面上的 Stokes 公式","Stokes on a surface"),l("紧定向曲面 $M$ 有有限光滑三角剖分。","Compact oriented $M$ with a finite smooth triangulation."),"\\int_M d\\omega=\\int_{\\partial M}i^*\\omega",l("把 $C^1$ 微分 $1$-形式逐片拉回。边界取诱导定向，每条内边以相反符号出现两次。","Pull back the $C^1$ one-form to each triangle. Each interior edge occurs twice with opposite induced orientations.")]
 ];
 const edges=[
  ["module",l("取多项式环","Polynomial ring"),l("泛导子与外幂","Derivation and exterior powers"),l("取 $R=\\mathbb R[x_1,\\ldots,x_n]$。由微分模的泛性质得到自由基 $dx_1,\\ldots,dx_n$，再取外幂。","Use the universal property to find the free basis $dx_1,\\ldots,dx_n$ over the polynomial ring. Then take exterior powers.")],
  ["pairing",l("延拓原形式","Extend primitives"),l("按面维数归纳","Induct on faces"),l("在每个面上取原形式，将配对化为边界上的低次配对。正合性与 $\\partial^2=0$ 保证结果与选择无关。","Pair a primitive with the boundary of each face. Exactness and $\\partial^2=0$ ensure independence of the primitive.")],
  ["beta",l("逐面拉回","Pull back to faces"),l("边界算子取对偶","Dualize the boundary"),l("逐面拉回给出降维公式，递推求出单项式微分形式的积分。将 Stokes 性质写成余链等式。","Pullback to faces reduces the dimension and gives the integrals of monomial forms. Express Stokes as a cochain identity.")],
  ["extension",l("唯一连续延拓","Continuous extension"),l("一致逼近偏导数","Approximate derivatives"),l("由正性给出范数估计，利用多项式稠密性与实数完备性延拓微分形式上的配对。对偏导数作一致逼近，再用中值定理控制端点差。","Positivity bounds the norm. Density and completeness extend the pairing on forms. Approximate the partial derivatives and bound endpoint differences by the mean value theorem.")],
  ["mesh",l("逐片拉回","Pull back to faces"),l("内边抵消","Cancel interior edges"),l("逐片拉回得到 $I_2(d\\omega)=\\partial^\\vee I_1(\\omega)$。在 $c_M=\\sum_T[T]$ 上求值，再用 $\\partial c_M=c_{\\partial M}$。","Pull back face by face to get $I_2(d\\omega)=\\partial^\\vee I_1(\\omega)$. Evaluate on $c_M=\\sum_T[T]$ and use $\\partial c_M=c_{\\partial M}$.")]
 ];
 if(triangle) triangleMap(nodes,edges,en);
 return {nodes,edges};
};

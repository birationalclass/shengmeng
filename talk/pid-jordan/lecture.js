window.PIDLecture = [
  ["cover",0,"主理想整环上的有限生成挠模及其应用","Finitely generated torsion modules over a PID and applications", []],
  ["structure",1,"有限生成挠模结构定理","Finitely generated torsion modules", [
    ["挠模<span lang='en' class='gloss'>(torsion module)</span>","Torsion module","设 $R$ 为整环<span lang='en' class='gloss'>(integral domain)</span>。若每个 $m\\in M$ 均有 $0\\ne a\\in R$ 使 $am=0$，称 $R$-模 $M$ 为挠模。","Let $R$ be an integral domain. An $R$-module $M$ is torsion if for every $m\\in M$ there exists $0\\ne a\\in R$ with $am=0$.","","definition"],
    ["$p$-挠模<span lang='en' class='gloss'>($p$-torsion module)</span>","$p$-torsion module","固定素元<span lang='en' class='gloss'>(prime element)</span> $p$。若每个 $m\\in M$ 都有整数 $k\\ge1$ 使 $p^km=0$，称 $M$ 为 $p$-挠模。","Fix a prime $p\\in R$. An $R$-module $M$ is $p$-torsion if for every $m\\in M$ there exists an integer $k\\ge1$ with $p^km=0$.","","definition"],
    ["有限生成挠模的分解","Decomposition of a finitely generated torsion module","设 $R$ 为主理想整环<span lang='en' class='gloss'>(principal ideal domain, PID)</span>。有限生成挠模 $M$ 有如下有限直和分解。各 $p$ 两两不相伴，各素元幂的重数唯一。","Every finitely generated torsion module $M$ over a PID admits this finite decomposition, with pairwise nonassociate primes $p$. Each prime power has a unique multiplicity.","\\begin{gathered}M=\\bigoplus_p M_p,\\\\ M_p\\simeq\\bigoplus_i R/(p^{k_{p,i}}),\\qquad k_{p,i}\\ge1.\\end{gathered}","theorem"]
  ]],
  ["torsion",1,"第一步　把有限生成挠模分解成 $p$-挠模","Step 1. Split a torsion module by prime", [
    ["按素元分解<span lang='en' class='gloss'>(primary decomposition)</span>","Primary decomposition","设 $R$ 为主理想整环。每个有限生成挠模 $M$ 都是有限个 $p$-挠模 $M_p$ 的直和，各 $p$ 两两不相伴。","Every finitely generated torsion module $M$ over a PID $R$ is a finite direct sum of finitely generated $p$-torsion modules for pairwise nonassociate primes $p$.","M=\\bigoplus_p M_p,\\qquad p^{e_p}M_p=0\\quad(e_p\\ge1).","lemma"],
    ["共同消去元<span lang='en' class='gloss'>(common annihilator)</span>","A common annihilator","对一组有限生成元 $m_i$，取 $a_i\\ne0$ 使 $a_im_i=0$。将乘积分解，$\\varepsilon$ 为单位。","For a finite generating set $m_i$, choose $a_i\\ne0$ with $a_im_i=0$. Factor the product with unit $\\varepsilon$.","a=\\prod_i a_i=\\varepsilon\\prod_{p\\mid a} p^{e_p},\\qquad aM=0.","proof"],
    ["互素分解","Coprime factors","若 $bcM=0$ 且 $ub+vc=1$，则 $M=\\ker b\\oplus\\ker c$。下式给出分解，交中的元素使两项都为零。对互素的素元幂反复应用，得 $M_p=\\ker p^{e_p}$。各项为投影像，故有限生成。","If $bcM=0$ and $ub+vc=1$, the sum below is direct since both terms vanish on the intersection. Repeat to get $M_p=\\ker p^{e_p}$. Each is a projection image, hence finitely generated.","m=\\underbrace{vcm}_{\\in\\ker b}+\\underbrace{ubm}_{\\in\\ker c}.","proof"]
  ]],
  ["primary",1,"第二步　把 $p$-挠模分解成循环模","Step 2. Split a $p$-torsion module into cyclic modules", [
    ["循环分解","Cyclic decomposition","令 $M$ 为有限生成的 $p$-挠模。则 $M$ 是有限个循环模<span lang='en' class='gloss'>(cyclic module)</span>的直和。","Let $M$ be a finitely generated $p$-torsion module. Then $M$ is a finite direct sum of cyclic modules.","M\\simeq\\bigoplus_{i=1}^t R/(p^{k_i}),\\qquad k_i\\ge1.","lemma"],
    ["提升生成元","Lift generators","由有限生成，取 $e\\ge1$ 使 $p^eM=0$，对 $e$ 归纳。$e=1$ 时取 $R/(p)$-基。否则 $pM=\\bigoplus_i Ry_i$，其中 $\\operatorname{Ann}(y_i)=(p^{s_i})$，$s_i\\ge1$。取 $px_i=y_i$。若 $\\sum a_ix_i=0$，乘 $p$ 得各 $a_i=pb_i$。代回得 $\\sum b_iy_i=0$，故 $p^{s_i+1}\\mid a_i$。反之 $p^{s_i+1}x_i=0$。","Choose $e\\ge1$ with $p^eM=0$ by finite generation. Induct on $e$. For $e=1$ take an $R/(p)$-basis. Otherwise write $pM=\\bigoplus_i Ry_i$ with $\\operatorname{Ann}(y_i)=(p^{s_i})$, $s_i\\ge1$. Lift $px_i=y_i$. If $\\sum a_ix_i=0$, multiplying by $p$ gives $p^{s_i}\\mid a_i$. Write $a_i=pb_i$. Then $\\sum b_iy_i=0$, so $p^{s_i}\\mid b_i$. Conversely $p^{s_i+1}x_i=0$.","C:=\\sum_i Rx_i\\simeq\\bigoplus_i R/(p^{s_i+1}).","proof"],
    ["补足直和","Take a complement","令 $K=\\ker(p:M\\to M)$。由 $pC=pM$ 得 $M=C+K$。在 $K$ 中取 $C\\cap K$ 的 $R/(p)$-线性补空间 $W$。因 $W\\simeq M/C$ 有限生成，故","Put $K=\\ker(p:M\\to M)$. Since $pC=pM$, we have $M=C+K$. In the $R/(p)$-space $K$, take a complement $W$ to $C\\cap K$. Now $W\\simeq M/C$ is finitely generated.","M=C\\oplus W\\simeq C\\oplus (R/(p))^s.","proof"]
  ]],
  ["localization",1,"在 $(p)$ 处局部化","Localization at $(p)$", [
    ["局部化<span lang='en' class='gloss'>(localization)</span>","Localization and the $p$-torsion part","设 $R$ 为主理想整环，$M=\\bigoplus_q M_q$ 为有限生成挠模的主分解。固定素元 $p$，记 $S=R\\setminus(p)$。自然映射 $M\\to M_{(p)}$ 是到 $M_p$ 的投影。","Let $M=\\bigoplus_q M_q$ be the primary decomposition of a finitely generated torsion module over a PID $R$. Fix a prime $p$ and put $S=R\\setminus(p)$. The map $M\\to M_{(p)}$ projects onto $M_p$.","M_{(p)}=S^{-1}M\\simeq M_p\\simeq\\bigoplus_i R_{(p)}/(p^{k_{p,i}}).","corollary"],
    ["其余分量消失","Other summands vanish","若 $q\\not\\sim p$，取 $a\\ge1$ 使 $q^aM_q=0$。因 $q^a\\in S$，对 $m\\in M_q$、$s\\in S$ 有 $\\frac{m}{s}=\\frac{q^am}{q^as}=0$。局部化与直和可交换，且除了 $M_p$ 之外各项局部化后均为零，故","For $q\\not\\sim p$, choose $a\\ge1$ with $q^aM_q=0$. As $q^a\\in S$, we have $\\frac{m}{s}=\\frac{q^am}{q^as}=0$ for $m\\in M_q$ and $s\\in S$. Localization commutes with direct sums, and all summands except the $p$-part vanish.","M_{(p)}\\simeq\\bigoplus_q (M_q)_{(p)}\\simeq (M_p)_{(p)}.","proof"],
    ["$p$-挠部分保持不变","The $p$-torsion part is unchanged","取 $e\\ge1$ 使 $p^eM_p=0$。对 $s\\in S$，因 $s$ 与 $p^e$ 互素，取 $us+vp^e=1$。于是对 $m\\in M_p$ 有 $usm=m$。若 $m/1=0$，则某个 $s\\in S$ 使 $sm=0$，故 $m=usm=0$。这证明 $M_p\\to(M_p)_{(p)}$ 为单射。又 $m/s=(um)/1$，故也是满射。由此得到","Choose $e\\ge1$ with $p^eM_p=0$. For $s\\in S$, coprimality gives $us+vp^e=1$, so $usm=m$ for $m\\in M_p$. If $m/1=0$, then $sm=0$ for some $s\\in S$, hence $m=usm=0$. Thus $M_p\\to(M_p)_{(p)}$ is injective. Also $m/s=(um)/1$, which proves surjectivity. We obtain","M\\longrightarrow M_{(p)}\\simeq M_p,\\qquad \\sum_q m_q\\longmapsto m_p.","proof"]
  ]],
  ["operator",2,"矩阵对应的挠模","The torsion module of a matrix", [
    ["算子模","The operator module","设 $k=\\mathbb C$，$A\\in M_n(k)$。按下式定义 $k[x]$ 在 $V=k^n$ 上的作用，则 $V_A$ 是有限生成挠模。","Let $k=\\mathbb C$ and $A\\in M_n(k)$. This action makes $V=k^n$ a finitely generated torsion $k[x]$-module $V_A$.","x\\cdot v=Av,\\qquad f\\cdot v=f(A)v.","lemma"],
    ["有限生成","Finite generation","代入 $A$ 保持加法、乘法和单位元。常数作用为数乘，故 $V$ 的一组基生成 $V_A$。","Evaluation at $A$ is a unital ring map. Constants act by scalars, so a basis of $V$ generates $V_A$.","","proof"],
    ["挠性","Torsion","对任意 $v$，$n+1$ 个向量 $v,Av,\\ldots,A^nv$ 线性相关。取一组非平凡关系，得","For each $v$ the $n+1$ vectors $v,Av,\\ldots,A^nv$ are dependent. Take a nontrivial relation.","0=\\sum_{i=0}^n a_iA^iv=f(A)v,\\qquad 0\\ne f=\\sum_{i=0}^n a_ix^i.","proof"]
  ]],
  ["split",2,"矩阵相似与模分解","Similarity and decomposition", [
    ["相似即同构","Similarity and isomorphism","设 $A,B\\in M_n(k)$，$k=\\mathbb C$。","Let $A,B\\in M_n(k)$ with $k=\\mathbb C$.","V_A\\simeq_{k[x]} V_B\\iff A\\sim B.","lemma"],
    ["只须检验 $x$ 的作用","Check the action of $x$","模同构 $S$ 保持数乘，故 $S\\in\\mathrm{GL}_n(k)$。反之，由 $SA=BS$ 得 $Sf(A)=f(B)S$。","A module isomorphism $S$ respects scalars, so $S\\in\\mathrm{GL}_n(k)$. Conversely, $SA=BS$ gives $Sf(A)=f(B)S$.","S(x\\cdot_A v)=x\\cdot_B S(v)\\iff SA=BS.","proof"],
    ["初等因子分解<span lang='en' class='gloss'>(elementary divisor decomposition)</span>","Elementary divisors","$k[x]$ 为主理想整环，首一不可约多项式均为一次。由挠模结构定理，","The PID $k[x]$ has only linear monic irreducibles. Apply the torsion structure theorem to $V_A$.","V_A\\simeq\\bigoplus_i k[x]/((x-\\lambda_i)^{r_i}).","calculation"]
  ]],
  ["eigenspace",2,"局部化与广义特征子空间","Localization and generalized eigenspaces", [
    ["广义特征子空间<span lang='en' class='gloss'>(generalized eigenspace)</span>","Generalized eigenspace","设 $A\\in M_n(\\mathbb C)$，$\\lambda\\in\\mathbb C$。在 $(x-\\lambda)$ 处局部化 $V_A$，得到 $\\lambda$ 对应的广义特征子空间 $V_\\lambda$。","Let $A\\in M_n(\\mathbb C)$ and $\\lambda\\in\\mathbb C$. Localizing $V_A$ at $(x-\\lambda)$ gives the generalized eigenspace $V_\\lambda$.","(V_A)_{(x-\\lambda)}\\simeq V_\\lambda=\\ker(A-\\lambda I)^n.","corollary"],
    ["取 $p=x-\\lambda$","Take $p=x-\\lambda$","令 $N=A-\\lambda I$。因 $p^j\\cdot v=N^jv$，向量 $v$ 属于 $p$-挠部分当且仅当存在 $j\\ge1$ 使 $N^jv=0$。由局部化推论，","Put $N=A-\\lambda I$. Since $p^j\\cdot v=N^jv$, the $p$-torsion part consists of vectors killed by some power of $N$. By localization,","\\bigoplus_{\\lambda_i=\\lambda}\\mathbb C[x]/((x-\\lambda)^{r_i})\\simeq V_\\lambda=\\bigcup_{j\\ge1}\\ker N^j.","proof"],
    ["核链稳定","Stabilization of the kernels","记 $K_j=\\ker N^j$。若 $K_j=K_{j+1}$，则取 $N$ 的原像得 $K_{j+1}=K_{j+2}$，以后各项相等。从 $K_0=0$ 起，维数至多严格增加 $n$ 次，故","Write $K_j=\\ker N^j$. If $K_j=K_{j+1}$, taking preimages under $N$ gives $K_{j+1}=K_{j+2}$, and equality persists. Starting at $K_0=0$, the dimension can increase at most $n$ times. Thus","V_\\lambda=\\bigcup_{j\\ge1} K_j=K_n=\\ker(A-\\lambda I)^n.","proof"]
  ]],
  ["block",2,"一个循环模给出一个若当块","One cyclic module gives one Jordan block", [
    ["乘以 $x$","Multiplication by $x$","在 $W$ 上，乘以 $x$ 的矩阵相似于若当块<span lang='en' class='gloss'>(Jordan block)</span> $J_r(\\lambda)$。记 $u=[x-\\lambda]$。","Put $u=[x-\\lambda]$. On this module multiplication by $x$ has Jordan block $J_r(\\lambda)$.","W=k[x]/((x-\\lambda)^r).","lemma"],
    ["取基","Basis","由带余除法，$1,u,\\ldots,u^{r-1}$ 是一组基。倒序排列。","By division, $1,u,\\ldots,u^{r-1}$ form a basis. Reverse it.","e_j=u^{r-j},\\qquad 1\\le j\\le r.","proof"],
    ["第 $j$ 列","Column $j$","置 $e_0=0$。因 $u^r=0$，有 $ue_j=e_{j-1}$，故","Put $e_0=0$. Since $u^r=0$, we have $ue_j=e_{j-1}$.","xe_j=\\lambda e_j+e_{j-1}.","proof"]
  ]],
  ["existence",2,"若当基的构造","Constructing a Jordan basis", [
    ["循环分量给出若当链<span lang='en' class='gloss'>(Jordan chain)</span>","Jordan chains from cyclic summands","若 $V_A$ 有下列循环分解，则 $V$ 有一组由若当链组成的基，第 $i$ 条链的特征值为 $\\lambda_i$，长度为 $r_i$。","Given this cyclic decomposition of $V_A$, there is a basis of Jordan chains. The $i$th chain has eigenvalue $\\lambda_i$ and length $r_i$.","V_A\\simeq\\bigoplus_i W_i,\\qquad W_i=k[x]/((x-\\lambda_i)^{r_i}).","lemma"],
    ["合并各项的基","Combine the bases","取 $k[x]$-模同构 $\\Phi:\\bigoplus_i W_i\\to V_A$，记 $u_i=[x-\\lambda_i]$。各项的基合并后经 $\\Phi$ 映成 $V$ 的基。","Choose a $k[x]$-isomorphism $\\Phi:\\bigoplus_i W_i\\to V_A$ and set $u_i=[x-\\lambda_i]$. The images of the summand bases form a basis of $V$.","v_{i,j}=\\Phi(0,\\ldots,u_i^{r_i-j},\\ldots,0),\\qquad 1\\le j\\le r_i.","proof"],
    ["逐列计算","Compute the columns","因 $\\Phi$ 保持 $x$ 的作用，置 $v_{i,0}=0$，得","Since $\\Phi$ respects $x$, setting $v_{i,0}=0$ gives","Av_{i,j}=\\lambda_i v_{i,j}+v_{i,j-1}.","proof"]
  ]],
  ["jordan-theorem",2,"若当标准型定理","Jordan canonical form", [
    ["若当标准型<span lang='en' class='gloss'>(Jordan normal form)</span>","Jordan normal form","任意复方阵相似于若当块的直和。除块的排列次序外，分解唯一。","Every complex matrix is similar to a direct sum of Jordan blocks, unique up to permutation.","A\\sim\\bigoplus_i J_{r_i}(\\lambda_i).","theorem"],
    ["换基","Change of basis","将上页各链依次排成 $P$ 的列。它们构成一组基，且满足","Use the preceding chains as the columns of $P$. They form a basis and satisfy","AP=P\\left(\\bigoplus_i J_{r_i}(\\lambda_i)\\right).","proof"]
  ]],
  ["basis",2,"求一组若当基","A Jordan basis", [
    ["特征值<span lang='en' class='gloss'>(eigenvalue)</span>","Eigenvalues","展开 $\\det(xI-A)$。","Expand $\\det(xI-A)$.","\\chi_A=(x-1)^2(x-3).","example"],
    ["取一条链","A chain","取 $v=e_1$，$w=(A-I)v=e_1-e_2$。","Take $v=e_1$ and $w=(A-I)v=e_1-e_2$.","Aw=w,\\quad Av=v+w,\\quad Ae_3=3e_3.","calculation"],
    ["换基","Change of basis","令 $P=(w,v,e_3)$。由 $\\det P=1$ 和 $AP=PJ$ 得","Set $P=(w,v,e_3)$. Since $\\det P=1$ and $AP=PJ$,","P^{-1}AP=J_2(1)\\oplus J_1(3).","calculation"]
  ]],
  ["abelian",3,"有限阿贝尔群结构定理","Finite abelian groups", [
    ["有限阿贝尔群<span lang='en' class='gloss'>(finite abelian group)</span>","Finite abelian group","若有限群 $G$ 的运算满足交换律，称 $G$ 为阿贝尔群。","A finite group is abelian if its operation is commutative.","","definition"],
    ["$p$-挠部分<span lang='en' class='gloss'>($p$-primary component)</span>","The $p$-primary component","设 $G$ 为有限阿贝尔群。对素数 $p$，记 $G_p=\\{g\\in G\\mid \\exists\\,k\\ge1,\\ p^kg=0\\}$。","For a finite abelian group $G$ and a prime $p$, let $G_p=\\{g\\in G\\mid \\exists\\,k\\ge1,\\ p^kg=0\\}$.","","definition"],
    ["有限阿贝尔群的分解","Decomposition of a finite abelian group","有限阿贝尔群 $G$ 有如下直和分解。各素数幂阶循环群的重数唯一。","Every finite abelian group $G$ has the following decomposition. Each cyclic group of prime-power order has a unique multiplicity.","\\begin{gathered}G=\\bigoplus_{p\\mid\\, |G|} G_p,\\\\ G_p\\simeq\\bigoplus_j \\mathbb Z/p^{e_{p,j}}\\mathbb Z,\\quad e_{p,j}\\ge1.\\end{gathered}","theorem"]
  ]],
  ["abelian-proof",3,"有限阿贝尔群结构定理的证明","Proof of the structure theorem", [
    ["第一步　按素数分解","Step 1. Split by prime","整数倍使 $G$ 成为有限生成的 $\\mathbb Z$-模。由拉格朗日定理，$|G|G=0$。对这个挠模作主分解，得","Integer multiples make $G$ a finitely generated $\\mathbb Z$-module. By Lagrange’s theorem, $|G|G=0$. Apply primary decomposition to this torsion module.","G=\\bigoplus_{p\\mid\\, |G|}G_p.","proof"],
    ["第二步　把 $G_p$ 分解成循环群","Step 2. Split $G_p$ into cyclic groups","$G_p$ 是有限生成的 $p$-挠模。在主理想整环 $\\mathbb Z$ 上应用循环分解引理，得","Each $G_p$ is a finitely generated $p$-torsion module. Apply the cyclic decomposition lemma over the PID $\\mathbb Z$.","G_p\\simeq\\bigoplus_j\\mathbb Z/p^{e_{p,j}}\\mathbb Z.","proof"],
    ["比较群阶","Compare orders","若 $|G|=\\prod_p p^{a_p}$，在等式 $|G|=\\prod_p |G_p|$ 中比较各素数的指数，得","Write $|G|=\\prod_p p^{a_p}$. Compare prime exponents in $|G|=\\prod_p|G_p|$.","|G_p|=\\prod_j p^{e_{p,j}}=p^{a_p},\\qquad \\sum_j e_{p,j}=a_p.","corollary"]
  ]],
  ["combine",3,"72 阶阿贝尔群的分解","Decomposing an abelian group of order 72", [
    ["按素数分解","Split by prime","设 $G$ 为 $72$ 阶阿贝尔群。由 $72=2^3\\cdot 3^2$ 得","Let $G$ be abelian of order $72$. Since $72=2^3\\cdot 3^2$,","G=G_2\\oplus G_3,\\quad |G_2|=8,\\quad |G_3|=9.","example"],
    ["$2$-挠部分","The $2$-primary part","按 $3$ 的分拆<span lang='en' class='gloss'>(partition)</span>，$G_2$ 同构于下列群之一。","Partition $3$ to obtain the possibilities for $G_2$.","\\mathbb Z/8\\mathbb Z,\\quad \\mathbb Z/4\\mathbb Z\\oplus \\mathbb Z/2\\mathbb Z,\\quad (\\mathbb Z/2\\mathbb Z)^3.","calculation"],
    ["$3$-挠部分","The $3$-primary part","按 $2$ 的分拆，$G_3$ 同构于下列群之一。","Partition $2$ to obtain the possibilities for $G_3$.","\\mathbb Z/9\\mathbb Z,\\qquad (\\mathbb Z/3\\mathbb Z)^2.","calculation"]
  ]],
  ["classification",3,"72 阶阿贝尔群的分类","Abelian groups of order 72", [
    ["六个同构类","Six isomorphism classes","各取一种 $G_2$ 和 $G_3$，作直和。","Choose one of the three groups $G_2$ and one of the two groups $G_3$, then take their direct sum.","3\\times 2=6.","example"],
    ["循环群<span lang='en' class='gloss'>(cyclic group)</span>","The cyclic case","由中国剩余定理，","The Chinese remainder theorem gives","\\mathbb Z/8\\mathbb Z\\oplus \\mathbb Z/9\\mathbb Z\\simeq \\mathbb Z/72\\mathbb Z.","calculation"],
    ["非循环群","A noncyclic case","下列直和中每个元素的阶都整除 $6$。","Every element of this direct sum has order dividing $6$.","6\\big((\\mathbb Z/2\\mathbb Z)^3\\oplus (\\mathbb Z/3\\mathbb Z)^2\\big)=0.","calculation"]
  ]],
  ["abelian-localization",3,"$\\mathbb Z/6\\mathbb Z$ 的局部化","Localizing $\\mathbb Z/6\\mathbb Z$", [
    ["按素数分解","Split by prime","令 $G=\\mathbb Z/6\\mathbb Z$。$\\bar 3$ 的阶为 $2$，$\\bar 2$ 的阶为 $3$，故","Let $G=\\mathbb Z/6\\mathbb Z$. The elements $\\bar 3$ and $\\bar 2$ have orders $2$ and $3$, respectively. Thus","G=\\underbrace{\\langle\\bar 3\\rangle}_{G_2}\\oplus\\underbrace{\\langle\\bar 2\\rangle}_{G_3},\\qquad \\bar 5=\\bar 3+\\bar 2.","example"],
    ["在 $(2)$ 处局部化","Localize at $(2)$","在 $\\mathbb Z_{(2)}$ 中，$3$ 是单位。由 $3\\cdot\\bar 2=0$ 得 $\\bar 2/1=0$，故只剩 $G_2\\simeq \\mathbb Z/2\\mathbb Z$。","In $\\mathbb Z_{(2)}$, the integer $3$ is a unit. Since $3\\cdot\\bar 2=0$, we get $\\bar 2/1=0$. Only $G_2\\simeq \\mathbb Z/2\\mathbb Z$ remains.","G\\longrightarrow G_{(2)}\\simeq G_2,\\quad \\bar 5\\longmapsto \\bar 5/1\\longmapsto \\bar 3.","calculation"],
    ["在 $(3)$ 处局部化","Localize at $(3)$","在 $\\mathbb Z_{(3)}$ 中，$2$ 是单位。由 $2\\cdot\\bar 3=0$ 得 $\\bar 3/1=0$，故只剩 $G_3\\simeq \\mathbb Z/3\\mathbb Z$。","In $\\mathbb Z_{(3)}$, the integer $2$ is a unit. Since $2\\cdot\\bar 3=0$, we get $\\bar 3/1=0$. Only $G_3\\simeq \\mathbb Z/3\\mathbb Z$ remains.","G\\longrightarrow G_{(3)}\\simeq G_3,\\quad \\bar 5\\longmapsto \\bar 5/1\\longmapsto \\bar 2.","calculation"]
  ]],
  ["tail",0,"卷末题辞","Epilogue", []]
];

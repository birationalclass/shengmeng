window.PIDLecture = [
  ["cover",0,"主理想整环上有限生成模的结构及其应用","Finitely generated modules over a PID and applications", []],
  ["structure",1,"有限生成模结构定理","The structure theorem", [
    ["不变因子","Invariant factors","设 $R$ 为主理想整环，$M$ 为有限生成 $R$-模。则有下列分解，其中 $r$ 唯一，非零非单位 $d_i$ 唯一到相伴。","Let $M$ be finitely generated over a PID $R$. The rank $r$ is unique and the nonzero nonunits $d_i$ are unique up to associates.","M\\simeq R^r\\oplus\\bigoplus_{i=1}^t R/(d_i),\\qquad d_1\\mid\\cdots\\mid d_t.","theorem"],
    ["挠模与 $p$-挠模","Torsion and $p$-torsion","若每个 $m\\in M$ 都被某个非零元消去，称 $M$ 为挠模。若固定素元 $p$，每个 $m$ 都被某个 $p$ 的幂消去，称 $M$ 为 $p$-挠模。","A module is torsion if each element is killed by a nonzero scalar. It is $p$-torsion if each element is killed by a power of a fixed prime $p$.","","definition"],
    ["有限生成挠模的分解","Finitely generated torsion modules","若 $M$ 为挠模，则有如下有限直和分解。各 $p$ 两两不相伴，每个素元幂的重数唯一。","If $M$ is torsion, it has the following finite decomposition with unique multiplicities. Take one prime $p$ from each associate class.","\\begin{gathered}M=\\bigoplus_p M_p,\\\\ M_p\\simeq\\bigoplus_i R/(p^{k_{p,i}}),\\qquad k_{p,i}\\ge1.\\end{gathered}","theorem"]
  ]],
  ["torsion",1,"第一步　把有限生成挠模分解成 $p$-挠模","Step 1. Split a torsion module by prime", [
    ["按素元分解","Primary decomposition","设 $R$ 为主理想整环。每个有限生成挠模 $M$ 都是有限个 $p$-挠模 $M_p$ 的直和，各 $p$ 两两不相伴。","Every finitely generated torsion module $M$ over a PID $R$ is a finite direct sum of finitely generated $p$-torsion modules for pairwise nonassociate primes $p$.","M=\\bigoplus_p M_p,\\qquad p^{e_p}M_p=0\\quad(e_p\\ge1).","lemma"],
    ["共同消去元","A common annihilator","对一组有限生成元 $m_i$，取 $a_i\\ne0$ 使 $a_im_i=0$。将乘积分解，$\\varepsilon$ 为单位。","For a finite generating set $m_i$, choose $a_i\\ne0$ with $a_im_i=0$. Factor the product with unit $\\varepsilon$.","a=\\prod_i a_i=\\varepsilon\\prod_{p\\mid a} p^{e_p},\\qquad aM=0.","proof"],
    ["互素分解","Coprime factors","若 $bcM=0$ 且 $ub+vc=1$，则 $M=\\ker b\\oplus\\ker c$。下式给出分解，交中的元素使两项都为零。对互素的素元幂反复应用，得 $M_p=\\ker p^{e_p}$。各项为投影像，故有限生成。","If $bcM=0$ and $ub+vc=1$, the sum below is direct since both terms vanish on the intersection. Repeat to get $M_p=\\ker p^{e_p}$. Each is a projection image, hence finitely generated.","m=\\underbrace{vcm}_{\\in\\ker b}+\\underbrace{ubm}_{\\in\\ker c}.","proof"]
  ]],
  ["primary",1,"第二步　把 $p$-挠模分解成循环模","Step 2. Split a $p$-torsion module into cyclic modules", [
    ["循环分解","Cyclic decomposition","设 $p$ 为主理想整环 $R$ 的素元。每个有限生成 $p$-挠模 $M_p$ 都是有限个循环模的直和。","For a prime $p$ in a PID $R$, every finitely generated $p$-torsion module $M_p$ is a finite direct sum of cyclic modules.","M_p\\simeq\\bigoplus_{i=1}^t R/(p^{k_i}),\\qquad k_i\\ge1.","lemma"],
    ["提升生成元","Lift generators","记 $H=M_p$。由有限生成，取 $e\\ge1$ 使 $p^eH=0$，对 $e$ 归纳。$e=1$ 时取 $R/(p)$-基。否则 $pH=\\bigoplus_i Ry_i$，其中 $\\operatorname{Ann}(y_i)=(p^{s_i})$，$s_i\\ge1$。取 $px_i=y_i$。若 $\\sum a_ix_i=0$，乘 $p$ 得各 $a_i=pb_i$。代回得 $\\sum b_iy_i=0$，故 $p^{s_i+1}\\mid a_i$。反之 $p^{s_i+1}x_i=0$。","Put $H=M_p$. Choose $e\\ge1$ with $p^eH=0$ by finite generation. Induct on $e$. For $e=1$ take an $R/(p)$-basis. Otherwise write $pH=\\bigoplus_i Ry_i$ with $\\operatorname{Ann}(y_i)=(p^{s_i})$, $s_i\\ge1$. Lift $px_i=y_i$. If $\\sum a_ix_i=0$, multiplying by $p$ gives $p^{s_i}\\mid a_i$. Write $a_i=pb_i$. Then $\\sum b_iy_i=0$, so $p^{s_i}\\mid b_i$. Conversely $p^{s_i+1}x_i=0$.","C:=\\sum_i Rx_i\\simeq\\bigoplus_i R/(p^{s_i+1}).","proof"],
    ["补足直和","Take a complement","令 $K=\\ker(p:H\\to H)$。由 $pC=pH$ 得 $H=C+K$。在 $K$ 中取 $C\\cap K$ 的 $R/(p)$-线性补空间 $W$。因 $W\\simeq H/C$ 有限生成，故","Put $K=\\ker(p:H\\to H)$. Since $pC=pH$, we have $H=C+K$. In the $R/(p)$-space $K$, take a complement $W$ to $C\\cap K$. Now $W\\simeq H/C$ is finitely generated.","H=C\\oplus W\\simeq C\\oplus (R/(p))^s.","proof"]
  ]],
  ["unique",1,"初等因子的唯一性","Uniqueness of elementary divisors", [
    ["素元幂的重数","Multiplicities of prime powers","设 $M$ 为有限生成挠模。固定素元 $p$，则 $R/(p^j)$ 在分解中的重数 $m_j$ 由 $M$ 唯一确定。","Let $M$ be a finitely generated torsion module. For each prime $p$, the multiplicity $m_j$ of $R/(p^j)$ is determined by $M$.","\\begin{gathered}b_j=\\dim_{R/(p)}(p^{j-1}M/p^jM),\\\\ m_j=b_j-b_{j+1}\\quad(j\\ge1).\\end{gathered}","lemma"],
    ["逐项取商","One summand","在 $R/(q^e)$ 上，若 $q$ 与 $p$ 不相伴，则 $p$ 可逆。若 $q=p$，$j>e$ 时该层为零，$j\\le e$ 时","On $R/(q^e)$, $p$ is a unit if $q$ is not associated to $p$. For $q=p$ the layer vanishes if $j>e$. For $j\\le e$ we have","(p^{j-1})/(p^j)\\simeq R/(p),\\quad [p^{j-1}a]\\mapsto [a].","proof"],
    ["相邻两层作差","Subtract adjacent counts","直和逐项取商，故 $b_j$ 恰为指数至少为 $j$ 的 $p$-幂项数。于是","Taking the quotient summand by summand, $b_j$ counts the $p$-powers with exponent at least $j$. Thus","b_j=\\sum_{k\\ge j}m_k,\\qquad m_j=b_j-b_{j+1}.","proof"]
  ]],
  ["unique-factors",1,"由初等因子得到不变因子","From elementary divisors to invariant factors", [
    ["中国剩余定理","Chinese remainder theorem","各素元的正指数按升序排列，左端补零至等长。令 $d_i=\\prod_p p^{e_{p,i}}$，则 $d_i\\mid d_{i+1}$。同列各项两两互素。","Sort each row of exponents and pad with zeros on the left. Set $d_i=\\prod_p p^{e_{p,i}}$. Then $d_i\\mid d_{i+1}$ and the powers in each column are coprime.","\\bigoplus_p R/(p^{e_{p,i}})\\simeq R/(d_i).","proof"],
    ["唯一性","Uniqueness","若 $M=0$，取空列。否则 $d_1$ 的任一素因子整除所有项，故列数等于最长行的长度。每行非降，补零方式唯一。","For $M=0$ take no columns. Otherwise a prime dividing $d_1$ divides every term, so the longest row fixes the number of columns. The order fixes the padding.","","proof"],
    ["整数模","Over the integers","$2$ 的指数为 $1,3$，$3$ 的指数补成 $0,2$。","The rows of exponents for $2$ and $3$ are $(1,3)$ and $(0,2)$.","\\mathbb Z/2\\oplus\\mathbb Z/8\\oplus\\mathbb Z/9\\simeq\\mathbb Z/2\\oplus\\mathbb Z/72.","example"]
  ]],
  ["operator",2,"矩阵对应的挠模","The torsion module of a matrix", [
    ["算子模","The operator module","设 $k=\\mathbb C$，$A\\in M_n(k)$。按下式定义 $k[x]$ 在 $V=k^n$ 上的作用，则 $V_A$ 是有限生成挠模。","Let $k=\\mathbb C$ and $A\\in M_n(k)$. This action makes $V=k^n$ a finitely generated torsion $k[x]$-module $V_A$.","x\\cdot v=Av,\\qquad f\\cdot v=f(A)v.","lemma"],
    ["有限生成","Finite generation","代入 $A$ 保持加法、乘法和单位元。常数作用为数乘，故 $V$ 的一组基生成 $V_A$。","Evaluation at $A$ is a unital ring map. Constants act by scalars, so a basis of $V$ generates $V_A$.","","proof"],
    ["挠性","Torsion","对任意 $v$，$n+1$ 个向量 $v,Av,\\ldots,A^nv$ 线性相关。取一组非平凡关系，得","For each $v$ the $n+1$ vectors $v,Av,\\ldots,A^nv$ are dependent. Take a nontrivial relation.","0=\\sum_{i=0}^n a_iA^iv=f(A)v,\\qquad 0\\ne f=\\sum_{i=0}^n a_ix^i.","proof"]
  ]],
  ["split",2,"矩阵相似与模分解","Similarity and decomposition", [
    ["相似即同构","Similarity and isomorphism","设 $A,B\\in M_n(k)$，$k=\\mathbb C$。","Let $A,B\\in M_n(k)$ with $k=\\mathbb C$.","V_A\\simeq_{k[x]} V_B\\iff A\\sim B.","lemma"],
    ["只须检验 $x$ 的作用","Check the action of $x$","模同构 $S$ 保持数乘，故 $S\\in\\mathrm{GL}_n(k)$。反之，由 $SA=BS$ 得 $Sf(A)=f(B)S$。","A module isomorphism $S$ respects scalars, so $S\\in\\mathrm{GL}_n(k)$. Conversely, $SA=BS$ gives $Sf(A)=f(B)S$.","S(x\\cdot_A v)=x\\cdot_B S(v)\\iff SA=BS.","proof"],
    ["初等因子分解","Elementary divisors","$k[x]$ 为主理想整环，首一不可约多项式均为一次。由挠模结构定理，","The PID $k[x]$ has only linear monic irreducibles. Apply the torsion structure theorem to $V_A$.","V_A\\simeq\\bigoplus_i k[x]/((x-\\lambda_i)^{r_i}).","calculation"]
  ]],
  ["block",2,"一个循环模给出一个若当块","One cyclic module gives one Jordan block", [
    ["乘以 $x$","Multiplication by $x$","在 $W$ 上，乘以 $x$ 的矩阵相似于 $J_r(\\lambda)$。记 $u=[x-\\lambda]$。","Put $u=[x-\\lambda]$. On this module multiplication by $x$ has Jordan block $J_r(\\lambda)$.","W=k[x]/((x-\\lambda)^r).","lemma"],
    ["取基","Basis","由带余除法，$1,u,\\ldots,u^{r-1}$ 是一组基。倒序排列。","By division, $1,u,\\ldots,u^{r-1}$ form a basis. Reverse it.","e_j=u^{r-j},\\qquad 1\\le j\\le r.","proof"],
    ["第 $j$ 列","Column $j$","置 $e_0=0$。因 $u^r=0$，有 $ue_j=e_{j-1}$，故","Put $e_0=0$. Since $u^r=0$, we have $ue_j=e_{j-1}$.","xe_j=\\lambda e_j+e_{j-1}.","proof"]
  ]],
  ["existence",2,"若当基的构造","Constructing a Jordan basis", [
    ["循环分量给出若当链","Jordan chains from cyclic summands","若 $V_A$ 有下列循环分解，则 $V$ 有一组由若当链组成的基，第 $i$ 条链的特征值为 $\\lambda_i$，长度为 $r_i$。","Given this cyclic decomposition of $V_A$, there is a basis of Jordan chains. The $i$th chain has eigenvalue $\\lambda_i$ and length $r_i$.","V_A\\simeq\\bigoplus_i W_i,\\qquad W_i=k[x]/((x-\\lambda_i)^{r_i}).","lemma"],
    ["合并各项的基","Combine the bases","取 $k[x]$-模同构 $\\Phi:\\bigoplus_i W_i\\to V_A$，记 $u_i=[x-\\lambda_i]$。各项的基合并后经 $\\Phi$ 映成 $V$ 的基。","Choose a $k[x]$-isomorphism $\\Phi:\\bigoplus_i W_i\\to V_A$ and set $u_i=[x-\\lambda_i]$. The images of the summand bases form a basis of $V$.","v_{i,j}=\\Phi(0,\\ldots,u_i^{r_i-j},\\ldots,0),\\qquad 1\\le j\\le r_i.","proof"],
    ["逐列计算","Compute the columns","因 $\\Phi$ 保持 $x$ 的作用，置 $v_{i,0}=0$，得","Since $\\Phi$ respects $x$, setting $v_{i,0}=0$ gives","Av_{i,j}=\\lambda_i v_{i,j}+v_{i,j-1}.","proof"]
  ]],
  ["jordan-theorem",2,"若当标准型定理","Jordan canonical form", [
    ["存在性与唯一性","Existence and uniqueness","任意复方阵相似于若当块的直和。除块的排列次序外，分解唯一。","Every complex matrix is similar to a direct sum of Jordan blocks, unique up to permutation.","A\\sim\\bigoplus_i J_{r_i}(\\lambda_i).","theorem"],
    ["存在性","Existence","将上页各链依次排成 $P$ 的列。它们构成一组基，且满足","Use the preceding chains as the columns of $P$. They form a basis and satisfy","AP=P\\left(\\bigoplus_i J_{r_i}(\\lambda_i)\\right).","proof"],
    ["唯一性","Uniqueness","设 $J=J_r(\\lambda)$。因 $(J-\\lambda I)^j e_r=e_{r-j}$（$0\\le j<r$），再乘一次为零，故下列映射为同构。由初等因子的唯一性，各块重数唯一。","For $J=J_r(\\lambda)$, $(J-\\lambda I)^je_r=e_{r-j}$ for $0\\le j<r$, and the next power kills $e_r$. The elementary divisors therefore determine all block multiplicities.","k[x]/((x-\\lambda)^r)\\xrightarrow{\\sim}V_J,\\qquad [f]\\longmapsto f(J)e_r.","proof"]
  ]],
  ["uniqueness",2,"由核维数求若当块的重数","Block multiplicities from nullities", [
    ["核维数","Nullities","固定 $\\lambda$，令 $N=A-\\lambda I$，$h_j=\\dim\\ker N^j$，$h_0=0$。设 $\\lambda$ 对应的块长为 $r_1,\\ldots,r_s$。","Fix $\\lambda$. Write $N=A-\\lambda I$, $h_j=\\dim\\ker N^j$ and $h_0=0$. Let $r_i$ be the block sizes at $\\lambda$.","h_j=\\sum_{i=1}^s\\min(j,r_i).","lemma"],
    ["逐块计算","On each block","在 $J_r(\\lambda)$ 上，$\\ker N^j$ 由前 $\\min(j,r)$ 个基向量张成。其余块上 $N$ 可逆。直和取核，维数相加。","On $J_r(\\lambda)$ the first $\\min(j,r)$ basis vectors span the kernel. On other blocks $N$ is invertible. Nullities add.","","proof"],
    ["两次作差","Two differences","$h_j-h_{j-1}$ 是长度至少为 $j$ 的块数。故恰长 $j$ 的块数为","The difference $h_j-h_{j-1}$ counts blocks of length at least $j$. The number of blocks of length exactly $j$ is","m_j=2h_j-h_{j-1}-h_{j+1}\\qquad(j\\ge1).","proof"]
  ]],
  ["basis",2,"求一组若当基","A Jordan basis", [
    ["特征值","Eigenvalues","展开 $\\det(xI-A)$。","Expand $\\det(xI-A)$.","\\chi_A=(x-1)^2(x-3).","example"],
    ["取一条链","A chain","取 $v=e_1$，$w=(A-I)v=e_1-e_2$。","Take $v=e_1$ and $w=(A-I)v=e_1-e_2$.","Aw=w,\\quad Av=v+w,\\quad Ae_3=3e_3.","calculation"],
    ["换基","Change of basis","令 $P=(w,v,e_3)$。由 $\\det P=1$ 和 $AP=PJ$ 得","Set $P=(w,v,e_3)$. Since $\\det P=1$ and $AP=PJ$,","P^{-1}AP=J_2(1)\\oplus J_1(3).","calculation"]
  ]],
  ["abelian",3,"有限阿贝尔群结构定理","Finite abelian groups", [
    ["不变因子","Invariant factors","设 $G$ 为有限阿贝尔群，$C_d=\\mathbb Z/d\\mathbb Z$。下列分解中的正整数 $d_i$ 唯一。","Let $G$ be finite abelian and $C_d=\\mathbb Z/d\\mathbb Z$. The integers $d_i$ below are unique.","G\\simeq\\bigoplus_{i=1}^t C_{d_i},\\qquad 1<d_1\\mid\\cdots\\mid d_t.","theorem"],
    ["整数模","As a module","整数倍使 $G$ 成为有限生成 $\\mathbb Z$-模。由拉格朗日定理，$G$ 是挠模。","Integer multiples make $G$ a finitely generated $\\mathbb Z$-module. Lagrange’s theorem gives torsion.","\\lvert G\\rvert\\cdot G=0.","proof"],
    ["应用结构定理","Apply the structure theorem","$\\mathbb Z$ 是主理想整环，取不变因子的正代表即可。群同构自动保持整数倍，故唯一性也成立。","Apply the PID theorem over $\\mathbb Z$ and take positive representatives. Group isomorphisms preserve integer multiples, so uniqueness follows.","","proof"]
  ]],
  ["p-groups",3,"按素数分类","Classification by prime", [
    ["初等因子","Elementary divisors","若 $\\lvert G\\rvert=\\prod_p p^{a_p}$，则对每个 $a_p$ 各取一个分拆，恰得一个同构类。","For $\\lvert G\\rvert=\\prod_p p^{a_p}$, a choice of a partition of each $a_p$ determines one isomorphism class.","G\\simeq\\bigoplus_{p\\mid\\lvert G\\rvert}\\bigoplus_j C_{p^{e_{p,j}}},\\qquad \\sum_j e_{p,j}=a_p.","theorem"],
    ["存在性","Existence","对 $G$ 作初等因子分解。比较两边群阶中 $p$ 的指数，得到 $a_p$ 的分拆。","Decompose $G$ into elementary divisors. Comparing powers of $p$ in the group orders gives a partition of $a_p$.","","proof"],
    ["唯一性","Uniqueness","反过来，按分拆取直和即得所求的群。初等因子唯一，故不同分拆给出不同的同构类。","Conversely form the indicated direct sum. Uniqueness of elementary divisors separates distinct choices of partitions.","","proof"]
  ]],
  ["combine",3,"合并互素的循环分量","Combining coprime summands", [
    ["分拆","Partitions","将各行指数按升序排列，在较短行左端补零。","Sort each row of exponents and pad the shorter row on the left with zeros.","72=2^3\\cdot3^2.","example"],
    ["逐列相乘","Combine each column","由中国剩余定理，","By the Chinese remainder theorem,","C_{2^a}\\oplus C_{3^b}\\simeq C_{2^a3^b}.","calculation"],
    ["不变因子","Invariant factors","各行指数非降，故 $d_i\\mid d_{i+1}$。","The exponents are nondecreasing, so $d_i\\mid d_{i+1}$.","d_i=2^{a_i}3^{b_i}.","calculation"]
  ]],
  ["classification",3,"72 阶阿贝尔群的分类","Abelian groups of order 72", [
    ["同构类数","Number of classes","$3$ 有三种分拆，$2$ 有两种分拆。","There are three partitions of $3$ and two of $2$.","3\\times 2=6.","example"],
    ["最大元素阶","Maximum order","各 $d_i$ 均整除 $d_t$，且 $C_{d_t}$ 的生成元有阶 $d_t$。","Every $d_i$ divides $d_t$, and a generator of $C_{d_t}$ has order $d_t$.","\\max_{g\\in G}\\operatorname{ord}(g)=d_t.","proof"],
    ["逐行读表","Read by rows","六个最大阶互异，故六群两两不同构。","The six maximum orders differ, so the groups are pairwise nonisomorphic.","72,\\ 24,\\ 36,\\ 12,\\ 18,\\ 6.","calculation"]
  ]],
  ["tail",0,"卷末题辞","Epilogue", []],
  ["manual",0,"代数学总纲","Algebra I · A compendium", []]
];

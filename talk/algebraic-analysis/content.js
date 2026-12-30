/* K has characteristic zero until the extension to real coefficients. */
window.makeTalk = en => {
 const L=(a,b)=>en?b:a;
 const chapters=L(['微分模','积分配对','多项式 Stokes 公式','延拓与剖分'],['Differentials','Integration','Polynomial Stokes','Extension & meshes']);
 const pages=[{id:'start',ch:0,title:L('代数学视角下的数学分析','Mathematical Analysis through Algebra')}];
 const kinds={def:['定义','Definition'],prop:['命题','Proposition'],thm:['定理','Theorem'],lemma:['引理','Lemma'],ex:['例','Example']};
 function page(id,ch,kind,zh,eng,eq,options=[],opt=0){
   const [title,lead,end,more]=L(zh,eng);
   const num=ch+'.'+(1+pages.filter(o=>o.ch===ch).length);
   pages.push({id,ch,kind:L(...kinds[kind]),num,title,lead,eq,end,more,options,opt});
 }
 page('module',1,'def',[
  '多项式环的微分模',
  '设 $K$ 为特征零的域，$R=K[x,y]$。令 $\\Omega^1_{R/K}$ 为以 $dx,dy$ 为基的自由 $R$-模。',
  '$d$ 是 $K$-线性导子，满足 $d(fg)=f\\,dg+g\\,df$。选一个多项式，分别读出两个基向量的系数。',
  '给定 $R$-模 $N$ 和 $K$-导子 $D:R\\to N$。由 Leibniz 法则，对每个单项式有$$D(x^ay^b)=a x^{a-1}y^bD(x)+b x^ay^{b-1}D(y).$$指数为零时略去相应项。线性延拓给出 $D(f)=f_xD(x)+f_yD(y)$。|令 $\\varphi(dx)=D(x)$，$\\varphi(dy)=D(y)$。自由性给出唯一的 $R$-线性映射 $\\varphi:\\Omega^1_{R/K}\\to N$，使 $D=\\varphi\\circ d$。这就是 Kähler 微分模的泛性质。'
 ],[
  'Differentials of a polynomial ring',
  'Let $K$ be a field of characteristic zero and $R=K[x,y]$. The module $\\Omega^1_{R/K}$ is free over $R$ on $dx,dy$.',
  'The $K$-linear derivation $d$ satisfies $d(fg)=f\\,dg+g\\,df$. Select a polynomial to see both coefficients.',
  'For an $R$-module $N$ and a $K$-derivation $D:R\\to N$, the product rule gives$$D(x^ay^b)=a x^{a-1}y^bD(x)+b x^ay^{b-1}D(y).$$Omit terms with zero coefficient. By linearity $D(f)=f_xD(x)+f_yD(y)$.|Sending $dx,dy$ to $D(x),D(y)$ determines a unique $R$-linear map $\\varphi:\\Omega^1_{R/K}\\to N$ with $D=\\varphi\\circ d$. This is the universal property of Kähler differentials.'
 ],['\\Omega^1_{R/K}=R\\,dx\\oplus R\\,dy,','df=f_x\\,dx+f_y\\,dy.'],['$x^2y$','$xy^2$','$x+y$']);
 page('wedge',1,'def',[
  '外幂与外微分',
  '记 $\\Omega^0=R$，$\\Omega^1=\\Omega^1_{R/K}$，取 $\\Omega^2=\\bigwedge_R^2\\Omega^1$。对 $\\omega=P\\,dx+Q\\,dy$，规定',
  '由 $dy\\wedge dx=-dx\\wedge dy$ 得到负号。交换图中两向量，行列式从 $5$ 变为 $-5$。',
  '外积是交替的，故 $dx\\wedge dx=dy\\wedge dy=0$。于是$$d\\omega=dP\\wedge dx+dQ\\wedge dy$$$$=(-P_y+Q_x)\\,dx\\wedge dy.$$多项式的形式偏导可交换，所以 $d(df)=(f_{yx}-f_{xy})dx\\wedge dy=0$。|由此得到 $K$-向量空间的复形$$R\\xrightarrow{d}\\Omega^1\\xrightarrow{d}\\Omega^2.$$外微分一般不是 $R$-线性的，例如 $d(x\\,dy)=dx\\wedge dy$，而 $x\\,d(dy)=0$。'
 ],[
  'Exterior powers and orientation',
  'Write $\\Omega^0=R$, $\\Omega^1=\\Omega^1_{R/K}$ and $\\Omega^2=\\bigwedge_R^2\\Omega^1$. For $\\omega=P\\,dx+Q\\,dy$, set',
  'The minus sign comes from $dy\\wedge dx=-dx\\wedge dy$. Exchanging the vectors changes the determinant from $5$ to $-5$.',
  'Alternation gives $dx\\wedge dx=dy\\wedge dy=0$. Thus$$d\\omega=dP\\wedge dx+dQ\\wedge dy$$$$=(-P_y+Q_x)\\,dx\\wedge dy.$$Formal partial derivatives commute, so $d(df)=0$. This is a complex of $K$-vector spaces$$R\\xrightarrow{d}\\Omega^1\\xrightarrow{d}\\Omega^2.$$The exterior derivative need not be $R$-linear. Indeed $d(x\\,dy)=dx\\wedge dy$ but $x\\,d(dy)=0$.'
 ],['\\Omega^2=R\\,(dx\\wedge dy),','d\\omega=(Q_x-P_y)\\,dx\\wedge dy.'],['$(u,v)$','$(v,u)$']);
 page('boundary',1,'def',[
  '定向三角形与链模',
  '记顶点为 $A=(0,0)$、$B=(1,0)$、$C=(0,1)$。各边固定一个方向。以顶点、边和面为基分别生成自由 $K$-模 $C_0,C_1,C_2$。',
  '反向边满足 $[BA]=-[AB]$。三个端点差相加等于零，故 $\\partial^2=0$。',
  '这里只取标准单形及其各面的形式符号。对任意特征零域 $K$，无须在 $K$ 上规定大小关系。|取 $\\Delta=[ABC]$，并固定三个边的方向。$$C_2=K\\Delta,\\quad C_1=K[AB]\\oplus K[BC]\\oplus K[CA],$$$$C_0=K[A]\\oplus K[B]\\oplus K[C].$$这里 $K[AB]$ 表示基向量 $[AB]$ 张成的直线。边界算子按 $K$-线性延拓。$$\\partial^2\\Delta=([B]-[A])+([C]-[B])+([A]-[C])=0.$$'
 ],[
  'Oriented simplices and chains',
  'Label the vertices $A=(0,0)$, $B=(1,0)$, $C=(0,1)$. Vertices, oriented edges and the face freely generate $C_0,C_1,C_2$ over $K$.',
  'Reversing an edge changes its sign. The three endpoint differences add to zero, so $\\partial^2=0$.',
  'Here $A$ labels a vertex. The simplex and its faces are formal generators. No ordering on $K$ is needed. For $\\Delta=[ABC]$ choose the cyclic edge orientations.$$C_2=K\\Delta,\\quad C_1=K[AB]\\oplus K[BC]\\oplus K[CA],$$$$C_0=K[A]\\oplus K[B]\\oplus K[C].$$Each summand is the line spanned by the indicated face. Extend the boundary operator by $K$-linearity.$$\\partial^2\\Delta=([B]-[A])+([C]-[B])+([A]-[C])=0.$$'
 ],['\\partial[AB]=[B]-[A],','\\partial\\Delta=[AB]+[BC]+[CA].'],L(['边界','端点'],['Edges','Endpoints']));
 page('moments',2,'def',[
  '单项式基上的积分',
  '在标准线段和标准三角形上，分别规定 $K$-线性泛函 $J_1$ 和 $J_2$ 在单项式基上的值。取 $a,b\\ge0$。',
  '按 $K$-线性延拓到所有多项式。特征为零，分母在 $K$ 中可逆。点击表格可检验每个基元素的值。',
  '标准点上令 $J_0(c)=c$。线段上的泛函为 $J_1:K[t]\\to K$，面上的泛函为 $J_2:K[x,y]\\to K$。这是自由 $K$-模的基上赋值，因而存在且唯一。|例如$$J_2(2x+3xy)=2\\cdot\\frac16+3\\cdot\\frac1{24}=\\frac{11}{24}.$$这里的线性只对 $K$ 中的标量成立。到这一步只用了域运算和有限和。'
 ],[
  'Integration on a monomial basis',
  'Define the $K$-linear functionals $J_1$ on the unit edge and $J_2$ on the standard triangle by their values on monomials, for $a,b\\ge0$.',
  'Extend by $K$-linearity. All denominators are invertible in characteristic zero. Choose an entry in the table.',
  'On a point set $J_0(c)=c$. The monomials form bases of $K[t]$ and $K[x,y]$ as $K$-modules. Prescribing their images determines unique linear maps $J_1$ and $J_2$ into $K$.|For instance,$$J_2(2x+3xy)=2\\cdot\\frac16+3\\cdot\\frac1{24}=\\frac{11}{24}.$$This definition uses only finite sums and field operations.'
 ],['J_1(t^a)=\\frac1{a+1},','J_2(x^a y^b)=\\frac{a!\\,b!}{(a+b+2)!}.'],[],5);
 page('pairing',2,'def',[
  '链与多项式微分形式的配对',
  '令 $\\sigma$ 为一个定向 $k$ 维面。用顶点顺序给出的仿射参数化拉回 $k$-形式 $\\eta$，记',
  '对链作 $K$-线性延拓。于是每个 $\\eta$ 给出一个线性泛函 $I_k(\\eta)\\in C_k^\\vee$。',
  '边 $[UV]$ 的参数化为 $\\sigma(t)=(1-t)U+tV$。将 $x,y$ 换成坐标多项式，将 $dx,dy$ 换成它们的形式微分。|反向时令 $t\\mapsto1-t$，则 $dt\\mapsto-dt$。为验证 $J_1(f(1-t))=J_1(f(t))$，取形式原函数 $F$，使 $F^\\prime=f$。逐个单项式可验 $J_1(F^\\prime)=F(1)-F(0)$。对 $-F(1-t)$ 也用此式即可。|对 $c=\\sum c_i\\sigma_i$ 规定 $\\langle c,\\eta\\rangle=\\sum c_i\\langle\\sigma_i,\\eta\\rangle$。点上是求值，标准三角形上使用恒等参数化。'
 ],[
  'Pairing chains with polynomial forms',
  'For an oriented $k$-face $\\sigma$, use its affine parametrization to pull back a $k$-form $\\eta$. Write',
  'Extend over chains by $K$-linearity. Each $\\eta$ defines a functional $I_k(\\eta)\\in C_k^\\vee$.',
  'Parametrize $[UV]$ by $\\sigma(t)=(1-t)U+tV$. Substitute the coordinate polynomials and their formal differentials.|Reversal replaces $t$ by $1-t$ and $dt$ by $-dt$. To see that $J_1(f(1-t))=J_1(f(t))$, choose a polynomial $F$ with $F^\\prime=f$. Monomials give $J_1(F^\\prime)=F(1)-F(0)$. Apply the same identity to $-F(1-t)$.|Set $\\langle\\sum c_i\\sigma_i,\\eta\\rangle=\\sum c_i\\langle\\sigma_i,\\eta\\rangle$. At a point use evaluation. On the standard triangle use the identity map.'
 ],['\\sigma^*\\eta=f\\,dt_1\\wedge\\cdots\\wedge dt_k,','\\langle\\sigma,\\eta\\rangle:=J_k(f).'],['$AB$','$BC$','$CA$','$\\Delta$'],1);
 page('dual',2,'prop',[
  '边界算子的对偶',
  '记 $C_k^\\vee=\\operatorname{Hom}_K(C_k,K)$，令 $(\\partial^\\vee\\varphi)(c)=\\varphi(\\partial c)$。积分给出 $K$-线性映射 $I_k:\\Omega^k\\to C_k^\\vee$。',
  '左方块是多项式的端点差公式。右方块正是下一节要证明的三角形上的多项式 Stokes 公式。',
  '对链 $c$，上方再向下的路径给出 $I_{k+1}(d\\eta)(c)=\\langle c,d\\eta\\rangle$。先向下再沿底边走，得到 $(\\partial^\\vee I_k\\eta)(c)=\\langle\\partial c,\\eta\\rangle$。|当 $k=0$ 时只需对边验证。若 $g$ 是 $f$ 在边上的拉回，则逐个单项式有 $J_1(g^\\prime)=g(1)-g(0)$。当 $k=1$ 时只需对基向量 $\\Delta$ 验证。'
 ],[
  'The dual of the boundary map',
  'Let $C_k^\\vee=\\operatorname{Hom}_K(C_k,K)$ and $(\\partial^\\vee\\varphi)(c)=\\varphi(\\partial c)$. Integration gives $K$-linear maps $I_k:\\Omega^k\\to C_k^\\vee$.',
  'The first square is the polynomial endpoint identity. The next section proves the second square for polynomial forms on a triangle.',
  'Following the top and then the right gives $I_{k+1}(d\\eta)(c)=\\langle c,d\\eta\\rangle$. Going down first gives $(\\partial^\\vee I_k\\eta)(c)=\\langle\\partial c,\\eta\\rangle$.|For $k=0$ check one edge at a time. The pullback $g$ of a polynomial to the edge satisfies $J_1(g^\\prime)=g(1)-g(0)$ by linearity on monomials. For $k=1$ it suffices to check the generator $\\Delta$.'
 ],['I_{k+1}\\circ d=\\partial^\\vee\\circ I_k,\\quad k=0,1.'],L(['端点差','三角形'],['Endpoints','Triangle']),1);
 page('beta',3,'lemma',[
  '斜边上的阶乘恒等式',
  '用 $(1-t,t)$ 参数化斜边。记 $B_{a,b}=J_1((1-t)^a t^b)$。',
  '由 $B_{0,b}=1/(b+1)$ 出发，展开一个 $1-t$，对 $a$ 归纳。全程只用多项式运算与线性性。',
  '设公式对某个 $a$ 及一切 $b\\ge0$ 成立。由 $K$-线性，$$B_{a+1,b}=B_{a,b}-B_{a,b+1}$$$$=\\frac{a!\\,b!}{(a+b+1)!}\\left(1-\\frac{b+1}{a+b+2}\\right)$$$$=\\frac{(a+1)!\\,b!}{(a+b+2)!}.$$初值由 $J_1$ 的定义给出。证明只用归纳法。'
 ],[
  'A factorial identity on the hypotenuse',
  'Parametrize $BC$ by $(1-t,t)$. Set $B_{a,b}=J_1((1-t)^a t^b)$. Then',
  'Start with $B_{0,b}=1/(b+1)$. Expand one factor $1-t$ and induct on $a$, using only linearity and polynomial arithmetic.',
  'Assume the formula for some $a$ and every $b\\ge0$. By $K$-linearity,$$B_{a+1,b}=B_{a,b}-B_{a,b+1}$$$$=\\frac{a!\\,b!}{(a+b+1)!}\\left(1-\\frac{b+1}{a+b+2}\\right)$$$$=\\frac{(a+1)!\\,b!}{(a+b+2)!}.$$The initial row follows from the definition of $J_1$.'
 ],['B_{a+1,b}=B_{a,b}-B_{a,b+1},','B_{a,b}=\\frac{a!\\,b!}{(a+b+1)!}.'],[],5);
 page('simplex',3,'thm',[
  '三角形上的多项式 Stokes 公式',
  '设 $K$ 为特征零的域，$\\Delta=[ABC]$ 为标准定向三角形。对每个多项式 $1$-形式 $\\omega$，有',
  '',
  '两边都是 $\\Omega^1$ 上的 $K$-线性泛函。作为 $K$-向量空间，$\\Omega^1$ 有基 $x^ay^b\\,dy$ 与 $x^ay^b\\,dx$，其中 $a,b\\ge0$。|一、取 $\\omega=x^ay^b\\,dy$。若 $a>0$，底边上 $dy=0$，左边上 $x=0$，仅斜边有贡献。$$\\langle\\Delta,d\\omega\\rangle=aJ_2(x^{a-1}y^b)$$$$=\\frac{a!\\,b!}{(a+b+1)!}=B_{a,b}=\\langle\\partial\\Delta,\\omega\\rangle.$$若 $a=0$，则 $d\\omega=0$，斜边与左边的贡献为 $1/(b+1)$ 与 $-1/(b+1)$。|二、取 $\\omega=x^ay^b\\,dx$。若 $b>0$，底边上 $y=0$，左边上 $dx=0$，斜边上 $dx=-dt$。$$\\langle\\Delta,d\\omega\\rangle=-bJ_2(x^ay^{b-1})$$$$=-B_{a,b}=\\langle\\partial\\Delta,\\omega\\rangle.$$若 $b=0$，则 $d\\omega=0$，底边与斜边贡献相消。|由线性性即得结论。任意有序三角形均可用仿射拉回化为标准情形，形式链式法则给出 $d\\sigma^*=\\sigma^*d$。'
 ],[
  'Polynomial Stokes on a triangle',
  'Let $K$ have characteristic zero. For the oriented standard triangle $\\Delta=[ABC]$ and every $\\omega\\in\\Omega^1_{K[x,y]/K}$,',
  '',
  'Both sides are $K$-linear. A $K$-basis consists of $x^ay^b\\,dy$ and $x^ay^b\\,dx$ for $a,b\\ge0$.|First take $\\omega=x^ay^b\\,dy$. For $a>0$, the bottom edge has $dy=0$ and the left edge has $x=0$. Only $BC$ contributes.$$\\langle\\Delta,d\\omega\\rangle=aJ_2(x^{a-1}y^b)$$$$=\\frac{a!\\,b!}{(a+b+1)!}=B_{a,b}=\\langle\\partial\\Delta,\\omega\\rangle.$$If $a=0$, then $d\\omega=0$ and the contributions of $BC$ and $CA$ are $1/(b+1)$ and $-1/(b+1)$.|Next take $\\omega=x^ay^b\\,dx$. For $b>0$, the bottom edge has $y=0$, the left edge has $dx=0$ and on $BC$ we have $dx=-dt$.$$\\langle\\Delta,d\\omega\\rangle=-bJ_2(x^ay^{b-1})$$$$=-B_{a,b}=\\langle\\partial\\Delta,\\omega\\rangle.$$If $b=0$, the bottom and sloping edges cancel and $d\\omega=0$.|Linearity finishes the proof. Pullback along an affine parametrization gives the ordered triangle case, since the formal chain rule gives $d\\sigma^*=\\sigma^*d$.'
 ],['\\langle\\Delta,d\\omega\\rangle=\\langle\\partial\\Delta,\\omega\\rangle.'],['$x^2y\\,dy$','$xy^2\\,dx$','$y\\,dy$','$x\\,dx$']);
 page('extension',4,'thm',[
  '积分泛函的连续延拓',
  '从这里起取 $K=\\mathbb R$。对标准单形 $\\Delta^k$ 上的实多项式 $p$，$k=1,2$，有',
  '多项式在一致范数下稠密，故 $J_k$ 唯一连续延拓到 $C(\\Delta^k)$。图中用有限几何级数逼近 $1/(1+t)$。',
  '先证正性。若 $p\\ge0$，取多项式 $F$ 使 $F^\\prime=p$，则由中值定理，$J_1(p)=F(1)-F(0)\\ge0$。|若 $p(x,y)\\ge0$，逐项取多项式 $Q$ 使 $Q_x=p$。对 $Q\\,dy$ 用多项式 Stokes 公式，得$$J_2(p)=J_1(Q(1-t,t)-Q(0,t))\\ge0.$$最后一步用到 $Q$ 在每条水平线段上单调不减。|将正性用于 $\\|p\\|_\\infty\\pm p$，再用 $J_k(1)=1/k!$ 即得估计。由 Stone–Weierstrass 定理及 $\\mathbb R$ 的完备性，任取 $p_m\\to f$ 一致收敛，$J_k(f)=\\lim_m J_k(p_m)$ 存在且与逼近列无关。|图中的多项式为 $p_n(t)=\\sum_{j=0}^n(1-t)^j/2^{j+1}$，误差的最大值为 $2^{-n-1}$。'
 ],[
  'Extending the integral by continuity',
  'Now take $K=\\mathbb R$. For a real polynomial $p$ on the standard simplex $\\Delta^k$, $k=1,2$, we have',
  'Uniform density gives a unique continuous extension of $J_k$ to $C(\\Delta^k)$. The plot approximates $1/(1+t)$ by geometric sums.',
  'First prove positivity. If $p\\ge0$, choose a polynomial $F$ with $F^\\prime=p$. By the mean value theorem, $J_1(p)=F(1)-F(0)\\ge0$.|For $p(x,y)\\ge0$ choose a polynomial $Q$ with $Q_x=p$. Polynomial Stokes for $Q\\,dy$ gives$$J_2(p)=J_1(Q(1-t,t)-Q(0,t))\\ge0,$$since $Q$ is nondecreasing on each horizontal segment.|Apply positivity to $\\|p\\|_\\infty\\pm p$ and use $J_k(1)=1/k!$. By Stone–Weierstrass and completeness, any uniformly convergent sequence of polynomials $p_m\\to f$ gives the same value $J_k(f)=\\lim_m J_k(p_m)$.|The plot uses $p_n(t)=\\sum_{j=0}^n(1-t)^j/2^{j+1}$ with uniform error $2^{-n-1}$.'
 ],['\\lvert J_k(p)\\rvert\\le\\frac1{k!}\\|p\\|_\\infty,','J_k(f)=\\lim_{m\\to\\infty}J_k(p_m),\\quad p_m\\xrightarrow{\\|\\cdot\\|_\\infty}f.'],L(['逼近','误差'],['Approximation','Error']));
 page('smooth',4,'thm',[
  '三角形上 C¹ 微分形式的 Stokes 公式',
  '设 $P,Q$ 在实标准三角形的邻域上为 $C^1$ 函数，$\\omega=P\\,dx+Q\\,dy$。则',
  '先一致逼近偏导数。用中值定理控制同一线段上的端点差，再对多项式恒等式取极限。',
  '写 $\\delta_xQ(t)=Q(1-t,t)-Q(0,t)$，$\\delta_yP(t)=P(t,1-t)-P(t,0)$。|取多项式 $q_m\\to Q_x$ 一致收敛，逐项取多项式 $F_m$ 使 $(F_m)_x=q_m$。对水平线段上的 $F_m-Q$ 用中值定理，得$$\\|\\delta_x F_m-\\delta_x Q\\|_\\infty\\le\\|q_m-Q_x\\|_\\infty.$$故 $J_2(q_m)=J_1(\\delta_x F_m)$ 取极限给出 $J_2(Q_x)=J_1(\\delta_x Q)$。竖直方向同理。相减得$$J_2(Q_x-P_y)=J_1(\\delta_xQ)-J_1(\\delta_yP).$$右边正是沿逆时针边界的积分。|通常积分在单项式上给出相同的阶乘值，也满足同一范数估计，故由延拓的唯一性，两种积分在连续函数上一致。'
 ],[
  'Stokes for C¹ forms on a triangle',
  'Let $\\omega=P\\,dx+Q\\,dy$ have $C^1$ coefficients on a neighborhood of the real standard triangle. Then',
  'Approximate the partial derivatives uniformly. The mean value theorem controls endpoint differences and lets us pass to the limit.',
  'Write $\\delta_xQ(t)=Q(1-t,t)-Q(0,t)$ and $\\delta_yP(t)=P(t,1-t)-P(t,0)$.|Choose polynomials $q_m\\to Q_x$ uniformly and take polynomial primitives $(F_m)_x=q_m$. Apply the mean value theorem to $F_m-Q$ on horizontal segments.$$\\|\\delta_x F_m-\\delta_x Q\\|_\\infty\\le\\|q_m-Q_x\\|_\\infty.$$Pass to the limit in $J_2(q_m)=J_1(\\delta_x F_m)$ to get $J_2(Q_x)=J_1(\\delta_x Q)$. Subtract the corresponding vertical identity.$$J_2(Q_x-P_y)=J_1(\\delta_xQ)-J_1(\\delta_yP).$$The right side is exactly the counterclockwise boundary integral.|Ordinary integration gives the same factorial values on monomials and satisfies the same norm bounds. Uniqueness identifies the two integrals on continuous functions.'
 ],['\\int_\\Delta d\\omega=\\int_{\\partial\\Delta}\\omega.'],L(['水平线段','竖直线段'],['Horizontal','Vertical']));
 page('mesh',4,'thm',[
  '三角剖分与曲面上的 Stokes 公式',
  '设 $M$ 是有相容有限光滑三角剖分的紧定向曲面，边界取诱导定向。对 $C^1$ 微分 $1$-形式 $\\omega$，有',
  '每条内边的两个诱导方向相反，贡献逐对抵消。外边界上的每条边恰好出现一次。',
  '每片取保定向的光滑参数化 $\\sigma_T:\\Delta\\to M$。拉回与外微分可交换，故$$\\int_T d\\omega=\\int_\\Delta d(\\sigma_T^*\\omega)=\\int_{\\partial T}\\omega.$$把所有三角形的等式相加。以两片为例，$$\\partial([ABC]+[ACD])$$$$=[AB]+[BC]+[CA]+[AC]+[CD]+[DA].$$其中 $[CA]+[AC]=0$。一般地，公共边在相邻两片中方向相反，若参数不同则先作一维换元。故 $\\sum_T\\partial T=\\partial M$，由线性性即得结论。'
 ],[
  'Stokes on a triangulated surface',
  'Let $M$ be a compact oriented surface with a compatible finite smooth triangulation. Use the induced boundary orientation. For a $C^1$ one-form $\\omega$,',
  'Each interior edge receives opposite orientations from its two incident triangles. Every boundary edge appears just once.',
  'Use an oriented smooth parametrization $\\sigma_T:\\Delta\\to M$ on each triangle. Pullback commutes with the exterior derivative, so$$\\int_T d\\omega=\\int_\\Delta d(\\sigma_T^*\\omega)=\\int_{\\partial T}\\omega.$$Sum over all triangles. For two pieces,$$\\partial([ABC]+[ACD])$$$$=[AB]+[BC]+[CA]+[AC]+[CD]+[DA].$$The terms $[CA]+[AC]$ cancel. In general use one-dimensional substitution if the edge parameters differ. The induced orientations are opposite, so $\\sum_T\\partial T=\\partial M$. Linearity finishes the proof.'
 ],['\\int_M d\\omega=\\sum_T\\int_{\\partial T}\\omega','=\\int_{\\partial M}\\omega.'],['2','8','32']);
 page('surface',4,'ex',[
  '固定边界的曲面',
  '把单位正方形向上拱起，取向上的定向。取 $\\omega=x\\,dy$，则 $d\\omega=dx\\wedge dy$。',
  '边界上只有右边贡献 $1$。曲面的实际面积会改变，$dx\\wedge dy$ 测得的有向投影面积始终为 $1$。',
  '曲面带角，可沿参数域的对角线分成两片。设$$\\sigma_a(u,v)=(u,v,a\\sin(\\pi u)\\sin(\\pi v)).$$取 $0\\le u,v\\le1$。由于 $\\sigma_a^*(dx\\wedge dy)=du\\wedge dv$，两个标准三角形各贡献 $1/2$。|在边界上，上下边 $dy=0$，左边 $x=0$。右边 $x=1$，且 $y$ 从 $0$ 增至 $1$，故积分为 $1$。'
 ],[
  'A surface with fixed boundary',
  'Lift the unit square and orient it upwards. Take $\\omega=x\\,dy$, so $d\\omega=dx\\wedge dy$.',
  'Only the right edge contributes. The area of the surface changes, while its signed projected area remains $1$.',
  'Split the parameter square into two triangles. With $0\\le u,v\\le1$ set$$\\sigma_a(u,v)=(u,v,a\\sin(\\pi u)\\sin(\\pi v)).$$Since $\\sigma_a^*(dx\\wedge dy)=du\\wedge dv$, each triangle contributes $1/2$.|On the boundary the horizontal edges have $dy=0$ and the left edge has $x=0$. The right edge has $x=1$ and $y$ increases from $0$ to $1$, giving the integral $1$.'
 ],['\\int_{M_a}dx\\wedge dy=\\int_{\\partial M_a}x\\,dy=1.'],L(['斜视','侧视','俯视'],['Oblique','Side','Top']));
 return {chapters,pages};
};

/* Each arrow describes a construction or an inference, never an unlabelled implication. */
window.proofMap = en => {
 const l=(a,b)=>en?b:a;
 const nodes=[
 ['module',l('多项式环','Polynomial ring'),l('取特征零的域 $K$。','Fix a field $K$ of characteristic zero.'),'R=K[x,y]',l('变量 $x,y$ 代数独立。形式偏导在单项式上定义，再按 $K$-线性延拓。','The variables are algebraically independent. Define formal derivatives on monomials and extend by $K$-linearity.')],
 ['wedge',l('微分模与外代数','Differentials and exterior powers'),l('用 $dx,dy$ 生成自由 $R$-模。','Take the free $R$-module on $dx,dy$.'),'\\Omega^k=\\bigwedge_R^k\\Omega^1_{R/K}',l('对 $1$-形式取外微分，得到 $2$-形式。外积的交替性决定符号。','Exterior differentiation takes one-forms to two-forms. Alternation determines the sign.')],
 ['moments',l('多项式积分的代数定义','Integrating polynomial forms'),l('在单项式基上指定线性泛函。','Assign values on the monomial basis.'),'J_2(x^a y^b)=\\frac{a!\\,b!}{(a+b+2)!}',l('将形式仿射拉回到标准单形，按基赋值，再对形式与链分别作 $K$-线性延拓。','Pull forms back to the standard simplex. Assign values to basis elements and extend linearly in both the form and the chain.')],
 ['simplex',l('多项式 Stokes 公式','Polynomial Stokes formula'),l('设 $\\omega$ 是标准三角形 $\\Delta$ 上的多项式微分 $1$-形式。','Polynomial one-forms on the oriented triangle $\\Delta$.'),'\\langle\\Delta,d\\omega\\rangle=\\langle\\partial\\Delta,\\omega\\rangle',l('只需验证 $x^ay^b\\,dx$ 和 $x^ay^b\\,dy$。斜边的拉回产生阶乘恒等式，等式在任意特征零域上成立。','Check $x^ay^b\\,dx$ and $x^ay^b\\,dy$. The factorial identity for the sloping edge works over every field of characteristic zero.')],
 ['smooth',l('C¹ 形式的 Stokes 公式','Stokes for C¹ forms on a triangle'),l('取 $K=\\mathbb R$，设 $\\omega$ 为三角形 $\\Delta$ 上的 $C^1$ 微分 $1$-形式。','Take $K=\\mathbb R$ and $C^1$ coefficients.'),'\\int_\\Delta d\\omega=\\int_{\\partial\\Delta}\\omega',l('先把积分连续延拓到连续系数。再一致逼近所需偏导数，控制端点差，得到 $C^1$ 形式的等式。','Extend integration to continuous coefficients, then approximate the partial derivatives uniformly and control the endpoint differences.')],
 ['mesh',l('曲面上的 Stokes 公式','Stokes on a surface'),l('取带有限光滑三角剖分的紧定向曲面 $M$。','Take a compact oriented surface with a finite smooth triangulation.'),'\\int_M d\\omega=\\int_{\\partial M}\\omega',l('把 $C^1$ 微分 $1$-形式逐片拉回。边界取诱导定向，每条内边以相反符号出现两次。','Pull back the $C^1$ one-form to each triangle. Each interior edge occurs twice with opposite induced orientations.')]
 ];
 const edges=[
 ['module',l('Kähler 微分','Kähler differentials'),l('取外幂','Exterior powers'),l('在 $R=K[x,y]$ 上取 Kähler 微分模，$df=f_x\\,dx+f_y\\,dy$。再取外幂，得到微分形式的分次代数。','Use Kähler differentials on $R=K[x,y]$ with $df=f_x\\,dx+f_y\\,dy$. Exterior powers form the graded algebra of differential forms.')],
 ['pairing',l('仿射拉回','Affine pullback'),l('基上赋值','Basis values'),l('先将微分形式拉回到标准单形。在单项式基上规定 $J_k$ 的值，按 $K$-线性延拓。积分配对是额外定义的数据。','Pull back to a standard simplex and prescribe $J_k$ on its monomial basis. The resulting $K$-linear functional is additional data.')],
 ['beta',l('单项式检验','Check monomials'),l('阶乘递推','Factorial recurrence'),l('用 $B_{a+1,b}=B_{a,b}-B_{a,b+1}$ 算出斜边贡献。逐个比较单项式微分形式的边界积分与其外微分的面积分。','The recurrence $B_{a+1,b}=B_{a,b}-B_{a,b+1}$ computes the sloping edge. Compare the face and boundary on each basis element.')],
 ['extension',l('积分连续延拓','Extend the integral'),l('一致逼近偏导数','Approximate derivatives'),l('由正性给出范数估计，利用多项式稠密性与实数完备性延拓 $J_k$。对偏导数作一致逼近，再用中值定理控制端点差。','Positivity bounds the norm. Density and completeness extend $J_k$. Approximate the partial derivatives and bound endpoint differences by the mean value theorem.')],
 ['mesh',l('三角剖分','Triangulation'),l('内边抵消','Edge cancellation'),l('由 $d\\sigma^*=\\sigma^*d$ 把等式拉回每个标准三角形。对所有面求和，内边因定向相反而相消。','Use $d\\sigma^*=\\sigma^*d$ on each parametrized triangle. Sum the identities, cancelling oppositely oriented interior edges.')]
 ];
 return {nodes,edges};
};

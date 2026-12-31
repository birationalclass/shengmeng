/* Specialize the general slides in place, keeping all section ids and page numbers. */
window.trianglePages = (pages,en) => {
 const page=id=>pages.find(p=>p.id===id);
 function set(id,zh,eng,eq){
   const [title,lead,end,more]=en?eng:zh;
   Object.assign(page(id),{title,lead,end,more,eq});
 }
 const modulePage=page('module');
 modulePage.lead[0]=(en?'Take $R=\\mathbb R[x,y]$ and an $R$-module $M$. A map $D:R\\to M$ is an $\\mathbb R$-derivation if for all $f,g\\in R$ and $a\\in\\mathbb R$ it satisfies':'取 $R=\\mathbb R[x,y]$，设 $M$ 为 $R$-模。称 $D:R\\to M$ 为 $\\mathbb R$-导子，若对任意 $f,g\\in R$ 和 $a\\in\\mathbb R$ 有');
 set('boundary',[
   "标准三角形与定向边界",
   "在平面上取 $A=(0,0)$、$B=(1,0)$、$C=(0,1)$。标准三角形 $\\Delta=\\Delta^2=[ABC]$ 按 $A\\to B\\to C\\to A$ 逆时针定向。",
   "规定 $\\partial[AB]=[B]-[A]$，$[BC]$、$[CA]$ 同理。对三角形按顶点次序交错删点，得$$\\partial[ABC]=[BC]-[AC]+[AB]=[AB]+[BC]+[CA].$$再次取边界，每个顶点出现两次，符号相反。$$\\partial^2[ABC]=([B]-[A])+([C]-[B])+([A]-[C])=0.$$"
 ],[
   "The oriented standard triangle",
   "Take $A=(0,0)$, $B=(1,0)$ and $C=(0,1)$. Orient the standard triangle $\\Delta=\\Delta^2=[ABC]$ counterclockwise, from $A$ to $B$ to $C$ and back to $A$.",
   "Set $\\partial[AB]=[B]-[A]$ and likewise for $[BC]$ and $[CA]$. Alternating deletion of the three vertices gives$$\\partial[ABC]=[BC]-[AC]+[AB]=[AB]+[BC]+[CA].$$Taking the boundary again gives each vertex twice with opposite signs.$$\\partial^2[ABC]=([B]-[A])+([C]-[B])+([A]-[C])=0.$$"
 ],["\\Delta=\\{(x,y)\\in\\mathbb R^2:x\\ge0,\\ y\\ge0,\\ x+y\\le1\\},","0\\to\\underbrace{C_2(\\Delta)}_{\\mathbb R}\\xrightarrow{\\partial_2}\\underbrace{C_1(\\Delta)}_{\\mathbb R^3}\\xrightarrow{\\partial_1}\\underbrace{C_0(\\Delta)}_{\\mathbb R^3}\\to0."]);
 set('forms',[
   "三角形上的多项式微分形式",
   "取 $R=\\mathbb R[x,y]$。三角形 $\\Delta$ 上的多项式微分形式由平面上的多项式微分形式限制而来。取微分模及其外幂，记",
   "以斜边 $BC$ 为例。参数化 $\\sigma(t)=(1-t,t)$ 给出环同态 $x\\mapsto1-t,\\ y\\mapsto t$。由微分模的泛性质，$$\\sigma^*dx=d(1-t)=-dt,\\qquad \\sigma^*dy=dt.$$因此 $\\sigma^*(dx\\wedge dy)=-dt\\wedge dt=0$。"
 ],[
   "Polynomial forms on a triangle",
   "Set $R=\\mathbb R[x,y]$. Restrict polynomial forms on the plane to $\\Delta$. The module of differentials and its exterior powers give",
   "On the edge $BC$ the parametrization $\\sigma(t)=(1-t,t)$ induces the ring map $x\\mapsto1-t,\\ y\\mapsto t$. The universal property gives$$\\sigma^*dx=d(1-t)=-dt,\\qquad \\sigma^*dy=dt.$$Hence $\\sigma^*(dx\\wedge dy)=-dt\\wedge dt=0$."
 ],["\\Omega^0=R,\\qquad\\Omega^1=\\Omega^1_{R/\\mathbb R},\\qquad\\Omega^2=\\bigwedge_R^2\\Omega^1."]);
 set('polynomial',[
   "二元多项式环的微分模",
   "设 $R=\\mathbb R[x,y]$。则 $\\Omega^1_{R/\\mathbb R}$ 是以 $dx,dy$ 为基的自由 $R$-模。对每个 $f\\in R$，有",
   "取 $F=R e_x\\oplus R e_y$，定义 $\\delta f=f_xe_x+f_ye_y$。由乘积法则，$\\delta$ 是实导子。任意实导子 $D:R\\to M$ 满足$$D(x^ay^b)=a x^{a-1}y^b D(x)+b x^a y^{b-1}D(y),$$其中指数为零时省略对应项。由线性，$D(f)=f_xD(x)+f_yD(y)$。|令 $e_x\\mapsto D(x)$、$e_y\\mapsto D(y)$，即得唯一的 $R$-线性映射 $\\varphi:F\\to M$ 使 $D=\\varphi\\circ\\delta$。"
 ],[
   "Differentials in two variables",
   "Let $R=\\mathbb R[x,y]$. The module $\\Omega^1_{R/\\mathbb R}$ is free on $dx,dy$. For $f\\in R$,",
   "Take $F=R e_x\\oplus R e_y$ and define $\\delta f=f_xe_x+f_ye_y$. The product rule makes $\\delta$ a real derivation. Any real derivation $D:R\\to M$ satisfies$$D(x^ay^b)=a x^{a-1}y^b D(x)+b x^a y^{b-1}D(y),$$omitting a term when its exponent is zero. By linearity, $D(f)=f_xD(x)+f_yD(y)$.|Sending $e_x\\mapsto D(x)$ and $e_y\\mapsto D(y)$ gives the unique $R$-linear map $\\varphi:F\\to M$ with $D=\\varphi\\circ\\delta$."
 ],["df=f_x\\,dx+f_y\\,dy,\\qquad \\Omega^2=R\\,(dx\\wedge dy)."]);
 set('wedge',[
   "平面上多项式微分形式复形的正合性",
   "令 $R=\\mathbb R[x,y]$。由 $d(P\\,dx+Q\\,dy)=(Q_x-P_y)\\,dx\\wedge dy$，得到下列正合复形。",
   "$df=0$ 当且仅当 $f$ 为常数，且 $d^2f=0$。|若 $Q_x=P_y$，逐项取多项式 $F$ 使 $F_x=P$。于是$$(Q-F_y)_x=Q_x-P_y=0,\\qquad Q-F_y=g(y).$$取多项式 $G(y)$ 使 $G'=g$，则 $d(F+G)=P\\,dx+Q\\,dy$。|对任意 $H\\,dx\\wedge dy$，逐项取 $S$ 使 $S_x=H$，即有 $d(S\\,dy)=H\\,dx\\wedge dy$。"
 ],[
   "Exactness of polynomial forms on the plane",
   "Let $R=\\mathbb R[x,y]$. With $d(P\\,dx+Q\\,dy)=(Q_x-P_y)\\,dx\\wedge dy$, the following complex is exact.",
   "We have $d^2f=0$ and $df=0$ precisely for constant $f$.|If $Q_x=P_y$, choose a polynomial $F$ term by term with $F_x=P$. Then$$(Q-F_y)_x=Q_x-P_y=0,\\qquad Q-F_y=g(y).$$Choose a polynomial $G(y)$ with $G'=g$. Thus $d(F+G)=P\\,dx+Q\\,dy$.|Given $H\\,dx\\wedge dy$, take $S$ term by term with $S_x=H$. Then $d(S\\,dy)=H\\,dx\\wedge dy$."
 ],["0\\to\\mathbb R\\to R\\xrightarrow{d}R\\,dx\\oplus R\\,dy\\xrightarrow{d}R\\,(dx\\wedge dy)\\to0."]);
 set('pairing',[
   "三角形上的积分配对与 Stokes 性质",
   "在 $\\Delta=[ABC]$ 上取 $R=\\mathbb R[x,y]$，$\\Omega^k=\\bigwedge_R^k\\Omega^1_{R/\\mathbb R}$。多项式积分配对是一族实双线性映射$$\\langle\\cdot,\\cdot\\rangle_k:C_k(\\Delta)\\times\\Omega^k\\to\\mathbb R,\\qquad k=0,1,2.$$<b>顶点求值</b>　$$\\langle[A],f\\rangle_0=f(A),\\quad\\langle[B],f\\rangle_0=f(B),\\quad\\langle[C],f\\rangle_0=f(C).$$<b>面上限制</b>　$\\langle\\sigma,\\omega\\rangle_k$ 只依赖于 $\\omega$ 在有向 $k$ 维面 $\\sigma$ 上的限制。|<b>Stokes 性质</b>　对 $f\\in R$ 和 $\\alpha\\in\\Omega^1$，有",
   "第一式对 $[BC]$、$[CA]$ 循环替换顶点后也成立。记 $\\int_c\\omega=\\langle c,\\omega\\rangle_k$。"
 ],[
   "Integration and Stokes on a triangle",
   "On $\\Delta=[ABC]$ take $R=\\mathbb R[x,y]$ and $\\Omega^k=\\bigwedge_R^k\\Omega^1_{R/\\mathbb R}$. Polynomial integration is a family of real bilinear pairings$$\\langle\\cdot,\\cdot\\rangle_k:C_k(\\Delta)\\times\\Omega^k\\to\\mathbb R,\\qquad k=0,1,2.$$<b>Vertex values.</b>$$\\langle[A],f\\rangle_0=f(A),\\quad\\langle[B],f\\rangle_0=f(B),\\quad\\langle[C],f\\rangle_0=f(C).$$<b>Restriction.</b> $\\langle\\sigma,\\omega\\rangle_k$ depends only on the restriction of $\\omega$ to the oriented $k$-face $\\sigma$.|<b>Stokes property.</b> For $f\\in R$ and $\\alpha\\in\\Omega^1$,",
   "The first identity also holds for $[BC]$ and $[CA]$ by cyclic permutation. Write $\\int_c\\omega=\\langle c,\\omega\\rangle_k$."
 ],["\\langle[AB],df\\rangle_1=f(B)-f(A),","\\langle\\Delta,d\\alpha\\rangle_2=\\langle[AB]+[BC]+[CA],\\alpha\\rangle_1."]);
 set('construction',[
   "从顶点到边，再到三角形",
   "三角形上存在唯一的多项式积分配对。",
   "$$A=(0,0),\\qquad B=(1,0),\\qquad C=(0,1).$$<b>0 次配对</b>　$\\langle[A],f\\rangle_0=f(A)$，$\\langle[B],f\\rangle_0=f(B)$，$\\langle[C],f\\rangle_0=f(C)$。|<b>1 次配对</b>　在 $[AB]$ 上，$y=0$，$dy=0$。由 Stokes 性质和 $d(x^{m+1})=(m+1)x^m\\,dx$，$$\\begin{aligned}\\langle[AB],dx\\rangle_1&=\\langle[B]-[A],x\\rangle_0=1,\\\\\\langle[AB],x\\,dx\\rangle_1&=\\tfrac12\\langle[B]-[A],x^2\\rangle_0=\\tfrac12,\\\\\\langle[AB],x^2\\,dx\\rangle_1&=\\tfrac13\\langle[B]-[A],x^3\\rangle_0=\\tfrac13,\\\\\\langle[AB],x^m\\,dx\\rangle_1&:=\\tfrac1{m+1}\\langle[B]-[A],x^{m+1}\\rangle_0=\\tfrac1{m+1}\\quad(m\\ge0).\\end{aligned}$$在 $[BC]$、$[CA]$ 上分别以 $y$、$1-y$ 代替 $x$，按线性延拓。|<b>2 次配对</b>　由正合性，$\\Omega^2=d\\Omega^1$。Stokes 性质唯一确定$$\\langle\\Delta,d\\alpha\\rangle_2:=\\langle[AB]+[BC]+[CA],\\alpha\\rangle_1.$$同一形式的两个原形式相差 $dh$，而$$\\langle\\partial\\Delta,dh\\rangle_1=\\langle\\partial^2\\Delta,h\\rangle_0=0.$$"
 ],[
   "From vertices to edges to the triangle",
   "There is a unique polynomial integration pairing on the triangle.",
   "$$A=(0,0),\\qquad B=(1,0),\\qquad C=(0,1).$$<b>Degree 0.</b>　$\\langle[A],f\\rangle_0=f(A)$, $\\langle[B],f\\rangle_0=f(B)$, $\\langle[C],f\\rangle_0=f(C)$.|<b>Degree 1.</b> On $[AB]$, $y=0$ and $dy=0$. Apply Stokes to $d(x^{m+1})=(m+1)x^m\\,dx$.$$\\begin{aligned}\\langle[AB],dx\\rangle_1&=\\langle[B]-[A],x\\rangle_0=1,\\\\\\langle[AB],x\\,dx\\rangle_1&=\\tfrac12\\langle[B]-[A],x^2\\rangle_0=\\tfrac12,\\\\\\langle[AB],x^2\\,dx\\rangle_1&=\\tfrac13\\langle[B]-[A],x^3\\rangle_0=\\tfrac13,\\\\\\langle[AB],x^m\\,dx\\rangle_1&:=\\tfrac1{m+1}\\langle[B]-[A],x^{m+1}\\rangle_0=\\tfrac1{m+1}\\quad(m\\ge0).\\end{aligned}$$Use $y$ on $[BC]$ and $1-y$ on $[CA]$ in place of $x$. Extend linearly.|<b>Degree 2.</b> Exactness gives $\\Omega^2=d\\Omega^1$. Stokes forces$$\\langle\\Delta,d\\alpha\\rangle_2:=\\langle[AB]+[BC]+[CA],\\alpha\\rangle_1.$$Two primitives differ by $dh$, and$$\\langle\\partial\\Delta,dh\\rangle_1=\\langle\\partial^2\\Delta,h\\rangle_0=0.$$"
 ],[]);
 set('beta',[
   "从三角形降到区间",
   "在 $\\Delta=[ABC]$ 上取多项式 $1$-形式 $\\omega=Q(x,y)\\,dy$。则 $d\\omega=Q_x\\,dx\\wedge dy$。由 Stokes 性质，",
   "沿三条有向边分别拉回 $\\omega$，其中 $0\\le t\\le1$。$$\\begin{aligned}{}[AB]&:\\ (t,0) &&\\longmapsto 0,\\\\ {}[BC]&:\\ (1-t,t) &&\\longmapsto Q(1-t,t)\\,dt,\\\\ {}[CA]&:\\ (0,1-t) &&\\longmapsto -Q(0,1-t)\\,dt.\\end{aligned}$$最后一项沿 $CA$ 的积分等于沿 $AC$ 的积分取负号。沿 $AC$ 用 $(0,t)$ 参数化，再将三项相加即得。"
 ],[
   "From the triangle to an interval",
   "On $\\Delta=[ABC]$ take the polynomial one-form $\\omega=Q(x,y)\\,dy$. Then $d\\omega=Q_x\\,dx\\wedge dy$. The Stokes property gives",
   "Pull $\\omega$ back to the three edges with $0\\le t\\le1$.$$\\begin{aligned}{}[AB]&:\\ (t,0) &&\\longmapsto 0,\\\\ {}[BC]&:\\ (1-t,t) &&\\longmapsto Q(1-t,t)\\,dt,\\\\ {}[CA]&:\\ (0,1-t) &&\\longmapsto -Q(0,1-t)\\,dt.\\end{aligned}$$The integral along $CA$ is the negative of the integral along $AC$. Parametrize $AC$ by $(0,t)$ and sum the three terms."
 ],["\\int_\\Delta Q_x\\,dx\\wedge dy=\\int_{[0,1]}\\big(Q(1-t,t)-Q(0,t)\\big)\\,dt."]);
 set('moments',[
   "三角形上单项式微分形式的积分",
   "设 $a,b$ 为非负整数，记 $B_{a,b}=\\int_{[0,1]}(1-t)^at^b\\,dt$。在标准三角形上，",
   "由端点差公式和 $(1-t)^{a+1}t^b=(1-t)^at^b-(1-t)^at^{b+1}$，有$$B_{0,b}=\\frac1{b+1},\\qquad B_{a+1,b}=B_{a,b}-B_{a,b+1}.$$对 $a$ 归纳得到 $B_{a,b}=a!\\,b!/(a+b+1)!$。在降维公式中取 $Q=x^{a+1}y^b/(a+1)$，得$$\\int_{\\Delta}x^ay^b\\,dx\\wedge dy=\\frac{B_{a+1,b}}{a+1}=\\frac{a!\\,b!}{(a+b+2)!}.$$"
 ],[
   "Monomial forms on the triangle",
   "For nonnegative integers $a,b$ write $B_{a,b}=\\int_{[0,1]}(1-t)^at^b\\,dt$. On the standard triangle,",
   "The endpoint formula and $(1-t)^{a+1}t^b=(1-t)^at^b-(1-t)^at^{b+1}$ give$$B_{0,b}=\\frac1{b+1},\\qquad B_{a+1,b}=B_{a,b}-B_{a,b+1}.$$Induction on $a$ gives $B_{a,b}=a!\\,b!/(a+b+1)!$. Apply dimension reduction to $Q=x^{a+1}y^b/(a+1)$ to obtain$$\\int_{\\Delta}x^ay^b\\,dx\\wedge dy=\\frac{B_{a+1,b}}{a+1}=\\frac{a!\\,b!}{(a+b+2)!}.$$"
 ],["\\langle\\Delta,x^ay^b\\,dx\\wedge dy\\rangle_2=\\frac{a!\\,b!}{(a+b+2)!}.","\\int_\\Delta dx\\wedge dy=\\frac12,\\quad\\int_\\Delta x\\,dx\\wedge dy=\\frac16,\\quad\\int_\\Delta xy\\,dx\\wedge dy=\\frac1{24}."]);
 set('dual',[
   "三角形上的积分余链",
   "记 $C^k=\\operatorname{Hom}_{\\mathbb R}(C_k(\\Delta),\\mathbb R)$，$\\partial^\\vee\\lambda=\\lambda\\circ\\partial$。定义 $I_k(\\omega)(c)=\\langle c,\\omega\\rangle_k$，其中 $k=0,1,2$。下图交换。",
   "两个方块分别对应边和三角形上的 Stokes 性质。$$\\begin{aligned} I_1(df)([AB])&=f(B)-f(A)=I_0(f)(\\partial[AB]),\\\\I_2(d\\alpha)(\\Delta)&=\\langle\\partial\\Delta,\\alpha\\rangle_1=I_1(\\alpha)(\\partial\\Delta).\\end{aligned}$$"
 ],[
   "Integration cochains on the triangle",
   "Set $C^k=\\operatorname{Hom}_{\\mathbb R}(C_k(\\Delta),\\mathbb R)$, $\\partial^\\vee\\lambda=\\lambda\\circ\\partial$ and $I_k(\\omega)(c)=\\langle c,\\omega\\rangle_k$ for $k=0,1,2$. This diagram commutes.",
   "The two squares express Stokes on an edge and on the triangle.$$\\begin{aligned} I_1(df)([AB])&=f(B)-f(A)=I_0(f)(\\partial[AB]),\\\\I_2(d\\alpha)(\\Delta)&=\\langle\\partial\\Delta,\\alpha\\rangle_1=I_1(\\alpha)(\\partial\\Delta).\\end{aligned}$$"
 ],["\\begin{array}{ccccc}R&\\xrightarrow{\\ d\\ }&\\Omega^1&\\xrightarrow{\\ d\\ }&\\Omega^2\\\\\\downarrow I_0&&\\downarrow I_1&&\\downarrow I_2\\\\ C^0&\\xrightarrow{\\partial^\\vee}&C^1&\\xrightarrow{\\partial^\\vee}&C^2\\end{array}"]);
 set('extension',[
   "三角形上积分配对的唯一连续延拓",
   "取 $R=\\mathbb R[x,y]$。当 $k=0,1,2$ 时，积分配对按系数的一致范数唯一连续延拓到 $\\Omega^k_{\\mathrm{cont}}(\\Delta)=C(\\Delta)\\otimes_R\\Omega^k$。对 $c\\in C_k(\\Delta)$ 和一致收敛的多项式形式列 $\\omega_m\\to\\omega$，有",
   "<b>有界性</b>　若 $g\\ge0$，取 $G'=g$，由中值定理 $G(1)-G(0)\\ge0$。若 $H\\ge0$，取 $Q_x=H$，则 $Q(1-t,t)-Q(0,t)\\ge0$。由降维公式，三角形上的积分也非负。由正性得$$\\left\\lvert\\int_{[0,1]}g\\,dt\\right\\rvert\\le\\|g\\|_\\infty,\\qquad\\left\\lvert\\int_\\Delta H\\,dx\\wedge dy\\right\\rvert\\le\\tfrac12\\|H\\|_\\infty.$$<b>存在唯一性</b>　将每条边拉回区间。上述估计和实数的完备性保证极限存在，多项式形式的稠密性保证延拓唯一。",
   "将正性用于 $\\|g\\|_\\infty\\pm g$ 和 $\\|H\\|_\\infty\\pm H$，再用 $\\int_{[0,1]}dt=1$ 与 $\\int_\\Delta dx\\wedge dy=1/2$ 得到估计。|将 $\\omega=P\\,dx+Q\\,dy$ 依次拉回到 $[AB]$、$[BC]$、$[CA]$，$dt$ 的系数分别为$$P(t,0),\\qquad (Q-P)(1-t,t),\\qquad -Q(0,1-t).$$三者的一致范数均不超过 $\\|P\\|_\\infty+\\|Q\\|_\\infty$。由线性性，对固定的链 $c$ 有 $\\lvert\\langle c,\\omega\\rangle_k\\rvert\\le C_c\\|\\omega\\|_\\infty$。|逐个一致逼近系数。将估计用于 $\\omega_m-\\omega_\\ell$，可知配对值为柯西列。两列逼近同一形式时，其差一致趋于零，故对应极限相同。连续性强制延拓取此极限。"
 ],[
   "Continuous extension on the triangle",
   "Let $R=\\mathbb R[x,y]$. In degrees $k=0,1,2$ the pairing has a unique continuous extension to $\\Omega^k_{\\mathrm{cont}}(\\Delta)=C(\\Delta)\\otimes_R\\Omega^k$ in the uniform norm on coefficients. If polynomial forms $\\omega_m$ tend uniformly to $\\omega$, then for $c\\in C_k(\\Delta)$,",
   "<b>Bounds.</b> For $g\\ge0$, take $G'=g$. The mean value theorem gives $G(1)-G(0)\\ge0$. For $H\\ge0$, take $Q_x=H$. Then $Q(1-t,t)-Q(0,t)\\ge0$. Dimension reduction gives positivity on the triangle as well. Hence$$\\left\\lvert\\int_{[0,1]}g\\,dt\\right\\rvert\\le\\|g\\|_\\infty,\\qquad\\left\\lvert\\int_\\Delta H\\,dx\\wedge dy\\right\\rvert\\le\\tfrac12\\|H\\|_\\infty.$$<b>Existence and uniqueness.</b> Pull each edge back to the interval. The bounds and completeness give the limit. Density of polynomial forms gives uniqueness.",
   "Apply positivity to $\\|g\\|_\\infty\\pm g$ and $\\|H\\|_\\infty\\pm H$, using $\\int_{[0,1]}dt=1$ and $\\int_\\Delta dx\\wedge dy=1/2$.|Pulling $\\omega=P\\,dx+Q\\,dy$ back to $[AB]$, $[BC]$ and $[CA]$ gives the respective coefficients of $dt$.$$P(t,0),\\qquad (Q-P)(1-t,t),\\qquad -Q(0,1-t).$$Each has uniform norm at most $\\|P\\|_\\infty+\\|Q\\|_\\infty$. For a fixed chain $c$, linearity gives $\\lvert\\langle c,\\omega\\rangle_k\\rvert\\le C_c\\|\\omega\\|_\\infty$.|Approximate the coefficients uniformly. Applying the estimate to $\\omega_m-\\omega_\\ell$ makes the values Cauchy. Two approximations of the same form differ by a sequence tending uniformly to zero, so the limits agree. Continuity forces this limit."
 ],["\\langle c,\\omega\\rangle_k=\\lim_{m\\to\\infty}\\langle c,\\omega_m\\rangle_k."]);
 set('smooth',[
   "三角形上 C¹ 微分形式的 Stokes 公式",
   "设 $\\omega=P\\,dx+Q\\,dy$，其中 $P,Q$ 在标准三角形 $\\Delta$ 的邻域上为 $C^1$ 函数。边界按逆时针定向。则",
   "记 $D_xQ(t)=Q(1-t,t)-Q(0,t)$。取多项式 $q_m$ 一致逼近 $Q_x$，并取多项式 $F_m$ 使 $(F_m)_x=q_m$。在水平线段上用中值定理，得$$\\|D_xF_m-D_xQ\\|_\\infty\\le\\|q_m-Q_x\\|_\\infty\\to0.$$在多项式降维公式中取极限，得$$\\int_\\Delta Q_x\\,dx\\wedge dy=\\int_{[0,1]}D_xQ(t)\\,dt.$$同理，沿竖直线段得到 $P_y$ 对应的端点差 $P(t,1-t)-P(t,0)$。两式相减，恰为沿 $AB,BC,CA$ 的积分之和。"
 ],[
   "Stokes for C¹ forms on a triangle",
   "Take $\\omega=P\\,dx+Q\\,dy$ with $P,Q$ of class $C^1$ near the standard triangle $\\Delta$. Orient the boundary counterclockwise. Then",
   "Put $D_xQ(t)=Q(1-t,t)-Q(0,t)$. Take polynomials $q_m\\to Q_x$ uniformly and choose polynomials $F_m$ with $(F_m)_x=q_m$. The mean value theorem on horizontal segments gives$$\\|D_xF_m-D_xQ\\|_\\infty\\le\\|q_m-Q_x\\|_\\infty\\to0.$$Take limits in dimension reduction for polynomial forms to obtain$$\\int_\\Delta Q_x\\,dx\\wedge dy=\\int_{[0,1]}D_xQ(t)\\,dt.$$Vertical segments give the endpoint difference $P(t,1-t)-P(t,0)$ for $P_y$. Subtracting gives the sum of integrals along $AB,BC,CA$."
 ],["\\int_\\Delta(Q_x-P_y)\\,dx\\wedge dy=\\int_{\\partial\\Delta}(P\\,dx+Q\\,dy)."]);
};

window.triangleMap=(nodes,edges,en)=>{
 const l=(zh,eng)=>en?eng:zh;
 const node=(id,title,premise,formula,note)=>{
   const row=nodes.find(n=>n[0]===id);
   row.splice(1,4,title,premise,formula,note);
 };
 node('boundary',l('三角形的链复形','Triangle chains'),'$\\Delta=[ABC]$',
   'C_2\\xrightarrow{\\partial_2}C_1\\xrightarrow{\\partial_1}C_0',
   l('三条边按逆时针取向，$\\partial[ABC]=[AB]+[BC]+[CA]$。端点两两抵消，故 $\\partial^2=0$。','The three edges give $\\partial[ABC]=[AB]+[BC]+[CA]$. Their endpoints cancel, so $\\partial^2=0$.'));
 node('module',l('多项式微分形式','Polynomial forms'),'$R=\\mathbb R[x,y]$',
   'R\\xrightarrow{d}\\Omega^1\\xrightarrow{d}\\Omega^2',
   l('微分模以 $dx,dy$ 为基。平面上的闭多项式 $1$-形式与所有多项式 $2$-形式都有原形式。','The basis is $dx,dy$. Closed polynomial one-forms and all polynomial two-forms on the plane have polynomial primitives.'));
 node('construction',l('积分配对的存在与唯一性','Unique integration pairing'),'$k=0,1,2$',
   '\\langle\\cdot,\\cdot\\rangle_k:C_k\\times\\Omega^k\\to\\mathbb R',
   l('先在顶点求值，再用端点差定义边上的积分，最后用三条边定义面上的积分。','Evaluate at vertices, use endpoint differences on edges, then sum over the three edges for the face.'));
 node('dual',l('多项式 Stokes 公式','Polynomial Stokes'),l('多项式 $1$-形式 $\\omega$。','A polynomial one-form $\\omega$.'),
   '\\langle\\Delta,d\\omega\\rangle_2=\\langle\\partial\\Delta,\\omega\\rangle_1',
   l('对三角形和三条边积分，得到 $I_2d=\\partial^\\vee I_1$。','Integration over the triangle and its three edges gives $I_2d=\\partial^\\vee I_1$.'));
 node('smooth',l('三角形上的 Stokes 公式','Stokes on a triangle'),l('$\\Delta$ 上的 $C^1$ 微分 $1$-形式。','A $C^1$ one-form on $\\Delta$.'),
   '\\int_\\Delta d\\omega=\\int_{\\partial\\Delta}\\omega',
   l('一致逼近 $Q_x$ 和 $P_y$，用中值定理控制水平与竖直线段上的端点差。','Approximate $Q_x$ and $P_y$ uniformly. The mean value theorem bounds endpoint differences on horizontal and vertical segments.'));
 edges[0][3]=l('对 $\\mathbb R[x,y]$ 取微分模与外幂，得到 $dx,dy$ 和 $dx\\wedge dy$。','Take differentials and exterior powers of $\\mathbb R[x,y]$ to get $dx,dy$ and $dx\\wedge dy$.');
 edges[1][2]=l('从边到面','Edges to face');
 edges[1][3]=l('边上的原函数相差常数，面上的原形式相差 $dh$。端点差与 $\\partial^2=0$ 保证结果唯一。','Primitives differ by constants along edges and by $dh$ on the face. Endpoint differences and $\\partial^2=0$ give uniqueness.');
};

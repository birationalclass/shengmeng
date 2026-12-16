/* Section 4.4 classroom extension. The lesson iframe is one level below the course. */
(()=>{
'use strict';
const talk='../../../../talk/integral-closure/';
const t=(zh,en)=>window.CourseLanguage.language==='en'?en:zh;
const raw=String.raw;
const prose=(zh,en)=>window.GroupLessonMath.inline(t(zh,en));
const math=tex=>window.katex.renderToString(tex,{displayMode:true,throwOnError:true,strict:'ignore',output:'htmlAndMathml'});
const link=(href,label)=>`<a href="${talk}${href}" target="_blank" rel="noopener">${label} <span aria-hidden="true">↗</span></a>`;
const state={topic:'ufd',step:0,showNew:true,parameter:{cusp:0,node:-1}};

function lessons(){
 const curves=[
  [raw`t=\frac yx,\qquad Q(R)=\mathbb R(t)`,
   raw`在分式域中可除以非零多项式 \(x\)。即使 \(x\) 在原点取零，\(y/x\) 仍是分式域的元素。`,
   raw`The polynomial \(x\) is nonzero, so \(y/x\) lies in the fraction field even though \(x\) vanishes at the origin.`],
  [raw`B=R[t]=R+Rt=\mathbb R[t]=\bar R`,
   raw`由首一二次方程，\(t\) 的高次幂都能降到一次。于是 \(B\) 是 \(R\) 的有限扩张。实系数一元多项式环是欧几里得整环，故整闭。应用判别法即得结论。`,
   raw`The monic quadratic reduces all powers to degree at most one. Thus \(B\) is finite over \(R\). The polynomial ring over the reals is Euclidean and hence integrally closed. Apply the criterion.`]
 ];
 return {
  ufd:{label:'UFD',title:t('唯一分解整环必整闭','Every UFD is integrally closed'),
   steps:[
    [raw`u=\frac ab\in Q(R),\qquad \gcd(a,b)=1`,
     raw`设 \(R\) 是唯一分解整环。取在 \(R\) 上整的分式 \(u\)。利用唯一分解，把分子和非零分母的公共素因子全部约去。`,
     raw`Let \(R\) be a UFD and \(u\) a fraction integral over \(R\). Unique factorization lets us cancel all common prime factors of the numerator and nonzero denominator.`],
    [raw`a^n+c_{n-1}a^{n-1}b+\cdots+c_0b^n=0`,
     raw`把 \(u=a/b\) 代入首一方程，两边同乘 \(b^n\)。首项恰好是 \(a^n\)，其余各项都含因子 \(b\)。`,
     raw`Substitute \(u=a/b\) in a monic equation with coefficients \(c_i\in R\) and multiply by \(b^n\). The first term is exactly \(a^n\). All the other terms contain \(b\).`],
    [raw`p\mid b\ \Longrightarrow\ p\mid a^n\ \Longrightarrow\ p\mid a`,
     raw`若 \(b\) 不是单位，则有素因子 \(p\)。由上式 \(b\mid a^n\)，故 \(p\mid a\)，与分子分母互素矛盾。`,
     raw`If \(b\) were a nonunit, it would have a prime factor \(p\). Since \(b\mid a^n\), the prime \(p\) would divide \(a\), contradicting coprimality.`],
    [raw`b\in R^\times\ \Longrightarrow\ u\in R,\qquad \bar R=R`,
     raw`分母可逆，故每个在 \(R\) 上整的分式都属于 \(R\)。反过来，任意 \(r\in R\) 都满足首一方程 \(T-r=0\)。`,
     raw`The denominator is a unit, so every integral fraction belongs to \(R\). Conversely, every \(r\in R\) satisfies the monic equation \(T-r=0\).`]
   ]},
  integral:{label:t('整性','Integrality'),title:t('整闭包为何整闭','Why the integral closure is integrally closed'),
   steps:[
    [raw`R[u]=R+Ru+\cdots+Ru^{d-1}`,
     raw`设 \(R\subseteq L\)，\(L\) 为域。若 \(u\in L\) 满足 \(d\) 次首一方程，反复降次即得上式。因而 \(R[u]\) 作为 \(R\) 模有限生成，称为 \(R\) 的有限扩张。`,
     raw`Let the field \(L\) contain \(R\). If \(u\in L\) satisfies a monic equation of degree \(d\), reducing higher powers gives the displayed formula. Thus \(R[u]\) is a finite extension of \(R\), meaning finitely generated as an \(R\)-module.`],
    [raw`(uI-M)b=0\ \Longrightarrow\ \det(uI-M)=0`,
     raw`反过来，若中间环 \(B\) 是 \(R\) 的有限扩张，取 \(B\) 的一组模生成元排成列 \(b\)。对 \(u\in B\)，将各个 \(ub_i\) 表成生成元的线性组合，得到 \(ub=Mb\)，矩阵 \(M\) 的元素在 \(R\) 中。列 \(b\) 非零，故行列式为零。这给出 \(u\) 的首一方程。`,
     raw`Conversely, let an intermediate ring \(B\) be finite over \(R\). Write a set of module generators as a column \(b\). For \(u\in B\), express each \(ub_i\) in these generators, giving \(ub=Mb\) with \(M\) over \(R\). The nonzero column \(b\) forces the determinant to vanish, giving a monic equation for \(u\).`],
    [raw`u,v\in\bar R^L\ \Longrightarrow\ u\pm v,uv\in\bar R^L`,
     raw`定理 3.1　若 \(u,v\) 的首一方程次数分别为 \(d,e\)，则 \(R[u,v]\) 由 \(u^iv^j\)（\(0\le i<d,\ 0\le j<e\)）作为 \(R\) 模生成。上一步说明其中每个元素都在 \(R\) 上整。故整元构成子环。`,
     raw`Theorem 3.1. Given monic equations of degrees \(d,e\), the products \(u^iv^j\) with \(0\le i<d,\ 0\le j<e\) generate \(R[u,v]\) as an \(R\)-module. By the preceding step, all its elements are integral. Thus the integral elements form a subring.`],
    [raw`z^n+c_{n-1}z^{n-1}+\cdots+c_0=0`,
     raw`定理 3.2　设 \(A\) 是 \(L\) 中包含 \(R\) 的子环，其中每个元素都在 \(R\) 上整。若 \(z\in L\) 在 \(A\) 上整，取上式，其中 \(c_i\in A\)。只需处理这有限多个系数。`,
     raw`Theorem 3.2. Let \(A\) be a subring of \(L\) containing \(R\) and integral over \(R\). For \(z\in L\) integral over \(A\), choose the displayed equation with \(c_i\in A\). We need only these finitely many coefficients.`],
    [raw`c_0^{i_0}\cdots c_{n-1}^{i_{n-1}}z^j,\quad i_k<d_k,\ j<n`,
     raw`设 \(c_k\) 满足 \(d_k\) 次首一方程。先对 \(z\) 降次，再对各 \(c_k\) 降次。上面这些非负指数的单项式便生成 \(R[c_0,\ldots,c_{n-1},z]\) 这个 \(R\) 模。因此 \(z\) 在 \(R\) 上整，这就是整性的传递。`,
     raw`Let \(c_k\) satisfy a monic equation of degree \(d_k\). Reduce powers of \(z\) first and then powers of the coefficients. The displayed monomials with nonnegative exponents generate \(R[c_0,\ldots,c_{n-1},z]\) as an \(R\)-module. Hence \(z\) is integral over \(R\). This proves transitivity.`],
    [raw`A=\bar R^L,\qquad Q(A)\subseteq L,\qquad \bar A=A`,
     raw`引理 3.3　由定理 3.1，\(A\) 是域 \(L\) 的子环。取在 \(A\) 上整的 \(z\in Q(A)\)。由定理 3.2，\(z\) 在 \(R\) 上整。又 \(z\in L\)，故 \(z\in A\)。因此 \(A\) 是整闭整环。`,
     raw`Lemma 3.3. By Theorem 3.1, \(A\) is a subring of the field \(L\). Take \(z\in Q(A)\) integral over \(A\). Theorem 3.2 makes \(z\) integral over \(R\). Since \(z\in L\), we have \(z\in A\). Thus \(A\) is integrally closed.`]
   ]},
  criterion:{label:t('判别法','Criterion'),title:t('判别法 3.5 · 如何算出整闭包','Criterion 3.5 · Finding the integral closure'),
   steps:[
    [raw`R\subseteq B\subseteq Q(R),\qquad Q(B)=Q(R)`,
     raw`取中间环 \(B\)。因 \(B\) 中的元素都是 \(R\) 的分式，两环的分式域相同。\(B=\bar R\) 当且仅当 \(B\) 在 \(R\) 上整且自身整闭。必要性由整闭包的定义和引理 3.3 得到。下面证明充分性。`,
     raw`Choose an intermediate ring \(B\). The fraction fields agree since every element of \(B\) is a fraction over \(R\). Then \(B=\bar R\) if and only if \(B\) is integral over \(R\) and integrally closed. Necessity follows from the definition and Lemma 3.3. For sufficiency, we prove both inclusions.`],
    [raw`B=Rb_1+\cdots+Rb_m\ \Longrightarrow\ B\subseteq\bar R`,
     raw`由定义，\(B\) 在 \(R\) 上整就给出第一个包含。常用的充分条件是 \(B\) 作为 \(R\) 模有限生成，即 \(B\) 是 \(R\) 的有限扩张。生成元无需线性无关。`,
     raw`Integrality gives the first inclusion by definition. A useful sufficient condition is that \(B\) be a finite extension of \(R\), meaning finitely generated as an \(R\)-module. The generators need not be independent.`],
    [raw`u\in\bar R\ \Longrightarrow\ u\in Q(B),\quad u\in B`,
     raw`若 \(u\) 满足系数在 \(R\) 中的首一方程，同一个方程的系数也在 \(B\) 中。又 \(u\in Q(B)\)，由 \(B\) 整闭得 \(u\in B\)。故 \(\bar R\subseteq B\)。`,
     raw`A monic equation over \(R\) is also monic over \(B\). As \(u\in Q(B)\) and \(B\) is integrally closed, we obtain \(u\in B\). Thus \(\bar R\subseteq B\).`]
   ]},
  lattice:{label:t('格点','Lattice'),title:t('二次整数环中缺少的整元','A missing algebraic integer'),
   steps:[
    [raw`s=\sqrt{-3},\quad R=\mathbb Z[s],\quad \omega=\frac{1+s}{2}`,
     raw`取虚部为正的平方根。每个旧格点都形如 \(m+ns\)，其中 \(m,n\in\mathbb Z\)。\(\omega\) 位于一个矩形中心，属于 \(Q(R)\) 却不在 \(R\) 中。`,
     raw`Take the square root with positive imaginary part. Each original point has the form \(m+ns\) with \(m,n\in\mathbb Z\). At a rectangle’s center, \(\omega\) belongs to \(Q(R)\) but lies outside \(R\).`],
    [raw`\omega^2-\omega+1=0,\qquad B=R+R\omega=\mathbb Z[\omega]`,
     raw`首一方程说明 \(\omega\) 在 \(R\) 上整。由 \(s=2\omega-1\)，添加 \(\omega\) 后只多出一族格点 \(\omega+R\)。所以 \(B\) 是 \(R\) 的有限扩张。`,
     raw`This monic equation makes \(\omega\) integral. Since \(s=2\omega-1\), adjoining \(\omega\) adds just one coset, \(\omega+R\). The extension \(B\) is finite over \(R\).`],
    [raw`\lvert u+v\omega\rvert^2=u^2+uv+v^2\le\frac34<1`,
     raw`任取 \(\alpha,\beta\in B\)，\(\beta\ne0\)。将 \(\alpha/\beta\) 在基 \(1,\omega\) 下的两个坐标分别取最近整数得到 \(q\in B\)。误差 \(u,v\) 的绝对值都不超过 \(1/2\)。`,
     raw`For \(\alpha,\beta\in B\) with \(\beta\ne0\), round the two coordinates of \(\alpha/\beta\) in the basis \(1,\omega\) to get \(q\in B\). Each error \(u,v\) has absolute value at most \(1/2\).`],
    [raw`N(\alpha-\beta q)<N(\beta),\qquad \bar R=\mathbb Z[\omega]`,
     raw`取 \(N(z)=|z|^2\)，它在 \(B\) 上取非负整数值。余数的范数严格变小，故 \(B\) 是欧几里得整环，因而整闭。由判别法得到整闭包。`,
     raw`The norm \(N(z)=|z|^2\) takes nonnegative integer values on \(B\) and decreases for the remainder. Hence \(B\) is Euclidean and integrally closed. The criterion gives the result.`]
   ]},
  cusp:{label:t('尖点','Cusp'),title:t('尖点 · 原点有一个原像','Cusp · One point over the origin'),
   steps:[
    [raw`y^2=x^3,\qquad (x,y)=(t^2,t^3)`,
     raw`只有 \(t=0\) 映到原点。令 \(R=\mathbb R[t^2,t^3]\)，即由这两个坐标函数生成的子环。`,
     raw`Only \(t=0\) maps to the origin. The two coordinate functions generate the subring \(R=\mathbb R[t^2,t^3]\).`],
    curves[0],
    [raw`t\notin R,\qquad t^2-x=0`,
     raw`由 \(t^2,t^3\) 组成的多项式没有一次项，故生成不了 \(t\)。但 \(t\) 满足首一方程 \(T^2-x=0\)，所以 \(R\) 不整闭。`,
     raw`A polynomial in \(t^2,t^3\) has no linear term, so it cannot equal \(t\). The monic equation \(T^2-x=0\) shows that \(R\) is not integrally closed.`],
    curves[1]
   ]},
  node:{label:t('结点','Node'),title:t('结点 · 原点有两个原像','Node · Two points over the origin'),
   steps:[
    [raw`y^2=x^2(x+1),\qquad (x,y)=(t^2-1,t(t^2-1))`,
     raw`取 \(R=\mathbb R[x(t),y(t)]\)。在参数直线上分别选取 \(-1\) 与 \(1\)，两次都落在原点，沿着两条不同的分支经过它。`,
     raw`Take \(R=\mathbb R[x(t),y(t)]\). Select \(-1\) and \(1\) on the parameter line. They give the same point at the origin, approached along different branches.`],
    curves[0],
    [raw`t\notin R,\qquad t^2-(x+1)=0`,
     raw`每个 \(f\in R\) 都是 \(x,y\) 的多项式，故 \(f(-1)=f(1)\)。函数 \(t\) 能区分这两个点，故 \(t\notin R\)。它满足首一方程，所以 \(R\) 不整闭。`,
     raw`Every \(f\in R\) is a polynomial in \(x,y\), so \(f(-1)=f(1)\). The function \(t\) separates these two points and lies outside \(R\). Its monic equation shows that \(R\) is not integrally closed.`],
    curves[1]
   ]}
 };
}

function lattice(){
 let dots='';
 const dx=40,dy=Math.sqrt(3)*dx;
 for(let i=-4;i<=4;i++)for(let j=-1;j<=1;j++){
  dots+=`<circle cx="${200+dx*i}" cy="${90-dy*j}" r="3.4"/>`;
  if(i<4&&j<1)dots+=`<circle class="ic-extra" cx="${200+dx*(i+.5)}" cy="${90-dy*(j+.5)}" r="4.1"/>`;
 }
 return `<svg viewBox="0 0 400 180" role="img" aria-label="${t('复平面上的矩形格点与每个矩形的中心','Rectangular lattice points and the centers of the rectangles in the complex plane')}">
 <path class="ic-axis" d="M12 90H388 M200 6V174" />
 <rect x="200" y="${90-dy}" width="40" height="${dy}" class="ic-cell"/>
 ${dots}<text x="181" y="110">0</text><text x="236" y="110">1</text><text x="183" y="26">s</text>
 <text class="ic-extra" x="231" y="60">ω</text></svg>
 <div class="ic-buttons"><button type="button" data-new aria-pressed="${state.showNew}">${t('显示新增格点','Show additional points')} · ω + R</button></div>`;
}
const parameterX=p=>104+60*p;
function coordinates(node,p){
 const x=p*p-(node?1:0),y=p*x;
 return {x,y,cx:(node?298:226)+x*(node?70:74),cy:85-y*(node?41:23)};
}
function curve(node){
 let d='';
 for(let i=-140;i<=140;i++){
  const {cx,cy}=coordinates(node,i/100);
  d+=(d?'L':'M')+cx.toFixed(2)+' '+cy.toFixed(2);
 }
 const marked=node?[-1,1]:[0],x0=coordinates(node,0).cx+(node?70:0);
 return `<svg viewBox="0 0 400 170" role="img" aria-label="${t('左图是参数直线，右图标出曲线上的对应点。','Parameter line on the left and the corresponding point on the curve on the right.')}">
 <path class="ic-axis" d="M12 85H196 M220 85H392 M${x0} 6V164"/>
 <path class="ic-path" d="${d}"/>
 <g class="ic-labels"><text x="100" y="46">t</text><text x="382" y="103">x</text><text x="${x0+7}" y="20">y</text>
 ${[-1,0,1].map(v=>`<path class="ic-axis" d="M${parameterX(v)} 80v10"/><text x="${parameterX(v)}" y="109" text-anchor="middle">${v===-1?'−1':v}</text>`).join('')}</g>
 ${marked.map(v=>`<circle cx="${parameterX(v)}" cy="85" r="4"/>`).join('')}
 <circle cx="${x0}" cy="85" r="4"/>
 <circle class="ic-pin" data-parameter cy="85" r="6"/><circle class="ic-pin" data-image r="6"/></svg>
 <label class="ic-slider"><output for="ic-range"></output><input id="ic-range" aria-label="${t('参数 t','Parameter t')}" type="range" min="-1.4" max="1.4" step=".01" value="${state.parameter[state.topic]}"></label>
 <div class="ic-buttons">${marked.map(v=>`<button type="button" data-snap="${v}">t = ${v===-1?'−1':v}</button>`).join('')}</div>`;
}
function diagram(topic){
 if(topic==='lattice')return lattice();
 if(topic==='node'||topic==='cusp')return curve(topic==='node');
 const labels=topic==='ufd'?['ED','PID','UFD',t('整闭','Integrally closed')]:topic==='integral'?['R','A','L']:['R','B','Q(R)'];
 return `<div class="ic-implication">${labels.map((name,i)=>`${i?`<i>${topic==='ufd'?'⇒':'⊆'}</i>`:''}<span>${name}</span>`).join('')}</div>`;
}
function mount(root){
 const all=lessons(),$=sel=>root.querySelector(sel);
 const refresh=()=>{window.dispatchEvent(new Event('lesson-math-changed'));window.LessonScreen?.refresh();};
 root.innerHTML=`<div class="ic-lesson">
 <div class="ic-resources">${link('',t('课堂演示 · 两节各 45 分钟','Class presentation · 2 × 45 min'))}${link('notes.pdf',t('讲义 PDF · 8 页','Notes · 8-page PDF'))}</div>
 <div class="ic-topics" role="group" aria-label="${t('整闭包专题','Integral closure topics')}">${Object.entries(all).map(([topic,item])=>`<button type="button" data-topic="${topic}">${item.label}</button>`).join('')}</div>
 <h3></h3><div class="ic-diagram"></div>
 <div id="proof-board" aria-live="polite"></div>
 <div class="ic-buttons ic-proof-controls"><button id="proof-back" type="button">${t('← 上一步','← Back')}</button><span></span><button id="proof-next" type="button"></button></div>
 <div class="ic-resources ic-jumps">${['lattice','cusp','node'].map((topic,i)=>link('#'+topic,t(['格点演示','尖点演示','结点演示'][i],['Lattice demo','Cusp demo','Node demo'][i]))).join('')}</div></div>`;
 const back=$('#proof-back'),next=$('#proof-next');
 function proof(){
  const steps=all[state.topic].steps,[tex,zh,en]=steps[state.step],done=state.step===steps.length-1;
  $('#proof-board').innerHTML=math(tex)+`<p>${prose(zh,en)}</p>`;
  back.disabled=state.step===0;
  next.disabled=done;
  next.dataset.proofComplete=String(done);
  next.textContent=done?t('证明完成','Complete'):t('下一步 →','Next →');
  $('.ic-proof-controls span').textContent=`${state.step+1} / ${steps.length}`;
  refresh();
 }
 function track(){
  const p=Number($('#ic-range').value),{x,y,cx,cy}=coordinates(state.topic==='node',p);
  state.parameter[state.topic]=p;
  $('[data-parameter]').setAttribute('cx',parameterX(p));
  $('[data-image]').setAttribute('cx',cx);
  $('[data-image]').setAttribute('cy',cy);
  $('output').textContent=`t = ${p.toFixed(2)}   ↦   (${x.toFixed(2)}, ${y.toFixed(2)})`;
  root.querySelectorAll('[data-snap]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.snap)===p)));
 }
 function draw(){
  root.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===state.topic)));
  $('.ic-lesson h3').textContent=all[state.topic].title;
  const view=$('.ic-diagram');
  view.innerHTML=diagram(state.topic);
  if(state.topic==='lattice'){
   const toggle=$('[data-new]');
   view.classList.toggle('ic-hide-new',!state.showNew);
   toggle.onclick=()=>{
    state.showNew=!state.showNew;
    view.classList.toggle('ic-hide-new',!state.showNew);
    toggle.setAttribute('aria-pressed',String(state.showNew));
   };
  }else if($('#ic-range')){
   $('#ic-range').oninput=track;
   root.querySelectorAll('[data-snap]').forEach(b=>b.onclick=()=>{$('#ic-range').value=b.dataset.snap;track();});
   track();
  }
  proof();
 }
 root.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{
  if(state.topic===b.dataset.topic)return;
  state.topic=b.dataset.topic;state.step=0;
  draw();
 });
 back.onclick=()=>{state.step--;proof();};
 next.onclick=()=>{state.step++;proof();};
 draw();
 return ()=>{}; // Event handlers belong to the replaced subtree.
}
window.IntegralClosure={mount};
})();

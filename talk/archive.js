(() => {
'use strict';
const $ = selector => document.querySelector(selector);
const categories = {
  all: ['All', '全部'],
  academic: ['Research', '学术报告'],
  outreach: ['Outreach', '科普报告'],
  classroom: ['Classroom', '课堂报告']
};
const talks = [
  {category:'classroom',plate:6,bilingual:true,slug:'pid-jordan',date:['31 Dec','12 月 31 日'],
    type:['Algebra I  /  Class 24','代数学 I  /  第 24 次课'],venue:['East China Normal University','华东师范大学'],time:['13:50 – 15:35','13:50 – 15:35'],
    title:['Finitely Generated Torsion Modules over a PID and Their Applications','主理想整环上的<br>有限生成挠模及其应用'],
    listTitle:['Finitely Generated Torsion Modules over a PID','主理想整环上的有限生成挠模及其应用'],
    info:['Localize at a prime to isolate one primary component. See how cyclic summands give the Jordan blocks of a complex matrix and the cyclic factors of a finite abelian group.','在素理想处局部化，读出相应的主分量。把主分量分解成循环模，就能写出复矩阵的若当标准型，也能得到有限阿贝尔群的循环分解。']},
  {category:'outreach',plate:5,bilingual:true,slug:'algebraic-analysis',date:['30 Dec','12 月 30 日'],type:['Outreach','科普报告'],venue:['Interactive talk','交互演示'],title:['Mathematical Analysis through Algebra','代数学视角下的数学分析'],info:['Define integration on a monomial basis and prove Stokes’ formula for polynomial one-forms on a triangle. Extend the integral by continuity, then combine the triangles to obtain the surface formula.','从多项式环与微分模出发，在单项式基上定义积分，纯代数地证明三角形上的多项式 Stokes 公式。再用连续延拓与三角剖分，推得曲面上的 Stokes 公式。']},
  {category:'classroom',plate:4,bilingual:true,slug:'discrete-valuation-rings',date:['19 Dec','12 月 19 日'],type:['Algebra I  /  Supplement','代数学 I  /  专题'],venue:['East China Normal University','华东师范大学'],time:['30 minutes','30 分钟'],title:['Discrete Valuation<br>Rings','离散赋值环'],info:['See how valuation rings fit among integral domains. Prove the height-one localization theorem and use valuations to test whether a sum of algebraic numbers is rational.','从赋值环与整除性的关系出发，证明诺特整闭整环在高度一素理想处的局部化是离散赋值环，再用赋值判断两个代数数之和是否为有理数。']},
  {category:'academic',plate:3,bilingual:true,slug:'birational-dynamics-cqut-2026',date:['18 Dec','12 月 18 日'],type:['Research seminar','学术报告'],venue:['Chongqing University of Technology','重庆理工大学'],title:['Birational Geometry for Complex Dynamics','复动力系统的双有理几何'],info:['Follow an orbit of a power map, separate the branches of a node, and see why a Kummer surface points us toward equivariant log canonical small models.','从幂映射的轨道出发，观察结点的两支如何分开，再用 Kummer 曲面解释为什么要寻找等变的对数典范小模型。']},
  {category:'classroom',plate:0,notes:true,slug:'integral-closure',date:['17 Dec','12 月 17 日'],type:['Algebra I  /  Class 21','代数学 I  /  第 21 次课'],venue:['East China Normal University','华东师范大学'],time:['13:50 – 15:35  ·  Two 45-minute lessons','13:50 – 15:35  ·  两课时，各 45 分钟'],title:['Integrally Closed<br>Domains','整闭整环'],info:['Follow a missing element from a lattice to a singular curve. One parameter smooths a cusp and separates the two branches of a node.','从二次整数环中缺少的格点出发，找回曲线坐标环中的参数，观察尖点的光滑化与结点两支的分离。']},
  {category:'classroom',plate:1,slug:'ring-geometry',date:['03 Dec','12 月 3 日'],type:['Algebra I  /  Class 18','代数学 I  /  第 18 次课'],venue:['East China Normal University','华东师范大学'],time:['Periods 7 – 8','第 7 – 8 节'],title:['Rings <em>and</em><br>Geometry','环与几何'],info:['Move a line through a parabola. As two intersections merge, the quotient ring remembers the double point.','让直线穿过抛物线。当两个交点重合时，商环怎样保留交点的重数？']},
  {category:'academic',plate:2,slug:'equivariant-lc-models-nus-2026',date:['19 Nov','11 月 19 日'],type:['Research seminar','学术报告'],venue:['National University of Singapore','新加坡国立大学'],time:['13:00  ·  Singapore','13:00  ·  新加坡'],title:['Birational Geometry for Complex Dynamics','复动力系统的双有理几何'],info:['From projective orbits to equivariant log canonical models. Explore normalization, resolution and the minimal model program through the iterates of a power map.','从射影轨道到等变小对数典范模型。由射影平面上的幂映射出发，考察正规化、解消与极小模型纲领。']}
];
const ui = [...document.querySelectorAll('[data-cn]')].map(el => [el,[el.textContent,el.dataset.cn]]);
const plate = inkPlate($('#plate')), thumbs = [];
const group = key => talks.filter(t => key === 'all' || t.category === key);
const pad = n => String(n).padStart(2,'0');
let category, c, visible, i = 0;
const link = t => './' + t.slug + '/' + (t.bilingual ? '?lang=' + (c ? 'zh' : 'en') : '');
function filterURL(key) {
  const url = new URL(location.href);
  if (key === 'all') url.searchParams.delete('category');
  else url.searchParams.set('category',key);
  url.hash = '';
  return url;
}
for (const key of Object.keys(categories)) {
  const a = document.createElement('a');
  a.dataset.category = key;
  a.innerHTML = '<span></span><small>' + group(key).length + '</small>';
  $('.categories').append(a);
}
function show() {
  const t = visible[i], href = link(t);
  const date = c ? '2026 年 ' + t.date[c] : t.date[c] + ' 2026';
  $('#copy').innerHTML = `<div class="copy">
    <div class="tag">${t.type[c]}</div>
    <h1 class="${t.category==='academic'||t.category==='outreach'||t.listTitle ? 'long' : ''}"><a href="${href}">${t.title[c]}</a></h1>
    <p>${t.info[c]}</p>
    <div class="meta">${t.venue[c]}<br>${date}${t.time ? ' &nbsp; · &nbsp; ' + t.time[c] : ''}</div>
    <div class="actions"><a class="open" href="${href}">${c?'打开交互演示':'Open interactive talk'} <b>↗</b></a>
      ${t.notes ? '<a class="pdf" href="'+href+'notes.pdf">'+(c?'课堂讲义':'Lecture notes')+' <small>PDF</small></a>' : ''}</div>
  </div>`;
  $('.browse').hidden = visible.length < 2;
  $('#counter').textContent = pad(i+1) + ' / ' + pad(visible.length);
  plate.set(t.plate);
  $('#plate').getAnimations().forEach(anim => anim.cancel());
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('#plate').animate([{opacity:.12,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:640,easing:'ease-out'});
}
function render() {
  const params = new URLSearchParams(location.search);
  c = +(params.get('lang') === 'zh');
  const key = params.get('category');
  const next = Object.keys(categories).includes(key) ? key : 'all';
  if (category !== next) i = 0;
  category = next;
  visible = group(category);
  document.documentElement.lang = c?'zh-Hans':'en';
  document.title = c?'报告 · 孟晟':'Talks · Sheng Meng';
  for (const [el,labels] of ui) el.textContent = labels[c];
  $('.tools').setAttribute('aria-label',c?'导航':'Navigation');
  const labels = [['Homepage','主页'],['Talk archive','报告目录'],
    c ? ['Switch to English','切换到英文'] : ['Switch to Chinese','切换到中文']];
  document.querySelectorAll('.tools > *').forEach((button,j) => {
    button.setAttribute('aria-label',labels[j][c]);
    button.title = labels[j][c]+' · '+labels[j][1-c];
  });
  $('#prev').setAttribute('aria-label',c?'上一场':'Previous talk');
  $('#next').setAttribute('aria-label',c?'下一场':'Next talk');
  $('.categories').setAttribute('aria-label',c?'报告分类':'Talk categories');
  $('.categories').hidden = false;
  for (const a of document.querySelectorAll('[data-category]')) {
    const key = a.dataset.category;
    a.href = filterURL(key);
    if (a.closest('.categories')) {
      a.querySelector('span').textContent = categories[key][c];
      if (key === category) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
  }
  thumbs.splice(0).forEach(t => t.destroy());
  $('.feature').setAttribute('aria-label',c?'精选报告':'Featured talk');
  $('.feature').hidden = !visible.length;
  $('#empty').hidden = !!visible.length;
  $('#list').innerHTML = visible.map(t => `<a class="row" href="${link(t)}">
    <time>${t.date[c]}</time><canvas aria-hidden="true"></canvas>
    <div><h3>${(t.listTitle || t.title)[c].replace('<br>',' ')}</h3><span>${t.venue[c]}</span></div>
    <small>${t.type[c]}</small><b>↗</b></a>`).join('');
  document.querySelectorAll('.row canvas').forEach((el,j) => thumbs.push(inkPlate(el,visible[j].plate,true)));
  if (visible.length) show();
  else {
    $('#copy').replaceChildren();
    $('#counter').textContent = '';
  }
}
$('main').addEventListener('click', event => {
  const a = event.target.closest('a[data-category]');
  if (!a || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (a.href === location.href) return;
  history.pushState(null,'',a.href);
  render();
  if (a.closest('#empty')) $('.categories a').focus();
});
$('#lang').onclick = () => {
  const url = new URL(location.href);
  url.searchParams.set('lang',c?'en':'zh');
  history.replaceState(null,'',url);
  render();
};
window.addEventListener('popstate',render);
$('#prev').onclick = () => { i=(i+visible.length-1)%visible.length; show() };
$('#next').onclick = () => { i=(i+1)%visible.length; show() };
render();
})();

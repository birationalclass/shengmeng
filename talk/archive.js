(() => {
const $=s=>document.querySelector(s);
const talks=[
  {slug:'integral-closure',date:['17 Dec','12 月 17 日'],type:['Algebra I  /  Class 21','代数学 I  /  第 21 次课'],venue:['East China Normal University','华东师范大学'],time:['13:50 – 15:35  ·  Two 45-minute lessons','13:50 – 15:35  ·  两课时，各 45 分钟'],title:['Integral Closure <em>&amp;</em><br>Finite Extensions','整闭包与有限扩张'],info:['Follow a missing element from a lattice to a singular curve. One parameter smooths a cusp and separates the two branches of a node.','从二次整数环中缺少的格点出发，找回曲线坐标环中的参数，观察尖点的光滑化与结点两支的分离。']},
  {slug:'ring-geometry',date:['03 Dec','12 月 3 日'],type:['Algebra I  /  Class 18','代数学 I  /  第 18 次课'],venue:['East China Normal University','华东师范大学'],time:['Periods 7 – 8','第 7 – 8 节'],title:['Rings <em>and</em><br>Geometry','环与几何'],info:['Move a line through a parabola. As two intersections merge, the quotient ring remembers the double point.','让直线穿过抛物线。当两个交点重合时，商环怎样保留交点的重数？']},
  {slug:'equivariant-lc-models-nus-2026',date:['19 Nov','11 月 19 日'],type:['Research seminar','学术报告'],venue:['National University of Singapore','新加坡国立大学'],time:['13:00  ·  Singapore','13:00  ·  新加坡'],title:['Birational Geometry for Complex Dynamics','复动力系统的双有理几何'],info:['From projective orbits to equivariant log canonical models. Explore normalization, resolution and the minimal model program through the iterates of a power map.','从射影轨道到等变小对数典范模型。由射影平面上的幂映射出发，考察正规化、解消与极小模型纲领。']}
];
let i=0,c=+(new URLSearchParams(location.search).get('lang')==='zh');
const ui=[...document.querySelectorAll('[data-cn]')].map(el=>[el,[el.textContent,el.dataset.cn]]);
const plate=inkPlate($('#plate')),thumbs=[];
function show(){
 const t=talks[i],href='./'+t.slug+'/';
 $('#copy').innerHTML='<div class="copy"><div class="tag">'+t.type[c]+'</div><h1 class="'+(i===2?'long':'')+'"><a href="'+href+'">'+t.title[c]+'</a></h1><p>'+t.info[c]+'</p><div class="meta">'+t.venue[c]+'<br>'+(c?'2026 年 '+t.date[c]:t.date[c]+' 2026')+' &nbsp; · &nbsp; '+t.time[c]+'</div><div class="actions"><a class="open" href="'+href+'">'+(c?'打开交互演示':'Open interactive talk')+' <b>↗</b></a>'+(i===0?'<a class="pdf" href="'+href+'notes.pdf">'+(c?'课堂讲义':'Lecture notes')+' <small>PDF</small></a>':'')+'</div></div>';
 $('#counter').textContent='0'+(i+1)+'  /  03';
 plate.set(i);$('#plate').getAnimations().forEach(a=>a.cancel());
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#plate').animate([{opacity:.12,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:640,easing:'ease-out'});
}
function render(){
 document.documentElement.lang=c?'zh-Hans':'en';document.title=c?'报告 · 孟晟':'Talks · Sheng Meng';
 for(const [e,v]of ui)e.textContent=v[c];
 $('#lang').textContent=c?'EN':'中文';$('#lang').lang=c?'en':'zh-Hans';
 $('#prev').ariaLabel=c?'上一场':'Previous talk';$('#next').ariaLabel=c?'下一场':'Next talk';
 thumbs.splice(0).forEach(a=>a.destroy());
 $('#list').innerHTML=talks.map(t=>'<a class="row" href="./'+t.slug+'/"><time>'+t.date[c]+'</time><canvas aria-hidden="true"></canvas><div><h3>'+t.title[c].replace('<br>',' ')+'</h3><span>'+t.venue[c]+'</span></div><small>'+t.type[c]+'</small><b>↗</b></a>').join('');
 document.querySelectorAll('.row canvas').forEach((e,k)=>thumbs.push(inkPlate(e,k,true)));show();
}
$('#lang').onclick=()=>{c=1-c;render()};
$('#prev').onclick=()=>{i=(i+2)%3;show()};$('#next').onclick=()=>{i=(i+1)%3;show()};
render();
})();

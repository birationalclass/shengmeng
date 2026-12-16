/* A retained figure: text, connectors and geometric objects stay mounted across
   proof steps. Every animated edge owns a distance, including during reversal. */
(() => {
'use strict';
const navy='#142f4d', pine='#22685d', gold='#925913', muted='#48627c',clay='#a64e2a';
const svgNS='http://www.w3.org/2000/svg';
const clamp=x=>Math.max(0,Math.min(x,1));
const raw=(x)=>katex.renderToString(x.replaceAll('@','\\'),{strict:false,throwOnError:true});
function part(type,attrs,parent){
 const el=document.createElementNS(svgNS,type);
 for(const [a,b] of Object.entries(attrs))el.setAttribute(a,b);
 parent.append(el);return el;
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
/* The adjugate is built from a moving copy of the original matrix.
   Locations are fractions of a 600 x 395 drawing area. */
function mountAdjugate(host,initial){
 const root=document.createElement('div');root.className='adjDemo';host.replaceChildren(root);
 const m=tex=>'<span>'+raw(tex)+'</span>';
 function matrix(which){
  const adj=which==='adj';
  return '<div class="mat '+which+'">'+
   '<svg aria-hidden="true" viewBox="0 0 270 104"><path d="M19 3 C0 17 0 87 19 101 M251 3 C270 17 270 87 251 101"/></svg>'+
   '<div class="elm d1">'+m(adj?'u-m_{22}':'u-m_{11}')+'</div>'+
   '<div class="elm d2">'+m(adj?'u-m_{11}':'u-m_{22}')+'</div>'+
   ['12','21'].map((ij,i)=>'<div class="elm o'+i+'">'+(adj?'<span class="minus">−</span>':'')+m((adj?'':'-')+'m_{'+ij+'}')+'</div>').join('')+'</div>';
 }
 const mult=m('A^*A=@det(A)I_2=P(u)I_2');
 root.innerHTML='<div class="equations"><div class="adjExample">当 '+raw('m=2')+' 时</div>'+
  '<div class="given">'+m('@begin{cases}ue_1=m_{11}e_1+m_{12}e_2@@ue_2=m_{21}e_1+m_{22}e_2@end{cases}')+'</div>'+
  '<div class="original">'+m('A=')+matrix('alone')+m(',@quad AE=0')+'</div>'+
  '<div class="detBase">'+m('P(T)=@det(TI_2-M)')+'</div></div>'+
  '<div class="product"><div class="adjRule"><b>主对角线两项互换</b><b>副对角线两项变号</b></div>'+
  '<div class="matCaption"><span>伴随矩阵　'+raw('A^*')+'</span><span>原矩阵　'+raw('A')+'</span></div>'+
  '<div class="pair">'+matrix('adj')+'<div class="mul">·</div>'+matrix('source')+'</div>'+
  '<div class="productEnd"><div class="adjIdentity">'+mult+'</div>'+
  '<div class="expanded">'+m('P(u)=(u-m_{11})(u-m_{22})-m_{12}m_{21}')+'</div>'+
  '<div class="annihilate">'+m('0=A^*(AE)=P(u)E')+'</div></div></div>';
 const get=sel=>root.querySelector(sel);
 let stage=-1,running=[];
 const ease='cubic-bezier(.28,.67,.2,1)';
 function animate(sel,frames,delay,duration){
  if(reduced.matches)return;
  running.push(get(sel).animate(frames,{delay,duration,easing:ease,fill:'backwards'}));
 }
 function show(s){
  if(stage===s)return;
  const prev=stage;stage=s;
  running.forEach(anim=>anim.cancel());running=[];
  root.dataset.step=s;
  if(s===0){
   animate('.original',[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],390,910);
   animate('.detBase',[{opacity:0},{opacity:1}],1120,760);return;
  }
  const moving=prev<1;
  if(moving){
   const start=get('.source').getBoundingClientRect(),end=get('.adj').getBoundingClientRect();
   const w=(start.x-end.x)/end.width*100;
   animate('.source',[{opacity:.18,transform:'translateX(-53%)'},{opacity:1,transform:'none'}],0,760);
   animate('.matCaption',[{opacity:0},{opacity:1}],340,620);
   animate('.adj',[{opacity:0,transform:'translateX('+w+'%)'},{opacity:1,transform:'none'}],530,860);
   // Both diagonals travel along opposite arcs around the centre.
   for(const [i,sgn] of [['d1',1],['d2',-1]]){
    const w1=get('.adj').offsetWidth,h1=get('.adj').offsetHeight;
    const offset=(x,y)=>'translate('+x*w1*sgn+'px,'+y*h1*sgn+'px)';
    animate('.adj .'+i,[{transform:offset(.436,.477)},{transform:offset(.12,.47),offset:.48},{transform:'none'}],1450,1280);
   }
   for(const cell of ['.o0','.o1']){
    animate('.adj '+cell+' .minus',[{opacity:1,transform:'translateY(0)'},{opacity:1,offset:.3},{opacity:0,transform:'translateY(-65%)'}],2750,820);
   }
   animate('.adjRule b:first-child',[{opacity:.32},{opacity:1}],1210,700);
   animate('.adjRule b:last-child',[{opacity:.32},{opacity:1}],2590,680);
   animate('.mul',[{opacity:0},{opacity:1}],3400,580);
   animate('.productEnd',[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],3580,870);
  }
  animate(s===1?'.expanded':'.annihilate',[{opacity:0},{opacity:1}],moving?4100:240,850);
 }
 show(initial);
 return {update:show,destroy(){running.forEach(a=>a.cancel());root.remove()}};
}
// In Z[sqrt(2),sqrt(3)] the difference and product live in the very
// same finite span. Keep the generators in fixed columns across both steps.
function mountSubring(host,initial){
 const root=document.createElement('div');
 root.className='spanModel';
 const math=x=>'<span>'+raw(x)+'</span>';
 const letters=['1','u','v','uv'];

 const examples=[
  ['u^2v^2','2@cdot3','6@cdot 1'],
  ['u^3v^2','u@cdot u^2v^2','6u'],
  ['u^2v^3','v@cdot u^2v^2','6v'],
  ['u^3v^3','uv@cdot u^2v^2','6uv']
 ];
 const roots=[['u','2'],['v','3']].map(([x,n])=>
  '<div class="rootStudy"><div>'+math('T^2-'+n)+'</div><div>'+math(x+'^2-'+n+'=0')+'</div></div>').join('');
 const generators=letters.map((x,i)=>'<button type="button" aria-label="演示降次到 '+x+'" data-power="'+i+'">'+math(x)+'</button>').join('');
 const combination=(name,terms,description)=>
  '<button type="button" class="linearRow" aria-label="'+description+'">'+math(name)+terms.map(v=>'<span class="'+(v?'weight':'zero')+'">'+raw(String(v))+'</span>').join('')+'</button>';
 root.innerHTML=
  '<div class="exampleHeader">'+math('R=@mathbb Z,@quad L=@mathbb R,@qquad u=@sqrt{2},@quad v=@sqrt{3}')+'</div>'+
  '<div class="rootView">'+
   '<div class="initialRing">'+math('r@in@mathbb Z@quad@Longrightarrow@quad (T-r)@big|_{T=r}=0')+'</div>'+
   '<div class="rootPair">'+roots+'</div>'+
   '<div class="rootResult">'+math('u,v@in@overline{@mathbb Z}^{@,@mathbb R}')+'</div></div>'+
  '<div class="spanView">'+
   '<div class="generatorRow"><span>生成元</span>'+generators+'</div>'+
   '<div class="reduction"><div class="rules">'+math('u^2=2,@qquad v^2=3')+'</div>'+
    '<div class="worked"></div><div class="spanIdentity">'+math('A=@mathbb Z+@mathbb Zu+@mathbb Zv+@mathbb Zuv')+'</div>'+
    '<div class="detailHint">点选上方生成元，查看对应的降次</div></div>'+
   '<div class="combination">'+combination('u-v',[0,1,-1,0],'差的系数，零、一、负一、零')+
    combination('uv',[0,0,0,1],'积的系数，零、零、零、一')+
    '<div class="combinationIdentity"></div><div class="moduleResult">'+math('u-v,@ uv@in A@subseteq@overline{@mathbb Z}^{@,@mathbb R}')+'</div></div></div>';
 host.replaceChildren(root);
 const get=s=>root.querySelector(s),keys=Array.from(root.querySelectorAll('[data-power]')),rows=Array.from(root.querySelectorAll('.linearRow'));
 let step=-1,choice=1;
 function reduce(i){
  choice=i;
  keys.forEach((k,j)=>k.setAttribute('aria-pressed',String(i===j)));
  get('.worked').innerHTML=examples[i].map((part,j)=>'<span style="--j:'+j+'">'+raw((j?'=':'')+part)+'</span>').join('');
 }
 function combine(i){
  const coefficients=[[0,1,-1,0],[0,0,0,1]][i];
  keys.forEach((k,j)=>k.classList.toggle('termInUse',!!coefficients[j]));
  rows.forEach((r,j)=>r.setAttribute('aria-pressed',String(i===j)));
  get('.combinationIdentity').innerHTML=math(i===0?'u-v=1@cdot u+(-1)@cdot v=@sqrt2-@sqrt3':'uv=@sqrt2@cdot@sqrt3=@sqrt6');
 }
 keys.forEach((k,i)=>k.onclick=()=>reduce(i));
 rows.forEach((r,i)=>r.onclick=()=>combine(i));
 function show(s){
  if(step===s)return;
  step=s;root.dataset.step=s;
  keys.forEach(k=>{k.disabled=s!==1;k.removeAttribute('aria-pressed');k.classList.remove('termInUse')});
  if(s===1)reduce(choice);
  if(s===2)combine(0);
 }
 show(initial);
 return {update:show,destroy(){root.remove()}};
}

// Modulo 2 a single generator b can never separate all three coordinates.
// Keep the chosen b while moving between the hypothesis and contradiction.
function mountResidues(host,initial){
 const root=document.createElement('div');
 root.className='residueModel';
 const bit=(_,i)=>'<div class="bitColumn"><div class="bitName"></div>'+
  '<button type="button" data-bit="'+i+'"></button><div class="bitValue"></div></div>';
 const b=[1,0,0];
 root.innerHTML='<div class="residueHeading"></div><div class="bitGrid">'+b.map(bit).join('')+
  '</div><div class="bitCaption"></div><div class="bitResult" aria-live="polite"></div>';
 host.replaceChildren(root);
 const el=s=>root.querySelector(s),cols=Array.from(root.querySelectorAll('.bitColumn'));
 let step;
 function paint(){
  const coords=step?b:[1,0,0];
  const [i,j]=coords[0]===coords[1]?[0,1]:coords[0]===coords[2]?[0,2]:[1,2];
  cols.forEach((col,k)=>{
   const key=col.querySelector('button');
   const same=!!step&&coords[k]===coords[i];
   col.classList.toggle('equalBit',same);
   col.querySelector('.bitName').innerHTML=raw(step?'b_'+(k+1):'@mathbb F_2');
   key.disabled=!step;
   key.setAttribute('aria-label','第 '+(k+1)+' 个坐标为 '+coords[k]+(step?'，切换取值':''));
   if(key.dataset.value!==String(coords[k])){
    key.dataset.value=coords[k];key.innerHTML='<span>'+raw(String(coords[k]))+'</span>';
   }
   col.querySelector('.bitValue').innerHTML=raw(step?'f('+coords[k]+')':'@mathfrak p_'+(k+1));
  });
  const missing=coords.map((_,k)=>Number(k===i)).join(',');
  el('.bitCaption').innerHTML=step?raw('b_'+(i+1)+'=b_'+(j+1)+'@quad@Longrightarrow@quad f(b_'+(i+1)+')=f(b_'+(j+1)+')'):
   '三个投影的核在 '+raw('@mathcal O_K')+' 中给出三个素理想';
  el('.bitResult').innerHTML=step===2?'<span>'+raw('('+missing+')@notin@mathbb F_2[b]')+'</span>':
   step===1?'点选任一坐标，在 0 与 1 之间切换':raw('2@mathcal O_K=@mathfrak p_1@mathfrak p_2@mathfrak p_3');
 }
 cols.forEach((col,i)=>col.querySelector('button').onclick=()=>{b[i]=1-b[i];paint()});
 function show(s){
  step=s;root.dataset.step=s;
  el('.residueHeading').innerHTML=s?'取任意 '+raw('b=(b_1,b_2,b_3)@in@mathbb F_2^3'):
    raw('@theta@pmod{2@mathcal O_K}@quad@longmapsto@quad(1,0,0)');
  paint();
 }
 show(initial);
 return {update:show,destroy(){root.remove()}};
}

window.mountDiagram=function(host,kind,initial){
 if(kind==='subring')return mountSubring(host,initial);
 if(kind==='nonmonogenic')return mountResidues(host,initial);
 if(kind==='matrix')return mountAdjugate(host,initial);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.createElement('div');root.className='diagram';
 host.replaceChildren(root);
 const svg=part('svg',{viewBox:'0 0 600 395','aria-hidden':'true',class:'wires'},root);
 svg.innerHTML='<defs>'+
 '<linearGradient id="metal" gradientUnits="userSpaceOnUse" x1="64" x2="536" y1="60" y2="295"><stop stop-color="#a06615"/><stop offset=".4" stop-color="#e6bb64"/><stop offset=".7" stop-color="#a97325"/><stop offset="1" stop-color="#c18f3d"/></linearGradient>'+
 '<linearGradient id="cold" gradientUnits="userSpaceOnUse" x1="32" x2="536" y1="42" y2="345"><stop stop-color="#30597d"/><stop offset=".5" stop-color="#699eac"/><stop offset="1" stop-color="#214a67"/></linearGradient>'+
 '</defs>';
 // Silver-blue conductor with the silver edge ports of the formalization map.
 const defs=svg.querySelector('defs');
 function finish(id,stops){
  const g=part('linearGradient',{id,x1:0,x2:0,y1:0,y2:1},defs);
  for(const [offset,color,opacity=1] of stops)part('stop',{offset:offset+'%','stop-color':'#'+color,'stop-opacity':opacity},g);
 }
 finish('wireBase',[[0,'1c4261',.82],[23,'1d557b',.74],[45,'146481',.68],[63,'405673',.72],[80,'2f435e',.78],[100,'1f354d',.85]]);
 finish('wireCore',[[0,'447fa6'],[18,'3189b6'],[36,'2d9bc7'],[50,'819ebb'],[67,'4d6e92'],[82,'7f9fbb'],[100,'365472']]);
 finish('wireLight',[[0,'bde2f5',.58],[22,'aedefb',.71],[38,'baf3fe',.82],[56,'e1f6fa',.86],[78,'d2e8f2',.86],[100,'aecfe2',.65]]);
 finish('silverTerminal',[[0,'f5fcff'],[22,'a5c1d2'],[39,'e6f7ff'],[55,'799cb4'],[72,'bed8e7'],[100,'57788f']]);
 const shapes=part('g',{},svg), wires=part('g',{},svg);
 const layers=new Map(),edges=new Map(),timers=new Map();
 let step=initial,enter=true,used,edgeSet;
 const at=(...v)=>v[step],tone=n=>step>n?'gold':step===n?'navy':'mist';
 function motion(key,duration,delay,fn){
  cancelAnimationFrame(timers.get(key));
  if(reduced.matches){fn(1);return}
  const start=performance.now()+delay;
  function frame(t){
   const u=clamp((t-start)/duration);
   fn(u<.5?4*u*u*u:1-4*(1-u)**3);
   if(u<1)timers.set(key,requestAnimationFrame(frame));else timers.delete(key);
  }
  frame(start);
 }
 function inkNode(id,x,y,width,height,style,markup,size,delay=0){
  used.add(id);
  let el=layers.get(id);
  if(!el){
   el=document.createElement('div');root.append(el);layers.set(id,el);
   el.className='inscription';
  }
  el.dataset.mark=id;
  el.style.cssText='left:'+x/6+'%;top:'+y/3.95+'%;font-size:'+size/6+'cqw;'+(width?'width:'+width/6+'%;height:'+height/3.95+'%;':'');
  el.className='inscription '+style;
  if(el.dataset.key!==markup){
   el.dataset.key=markup;
   el.innerHTML='<div class="inkContent">'+markup+'</div>';
   if(!reduced.matches)el.firstChild.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:790,delay:enter?delay*1.5:Math.min(245,delay),easing:'cubic-bezier(.22,.65,.18,1)',fill:'backwards'});
  }
 }
 const label=(id,x,y,v,size=25,c=navy,plain=false,delay=0)=>inkNode(id,x,y,0,0,'free','<span style="color:'+c+'">'+(plain?v:raw(v))+'</span>',size,delay);
 const note=(id,x,y,v,size=18,c=muted,delay=0)=>label(id,x,y,v,size,c,true,delay);
 function panel(id,x,y,w,h,style,head,expr,size=24,delay=0){
  const markup=(head?'<div class="inkCap">'+head+'</div>':'')+(expr?'<div class="inkMath">'+raw(expr)+'</div>':'');
  inkNode(id,x,y,w,h,'plaque '+style,markup,size,delay);
 }
 // A repeating gradient that follows arc length, even through a bend.
 // Only the current moves. The silver conductor and both terminals stay fixed.
 function conductor(name,group,d){
  const draw=(stroke,w,alpha=1)=>part('path',{d,fill:'none',stroke,'stroke-width':w,'stroke-opacity':alpha,'stroke-linecap':'round'},group);
  const line=draw('#456788',7,.10),len=line.getTotalLength();
  const from=line.getPointAtLength(0),to=line.getPointAtLength(len);
  for(const [material,w]of [['wireBase',3.95],['wireCore',2.75],['wireLight',.88]]){
   const id=material+'-'+name;
   part('linearGradient',{id,href:'#'+material,gradientUnits:'userSpaceOnUse',x1:from.x,y1:from.y,x2:to.x,y2:to.y},group);
   draw('url(#'+id+')',w);
  }
  const pitch=Math.min(92,len*.91);
  const stream=part('g',{class:'stream',fill:'none','stroke-linecap':'butt'},group);
  stream.style.setProperty('--pitch',-pitch+'px');
  stream.style.setProperty('--period',pitch/64+'s');
  // All layers inherit the same phase. The long tail and short leading
  // edge show direction without a moving marker or a break in the wire.
  const band=(color,width,alpha,span)=>{
   const start=(1-span)*.66;
   part('path',{class:'current',d,stroke:color,'stroke-width':width,'stroke-opacity':alpha,
     'stroke-dasharray':[0,pitch*start,pitch*span,pitch*(1-start-span)].join(' ')},stream);
  };
  band('#3eabc8',8,.058,.90);
  band('#32b8d6',6,.11,.76);
  for(let i=0;i<13;i++){
   const t=i/12;
   band('#36d6ee',3.85-.75*t,.085+.053*t,.98-.70*t);
  }
  for(let i=0;i<8;i++)band('#deffff',1.68,.16,.68-.06*i);
  function weld(pt,along){
   // The flat diameter sits on the panel. Look one unit into the wire to
   // orient the half-disc, keeping the metallic highlight vertical on all sides.
   const dx=along.x-pt.x,dy=along.y-pt.y,horizontal=Math.abs(dx)>Math.abs(dy);
   const side=horizontal?(dx>0?'right':'left'):(dy>0?'bottom':'top');
   const x=horizontal?0:6*Math.sign(dy),y=horizontal?-6*Math.sign(dx):0;
   const cap='M'+x+' '+y+' A6 6 0 0 1 '+(-x)+' '+(-y)+' Z';
   const joint=part('g',{class:'solderJoint','data-side':side,transform:'translate('+pt.x+' '+pt.y+')'},group);
   part('path',{d:cap,fill:'url(#silverTerminal)'},joint);
  }
  if(kind!=='coeff')weld(from,line.getPointAtLength(1));
  if(kind!=='denominator')weld(to,line.getPointAtLength(len-1));
 }
 function edge(name,d,active,delay=0,blue=false,wire=true,width=2.6,track=true){
  edgeSet.add(name);
  let a=edges.get(name);
  if(wire){
   if(!a){
    const group=part('g',{'data-wire':name},wires);
    if(track&&kind!=='field')part('path',{d,fill:'none',stroke:'#98afba','stroke-opacity':.5,'stroke-width':1.45,'stroke-dasharray':'3 5'},group);
    const inner=part('g',{class:'conductor'},group);
    conductor(name,inner,d);
    a={group,inner};edges.set(name,a);
   }
   const flow=kind==='test'?name===at('down','across','up'):
    kind==='field'&&step===1?name==='rev':
    kind==='route'?name==='apply'+step:kind==='integers'?name===(step?'arc':'int2'):true;
   if(a.active!==active||a.flow!==flow){
    a.active=active;a.flow=flow;
    a.inner.dataset.flow=active?(flow?'on':'dim'):'off';
   }
   return;
  }
  if(!a){
   const group=part('g',{},wires);
   const rail=part('path',{d,fill:'none',stroke:'#a9b8c4','stroke-opacity':track?.59:0,'stroke-width':1.25,'stroke-dasharray':'3 5'},group);
   const path=part('path',{d,fill:'none',stroke:blue?'url(#cold)':'url(#metal)','stroke-width':width,'stroke-linecap':'round'},group);
   const len=path.getTotalLength();
   path.style.strokeDasharray=len+' '+(len+5);
   a={group,path,len,rail,ratio:0};edges.set(name,a);
  }
  if(a.active===active)return;
  a.active=active;
  const {path,len}=a,start=a.ratio,finish=active?1:0;
  function render(t){
   a.ratio=start+(finish-start)*t;
   const dist=len*a.ratio;
   path.style.strokeDashoffset=len-dist;
   path.style.opacity=dist>1?'1':'0';
  }
  if(start===finish){render(1);return}
  motion(name,active?Math.max(1030,Math.min(1810,len*5.1)):570,active?(enter?delay:60):0,render);
 }
 function shape(id,tag,attrs,layer=shapes){
  let el=layer.querySelector('[data-key="'+id+'"]');
  if(!el)el=part(tag,{'data-key':id},layer);
  for(const [k,v]of Object.entries(attrs))el.setAttribute(k,v);
  return el;
 }
 function reveal(id,x,y,exp,sz=25,c=navy){label(id,x,y,exp,sz,c,false,235)}
 const line=(id,d,color='#bca680',stroke=1,dash='')=>shape(id,'path',{d,fill:'none',stroke:color,'stroke-width':stroke,'stroke-dasharray':dash});
 function draw(){
  used=new Set();edgeSet=new Set();
  switch(kind){
  case 'test':{
   // The three implications are drawn in order; the previous ones stay visible.
   panel('top',300,74,238,101,tone(0),'Ⅰ　首一方程','u^d+@cdots+a_0=0',23);
   panel('left',119,286,206,107,tone(1),'Ⅱ　有限扩张','R@subseteq R[u]',25,115);
   panel('right',481,286,206,107,tone(2),'Ⅲ　中间环含 '+raw('u'),'C=Re_1+@cdots+Re_m',19,210);
   edge('down','M181 74 H135 C126.16 74 119 81.16 119 90 V232.5',true,440);
   edge('across','M222 286 H378',step>=1,940);
   edge('up','M481 232.5 V90 C481 81.16 473.84 74 465 74 H419',step===2,1460);
   note('decrease',181,167,'首一降次',20,gold);
   label('choose',300,260,'C=R[u]',20,step>=1?gold:muted);
   note('det',427,167,'行列式',20,step===2?navy:muted);
   break;
  }
  case 'inside':{
   const closed=step===2;
   // Separate the symbolic labels from the disks so they stay crisp during motion.
   const disk=(key,x,w,h,tone)=>inkNode(key,x,153,w,h,'setGlass '+tone,'',20);
   const sigil=(key,x,tex,size,color,extra='')=>inkNode(key,x,153,0,0,'setSymbol '+extra,
    '<span style="color:'+color+'">'+raw(tex)+'</span>',size,195);
   disk('outer',300,540,275,'ambient');
   disk('middle',closed?208:248,closed?245:384,closed?153:209,'integrals');
   disk('inner',closed?208:192,closed?245:224,closed?153:143,'baseRing'+(closed?' merged':''));
   sigil('domain',closed?448:495,step?'Q(R)':'L',27,navy);
   sigil('mid',closed?208:365,step?'@bar R':'@bar R^{@,L}',30,'#104e48',closed?'fused':'');
   sigil('core',closed?208:192,closed?'R=@bar R':'R',closed?30:35,closed?'#104e48':'#643d0a');
   label('result',300,354,at('R@subseteq@bar R^{@,L}@subseteq L','R@subseteq@bar R@subseteq Q(R)','R=@bar R@subseteq Q(R)'),28,navy,false,505);
   break;
  }
  case 'field':{
   panel('r',127,67,146,78,'gold','','R',30);
   panel('b',473,67,146,78,'gold','','B',30);
   label('subset',300,67,'@subseteq',31,gold);
   edge('left','M127 106 V219.5',true,110);
   edge('right','M473 106 V219.5',true,110);
   note('fracL',191,157,'取分式',18);note('fracR',409,157,'取分式',18);
   panel('qr',127,259,168,79,'navy','','Q(R)',29,150);
   panel('qb',473,259,168,79,'navy','','Q(B)',29,150);
   edge('inc','M211 246 H389',step<2,570);
   edge('rev','M389 273 H211',step===1,430);
   if(step===2)label('equal',300,260,'=',44,gold,false,440);
   reveal('eq',300,355,at('@frac{a}{b}@in Q(R)@Rightarrow @frac{a}{b}@in Q(B)','a,b@in B,@ b@ne0@Rightarrow a/b@in Q(R)','Q(R)=Q(B)'),24);
   break;
  }
  case 'closed':case 'minimal':{
   const closed=kind==='closed';
   const names=closed?['R','A','Q(A)','L']:['R','@bar R','B','Q(R)'];
   const pos=[65,209,356,519];
   const from=closed?356:209,to=closed?209:356;
   for(let i=0;i<4;i++){
    const x=pos[i];
    panel('s'+i,x,195,i===3?128:103,81,i===1?'navy':i===2?'gold':'mist','',names[i],26,95*i);
    if(i)label('op'+i,(pos[i-1]+x)/2-(i===3?6:0),195,'@subseteq',20,muted);
   }
   if(!step){
    note('intro',300,41,closed?'分式仍在域内':'分式域不变',21,gold);
    edge('bound',closed?'M356 154.5 V118 Q356 93 380 93 H495 Q519 93 519 118 V154.5':'M519 154.5 V118 Q519 92 491 92 H89 Q65 92 65 117 V154.5',true,160);
   }else{
    const dir=closed?'M356 154.5 C356 38 209 38 209 154.5':'M209 154.5 C209 38 356 38 356 154.5';
    edge('lift',dir,step===2,190);
    label('element',step===1?from:to,step===1?124:267,closed?'z':'u',27,clay);
    if(step===2)note('help',284,39,closed?'整性传递':'利用整闭性',20,gold);
   }
   const result=closed?at('A=@bar R^{@,L}','z @text{ 在 }A@text{ 上整 }@Rightarrow z@text{ 在 }R@text{ 上整}','z@in L,@quad z@in@bar R^{@,L}=A'):at('Q(B)=Q(R)','u@in@bar R@Rightarrow u@text{ 在 }B@text{ 上整}','u@in Q(B),@quad u@in B');
   panel('result',299,336,458,77,step===2?'navy':'gold','',result,23,245);
   break;
  }
  case 'denominator':
   panel('eq',300,65,541,102,'mist','','@left(@frac{a}{b}@right)^d+c_{d-1}@left(@frac{a}{b}@right)^{d-1}+@cdots+c_0=0',25);
   edge('reduction','M300 116 V187',true,140);
   label('times',354,149,'@times b^d',22,gold);
   label('first',93,228,'a^d',33,pine);label('sep',141,228,'=',29);
   label('b',188,228,'-b',33,clay);label('terms',368,228,'(c_{d-1}a^{d-1}+@cdots+c_0b^{d-1})',23);
   edge('factor','M170 258 h38',true,580,false,false,2.5,false);
   panel('conclude',300,332,412,74,step===2?'navy':'gold','',at('b@mid a^d','p@mid b@quad@Longrightarrow@quad p@mid a','b@in R^@times'),27,425);
   break;
  case 'span':{
   if(step===2){
    note('intro',300,38,'有限个多项式的次数有上界',21,navy);
    for(let i=0;i<8;i++){
     const x=67+i*66;
     edge('bar'+i,'M'+x+' 258 v-'+(28+21*i),true,65*i,i<=4,false,9,false);
     label('exp'+i,x,288,i===7?'@cdots':i?'T^'+i:'1',22);
    }
    line('upper','M41 135H555','#b18039',1.5,'5 5');note('upperNote',126,110,'次数上界',18,gold);
    reveal('power',300,356,'R[T]=R+RT+RT^2+@cdots',25);
   }else{
    shapes.querySelector('[data-key="upper"]')?.remove();
    const list=[102,300,498];
    list.forEach((x,i)=>{
     const e=['1','2','m'][i];
     panel('generator'+i,x,78,130,77,'gold','','e_'+e,30,i*110);
     edge('combine'+i,'M'+x+' 116.5 V181 Q'+x+' 213 '+(x+(1-i)*38)+' 213 H'+(300+(i-1)*88)+' Q'+(300+(i-1)*60)+' 213 '+(300+(i-1)*60)+' 239 V270',true,260);
     label('scalar'+i,x+35,160,'r_'+e,23,gold);
    });
    label('etc',399,78,'@cdots',24);
    panel('sum',300,315,468,90,'navy','',step?'S=Re_1+@cdots+Re_m':'s=r_1e_1+r_2e_2+@cdots+r_me_m',25,490);
   }break;
  }
  case 'coeff':{
   // Terms and drop lines share the same abscissas.
   const tex=['z^n+','c_{n-1}','z^{n-1}+@cdots+','c_1','z+','c_0','=0'];
   const slots=[68,121,206,289,322,362,408];
   tex.forEach((item,i)=>label('term'+i,slots[i]+60,65,item,23,[1,3,5].includes(i)?clay:navy));
   const centers=[110,300,490];
   centers.forEach((x,i)=>{
    const j=2*i+1,X=slots[j]+60;
    edge('drop'+i,'M'+X+' 96 C'+X+' 133 '+x+' 118 '+x+' 167',true,155+100*i);
    panel('token'+i,x,205,126,76,step?'gold':'mist','',tex[j],26,360+90*i);
   });
   label('dots',205,205,'@cdots',20);
   edge('brace','M110 255 V264 Q110 277 128 277 H274 Q300 277 300 298',step>0,450,true,false,2,false);
   edge('braceR','M490 255 V264 Q490 277 472 277 H326 Q300 277 300 298',step>0,450,true,false,2,false);
   panel('coefficients',300,339,448,75,step===2?'navy':'mist','',at('c_i@in A','C=R[c_0,@ldots,c_{n-1}]','f_i(c_i)=0,@quad@deg f_i=d_i'),25,500);
   break;
  }
  case 'route':
   ['u','u-v,@ uv','z'].forEach((v,i)=>{
    const y=70+i*125;
    panel('input'+i,94,y,159,79,'gold','',v,24,110*i);
    edge('apply'+i,'M173.5 '+y+' H279',step>=i,i*180);
    panel('value'+i,424,y,290,91,tone(i),['降次','整元的差与积','整性传递'][i],['R[u]','R[u,v]','R[c_0,@ldots,c_{n-1},z]'][i],23,i*180+130);
   });break;
  case 'criterion':
   panel('ring',111,186,163,110,'gold','中间环','B',33);
   panel('closure',489,186,163,110,'navy','整闭包','@bar R',33);
   edge('contained','M111 131 V99 Q111 72 137 72 H463 Q489 72 489 98 V131',true,125);
   edge('contains','M489 241 V278 Q489 306 463 306 H137 Q111 306 111 278 V241',step>0,400);
   note('captionUp',300,42,'整扩张',21,gold);
   note('captionBottom',300,341,'利用最小性',21,step>0?pine:muted);
   reveal('sign',300,186,at('@subseteq','@supseteq','='),40,navy);
   break;
  case 'tower':{
   note('title',300,31,'代数整数的次数可以任意大',20,navy);
   if(enter){
    for(const [id,shade,core] of [['jade','#164e47','#509b8b'],['amber','#976121','#e9b560']]){
     const fill=part('radialGradient',{id:'degree-'+id,cx:'.33',cy:'.24',r:'.78'},defs);
     for(const [offset,c] of [[0,'#ffffff'],[.23,core],[.84,shade],[1,core]])part('stop',{offset,'stop-color':c},fill);
    }
   }
   for(let i=1;i<=6;i++){
    const x=41+74*i;
    for(let j=0;j<i;j++){
     const c=step===2&&i>4?gold:pine;
     const pt=shape('d'+i+'-'+j,'circle',{cx:x,cy:254-33*j,r:9.6,fill:'url(#degree-'+(c===gold?'amber':'jade')+')',stroke:c,'stroke-width':.9});
     if(enter&&!reduced.matches)pt.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:680,delay:i*96+j*103,fill:'backwards'});
    }
    label('root'+i,x,291,i===1?'2':'@sqrt['+i+']{2}',21);
   }
   edge('threshold','M54 138 H549',step===2,260,false,false,1.8,false);
   if(step===2)note('cutoff',159,105,'假设上界为 4',18,gold);
   panel('total',300,354,357,62,'navy','',at('@alpha_n^n=2','1,@alpha_n,@ldots,@alpha_n^{n-1}','n>m'),23,450);break;
  }
  case 'nodeAlgebra':{
   if(step===0){
    panel('rem',300,56,346,80,'gold','按 Y 降次后的余式','A(X)+YB(X)',25);
    panel('ev',144,223,246,87,'mist','偶次幂','A(t^2-1)',25,200);
    panel('odd',456,223,262,87,'mist','奇次幂','t(t^2-1)B(t^2-1)',23,300);
    edge('evenMap','M213 96 V120 Q213 135 198 135 H159 Q144 135 144 150 V179.5',true);
    edge('oddMap','M387 96 V120 Q387 135 402 135 H441 Q456 135 456 150 V179.5',true);
    note('noCancel',300,312,'两项之和为零时，各自为零',20,gold,375);
    reveal('zeroAB',300,359,'A=B=0',26,pine);
   }else if(step===1){
    label('coordinates',300,52,'x=t^2-1,@qquad y=tx',28);
    label('parameter',300,137,'@frac yx=@frac{t(t^2-1)}{t^2-1}=t',28,pine);
    label('sandwich',300,245,'@mathbb R(t)@subseteq Q(R)@subseteq@mathbb R(t)',27,navy,false,240);
    note('field',300,323,'两端相同',19,gold,300);
    reveal('fieldResult',300,364,'Q(R)=@mathbb R(t)',25,pine);
   }else{
    label('integralOver',300,35,'t^2=x+1',29,pine);
    label('evenPow',146,104,'t^{2j}=(x+1)^j',23);
    label('oddPow',454,104,'t^{2j+1}=t(x+1)^j',23);
    panel('base',146,174,182,65,'mist','偶次幂属于','R',22,160);
    panel('multiple',454,174,182,65,'mist','奇次幂属于','Rt',22,160);
    edge('reduceEven','M146 206.5 V226 Q146 244 164 244 H216 Q234 244 234 262 V287',true);
    edge('reduceOdd','M454 206.5 V226 Q454 244 436 244 H384 Q366 244 366 262 V287',true);
    panel('normal',300,329,410,84,'navy','整闭包','@bar R=R+Rt=@mathbb R[t]',26,260);
   }
   break;
  }
  case 'basis':{
   if(step===0){
    note('integral',300,45,'代数整数的首一方程',20,gold);
    label('monic',300,99,'F(@alpha)=0,@quad F@in@mathbb Z[T]',28);
    note('minimal',300,177,'最小多项式整除它',20,gold,170);
    label('factor',300,231,'F=fh,@quad f,h@in@mathbb Q[T]',28,navy,false,240);
    reveal('gauss',300,330,'f,h@text{ 首一}@quad@Longrightarrow@quad f,h@in@mathbb Z[T]',26,pine);
   }else if(step<=4){
    label('example',300,32,'@alpha=@sqrt{2},@qquad f(T)=T^2-2',25,gold);
    if(step<=2){
     // Add the negative multiple in its own row. Keep the first subtraction
     // mounted while the second one starts directly from its remainder.
     const row=(id,y,style,terms,lead=-1)=>{
      const cells=terms.map((term,i)=>'<span'+(i===lead?' class="opposites"':'')+'>'+(term?raw(term):'')+'</span>').join('');
      inkNode(id,300,y,540,52,'polyRow '+style,cells,26);
     };
     label('leading',300,90,step===1?'3T^3@div T^2=3T':'2T^2@div T^2=2',26,pine);
     const previous=step===2?' complete':'';
     row('dividend',150,previous,['g','=','3T^3','+2T^2','-5T','+1'],2);
     row('subtract1',199,'subtract'+previous,['-3Tf','=','-3T^3','','+6T',''],2);
     row('partial',251,'difference'+previous,['g_1','=','', '2T^2','+T','+1']);
     if(step===1){
      label('first',300,338,'g_1=g-3Tf=2T^2+T+1',26,pine,false,360);
     }else{
      row('subtract2',300,'subtract',['-2f','=','', '-2T^2','','+4'],3);
      row('remainder',352,'difference',['r','=','', '','T','+5']);
     }
    }else{
     label('dividendFull',300,107,'g(T)=3T^3+2T^2-5T+1',27);
     label('decomposition',300,186,'g(T)=(3T+2)(T^2-2)+(T+5)',27);
     if(step===3){
      note('quotient',170,270,'商',20,gold);note('rest',430,270,'余式',20,gold);
      reveal('q',170,320,'q=3T+2',29,pine);reveal('r',430,320,'r=T+5',29,pine);
     }else{
      label('zero',300,265,'g(@sqrt2)=(3@sqrt2+2)@underbrace{(2-2)}_{0}+(@sqrt2+5)',25,muted);
      reveal('eval',300,351,'g(@sqrt2)=@sqrt2+5',30,pine);
     }
    }
   }else if(step===5){
    note('map',300,40,'代入同态',20,gold);
    label('phi',300,97,'@varphi:@mathbb Z[T]@longrightarrow@mathbb Z[@alpha],@quad g@longmapsto g(@alpha)',25);
    label('kernel',300,183,'g(@alpha)=0@iff r(@alpha)=0',28);
    label('zeroPoly',300,249,'@iff r=0@iff g@in(f)',28);
    reveal('ker',300,343,'@ker@varphi=(f)',31,pine);
   }else{
    note('unique',300,48,'每个元素都有唯一的整数系数表示',20,gold);
    label('poly',300,122,'b_0+b_1@alpha+@cdots+b_{d-1}@alpha^{d-1}',29);
    [91,230,369,508].forEach((x,i)=>panel('basis'+i,x,227,106,74,i===2?'mist':'navy','',['1','@alpha','@cdots','@alpha^{d-1}'][i],26,160+i*85));
    reveal('quadratic',300,342,'@mathbb Z[@sqrt2]=@mathbb Z@oplus@mathbb Z@sqrt2',29,pine);
   }
   break;
  }
  case 'primitive':{
   label('radicals',300,31,'u=@sqrt2,@quad v=@sqrt3,@quad@beta=u+v',27);
   panel('sum',149,124,235,78,'navy','','@beta=v+u',28,170);
   panel('inverse',451,124,235,78,step?'navy':'gold','','@beta^{-1}=v-u',28,480);
   if(step===0){
    label('product',300,235,'(v+u)(v-u)=v^2-u^2=3-2=1',26,pine,false,730);
    note('inverseNote',300,327,'从一个和，可以求出两个根式的差',21,gold,1120);
   }else{
    label('first',149,218,'u=@dfrac{@beta-@beta^{-1}}{2}',26,pine,false,110);
    label('second',451,218,'v=@dfrac{@beta+@beta^{-1}}{2}',26,pine,false,440);
    label('field',300,step===1?326:299,'@mathbb Q(@sqrt2,@sqrt3)=@mathbb Q(@beta)',29,navy,false,710);
    if(step===2)reveal('ring',300,360,'@overline{@mathbb Z[@sqrt2,@sqrt3]}=@overline{@mathbb Z[@beta]}',26,gold);
   }
   break;
  }
  case 'valuation':{
   if(step<2){
    const fraction=step===1;
    note('vExample',300,26,'有理数域中的赋值',20,gold);
    label('factor',300,97,fraction?'@dfrac{12}{5}=2^2@cdot 3^1@cdot 5^{-1}':'12=2^2@cdot 3^1@cdot 5^0',30);
    [2,3,5].forEach((p,i)=>{
     const value=[2,1,fraction?-1:0][i];
     const x=102+i*198;
     panel('prime'+p,x,222,162,108,value<0?'navy':'mist','','v_'+p+'@!@left('+(fraction?'@tfrac{12}{5}':'12')+'@right)='+value,22,220*i);
    });
    label('vAnswer',300,342,fraction?'v_5(12/5)=-1<0@quad@Longrightarrow@quad 12/5@notin@mathbb Z':
     'v_2(12)=2,@qquad 2^2@mid 12,@quad 2^3@nmid 12',24,fraction?clay:pine,false,750);
   }else{
    note('back',300,22,'回到戴德金的三次数域',20,gold);
    label('split',300,78,'2@mathcal O_K=@mathfrak p_1@mathfrak p_2@mathfrak p_3,@qquad @theta@longmapsto(1,0,0)',25);
    label('unit',300,149,'@theta@notin@mathfrak p_1@quad@Longrightarrow@quad v_{@mathfrak p_1}(@theta)=0',26,pine,false,250);
    label('prime2',300,210,'@mathfrak p_1@mid (2),@quad @mathfrak p_1^2@nmid(2)@quad@Longrightarrow@quad v_{@mathfrak p_1}(2)=1',23,pine,false,520);
    label('negative',300,285,'v_{@mathfrak p_1}@!@left(@dfrac{@theta}2@right)=0-1=-1',28,clay,false,780);
    label('obstruction',300,360,'@theta/2@notin@mathcal O_K',30,navy,false,1050);
   }
   break;
  }
  case 'integers':
   panel('a',88,182,134,104,'mist','整数','@mathbb Z',28);
   panel('b',300,182,149,104,'gold','添加整元','R',28);
   panel('c',512,182,139,104,'navy','整数环','@bar R',28);
   edge('int1','M155 182 H225.5',true,110);
   edge('int2','M374.5 182 H442.5',true,290);
   edge('arc','M88 130 C88 18 512 18 512 130',step>0,420);
   if(step)note('trans',300,25,'整性的传递',19,pine);
   reveal('incls',300,319,at('@mathcal O_{@mathbb Q(@alpha)}@subseteq@bar R','@bar R@subseteq@mathcal O_{@mathbb Q(@alpha)}','@mathbb Z[@sqrt{-3}]@subseteq@mathcal O_{@mathbb Q(@sqrt{-3})}'),26);
   break;
  }
  for(const [key,e]of layers)if(!used.has(key)){layers.delete(key);e.remove()}
  for(const [key,e]of edges)if(!edgeSet.has(key)){
   cancelAnimationFrame(timers.get(key));e.group.remove();edges.delete(key);
  }
  enter=false;
 }
 draw();
 return {update(s){if(s===step)return;step=s;draw()},destroy(){timers.forEach(id=>cancelAnimationFrame(id));root.remove()}};
};
})();

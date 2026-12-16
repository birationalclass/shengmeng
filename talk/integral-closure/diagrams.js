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
   '<div class="elm d1">'+m(adj?'u-a_{22}':'u-a_{11}')+'</div>'+
   '<div class="elm d2">'+m(adj?'u-a_{11}':'u-a_{22}')+'</div>'+
   ['12','21'].map((ij,i)=>'<div class="elm o'+i+'">'+(adj?'<span class="minus">−</span>':'')+m((adj?'':'-')+'a_{'+ij+'}')+'</div>').join('')+'</div>';
 }
 const mult=m('@operatorname{adj}(B)B=@det(B)I_2=P(u)I_2');
 root.innerHTML='<div class="equations"><div class="adjExample">当 '+raw('m=2')+' 时</div>'+
  '<div class="given">'+m('@begin{cases}ue_1=a_{11}e_1+a_{12}e_2@@ue_2=a_{21}e_1+a_{22}e_2@end{cases}')+'</div>'+
  '<div class="original">'+m('B=')+matrix('alone')+m(',@quad BE=0')+'</div>'+
  '<div class="detBase">'+m('P(T)=@det(TI_2-M)')+'</div></div>'+
  '<div class="product"><div class="adjRule"><b>主对角线两项互换</b><b>副对角线两项变号</b></div>'+
  '<div class="matCaption"><span>伴随矩阵　'+raw('@operatorname{adj}(B)')+'</span><span>原矩阵　'+raw('B')+'</span></div>'+
  '<div class="pair">'+matrix('adj')+'<div class="mul">·</div>'+matrix('source')+'</div>'+
  '<div class="productEnd"><div class="adjIdentity">'+mult+'</div>'+
  '<div class="expanded">'+m('P(u)=(u-a_{11})(u-a_{22})-a_{12}a_{21}')+'</div>'+
  '<div class="annihilate">'+m('0=@operatorname{adj}(B)(BE)=P(u)E')+'</div></div></div>';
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
window.mountDiagram=function(host,kind,initial){
 if(kind==='matrix')return mountAdjugate(host,initial);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.createElement('div');root.className='diagram';
 host.replaceChildren(root);
 const svg=part('svg',{viewBox:'0 0 600 395','aria-hidden':'true',class:'wires'},root);
 svg.innerHTML='<defs>'+
 '<linearGradient id="metal" gradientUnits="userSpaceOnUse" x1="64" x2="536" y1="60" y2="295"><stop stop-color="#a06615"/><stop offset=".4" stop-color="#e6bb64"/><stop offset=".7" stop-color="#a97325"/><stop offset="1" stop-color="#c18f3d"/></linearGradient>'+
 '<linearGradient id="cold" gradientUnits="userSpaceOnUse" x1="32" x2="536" y1="42" y2="345"><stop stop-color="#30597d"/><stop offset=".5" stop-color="#699eac"/><stop offset="1" stop-color="#214a67"/></linearGradient>'+
 '<radialGradient id="coolPulse"><stop stop-color="#efffff"/><stop offset=".23" stop-color="#a3efff"/><stop offset="1" stop-color="#2284b3" stop-opacity="0"/></radialGradient>'+
 '</defs>';
 // Silver-blue conductor and titanium terminals from slide 9 of the defense.
 const defs=svg.querySelector('defs');
 function finish(id,stops){
  const g=part('linearGradient',{id,x1:0,x2:0,y1:0,y2:1},defs);
  for(const [offset,color,opacity=1] of stops)part('stop',{offset:offset+'%','stop-color':'#'+color,'stop-opacity':opacity},g);
 }
 finish('wireBase',[[0,'1c4261',.82],[23,'1d557b',.74],[45,'146481',.68],[63,'405673',.72],[80,'2f435e',.78],[100,'1f354d',.85]]);
 finish('wireCore',[[0,'447fa6'],[18,'3189b6'],[36,'2d9bc7'],[50,'819ebb'],[67,'4d6e92'],[82,'7f9fbb'],[100,'365472']]);
 finish('wireLight',[[0,'bde2f5',.58],[22,'aedefb',.71],[38,'baf3fe',.82],[56,'e1f6fa',.86],[78,'d2e8f2',.86],[100,'aecfe2',.65]]);
 finish('silverTerminal',[[0,'356483'],[13,'88bcd1'],[25,'def7fc'],[39,'79b5d0'],[49,'2b749e'],[57,'468ebc'],[69,'a3dcf1'],[82,'4589a4'],[100,'204363']]);
 finish('titaniumTerminal',[[0,'26384f'],[14,'5c7894'],[27,'c5dae9'],[36,'7492a9'],[49,'243e59'],[62,'526f90'],[76,'93b4cc'],[88,'3f5e78'],[100,'1a2f45']]);
 const shapes=part('g',{},svg), wires=part('g',{},svg), accents=part('g',{},svg);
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
 // A signal follows arc length, including around bends. Earlier implications
 // remain connected, but only the current one carries the moving highlight.
 const receivers={
  test:{down:'left',across:'right',up:'top'},field:{left:'qr',right:'qb',inc:'qb',rev:'qr'},
  closed:{bound:'s3',lift:'s1'},minimal:{bound:'s0',lift:'s2'},
  span:{combine1:'sum'},coeff:{drop0:'token0',drop1:'token1',drop2:'token2'},
  route:{apply0:'value0',apply1:'value1',apply2:'value2'},
  criterion:{contained:'closure',contains:'ring'},integers:{int1:'b',int2:'c',arc:'c'}
 };
 function conductor(name,group,d){
  const draw=(stroke,w,alpha=1)=>part('path',{d,fill:'none',stroke,'stroke-width':w,'stroke-opacity':alpha,'stroke-linecap':'round'},group);
  const line=draw('#456788',7,.10),len=line.getTotalLength();
  const from=line.getPointAtLength(0),to=line.getPointAtLength(len);
  for(const [material,w]of [['wireBase',3.95],['wireCore',2.75],['wireLight',.88]]){
   const id=material+'-'+name;
   part('linearGradient',{id,href:'#'+material,gradientUnits:'userSpaceOnUse',x1:from.x,y1:from.y,x2:to.x,y2:to.y},group);
   draw('url(#'+id+')',w);
  }
  const dot=(pt,r,fill,stroke='none',w=1,parent=group)=>part('circle',{cx:pt.x,cy:pt.y,r,fill,stroke,'stroke-width':w},parent);
  for(const [pt,metal] of [[from,'silverTerminal'],[to,'titaniumTerminal']]){
   const radius=len>94?6.65:5.25;
   dot({x:pt.x,y:pt.y+1},radius+.65,'#142f491a');
   dot(pt,radius,'url(#'+metal+')');
  }
  const tail=Math.min(56,len*.34),glint='#50cdea';
  const streak=[1,.74,.51,.33,.18].map((fraction,i)=>{
   const segment=tail*fraction,el=draw(i<2?glint:'#ffffe0',i<2?5:2.7,[.18,.38,.36,.51,.86][i]);
   el.setAttribute('stroke-dasharray',segment+' '+(len+tail*2));
   return {el,segment};
  });
  const head=part('g',{'class':'pulseHead',opacity:0},group);
  dot({x:0,y:0},14,'url(#coolPulse)','none',0,head);
  dot({x:0,y:0},3.6,'#ffffff','#367c9e',.85,head);
  const halo=dot(to,6,'none','#2d8db8',1.5);
  let frame,repeat,flash;
  function stop(){
   cancelAnimationFrame(frame);clearTimeout(repeat);flash?.cancel();
   head.setAttribute('opacity',0);halo.setAttribute('opacity',0);
   streak.forEach(({el})=>el.setAttribute('opacity',0));
  }
  function send(){
   if(reduced.matches || !group.isConnected)return;
   const duration=Math.min(2360,1040+len*2.95),start=performance.now();
   let arrived=false;
   function tick(now){
    const t=clamp((now-start)/duration),s=t-.56*Math.sin(2*Math.PI*t)/(2*Math.PI);
    const dist=len*s,p=line.getPointAtLength(dist);
    const after=clamp((now-start-duration)/590);
    head.setAttribute('transform','translate('+p.x+' '+p.y+')');
    head.setAttribute('opacity',Math.min(1,t*9)*(1-after)**2);
    for(const {el,segment}of streak){
     el.setAttribute('stroke-dashoffset',segment-dist-after*tail);
     el.setAttribute('opacity',Math.min(1,t*9)*(1-after));
    }
    if(t===1){
     if(!arrived){
      arrived=true;
      const target=layers.get(receivers[kind]?.[name]);
      if(target){
       const base=getComputedStyle(target).boxShadow,shadow=base==='none'?'':', '+base;
       flash=target.animate([0,1,0].map(on=>({boxShadow:'0 0 '+(on?16:0)+'px '+(on?2:0)+'px #328ebd'+(on?'69':'00')+shadow})),{duration:760,easing:'ease-out'});
      }
     }
     halo.setAttribute('r',6+after*11);halo.setAttribute('opacity',.86*(1-after)**2);
    }
    if(after<1)frame=requestAnimationFrame(tick);
    else repeat=setTimeout(send,1650);
   }
   frame=requestAnimationFrame(tick);
  }
  return {stop,set(active,flow,delay){
   stop();group.style.opacity=active?(flow?'1':'.65'):'0';
   group.dataset.flow=active&&flow?'on':'off';
   if(active&&flow&&!reduced.matches)repeat=setTimeout(send,delay);
  }};
 }
 function edge(name,d,active,delay=0,blue=false,wire=true,width=2.6,track=true){
  edgeSet.add(name);
  let a=edges.get(name);
  if(wire){
   if(!a){
    const group=part('g',{'data-wire':name},wires);
    if(track)part('path',{d,fill:'none',stroke:'#98afba','stroke-opacity':.5,'stroke-width':1.45,'stroke-dasharray':'3 5'},group);
    const inner=part('g',{class:'conductor'},group);
    a={group,signal:conductor(name,inner,d)};edges.set(name,a);
   }
   const flow=kind==='test'?name===at('down','across','up'):
    kind==='route'?name==='apply'+step:kind==='integers'?name===(step?'arc':'int2'):true;
   if(a.active!==active||a.flow!==flow){
    a.active=active;a.flow=flow;
    a.signal.set(active,flow,enter?Math.min(610,delay):150);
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
 function bead(id,x,y,c,r=4.6){
  shape(id+'r','circle',{cx:x,cy:y,r:r+3.2,fill:'#fffaf0',stroke:c,'stroke-opacity':.6,'stroke-width':1},accents);
  shape(id,'circle',{cx:x,cy:y,r,fill:c},accents);
 }
 function oval(id,x,y,rx,ry,c,opacity=.15){
  const el=shape(id,'ellipse',{cx:x,cy:y,rx,ry,stroke:c,'stroke-width':1.6,fill:c,'fill-opacity':opacity});
  el.style.transition='cx .68s var(--ease),rx .68s var(--ease),ry .68s var(--ease),fill .55s,stroke .55s';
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
   panel('right',481,286,206,107,tone(2),'Ⅲ　中间环含 '+raw('u'),'A=Re_1+@cdots+Re_m',19,210);
   edge('down','M170 74 H135 C126.16 74 119 81.16 119 90 V222',true,440);
   edge('across','M233 286 H367',step>=1,940);
   edge('up','M481 222 V90 C481 81.16 473.84 74 465 74 H430',step===2,1460);
   note('decrease',181,167,'首一降次',20,gold);
   label('choose',300,260,'A=R[u]',20,step>=1?gold:muted);
   note('det',427,167,'行列式',20,step===2?navy:muted);
   break;
  }
  case 'inside':{
   const closed=step===2;
   oval('outer',300,162,267,144,'#6488a3',.078);
   oval('middle',closed?216:254,162,closed?129:190,closed?88:109,'#2e786b',.10);
   oval('inner',216,162,closed?129:103,closed?88:72,closed?'transparent':'#ae7b32',closed?0:.12);
   label('domain',499,163,step?'Q(R)':'L',26,navy);
   if(closed)label('coincide',218,163,'R=@bar R',31,pine);
   else{
    label('core',215,163,'R',34,gold);
    label('mid',381,163,step?'@bar R':'@bar R^{@,L}',28,pine);
   }
   panel('result',300,350,397,63,closed?'navy':'gold','',at('R@subseteq@bar R^{@,L}@subseteq L','R@subseteq@bar R@subseteq Q(R)','@bar R=R'),26,250);
   break;
  }
  case 'field':{
   panel('r',127,67,146,78,'gold','','R',30);
   panel('b',473,67,146,78,'gold','','B',30);
   label('subset',300,67,'@subseteq',31,gold);
   edge('left','M127 116 V209',true,110);
   edge('right','M473 116 V209',true,110);
   note('fracL',191,157,'取分式',18);note('fracR',409,157,'取分式',18);
   panel('qr',127,259,168,79,'navy','','Q(R)',29,150);
   panel('qb',473,259,168,79,'navy','','Q(B)',29,150);
   edge('inc','M221 246 H379',step<2,320);
   edge('rev','M379 273 H221',step===1,430);
   if(step===2)label('equal',300,260,'=',44,gold);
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
    edge('bound',closed?'M356 145 V118 Q356 93 380 93 H495 Q519 93 519 118 V145':'M519 145 V118 Q519 92 491 92 H89 Q65 92 65 117 V145',true,160);
   }else{
    const dir=closed?'M356 145 C356 38 209 38 209 145':'M209 145 C209 38 356 38 356 145';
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
   edge('reduction','M300 125 V187',true,140);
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
     edge('combine'+i,'M'+x+' 126 V181 Q'+x+' 213 '+(x+(1-i)*38)+' 213 H'+(300+(i-1)*88)+' Q'+(300+(i-1)*60)+' 213 '+(300+(i-1)*60)+' 239 V260',true,260);
     label('scalar'+i,x+35,160,'r_'+e,23,gold);
    });
    label('etc',399,78,'@cdots',24);
    panel('sum',300,315,468,90,'navy','',step?'S=Re_1+@cdots+Re_m':'s=r_1e_1+r_2e_2+@cdots+r_me_m',25,490);
   }break;
  }
  case 'subring':{
   oval('field',300,171,262,148,'#6c8ca3',.084);
   oval('small',275,171,168,111,'#267264',.088);
   label('L',490,115,'L',26);label('ring',275,91,'R[u,v]',26,pine);
   bead('u',196,161,gold);bead('v',354,161,gold);
   label('u',196,132,'u',23,gold);label('v',354,132,'v',23,gold);
   edge('a','M196 178 Q196 209 230 209',step===2,160);
   edge('b','M354 178 Q354 209 320 209',step===2,210);
   if(step===2)label('results',275,213,'u-v,@ uv',19,gold);
   reveal('conclusion',300,357,at('R@subseteq@bar R^{@,L}','R@subseteq R[u,v]@subseteq L','R[u,v]@subseteq@bar R^{@,L}'),26);break;
  }
  case 'coeff':{
   // Terms and drop lines share the same abscissas.
   const tex=['z^n+','c_{n-1}','z^{n-1}+@cdots+','c_1','z+','c_0','=0'];
   const slots=[68,121,206,289,322,362,408];
   tex.forEach((item,i)=>label('term'+i,slots[i]+60,65,item,23,[1,3,5].includes(i)?clay:navy));
   const centers=[110,300,490];
   centers.forEach((x,i)=>{
    const j=2*i+1,X=slots[j]+60;
    edge('drop'+i,'M'+X+' 96 C'+X+' 133 '+x+' 118 '+x+' 157',true,155+100*i);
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
    edge('apply'+i,'M184 '+y+' H269',step>=i,i*180);
    panel('value'+i,424,y,290,91,tone(i),['降次','整元的差与积','整性传递'][i],['R[u]','R[u,v]','R[c_0,@ldots,c_{n-1},z]'][i],23,i*180+130);
   });break;
  case 'criterion':
   panel('ring',111,186,163,110,'gold','中间环','B',33);
   panel('closure',489,186,163,110,'navy','整闭包','@bar R',33);
   edge('contained','M111 121 V99 Q111 72 137 72 H463 Q489 72 489 98 V121',true,125);
   edge('contains','M489 251 V278 Q489 306 463 306 H137 Q111 306 111 278 V251',step>0,400);
   note('captionUp',300,42,'整扩张',21,gold);
   note('captionBottom',300,341,'利用最小性',21,step>0?pine:muted);
   reveal('sign',300,186,at('@subseteq','@supseteq','='),40,navy);
   break;
  case 'tower':{
   note('title',300,31,'代数整数的次数可以任意大',20,navy);
   for(let i=1;i<=6;i++){
    const x=41+74*i;
    for(let j=0;j<i;j++){
     const c=step===2&&i>4?gold:pine;
     const pt=shape('d'+i+'-'+j,'circle',{cx:x,cy:254-33*j,r:10,fill:c,'fill-opacity':.14,stroke:c,'stroke-width':1.6});
     if(enter&&!reduced.matches)pt.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:680,delay:i*96+j*103,fill:'backwards'});
    }
    label('root'+i,x,291,i===1?'2':'@sqrt['+i+']{2}',21);
   }
   edge('threshold','M54 138 H549',step===2,260,false,false,1.8,false);
   if(step===2)note('cutoff',159,105,'假设上界为 4',18,gold);
   panel('total',300,354,357,62,'navy','',at('@alpha_n^n=2','1,@alpha_n,@ldots,@alpha_n^{n-1}','n>m'),23,450);break;
  }
  case 'basis':
   panel('longdiv',300,59,492,90,'gold','','g(T)=q(T)f(T)+r(T)',28);
   edge('sub','M300 114 V178',true,170);label('f',380,141,'f(@alpha)=0',22,gold);
   reveal('evaluation',300,213,'g(@alpha)=r(@alpha)',29,pine);
   if(step===2){
    [91,230,369,508].forEach((x,i)=>panel('basis'+i,x,324,106,82,i===2?'mist':'navy','',['1','@alpha','@cdots','@alpha^{d-1}'][i],26,330+i*72));
   }else panel('poly',300,322,344,83,'navy','',step?'@deg r<d':'f@in@mathbb Z[T]',26,410);
   break;
  case 'integers':
   panel('a',88,182,134,104,'mist','整数','@mathbb Z',28);
   panel('b',300,182,149,104,'gold','添加整元','R',28);
   panel('c',512,182,139,104,'navy','整数环','@bar R',28);
   edge('int1','M165 182 H216',true,110);
   edge('int2','M384 182 H433',true,290);
   edge('arc','M88 120 C88 18 512 18 512 120',step>0,420);
   if(step)note('trans',300,25,'整性的传递',19,pine);
   reveal('incls',300,319,at('@mathcal O_{@mathbb Q(@alpha)}@subseteq@bar R','@bar R@subseteq@mathcal O_{@mathbb Q(@alpha)}','@mathbb Z[@sqrt{-3}]@subseteq@mathcal O_{@mathbb Q(@sqrt{-3})}'),26);
   break;
  }
  for(const [key,e]of layers)if(!used.has(key)){layers.delete(key);e.remove()}
  for(const [key,e]of edges)if(!edgeSet.has(key)){
   e.signal?.stop();cancelAnimationFrame(timers.get(key));e.group.remove();edges.delete(key);
  }
  enter=false;
 }
 draw();
 return {update(s){if(s===step)return;step=s;draw()},destroy(){edges.forEach(e=>e.signal?.stop());timers.forEach(id=>cancelAnimationFrame(id));root.remove()}};
};
})();

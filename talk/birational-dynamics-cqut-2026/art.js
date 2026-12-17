(() => {
'use strict';
const tau=Math.PI*2, {sin,cos,min,max}=Math;
let navy,primary,copper,gold,paper,slate;
function palette(){
 ({ink:navy,accent:primary,contrast:copper,metal:gold,paper,dim:slate}=window.cqTheme.active)
}
const quiet=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// The chord through e^(it) and e^(2it) sweeps out a cardioid envelope.
// A second family of meridians lifts the two angles to a ruled surface.
window.coverView=(canvas,end,state)=>{
 palette();
 let ctx=canvas.getContext('2d'),raf,stamp=0,time=state?.time||0,w,h,dead=false;
 const col=[navy,primary,gold,copper];
 function draw(){
  ctx.clearRect(0,0,w,h);
  ctx.save();ctx.translate(w*.505,h*.496);
  const R=min(w,h)*.399;
  ctx.scale(R,R);
  const rot=-.31+sin(time*.18)*.12, pitch=.66+.12*cos(.2*time);
  function line(points,c,l,alpha){
   ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
   ctx.lineWidth=l/R;ctx.strokeStyle=c;ctx.globalAlpha=alpha;ctx.stroke()
  }
  function pt(t,u){
   const s=t+rot,a=(end?3:2)*t+rot+time*.072;
   const x=(1-u)*cos(s)+u*cos(a),y=(1-u)*sin(s)+u*sin(a);
   const z=.62*(2*u-1)+.35*sin(3*t+time*.24)*sin(Math.PI*u);
   return [x*.934+z*.32,y*pitch+z*.67-x*.184];
  }
  const path=(u,n=300)=>Array.from({length:n+1},(_,i)=>pt(i/n*tau,u));
  for(const rad of [1.03,1.103,1.123]){
   ctx.beginPath();ctx.arc(0,0,rad,0,tau);ctx.lineWidth=.7/R;ctx.globalAlpha=.24;ctx.strokeStyle=gold;ctx.stroke()
  }
  for(let i=0;i<120;i++){
   let a=i*tau/120,d=i%10===0?.064:i%5===0?.036:.018;
   line([[cos(a)*1.104,sin(a)*1.104],[cos(a)*(1.104-d),sin(a)*(1.104-d)]],navy,i%10?.62:1.1,.34)
  }
  for(let j=0;j<180;j++){
   const t=tau*j/180;
   line(Array.from({length:30},(_,i)=>pt(t,i/29)),col[Math.floor(j/45)],.85,.27)
  }
  for(let i=0;i<=60;i++){
   const u=i/60;line(path(u),u<.26?navy:u<.63?primary:u<.82?gold:copper,i%15?.84:1.52,i%15?.54:.88)
  }
  for(let j=0;j<3;j++){
   const t=.159*time+tau*j/3+.3;
   line(Array.from({length:45},(_,i)=>pt(t,i/44)),copper,1.2,.86);
   for(const u of [0,1]){
    const [x,y]=pt(t,u);ctx.globalAlpha=1;
    ctx.beginPath();ctx.arc(x,y,.029,0,tau);ctx.fillStyle=u?copper:primary;ctx.fill();ctx.lineWidth=.008;ctx.strokeStyle=paper;ctx.stroke();
    ctx.beginPath();ctx.arc(x,y,.047,0,tau);ctx.strokeStyle=u?copper:primary;ctx.lineWidth=.003;ctx.stroke()
   }
  }
  ctx.restore()
 }
 function frame(now){if(dead||document.hidden||quiet())return;
  if(now-stamp>1000/30){time+=min(.06,(now-stamp)/1000);stamp=now;draw()}raf=requestAnimationFrame(frame)}
 function resize(){
  cancelAnimationFrame(raf);if(dead)return;
  w=canvas.clientWidth;h=canvas.clientHeight;const d=min(2,devicePixelRatio||1);
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
  if(w&&h){draw();if(!document.hidden&&!quiet())raf=requestAnimationFrame(frame)}
 }
 const ob=new ResizeObserver(resize);ob.observe(canvas);document.addEventListener('visibilitychange',resize);resize();
 const destroy=()=>{dead=true;cancelAnimationFrame(raf);ob.disconnect();document.removeEventListener('visibilitychange',resize)};
 destroy.snapshot=()=>({time});return destroy;
};
const R=String.raw;
function line(x,y,u,v,c=navy,thick=2,extras=''){return `<path d="M${x} ${y}L${u} ${v}" fill="none" stroke="${c}" stroke-width="${thick}" ${extras}/>`}
function dot(x,y,c=primary,r=6,other=''){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${paper}" stroke-width="2" ${other}/>`}
function lab(x,y,s,c=navy,size=22,anchor='middle'){return `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-family="Georgia, Songti SC, serif" text-anchor="${anchor}">${s}</text>`}
function arrow(x,y,X,Y,c=navy,dash=false,go=true){
 let v=Math.atan2(Y-y,X-x),t=`M${x} ${y} L${X} ${Y}`;
 return line(x,y,X,Y,c,2,dash?'stroke-dasharray="7 6"':'')+`<path d="M${X-12*cos(v-.37)} ${Y-12*sin(v-.37)}L${X} ${Y}L${X-12*cos(v+.37)} ${Y-12*sin(v+.37)}" fill="none" stroke="${c}" stroke-width="2.4"/>`+(go&&!quiet()?`<circle r="4.7" fill="${c}" stroke="${paper}" stroke-width="1.1"><animateMotion path="${t}" dur="3s" repeatCount="indefinite"/></circle>`:'')
}
window.proofView=(host,kind,k,en,tex,state)=>{
 palette();
 const t=(z,e)=>en?e:z;
 host.innerHTML='<div class="mathviz"><div class="plot"></div><div class="artctrl"></div></div>';
 let pane=host.querySelector('.plot'),ctl=host.querySelector('.artctrl'),fig='',marks=[],index=0;
 pane.style.cssText='position:relative;aspect-ratio:600/425;width:100%;flex:0 1 auto;max-height:100%;container-type:inline-size';
 function m(x,y,val,c=navy,sz=29){marks.push([x,y,val,c,sz])}
 const arr=(x,y,X,Y,v,c,ds=false)=>{fig+=arrow(x,y,X,Y,c,ds);if(v)m((x+X)/2+(x===X?27:0),(y+Y)/2-(y===Y?26:0),v,c,24)};
 const note=(str,y=388)=>{fig+=lab(300,y,str,slate,en?20:21)};
 function square([a,b,c,d],[u,v,w,z],highlight){
  m(132,92,a,navy,40);m(468,92,b,navy,40);m(132,305,c,navy,40);m(468,305,d,navy,40);
  arr(186,92,414,92,u,highlight?copper:primary);arr(186,305,414,305,z,highlight?primary:copper);
  arr(132,133,132,267,v,navy);arr(468,133,468,267,w,navy)
 }
 function draw(){
  fig='';marks=[];
  switch(kind){
   case 'embed':
    square(['X','X',R`\mathbb P^N`,R`\mathbb P^N`],['f',R`\iota`,R`\iota`,'F'],!!k);
    m(300,200,k===0?R`H=\iota^*\mathcal O(1)`:k===1?R`\iota=\iota_{|mH|}`:R`\iota(P)\mapsto\iota(f(P))`,primary,22);
    note(k===0?t('从环境空间到不变子簇','Restriction to the invariant variety'):k===1?t('充分高次的完全线性系','A sufficiently high multiple'):t('取轨道的 Zariski 闭包','Take the Zariski closure'));break;
   case 'norm':
    square([R`X^\nu`,R`X^\nu`,'X','X'],[R`f^\nu`,R`\nu`,R`\nu`,'f'],true);
    m(300,200,k?R`(f^\nu)^*\nu^*H`:R`\exists!\ f^\nu`,primary,26);
    note(k?t('有限满射保持丰沛性','Finite surjective pullback preserves ampleness'):t('两条路径，同一个像','Two paths, the same image'));break;
   case 'small':
    square(['Y','Y','X','X'],[R`g`,R`\pi`,R`\pi`,'f^r'],true);
    m(300,203,k?R`\operatorname{Exc}(\pi)`:'q^r',primary,26);
    note(k?t('例外集的余维至少为二','Exceptional locus of codimension at least two'):t('先取正迭代，再提升','Iterate first, then lift'));break;
   case 'weil':
    m(300,50,R`E\subset Y\xrightarrow{\ \pi\ }X`,navy,31);
    if(k===0){
     m(300,126,R`\mathcal O_X(-D)`,primary);arr(300,156,300,202,'',copper);
     m(300,237,R`\mathcal O_X(-D)\cdot\mathcal O_Y`,navy);arr(300,270,300,316,'',copper);
     m(300,357,R`\mathcal O_Y(-\pi^\natural D)`,primary,32);
    }else if(k===1){
     m(300,127,R`u_m=\operatorname{coeff}_E\pi^\natural(mD)`,primary,28);
     m(300,205,R`u_{m+n}\le u_m+u_n`,navy);
     arr(300,237,300,280,'',copper);m(300,325,R`\lim_{m\to\infty}\frac{u_m}{m}=\inf_{m\ge1}\frac{u_m}{m}`,primary,30)
    }else{
     m(300,145,R`0=\pi^*(D+(-D))`,navy,29);m(300,213,R`\le\ \pi^*D+\pi^*(-D)`,copper,30);
     m(300,316,R`\pi^*(-D)\ \ge\ -\pi^*D`,primary,34)
    }break;
   case 'disc':{
    if(k===2){
     m(300,60,R`a(E,X,\Delta)\ge-1`,navy,32);
     arr(300,99,300,138,'',gold);m(300,172,R`(X,\Delta)\ \text{sub-lc}`,primary,32);
     arr(300,204,300,279,'',primary);m(393,241,R`\Delta\ge0`,copper,26);
     m(300,310,R`(X,\Delta)\ \text{lc}`,primary,32);
     note(t('对 X 上方每个素除子 E','For every prime divisor E over X'));break
    }
    const rows=k===0?[[R`a_E\ge -1`, 'pseudo-lc'],[R`a_E^+\ge -1`, 'valuative-lc']]:
     [[R`\dim X=2`,'lc'],[R`K_X\ \mathbb Q\text{-Cartier}`,'lc'],[R`K_X\ \mathrm{Weil}`,'valuative-lc']];
    rows.forEach(([a,h],j)=>{let y=rows.length===3?82+j*115:115+j*175;m(161,y,a,j===k?primary:navy,26);arr(303,y,367,y,'',gold);m(466,y,R`\text{${h}}`,primary,27)});
    if(k===0)arr(466,147,466,252,'',primary);
    note(k===1?t('假设 X 正规、射影，f 极化','Normal projective X, polarized f'):t('对 X 上方每个素除子 E','For every prime divisor E over X'));break}
   case 'trace':
    if(k===0){square(["Y'","Y",'X','X'],['f_Y',R`\pi'`,R`\pi`,'f'],true);m(300,196,R`d=\deg f_Y`,primary,24);note(t('正规化后的基变换','Normalized base change'))}
    else {
     for(let j=0;j<3;j++){let y=73+120*j;m(77,y,['E_1','E_2','E_s'][j]);let yy=194+(j-1)*15;
      fig+=arrow(122,y,455,yy,[primary,copper,navy][j]);m(272,(y+yy)/2-25,['b_1','b_2','b_s'][j],navy,23)}
     m(505,193,'E',primary,39);m(78,250,R`\vdots`);m(312,370,R`\sum_j e_j b_j=d`,navy,27)
    }break;
   case 'limit':{
    const a=index;
    m(300,28,R`q=2,\qquad q^{-i}\,(C\cdot H^{n-1})`,navy,26);
    fig+=line(60,325,556,325,slate,1.2);
    for(let j=0;j<=8;j++){let x=77+56*j,y=325-225/(2**j);
     fig+=line(x,324,x,y,j<=a?primary:window.cqTheme.active.rule,17)+dot(x,y,j===a?copper:j<=a?primary:window.cqTheme.active.rule,j===a?9:5)+lab(x,353,j,slate,20)}
    m(77+a*56, 285-225/2**a,R`2^{-${a}}`,copper,25);
    note(t('归一化次数示意，初值取 1','Normalized degree with initial value 1'),397);
    break}
   case 'models':
    m(300,42,'Z',navy,37);
    arr(283,83,146,283,'',navy);m(174,166,'p',navy,26);m(123,315,'X',navy,37);
    if(k>0){arr(334,83,461,282,'',primary,true);m(482,315,'Y_0',primary,37);arr(430,315,173,315,R`\pi_0`,copper)}
    m(k===2?304:303,k===2?223:193,k===0?R`p^{-1}(U)`:k===1?R`K_Z+B`:R`\pi_0^{-1}(U)\simeq U`,primary,22);
    note([t('取对数解消','Take a log resolution'),t('在底上取相对 Proj','Take relative Proj over the base'),t('没有例外素除子','No exceptional prime divisors')][k]);break;
   case 'tower':
    for(let j=0;j<4;j++){
     let x=110+123*j,y=315-74*j;
     m(x,y,['Y_0','Y_1',R`\cdots`,'Y_s'][j],j===3?primary:navy,32);
     if(j>0)fig+=arrow(x-34,y+15,x-91,y+55,gold);
     if(j!==2)m(x,y-49,k===2?['A_0','A_1','','A_s'][j]:[R`K_{Y_0}`,R`D_1^{(1)}`,'',R`D_s^{(s)}`][j],copper,24)
    }
    note([t('先固定有限组基','Choose a finite basis'),t('每一步都在余维一同构','Isomorphisms in codimension one'),t('相对丰沛加上丰沛拉回','Relative ampleness plus ample pullback')][k]);break;
   case 'return':{
    let a=2*Math.PI*(Math.sqrt(5)-1)/2,rad=129,cy=206;
    fig+=`<circle cx="300" cy="${cy}" r="185" fill="${primary}12" stroke="${primary}" stroke-width="1.3"/><circle cx="300" cy="${cy}" r="${rad}" fill="none" stroke="${slate}" stroke-dasharray="3 6"/><circle cx="429" cy="${cy}" r="40" fill="${gold}28" stroke="${gold}" stroke-width="1.5"/>`+dot(300,cy,navy,6)+lab(300,cy-20,'[π*H]',navy,23);
    for(let j=0;j<=index;j++){let x=300+cos(a*j)*rad,y=cy+sin(a*j)*rad;
      if(j===index)fig+=line(300,cy,x,y,copper,1.7);
      fig+=dot(x,y,j===index?copper:primary,j===index?8:5)}
    m(509,154,'[A]',gold,25);m(90,68,'r='+index,navy);
    note(t('等距作用的截面示意','An illustrative section of an isometric action'),418);break}
   case 'graph':
    m(300,45,'W',navy,37);m(118,219,'Y',navy,37);m(482,219,'Y',navy,37);
    fig+=arrow(270,72,144,192,k?copper:primary)+arrow(330,72,456,192,primary);
    m(178,112,'p',navy);m(417,112,'h',navy);
    arr(158,219,444,219,'g_r',copper,!k);
    m(118,375,'X');m(482,375,'X');arr(118,255,118,337,R`\pi`,slate);arr(482,255,482,337,R`\pi`,slate);arr(158,375,444,375,'f^r',navy);
    if(k)m(300,284,R`D=0`,primary,26);break;
   case 'emmp':
    for(const j of [0,1,2]){
     let x=85+210*j;m(x,97,['X_0','X_i','X_n'][j],navy,35);m(x,300,['X_0','X_i','X_n'][j],navy,35);
     arr(x,140,x,259,['f^r','f_i','f_n'][j],copper);
     if(j<2){arr(x+45,97,x+157,97,'',primary,true);arr(x+45,300,x+157,300,'',primary,true)}
    }if(k)m(301,390,R`A\longrightarrow X_n`,primary,30);else note(t('取共同的正迭代','Pass to a common iterate'));break;
   case 'balance':
    m(300,63,k?R`K_X\sim_{\mathbb Q}0`:R`[K_X]\in\overline{\mathrm{Eff}}(X)`,navy,31);
    arr(300,105,300,154,'',gold);
    m(300,204,k?R`R_f\sim_{\mathbb Q}0,\quad R_f\ge0`:R`D\cdot H^{n-1}=0`,primary,33);
    arr(300,247,300,295,'',gold);m(300,344,k?'R_f=0':'D=0',copper,37);break;
   case 'program':
    m(100,110,'V_i',navy,37);m(496,110,'V_{i+1}',primary,37);m(300,275,'X_{i+1}',navy,36);
    fig+=arrow(135,138,272,247,copper)+arrow(467,138,330,247,primary);
    arr(152,110,425,110,'',slate,true);
    m(300,56,[R`K\text{-negative}`,R`r(V_{i+1})\le r(V_i)`,R`\dim X_{i+1}<\dim V_i`][k],navy,25);
    note([t('负收缩与小的典范模型','Contraction and small canonical model'),t('除子步下降，翻转步不变','Divisorial steps lower the invariant'),t('在低维基底上重新开始','Restart on the lower-dimensional base')][k],370);break;
  }
  pane.innerHTML=`<svg viewBox="0 0 600 425" width="100%" height="100%" aria-hidden="true">${fig}</svg>`;
  const canvas=pane.querySelector('svg');
  for(let [x,y,val,c,sz] of marks){
   const f=document.createElementNS('http://www.w3.org/2000/svg','foreignObject');
   f.setAttribute('x',x-250);f.setAttribute('y',y-55);f.setAttribute('width',500);f.setAttribute('height',110);f.style.pointerEvents='none';
   f.innerHTML=`<div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;display:grid;place-items:center;line-height:1;color:${c};font-size:${sz/1.21}px">${tex(val,true)}</div>`;
   canvas.appendChild(f)
  }
 }
 if(kind==='limit'){
  index=state?.index??(k?8:3);ctl.innerHTML=`<label for="iteration">${t('迭代次数','Iteration')}</label><input id="iteration" type="range" min="1" max="8" value="${index}">`;
  ctl.lastChild.oninput=e=>{index=+e.target.value;draw()}
 }else if(kind==='return'){
  index=state?.index??[1,5,13][k];ctl.innerHTML=`<button>${t('迭代一次','Iterate')}</button><button>${t('首次回返','First return')}</button><button>${t('复位','Reset')}</button>`;
  ctl.querySelectorAll('button').forEach((button,j)=>button.onclick=()=>{index=j===0?(index+1)%90:j===1?13:0;draw()})
 }else ctl.hidden=true;
 draw();const destroy=()=>{ctl.remove();pane.remove()};destroy.snapshot=()=>({index});return destroy
};
})();

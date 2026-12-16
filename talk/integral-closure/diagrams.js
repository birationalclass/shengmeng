/* Chalkboard figures are typeset in the same coordinate space as the paths. */
(() => {
const ink='#102a47',pine='#21665c',rust='#a4502b',gold='#9e752f',quiet='#627682';
const math=t=>katex.renderToString(t.replaceAll('@','\\'),{strict:false});
window.mountDiagram=(host,kind,first)=>{
 let step=first;
 host.innerHTML='<div class="diagram"></div>';
 const root=host.firstChild;
 function draw(){
  let svg='',html='';
  const now=(...items)=>items[step],color=i=>step===i?rust:step>i?pine:quiet;
  function label(x,y,txt,size=26,c=ink,plain=false,anim=false){
   html+='<div class="inscription'+(anim?' enter':'')+'" style="left:'+x/6+'%;top:'+y/3.95+'%;font-size:'+size/6+'cqw;color:'+c+'">'+(plain?txt:math(txt))+'</div>';
  }
  function note(x,y,txt,size=19,c=quiet,anim=false){label(x,y,txt,size,c,true,anim)}
  function trace(d,c=gold,width=1.6,anim=true,dash=false){
   svg+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+width+'" fill="none" '+(dash?'stroke-dasharray="5 6"':anim?'class="trace" pathLength="1"':'')+'/>';
  }
  function disk(x,y,r,c=rust,outlined=false){
   svg+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" fill-opacity="'+(outlined?.06:1)+'" stroke="'+c+'" stroke-width="1.6"/>';
  }
  function arrow(x,y,X,Y,c=gold,anim=true){
   const a=Math.atan2(Y-y,X-x);
   trace('M'+x+' '+y+'L'+X+' '+Y,c,1.8,anim);
   svg+='<path d="M-10 -4 L0 0 L-10 4" fill="none" stroke="'+c+'" stroke-width="1.8" transform="translate('+X+' '+Y+') rotate('+a*180/Math.PI+')"/>';
  }
  function oval(x,y,rx,ry,c,active){
   svg+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" stroke="'+c+'" fill="'+c+'" fill-opacity="'+(active?.074:.021)+'" stroke-width="'+(active?2.3:1.2)+'" '+(active?'class="trace" pathLength="1"':'')+'/>';
  }
  function eq(y,txt,c=pine,size=27){label(300,y,txt,size,c,false,true)}
  function legend(title){note(300,28,title,20,gold)}
  function band(txt,y=344){trace('M115 '+(y-31)+' h370','#cbb995',1,false);eq(y,txt,ink,23)}
  function chain(labels,words,active){
   const xs=labels.length===4?[66,215,374,530]:[95,300,505];
   xs.forEach((x,i)=>{
    const n=active===i, c=n?rust:i<active?pine:ink;
    if(i)arrow(xs[i-1]+52,177,x-52,177,i===active?rust:gold,i===active);
    disk(x,177,n?47:42,c,true);label(x,177,labels[i],24,c);
    note(x,257,words[i],18,c);
   });
  }
  switch(kind){
  case 'inside':{
   const rings=step===0?['L','@bar R^{@,L}','R']:['Q(R)','@bar R','R'];
   for(let i=0;i<3;i++){
    const shrink=i===1&&step===2;
    if(i===2&&step===2)continue;
    oval(shrink?213:300-i*41,175,shrink?94:252-i*76,shrink?67:142-i*37,[ink,pine,gold][i],i===1);
    label(shrink?213:[482,372,218][i],175,shrink?'R=@bar R':rings[i],shrink?25:27,[ink,pine,gold][i]);
   }
   eq(354,now('R@subseteq@bar R^{@,L}@subseteq L','R@subseteq@bar R@subseteq Q(R)','R@text{ 整闭}'),pine,25);
   break;
  }
  case 'field':
  case 'minimal':
  case 'closed':{
   const minimal=kind==='minimal', closed=kind==='closed';
   legend(closed?'先把分式放回环境域':minimal?'任取一个整闭的中间环':'两次包含，同一个分式域');
   const r=closed?['R','A','Q(A)','L']:minimal?['R','@bar R','B','Q(R)']:['R','B'];
   const pos=r.length===4?[66,210,366,530]:[125,474];
   if(!closed&&!minimal){
    disk(125,110,39,pine,true);disk(474,110,39,pine,true);
    label(125,110,'R');label(474,110,'B');
    label(300,110,'@subseteq',27,gold);
    arrow(125,157,125,224);arrow(474,157,474,224);
    label(125,254,'Q(R)');label(474,254,'Q(B)');
    if(step!==2)arrow(195,254,402,254,pine,step===0);
    if(step===1)arrow(402,274,195,274,rust);
    if(step===2)label(300,254,'=',37,rust,false,true);
    eq(349,now('@dfrac ab@in Q(R)@Rightarrow @dfrac ab@in Q(B)','a,b@in B,@ b@ne0@Rightarrow a/b@in Q(R)','Q(R)=Q(B)'),rust,23);
   }else{
    pos.forEach((x,i)=>{disk(x,178,43,i===1?pine:ink,true);label(x,178,r[i],24,i===1?pine:ink);if(i)label((pos[i-1]+x)/2,178,'@subseteq',20,gold)});
    const u=closed?'z':'u';
    if(!step){trace('M68 123 Q295 8 530 123',gold,1.7);eq(82,closed?'Q(A)@subseteq L':'Q(B)=Q(R)',pine,21)}
    else{
      const j=closed?2:1,k=closed?1:2;
      trace('M'+pos[j]+' 123 Q285 30 '+pos[k]+' 123',rust);
      disk(pos[step===1?j:k],123,6,rust);label(288,63,u,26,rust,false,true);
    }
    eq(295,closed?now('A=@bar R^{@,L}','z @text{ 在 }A@text{ 上整 }@Rightarrow z@text{ 在 }R@text{ 上整}','z@in L,@quad z@in@bar R^{@,L}=A'):now('Q(B)=Q(R)','u@in@bar R@Rightarrow u@text{ 在 }B@text{ 上整}','u@in Q(B),@quad u@in B'),pine,23);
   }
   break;
  }
  case 'denominator':
   legend('清除分母');
   eq(97,'@left(@frac{a}{b}@right)^d+c_{d-1}@left(@frac{a}{b}@right)^{d-1}+@cdots+c_0=0',ink,24);
   arrow(300,143,300,201);label(356,172,'@times b^d',22,rust);
   label(114,244,'a^d',33,pine);label(165,244,'=',28);
   label(210,244,'-b',32,rust);label(369,244,'(c_{d-1}a^{d-1}+@cdots+c_0b^{d-1})',21);
   trace('M190 272 h320',rust,2);
   eq(335,now('b@mid a^d','p@mid b@quad@Longrightarrow@quad p@mid a','b@in R^@times'),pine);
   break;
  case 'span':{
   legend(step===2?'次数无上界':'有限个生成元，任意环系数');
   if(step===2){
    for(let i=0;i<8;i++){
     let x=65+i*65;
     trace('M'+x+' 259 v-'+(35+20*i),i<5?pine:rust,7);
     label(x,285,i===7?'@cdots':i?'T^'+i:'1',22);
    }
    trace('M39 139H553',gold,1.5,false,true);
    note(175,107,'固定生成元的次数上界');
    eq(356,'R[T]=R+RT+RT^2+@cdots',rust,23);
   }else{
    [105,300,495].forEach((x,i)=>{
     const e=['1','2','m'][i];disk(x,112,45,pine,true);label(x,112,'e_'+e,29,pine);
     arrow(x,164,300+(i-1)*48,261,gold);
     label(x+(i===1?48:(i-1)*18),202,'r_'+e,24,rust);
    });
    label(397,112,'@cdots',23,quiet);eq(308,step?'s@in Re_1+@cdots+Re_m':'s=r_1e_1+r_2e_2+@cdots+r_me_m',ink,25);
   }break;
  }
  case 'test':{
   legend('定理 2.2 的证明顺序');
   const xs=[300,120,480],ys=[97,282,282],f=['u@text{ 整}','R[u]','A@ni u'];
   for(let i=0;i<3;i++){
    const c=color(i);disk(xs[i],ys[i],55,c,true);label(xs[i],ys[i],f[i],24,c);
   }
   arrow(254,139,164,235,color(0),step===0);
   arrow(189,282,410,282,color(1),step===1);
   arrow(440,235,347,139,color(2),step===2);
   note(139,170,'首一降次',19,color(0));label(300,251,'A=R[u]',21,color(1));note(453,170,'行列式',19,color(2));
   note(120,365,'有限扩张');note(480,365,'有限扩张');break;
  }
  case 'matrix':{
   legend('先看两个生成元的情形');
   eq(93,'@begin{cases}ue_1=a_{11}e_1+a_{12}e_2@@ue_2=a_{21}e_1+a_{22}e_2@end{cases}',ink,24);
   arrow(300,150,300,185);
   const mat='@begin{pmatrix}u-a_{11}&-a_{12}@@-a_{21}&u-a_{22}@end{pmatrix}';
   eq(243,step===0?mat+'@binom{e_1}{e_2}=0':step===1?'@det(uI_2-M)@binom{e_1}{e_2}=0':'1=r_1e_1+r_2e_2',pine,25);
   eq(348,now('P(T)=@det(TI_2-M)','P(u)e_1=P(u)e_2=0','P(u)@cdot1=0'),rust,24);break;
  }
  case 'subring':
   legend('在同一个有限扩张中做运算');
   oval(300,195,255,138,ink,false);
   label(466,119,'L',25);oval(277,195,171,108,pine,step>=1);
   label(277,129,'R[u,v]',25,pine);
   [195,360].forEach((x,i)=>{disk(x,189,5,rust);label(x+24,189,i?'v':'u',23,rust)});
   if(step===2){trace('M195 195Q210 258 275 236T360 195',gold);label(279,265,'u-v,@ uv',23,rust,false,true)}
   eq(365,now('R@subseteq@bar R^{@,L}','R@subseteq R[u,v]@subseteq L','R[u,v]@subseteq@bar R^{@,L}'),pine,24);break;
  case 'coeff':
   legend('从方程中提取系数');
   eq(89,'z^n+c_{n-1}z^{n-1}+@cdots+c_1z+c_0=0',ink,25);
   [136,300,464].forEach((x,i)=>{
    arrow([222,375,435][i],120,x,194,step?rust:gold);
    disk(x,231,33,step?rust:pine,true);
    label(x,231,['c_{n-1}','c_1','c_0'][i],23,step?rust:pine);
   });label(208,232,'@cdots',22);
   eq(324,now('c_i@in A','C=R[c_0,@ldots,c_{n-1}]','f_i(c_i)=0,@quad@deg f_i=d_i'),pine,25);break;

  case 'route':
   legend('同一个判别法');
   ['u','u-v,@ uv','z'].forEach((v,i)=>{
    const y=94+105*i,c=color(i);disk(44,y,6,c);
    label(139,y,v,24,c);arrow(223,y,297,y,c,i===step);
    label(430,y,['R[u]','R[u,v]','R[c_0,@ldots,c_{n-1},z]'][i],23,c);
   });trace('M44 100 V193 M44 205 V297',gold,1.3,false);break;
  case 'criterion':
   legend('在同一个分式域中做两次包含');
   disk(134,181,68,pine,true);disk(466,181,68,rust,true);label(134,181,'B',39,pine);label(466,181,'@bar R',39,rust);
   if(step!==2)arrow(212,161,386,161,pine,step===0);
   if(step===1)arrow(386,207,212,207,rust);
   if(step===2)label(300,181,'=',52,gold,false,true);
   note(300,122,'整扩张',21,pine);
   if(step)note(300,244,'整闭性',21,rust);
   band(now('B@subseteq@bar R','@bar R@subseteq B','B=@bar R'));break;
  case 'tower':
   legend('代数整数的次数可以任意大');
   for(let i=1;i<=6;i++){
    const x=29+74*i;
    for(let j=0;j<i;j++)disk(x,268-34*j,9,step===2&&i>4?rust:pine,true);
    label(x,310,'@sqrt['+i+']{2}',20);
   }
   if(step===2){trace('M50 148H555',rust,1.5,false,true);note(149,116,'假设上界为 4',17,rust)}
   eq(367,now('@alpha_n^n=2','1,@alpha_n,@ldots,@alpha_n^{n-1}','n>m'),pine,23);break;
  case 'basis':
   legend('首一最小多项式决定幂基');
   eq(97,'g(T)=q(T)f(T)+r(T)',ink,28);
   trace('M230 123H398',rust,1.8);label(310,145,'f(@alpha)=0',19,rust);
   arrow(300,176,300,212,pine);eq(246,'g(@alpha)=r(@alpha)',pine,29);
   if(step===2){trace('M105 304H495',gold);[106,227,357,494].forEach((x,i)=>{disk(x,304,5,pine);label(x,345,['1','@alpha','@cdots','@alpha^{d-1}'][i],24,pine)})}
   else eq(328,step?'@deg r<d':'f@in@mathbb Z[T]',rust,23);break;
  case 'integers':
   legend('沿着整扩张传递');
   chain(['@mathbb Z','R','@bar R'],['整数','添加代数整数','整数环'],step+1>2?2:step+1);
   eq(341,now('@mathcal O_{@mathbb Q(@alpha)}@subseteq@bar R','@bar R@subseteq@mathcal O_{@mathbb Q(@alpha)}','@mathbb Z[@sqrt{-3}]@subseteq@mathcal O_{@mathbb Q(@sqrt{-3})}'),pine,25);break;
  }
  const layer=document.createElement('div');
  layer.className='figureLayer';layer.innerHTML='<svg viewBox="0 0 600 395" aria-hidden="true">'+svg+'</svg>'+html;
  const old=root.firstChild;
  root.replaceChildren(layer);
  if(old&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   layer.animate([{opacity:.34},{opacity:1}],{duration:360,easing:'ease-out'});
  }
 }
 draw();
 return{update(s){step=s;draw()},destroy(){host.replaceChildren()}};
};
})();

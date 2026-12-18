(() => {
'use strict';
const M=window.cqMotions,R=String.raw;
const minimal=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=x=>Math.min(1,Math.max(x,0)), ease=x=>.5-.5*Math.cos(Math.PI*clamp(x));
M.cover=host=>{
 const {accent,metal,third,ink}=window.cqTheme.active;
 const powers=[[2,3],[1,2],[1,3],[2,5],[3,4],[5,7],[2,7],[3,5],[3,7],[4,9],[2,1],[3,2],[4,1],[4,3],[5,2],[5,3],[5,4],[7,2],[7,3],[7,5],[1,4],[1,5],[2,9],[3,8],[4,5],[4,7],[5,8],[5,9],[6,7],[7,8]];
 const paths=powers.map(([a,b],j)=>{
   let d='';
   for(let i=0;i<=300;i++){let t=i/150-1;d+=(i?'L':'M')+(130+119*t**a).toFixed(2)+' '+(130-119*t**b).toFixed(2)}
   return '<path d="'+d+'" pathLength="1" stroke="'+[accent,metal,ink,third,accent][j%5]+'" stroke-width="'+(j<3?2.8:1.68)+'" stroke-opacity="'+(j<3?.94:.67)+'"/>';
 });
 host.innerHTML='<svg viewBox="0 0 260 260" fill="none" aria-hidden="true">'+paths.join('')+'</svg>';
 const still=minimal(),svg=host.firstElementChild;
 const trails=[...svg.querySelectorAll('path')];
 const night=window.cqTheme.id==='night';
 const {paper,contrast,bright}=window.cqTheme.active;
 const hues=[contrast,accent,metal,third,bright,night?'#fff6c7':'#9b492d'];
 const times=[];
 // Invert a cumulative arc-length table, then evaluate the exact monomial map.
 const tracks=powers.map(([a,b],idx)=>{
   const cells=320,arcs=new Float64Array(cells+1);
   let x=(-1)**a,y=(-1)**b;
   for(let n=1;n<=cells;n++){
    const u=2*n/cells-1,X=u**a,Y=u**b;
    arcs[n]=arcs[n-1]+Math.hypot(X-x,Y-y);x=X;y=Y;
   }
   function sample(f){
    const v=f*arcs[cells];let lo=0,hi=cells;
    while(hi>lo+1){const mid=(lo+hi)>>1;if(arcs[mid]>v)hi=mid;else lo=mid}
    const t=2*(lo+(v-arcs[lo])/(arcs[hi]-arcs[lo]||1))/cells-1;
    return [130+119*t**a,130-119*t**b];
   }
   trails[idx].setAttribute('stroke-opacity',idx<3?.83:.45);
   if(!still)times.push(trails[idx].animate([{strokeDasharray:'1',strokeDashoffset:1,opacity:0},{strokeDasharray:'1',strokeDashoffset:0,opacity:1}],{duration:1250,delay:idx*29,fill:'backwards',easing:'cubic-bezier(.25,.65,.36,1)'}));
   return sample;
 });
 const dots=[0,1,2,3,4,5,6,8,10,11,12,13,15,17,18,20,21,22,24,26,27,29].map((idx,j)=>{
   const g=document.createElementNS(svg.namespaceURI,'g'),col=hues[(j*5+2)%hues.length],rad=3.2+((j*13)%7)*.31;
   g.setAttribute('class','moving-point');g.dataset.curve=idx;
   g.innerHTML='<circle r="'+(rad*1.95)+'" fill="'+col+'" opacity=".14"/><circle r="'+rad+'" fill="'+col+'" stroke="'+paper+'" stroke-width="1.55"/><circle r="'+rad*.23+'" cx="'+(-rad*.22)+'" cy="'+(-rad*.25)+'" fill="#fff" opacity=".72"/>';
   svg.append(g);
   return {g,at:tracks[idx],phase:(.067+.61803398875*j)%1,period:6750+(j*2381)%6670,delay:360+idx*34};
 });
 let raf=0,start=0,elapsed=0;
 function draw(t){
   for(const d of dots){
    const f=.5-.5*Math.cos(Math.PI*2*(d.phase+t/d.period));
    const [x,y]=d.at(f);
    d.g.setAttribute('transform','translate('+x.toFixed(3)+' '+y.toFixed(3)+')');
    const e=Math.min(1,Math.abs(f-.5)*13,Math.min(f,1-f)*20);
    d.g.setAttribute('opacity',((still?1:ease((t-d.delay)/670))*(.33+.67*e)).toFixed(3));
   }
 }
 function tick(now){
   if(start)elapsed+=Math.min(55,now-start);
   start=now;draw(elapsed);raf=requestAnimationFrame(tick);
 }
 draw(0);if(!still)raf=requestAnimationFrame(tick);
 return ()=>{cancelAnimationFrame(raf);times.forEach(a=>a.cancel());host.replaceChildren()};
};
window.proofView=(host,kind,k,en,math,state)=>{
 const {ink,dim,accent,bright,metal,contrast,rule,third,paper}=window.cqTheme.active;

 const ns='http://www.w3.org/2000/svg';
 host.innerHTML='<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid meet" fill="none"></svg>';
 const svg=host.querySelector('svg');
 const el=(tag,attrs={},parent=svg)=>{
  let obj=document.createElementNS(ns,tag);for(let [a,v] of Object.entries(attrs))obj.setAttribute(a,v);parent.append(obj);return obj;
 };
 const line=(x1,y1,x2,y2,stroke=dim,width=1.7,dashed=false)=>el('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dashed?'6 6':'none'});
 const dot=(cx,cy,r=5,fill=metal,opacity=1)=>el('circle',{cx,cy,r,fill,opacity});
 const ring=(cx,cy,r,stroke=accent,fill='none',w=1.6,opacity=1)=>el('circle',{cx,cy,r,stroke,fill,opacity,'stroke-width':w});
 function tx(x,y,tex,size=31,color=ink,max=610){
  const f=el('foreignObject',{x:x-max/2,y:y-50,width:max,height:100,'pointer-events':'none'});
  f.innerHTML='<div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;line-height:1;color:'+color+';font-size:'+size/1.21+'px">'+math(tex,true)+'</div>';
  return f
 }
 function arrow(x,y,X,Y,label='',color=accent,dashed=false){
  const dx=X-x,dy=Y-y,L=Math.hypot(dx,dy),a=dx/L,b=dy/L;
  const beam=line(x,y,X,Y,color,1.9,dashed);
  const head=el('path',{d:'M'+(X-12*a-5*b)+' '+(Y-12*b+5*a)+'L'+X+' '+Y+'L'+(X-12*a+5*b)+' '+(Y-12*b-5*a),stroke:color,'stroke-width':2.5});
  if(label)tx((x+X)/2+(dx?0:34),(y+Y)/2-(dx?30:0),label,28,color);
  return [beam,head]
 }
 function square(nodes,maps,query=false){
  const [u,v,w,z]=nodes;
  tx(131,107,u,43);tx(509,107,v,43);tx(131,376,w,43);tx(509,376,z,43);
  arrow(190,107,448,107,maps[0],query?contrast:accent,query);
  arrow(190,376,448,376,maps[3],metal);
  arrow(131,156,131,322,maps[1],dim);arrow(509,156,509,322,maps[2],dim);
 }
 let raf=0,elapsed=state?.elapsed||0,last=0,run;
 const stop=()=>{cancelAnimationFrame(raf);host.replaceChildren()};
 stop.snapshot=()=>({elapsed});
 function frame(now){
  elapsed+=last?Math.min(60,now-last):0;last=now;
  if(run(minimal()?1e6:elapsed)&&!minimal())raf=requestAnimationFrame(frame)
 }
 switch(kind){
 case 'restrict':
 case 'embed':
  const target=kind==='embed'?R`\mathbb P^N`:R`\mathbb P^n`;square(['Y','Y',target,target],['g',R`\iota`,R`\iota`,kind==='embed'?'F':'f']);
  tx(320,238,kind==='embed'?R`F\iota=\iota g`:R`L=\iota^*\mathcal O(1)`,27,accent);break;
 case 'square':
  stop.advance=()=>true;
  square(['Y','Y','X','X'],['g',R`\pi`,R`\pi`,'f^r']);tx(320,238,R`\pi\circ g=f^r\circ\pi`,28,accent);break;
 case 'canonical':
  square(['Y_0','Y_0','X','X'],['?',R`\pi_0`,R`\pi_0`,'f'],true);
  tx(320,209,R`K_{Y_0}`,33,accent);tx(320,265,R`\mathbb Q\text{-Cartier}`,26,accent);
  const extra=tx(320,447,R`\pi_0^*(f^*K_X)\ \stackrel{?}{\in}\ \mathrm{CDiv}(Y_0)_{\mathbb Q}`,25,contrast);
  extra.style.transition=minimal()?'none':'opacity .24s ease';
  stop.advance=to=>{extra.style.opacity=to>=2?'1':'0';return true};
  stop.advance(k);
  break;
 case 'weil':{
  tx(320,37,R`E\subset Y\xrightarrow{\ \pi\ }X`,34);
  tx(320,117,R`u_m=\operatorname{coeff}_E\pi^\natural(mD)`,30);
  tx(320,188,R`u_{m+n}\le u_m+u_n`,30,accent);
  tx(320,267,R`\lim_{m\to\infty}u_m/m=\inf_{m\ge1}u_m/m`,30,accent);
  const conclusion=[...arrow(320,317,320,368,'',metal),
    tx(320,424,R`0=\pi^*(D+(-D))\le\pi^*D+\pi^*(-D)`,28,accent)];
  stop.advance=to=>{
    for(const el of conclusion){
      el.style.transition=minimal()?'none':'opacity .24s ease';
      el.style.opacity=to>=2?'1':'0';
    }
    return true;
  };
  stop.advance(k);break;
 }
 case 'trace':
  for(let i=0;i<3;i++){
    let j=['1','2','s'][i],y=[75,192,361][i];tx(95,y,'E_'+j,36);
    arrow(148,y,495,215+(i-1)*12,'',[accent,third,metal][i]);
    tx(267,y+(215-y)*.32+(i===2?48:i===0?-51:-32),R`\deg(E_`+j+R`\to E)`,23,[accent,third,metal][i])
  }
  tx(95,273,R`\vdots`);tx(542,215,'E',40);tx(320,435,R`\sum_j e_j\deg(E_j\to E)=\deg f`,30,accent);break;
 case 'divisor':{
    const u=320,v=174,r=121;
    ring(u,v,r,dim,accent+'09',1.5);
    line(143,v,498,v,rule,1.3);line(u,36,u,311,rule,1.3);
    [[u,v,'0',-24,-19],[89,68,R`\infty`,0,-30],[u+r,v,'1',32,0]].forEach(([x,y,l,h,j])=>{dot(x,y,6,accent);ring(x,y,12,accent,'none',1.2,.6);tx(x+h,y+j,l,24,accent)});
    const cycle=[R`\xi`,R`\xi^2`];
    const marks=cycle.map((name,j)=>{
      const x=u-r/2,y=v+(j?1:-1)*r*Math.sqrt(3)/2;
      tx(x-54,y,name,25,contrast);
      return [ring(x,y,0,contrast,contrast+'26',1.8),dot(x,y,4,contrast)];
    });
    // Squaring swaps the two points. Both pushforwards are divided by 2^i.
    const coefs=Array.from({length:6},(_,i)=>{
     const p=cycle[i%2],other=cycle[1-i%2];
     const scaled=d=>i?R`\tfrac{1}{`+(2**i)+R`}\big(`+d+R`\big)`:d;
     return [tx(320,352,R`\Delta_`+i+R`=[0]+[\infty]+`+scaled('[1]-['+p+']'),29,ink),
             tx(320,417,'C_'+i+'='+scaled('2['+p+']+['+other+']'),28,contrast)];
    });
    stop.advance=to=>{
      cancelAnimationFrame(raf);k=to;last=elapsed=0;
      run(minimal()?1e6:0);if(!minimal()&&k===2)raf=requestAnimationFrame(frame);
      return true;
    };
    run=time=>{
      const n=k===1?0:k===3?5:Math.min(5,Math.floor(time/1120));
      coefs.forEach((row,i)=>row.forEach(x=>x.style.display=i===n?'':'none'));
      marks.forEach(([halo,point],j)=>{
        const negative=j===n%2,weight=(negative?2:1)/(2**n);
        halo.setAttribute('r',24*Math.sqrt(weight));
        point.setAttribute('fill',negative?contrast:paper);
        point.setAttribute('stroke',contrast);
        point.setAttribute('stroke-width',1.5);
      });
      return k===2&&n<5
    };break;
 }
 case 'modelTower':{
  // Reveal the construction downwards; the morphisms point back towards X.
  svg.setAttribute('viewBox','0 0 630 566');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label',en?
    'Small models over X. Each step makes the next strict transform Q-Cartier and preserves the preceding ones.':
    '从 X 逐层构造小模型。依次使典范除子和各次拉回的严格变换成为 ℚ-Cartier，并保留已有结果。');
  const gold=window.cqTheme.active.gold, axis=82;
  const defs=el('defs');
  const wash=el('linearGradient',{id:'tower-wash',x1:'0%',x2:'100%',y1:'0%',y2:'0%'},defs);
  for(const [off,op] of [[0,0],[.17,.11],[.65,.15],[1,0]])
    el('stop',{offset:off,'stop-color':metal,'stop-opacity':op},wash);
  const rows=[
   [39,'X',R`K_X,\ f^*K_X,\ (f^2)^*K_X,\ \ldots`],
   [149,'Y_0',R`\pi_0^*K_X=K_{Y_0}`,R`\pi_0`],
   [259,'Y_1',R`\pi_1^*(f^*K_X)`,R`\mu_1`],
   [369,'Y_2',R`\pi_2^*((f^2)^*K_X)`,R`\mu_2`],
   [515,'Y_s=Y',R`\pi^*((f^j)^*K_X)`,R`\mu_s`]
  ];
  const steps=rows.map(([y,name,divisor,map],n)=>{
    const lastRow=n===rows.length-1;
    const g=el('g',{'data-model':n});
    const text=(x,cy,t,size,col,max)=>{const node=tx(x,cy,t,size,col,max);g.append(node);return node};
    const glow=el('rect',{x:0,y:y-38,width:630,height:lastRow?88:76,fill:'url(#tower-wash)'},g);
    if(!n){
      text(axis,y,name,40,ink,134);
      text(377,y,divisor,31,ink,477);
      return {g,glow};
    }
    const end=lastRow?y-68:rows[n-1][0]+29,base=y-30;
    if(lastRow){
      text(axis,y-103,R`\vdots`,27,dim,70);
      text(301,y-103,R`\vdots`,27,dim,70);
    }
    const edge=el('path',{d:'M'+axis+' '+base+'V'+end,stroke:accent,'stroke-width':2,pathLength:1,'stroke-dasharray':'1 1'},g);
    const head=el('path',{d:'M'+(axis-5)+' '+(end+11)+'L'+axis+' '+end+'l5 11',stroke:accent,'stroke-width':2},g);
    const caption=text(axis-35,(base+end)/2,map,24,dim,78);
    const model=text(axis,y,name,lastRow?33:38,lastRow?gold:ink,162);
    const formula=text(296,lastRow?y-11:y,divisor,29,ink,267);
    const range=lastRow?text(296,y+24,R`0\le j\le s`,22,dim,216):null;
    const mark=el('path',{d:'M436 '+y+'l5 5 10 -12',fill:'none',stroke:metal,'stroke-width':3,pathLength:1,'stroke-dasharray':'1 1'},g);
    const label=text(536,y,R`\mathbb Q\text{-Cartier}`,28,accent,172);
    return {g,glow,edge,head,caption,model,formula,range,mark,label};
  });
  run=time=>{
    steps.forEach(({g,glow,edge,head,caption,model,formula,range,mark,label},n)=>{
      if(n===0){glow.style.opacity=0;return}
      const t=time-450-(n-1)*1280;
      const alpha=(start,duration)=>ease((t-start)/duration);
      g.style.opacity=alpha(0,210);
      glow.style.opacity=alpha(0,430)*(n===steps.length-1?1:1-alpha(930,540));
      model.style.opacity=alpha(0,300);
      edge.setAttribute('stroke-dashoffset',1-alpha(85,310));
      head.style.opacity=alpha(310,105);
      caption.style.opacity=alpha(190,245);
      formula.style.opacity=alpha(305,355);
      if(range)range.style.opacity=alpha(520,300);
      mark.setAttribute('stroke-dashoffset',1-alpha(695,245));
      label.style.opacity=alpha(740,315);
    });
    return time<5400;
  };
  break;
 }
 case 'return':{
  if(k===1){
   // Orthographic section of a sphere by the orbit plane. The drawn orbit
   // and all 14 marked iterates share the same orthonormal basis in R^3.
   svg.setAttribute('viewBox','0 0 640 622');
   svg.setAttribute('role','img');
   svg.setAttribute('aria-label',en?'The orbit on an inclined plane returns near the ample class A.':'斜平面与球面的交线上，轨道回到丰沛类 A 附近。');
   const x=320,y=267,r=222,tilt=-.28,c=Math.cos(tilt),s=Math.sin(tilt),kP=.485;
   const project=(u,v)=>[x+c*u-s*v,y+s*u+c*v];
   const plane=(u,v)=>project(u,kP*v);
   const curve=t=>plane(r*Math.cos(t),r*Math.sin(t));
   const patch=(u,v)=>plane(.978*u+.209*v,-.209*u+.978*v);
   const defs=el('defs'),uid='orbit'+Math.random().toString(36).slice(2);
   function paint(name,tag,props,stops){
    const id=uid+name,g=el(tag,{id,...props},defs);
    for(const [offset,color,alpha] of stops)el('stop',{offset,'stop-color':color,'stop-opacity':alpha},g);
    return 'url(#'+id+')';
   }
   const globe=paint('globe','radialGradient',{cx:'.5',cy:'.5',r:'.505',fx:'.27',fy:'.19'},
    [[0,'#ffffff',.82],[.44,'#cbdcf1',.39],[.76,'#8cafd9',.41],[.94,'#436592',.49],[1,'#a1bce3',.51]]);
   const glass=paint('plane','linearGradient',{x1:'0',y1:'0',x2:'.35',y2:'1'},
    [[0,'#fff1cd',.64],[.55,'#ebc991',.28],[1,'#d5a460',.47]]);
   const sheen=paint('sheen','radialGradient',{cx:'.32',cy:'.18',r:'.78'},
    [[0,'#fff',.55],[.42,'#edf5ff',.19],[.85,bright,.04],[1,accent,.14]]);
   function draw(d,stroke,width,opacity=1,fill='none'){
    return el('path',{d,stroke,fill,'stroke-width':width,opacity});
   }
   const pair=([a,b])=>a.toFixed(2)+' '+b.toFixed(2);
   const piece=(fn,start,end,count=96)=>Array.from({length:count+1},(_,i)=>pair(fn(start+(end-start)*i/count))).join('L');
   const pi=Math.PI;
   ring(x,y,r,accent,globe,1.15,.95);
   // The near surface veils only the part of the plane behind it.
   const front='M'+piece(t=>project(r*Math.cos(t),r*Math.sin(t)),pi,2*pi)+'L'+piece(curve,0,pi)+'Z';
   const graticule=(fn)=>draw('M'+piece(fn,0,pi),accent,1,.21);
   for(const a of [-.98,-.52,0,.52,.98])
    graticule(t=>project(r*Math.sin(a)*Math.sin(t),r*Math.cos(t)));
   for(const h of [-.72,-.4,.4,.72]){
    const w=r*Math.sqrt(1-h*h);
    graticule(t=>project(w*Math.cos(t),r*h));
   }
   const u=251,v=265;
   const corners=[[-u,-v],[u,-v],[u,v],[-u,v]].map(([a,b])=>pair(patch(a,b)));
   draw('M'+corners.join('L')+'Z',metal,1.5,.94,glass);
   let mesh='';
   for(let i=-5;i<=5;i++){
    const n=(i+.5)*44;
    mesh+='M'+pair(patch(-u,n))+'L'+pair(patch(u,n))+'M'+pair(patch(n,-v))+'L'+pair(patch(n,v));
   }
   draw(mesh,metal,.88,.36);
   draw(front,'none',0,1,sheen);
   draw('M'+piece(t=>project(r*Math.cos(t),r*Math.sin(t)),pi,2*pi),accent,1.45,.56);
   const far='M'+piece(curve,pi,2*pi),near='M'+piece(curve,0,pi);
   draw(far,accent,2.1,.66).setAttribute('stroke-dasharray','5 6');
   draw(near,paper,6,.85);
   draw(near,accent,3.15);
   const start=.43,step=Math.PI*(Math.sqrt(5)-1),A=curve(start);
   el('ellipse',{cx:A[0],cy:A[1],rx:r*.26,ry:r*.26*kP,transform:'rotate('+(tilt*180/pi)+' '+A.join(' ')+')',stroke:metal,'stroke-width':1.9,fill:metal,'fill-opacity':.19});
   dot(x,y,7,paper);dot(x,y,4.9,ink);
   tx(x-4,y-31,'[H]',28);
   tx(A[0]+53,A[1]-64,'[A]',29,window.cqTheme.active.gold);
   tx(...patch(-218,213),'V',35,window.cqTheme.active.gold);
   tx(124,58,R`\operatorname{Cl}(X)_{\mathbb Q}`,30,accent,217);
   const pts=Array.from({length:14},(_,i)=>{
    const t=start+step*i,p=dot(...curve(t),i?5.4:6.6,i?accent:metal,0);
    p.setAttribute('stroke',paper);p.setAttribute('stroke-width',1.6);
    return {p,alpha:Math.sin(t)<0?.68:1}
   });
   const glow=dot(...A,15,contrast,.13),pos=dot(...A,8,contrast);
   pos.setAttribute('stroke',paper);pos.setAttribute('stroke-width',2.1);
   tx(320,536,R`T=q^{-1}f^*,\quad T[H]=[H],\quad T^{r_j}\to\mathrm{id}`,25,ink);
   el('text',{x:320,y:598,'text-anchor':'middle',fill:dim,'font-size':en?21:22})
     .textContent=en?'Isometry on numerical classes  →  recurrence':'数值类上的等距作用  →  沿子列回返';
   run=time=>{
    const n=Math.min(13,time/330),j=Math.floor(n),angle=start+step*(j+ease(n-j)),[X,Y]=curve(angle);
    for(const p of [glow,pos]){p.setAttribute('cx',X);p.setAttribute('cy',Y)}
    pts.forEach(({p,alpha},i)=>p.style.opacity=i<=j?alpha:0);
    return n<13;
   };
  }else{
   tx(320,57,'W',40);tx(119,238,'Y',43);tx(521,238,'Y',43);
   arrow(287,83,145,211,'',accent);arrow(353,83,495,211,'',accent);
   tx(173,127,'p_1',31);tx(467,127,'p_2',31);
   arrow(170,238,470,238,'g_r',k===2?contrast:accent,k===2);
   tx(119,423,'X',40);tx(521,423,'X',40);
   arrow(119,284,119,375,R`\pi`,dim);arrow(521,284,521,375,R`\pi`,dim);arrow(170,423,470,423,'f^r',metal);
   if(k>2)tx(320,307,R`\operatorname{Indet}(g_r)=\varnothing`,28,accent)
  }
  break;
 }
 case 'contraction':
   square(['X','X','Z','Z'],['f^s',R`\varphi`,R`\varphi`,'g']);tx(320,240,'R',40,metal);break;
 case 'emmp':
   for(let j=0;j<3;j++){
    let x=84+231*j;
    for(let y of [118,356]){tx(x,y,['X_0','X_i','X_n'][j],36);if(j<2)arrow(x+49,y,x+173,y,'',accent,true)}
    arrow(x,165,x,306,['f^r','f_i','f_n'][j],metal)
   }break;
 case 'balance':
   stop.advance=to=>to===k;
   tx(320,79,k?R`K_X\sim_{\mathbb Q}0`:R`[K_X]\in\overline{\mathrm{Eff}}(X)`,36);
   arrow(320,127,320,180,'',metal);tx(320,234,k?R`R_f\sim_{\mathbb Q}0,\quad R_f\ge0`:R`D\cdot H^{n-1}=0`,36,accent);
   arrow(320,283,320,337,'',metal);tx(320,393,k?'R_f=0':'D=0',41,accent);break;
 case 'descent':{
   const portrait=matchMedia('(max-width:760px),(max-aspect-ratio:1/1)');
   const gold=window.cqTheme.active.gold;
   let current=k;
   const data=[];
   const say=(cn,eng)=>en?eng:cn;
   const titles=[
    say('等变 lc 小模型','Equivariant small lc model'),
    say('翻转后继续','Continue after a flip'),
    say('除子收缩，目标未必 lc','Divisorial contraction to a possibly non-lc target'),
    say('必要时取小模型','Take a small model if needed'),
    say('继续到 Mori 纤维空间','Continue to a Mori fibre space')
   ];
   function draw(){
    svg.replaceChildren();data.length=0;
    const phone=portrait.matches;
    svg.setAttribute('viewBox',phone?'0 0 460 756':'0 0 1240 318');
    svg.setAttribute('role','img');
    let part;
    function add(stage,delay,style='fade'){
      const g=el('g',{'data-stage':stage});
      data.push({g,stage,delay,style});part=g;return g;
    }
    function mathAt(x,y,s,size=36,color=ink,w=138){
      part.append(tx(x,y,s,size,color,w));
    }
    function caption(x,y,t,color=dim,size=21,anchor='middle',className='model-op'){
      el('text',{x,y,'text-anchor':anchor,'font-size':size,'class':className,fill:color},part).textContent=t;
    }
    function node(stage,delay,x,y,tex,lc=true){
      add(stage,delay);
      mathAt(x,y,tex,41,lc?ink:contrast);
      caption(x,y+43,lc?'lc':'lc ?',lc?accent:contrast,19,'middle','model-state');
    }
    function arrowPath(stage,delay,from,to,color=accent,dashed=false){
      const [a,b]=from,[x,y]=to,l=Math.hypot(x-a,y-b),deg=Math.atan2(y-b,x-a)*180/Math.PI;
      const g=add(stage,delay,'edge');
      g.setAttribute('transform','translate('+a+' '+b+') rotate('+deg+')');
      el('path',{d:'M0 0H'+l,stroke:color,'stroke-width':2.15,'stroke-dasharray':dashed?'8 7':'none'},g);
      el('path',{d:'M-12 -5.5 L0 0 L-12 5.5',transform:'translate('+l+' 0)',stroke:color,'stroke-width':2.2},g);
      data[data.length-1].length=l;
    }
    // Gold indicates the construction. A blue arrow points in the
    // direction of the actual small projective morphism.
    function lift(stage,x,y,z,w){
      const start=stage===1?320:0;
      const dx=z-x,dy=w-y,length=Math.hypot(dx,dy);
      const nx=-dy/length,ny=dx/length;
      const p=(t,off)=>[x+dx*t+off*nx,y+dy*t+off*ny];
      const m=p(.5,0);
      arrowPath(stage,start,p(0,-13),p(1,-13),metal,true);
      add(stage,start+60);
      const diagonal=phone&&stage===4;
      caption(m[0]-25,m[1]+(diagonal?34:5),stage===1?say('主定理','Main theorem'):say('若非 lc','If not lc'),gold,phone?16:19,'end');
      arrowPath(stage,start+590,p(1,13),p(0,13),accent);
      add(stage,start+610);
      caption(m[0]+27,m[1]+(diagonal?-19:5),say('小态射','small'),accent,phone?17:20,'start');
    }
    const u=phone?132:165,v=phone?351:433,w=phone?132:730,z=phone?132:990;
    const top=phone?48:53,low=phone?227:259;
    node(1,0,u,low,'X',false);
    lift(1,u,low-36,u,top+59);
    node(1,780,u,top,'V_0');
    arrowPath(2,0,[u+44,top],[v-44,top],accent,true);
    add(2,80);caption((u+v)/2,top-19,say('翻转','Flip'),accent);
    node(2,470,v,top,'V_1');
    if(phone){
      arrowPath(3,0,[351,111],[351,479]);
      add(3,75);caption(338,179,say('除子收缩','Divisorial'),accent,18,'end');
      if(en)caption(338,204,'contraction',accent,18,'end');
      node(3,440,351,519,'Z_1',false);
      lift(4,319,486,163,368);
      node(4,470,132,323,'V_2');
      arrowPath(5,0,[132,383],[132,450],dim,true);
      add(5,170);mathAt(132,484,R`\vdots`,26,dim);
      arrowPath(5,350,[132,521],[132,635],dim,true);
      node(5,700,132,675,R`V_\ell`);
      arrowPath(5,980,[175,675],[321,675],metal);
      add(5,1040);caption(247,650,say('Mori 纤维空间','Mori fibre space'),gold,17);
      add(5,1400);mathAt(351,675,'B',39,gold);
      mathAt(333,720,R`\dim B<\dim V_\ell`,20,dim,240);
    }else{
      arrowPath(3,0,[v+36,top+33],[w-45,low-14]);
      add(3,90);caption(482,222,say('除子收缩','Divisorial contraction'),accent,20);
      node(3,440,w,low,'Z_1',false);
      lift(4,w,low-36,w,top+59);
      node(4,470,w,top,'V_2');
      arrowPath(5,0,[w+43,top],[w+94,top],dim,true);
      add(5,170);mathAt((w+z)/2,top,R`\cdots`,31,dim);
      arrowPath(5,350,[z-94,top],[z-43,top],dim,true);
      node(5,700,z,top,R`V_\ell`);
      arrowPath(5,980,[z+38,top+34],[1150,low-31],metal);
      add(5,1050);caption(990,209,say('Mori 纤维空间','Mori fibre space'),gold,20);
      add(5,1410);mathAt(1176,low,'B',40,gold);
      mathAt(1108,low+43,R`\dim B<\dim V_\ell`,22,dim,264);
    }
   }
   function present(target,from=0,animate=true){
     current=target;
     svg.setAttribute('aria-label',titles.slice(0,current).join(' · '));
     for(const {g,stage,delay,style,length} of data){
       const show=stage<=target;
       const active=animate&&!minimal()&&show&&stage===target&&target>from;
       for(const e of [g,...g.children])for(const a of e.getAnimations())a.cancel();
       g.setAttribute('visibility',show?'visible':'hidden');
       if(!active)continue;
       if(style==='edge'){
         const [shaft,tip]=g.children;
         // Local axes run along the arrow, so the moving tip meets the shaft.
         const timing={duration:490,delay,fill:'backwards',easing:'cubic-bezier(.25,.1,.18,1)'};
         const clip=x=>'polygon(-2px -4px, '+x+'px -4px, '+x+'px 4px, -2px 4px)';
         shaft.animate([{clipPath:clip(0),opacity:0},{clipPath:clip(length+2),opacity:1}],timing);
         tip.animate([{transform:'translateX(0px)',opacity:0},{transform:'translateX('+length+'px)',opacity:1}],timing);
       }else g.animate([{opacity:0},{opacity:1}],{duration:285,delay,fill:'backwards',easing:'ease-out'});
     }
   }
   draw();present(k,k-1,!state);
   function reflow(){draw();present(current,current,false)}
   portrait.addEventListener('change',reflow);
   const dispose=()=>{portrait.removeEventListener('change',reflow);stop()};
   dispose.advance=to=>{present(to,current);return true};
   dispose.snapshot=()=>({stage:current});
   return dispose;
 }
 default:throw Error('Unknown illustration '+kind);
 }
 if(!minimal()&&!host.dataset.continuing){
  svg.querySelectorAll('line').forEach((l,i)=>{if(l.style.opacity!==''||l.hasAttribute('stroke-dasharray')&&l.getAttribute('stroke-dasharray')!=='none')return;l.animate([{opacity:.05},{opacity:1}],{duration:380,delay:40*i,fill:'backwards'})});
  svg.animate([{opacity:.2},{opacity:1}],{duration:390})
 }
 if(run){run(minimal()?1e6:elapsed);if(!minimal())raf=requestAnimationFrame(frame)}
 return stop;
};
})();

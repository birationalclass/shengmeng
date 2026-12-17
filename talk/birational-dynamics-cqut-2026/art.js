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
    tx(261,y+(215-y)*.32-27,'b_'+j,27,[accent,third,metal][i])
  }
  tx(95,273,R`\vdots`);tx(542,215,'E',40);tx(320,435,R`\sum_j e_jb_j=d`,30,accent);break;
 case 'divisor':{
    const u=320,v=174,r=121;
    ring(u,v,r,dim,accent+'09',1.5);
    line(143,v,498,v,rule,1.3);line(u,36,u,311,rule,1.3);
    [[u,v,'0',-24,-19],[89,68,R`\infty`,0,-30],[u+r,v,'1',32,0]].forEach(([x,y,l,h,j])=>{dot(x,y,6,accent);ring(x,y,12,accent,'none',1.2,.6);tx(x+h,y+j,l,24,accent)});
    const signs=[0,1].map(j=>{let x=u-r/2,y=v+(j?1:-1)*r*Math.sqrt(3)/2;
      tx(x-37,y,j?R`\zeta^2`:R`\zeta`,24,contrast);
      dot(x,y,3,dim);return [ring(x,y,18,contrast,contrast+'26',2),dot(x,y,5,contrast)]});
    const coefs=Array.from({length:6},(_,i)=>{
     const p=i%2?R`\zeta^2`:R`\zeta`,frac=i?R`\tfrac{1}{`+(2**i)+'}':'';
     let arr=[tx(320,352,R`\Delta_`+i+'= D+'+frac+R`\big([1]-[`+p+R`]\big)`,29,ink),tx(320,417,'C_'+i+'='+frac+'['+p+']',28,contrast)];
     return arr;
    });
    stop.advance=to=>{
      cancelAnimationFrame(raf);k=to;last=elapsed=0;
      run(minimal()?1e6:0);if(!minimal()&&k===2)raf=requestAnimationFrame(frame);
      return true;
    };
    run=time=>{
      const n=k===1?0:k===3?5:Math.min(5,Math.floor(time/1120));
      coefs.forEach((row,i)=>row.forEach(x=>x.style.display=i===n?'':'none'));
      signs.forEach(([a,b],j)=>{a.setAttribute('r',9+24/(2**n));a.style.opacity=b.style.opacity=j===n%2?1:0});
      return k===2&&n<5
    };break;
 }
 case 'return':{
  if(k===1){
   const x=316,y=232,r=151;
   ring(x,y,198,accent,accent+'0a',1.6);ring(x,y,r,dim,'none',1,.8).setAttribute('stroke-dasharray','4 6');
   ring(x+r,y,41,metal,metal+'24');dot(x,y,5,ink);
   tx(x-8,y-31,R`[H]`,27);tx(x+r+31,y-65,'[A]',29,metal);
   const a=Math.PI*(Math.sqrt(5)-1);
   const pts=Array.from({length:14},(_,i)=>dot(x+r*Math.cos(a*i),y+r*Math.sin(a*i),5,accent,0));
   const seg=line(x,y,x+r,y,contrast,1.7),pos=dot(x+r,y,8,contrast);
   tx(318,462,R`q^{-r}(f^r)^*[A]`,26,ink);
   run=time=>{let n=Math.min(13,time/330),j=Math.floor(n),angle=a*(j+ease(n-j));
     let X=x+r*Math.cos(angle),Y=y+r*Math.sin(angle);
     pos.setAttribute('cx',X);pos.setAttribute('cy',Y);seg.setAttribute('x2',X);seg.setAttribute('y2',Y);
     pts.forEach((p,i)=>p.style.opacity=i<=j?1:0);return n<13};
  }else{
   tx(320,57,'W',40);tx(119,238,'Y',43);tx(521,238,'Y',43);
   arrow(287,83,145,211,'',accent);arrow(353,83,495,211,'',accent);
   tx(180,128,'p',31);tx(459,128,'h',31);
   arrow(170,238,470,238,'g_r',k===2?contrast:accent,k===2);
   tx(119,423,'X',40);tx(521,423,'X',40);
   arrow(119,284,119,375,R`\pi`,dim);arrow(521,284,521,375,R`\pi`,dim);arrow(170,423,470,423,'f^r',metal);
   if(k>2)tx(320,307,'D=0',33,accent)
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
   tx(320,79,k?R`K_X\sim_{\mathbb Q}0`:R`[K_X]\in\overline{\mathrm{Eff}}(X)`,36);
   arrow(320,127,320,180,'',metal);tx(320,234,k?R`R_f\sim_{\mathbb Q}0,\quad R_f\ge0`:R`D\cdot H^{n-1}=0`,36,accent);
   arrow(320,283,320,337,'',metal);tx(320,393,k?'R_f=0':'D=0',41,accent);break;
 case 'descent':
   square(['V_\\ell','V_\\ell','B','B'],['g_\\ell',R`\varphi`,R`\varphi`,'f_B']);tx(320,239,R`\rho(V_\ell/B)=1`,24,accent);
   break;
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

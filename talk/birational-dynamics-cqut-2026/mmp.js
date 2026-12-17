/* Local moment image, Segre chart and fibres of a product. No external assets. */
(() => {
'use strict';
const {min,max,sin,cos,PI,abs,sqrt}=Math;
const tau=2*PI,clamp=(a,b=0,c=1)=>min(c,max(a,b));
const ease=t=>(t=clamp(t),t*t*t*(10+t*(-15+6*t)));
const mix=(a,b,t)=>a+(b-a)*t;

const copy={
 zh:[
   ['矩多面体的局部截角','截出的三角面对应例外除子 E。','E 上所有点都映到原点。'],
   ['Atiyah flop · Segre 仿射图','固定第一坐标，收缩另一坐标方向的直线。','两族直线分别给出两个投影。','固定第二坐标，收缩另一坐标方向的直线。'],
   ['基底 A 的局部示意','每个球面表示一条射影直线。','每条纤维各自收缩为一点。']
 ],
 en:[
   ['Local moment image','The triangle is the moment image of E.','All of E maps to the origin.'],
   ['Atiyah flop · Segre chart','Fix u and contract each v-line.','The two rulings give the two projections.','Fix v and contract each u-line.'],
   ['Local view over A','Each sphere represents a projective line.','Each fibre contracts to its own point.']
 ]
};
const active=new WeakMap();
window.mmpView=function(host,step=0,en=false,state=null){
 active.get(host)?.();
 const {ink,accent:primary,contrast:rust,metal:gold,paper,surface}=window.cqTheme.active;
 const text=copy[en?'en':'zh'][step], segre=step===1;
 const root=document.createElement('div'),controller=new AbortController();
 const listen=(el,name,fn)=>el.addEventListener(name,fn,{signal:controller.signal});
 const L=(zh,eng)=>en?eng:zh;
 const stops=[['E ≃ ℙ²','0'],['C','E ≃ ℙ¹ × ℙ¹','C⁺'],['ℙ¹ × A','A']][step];
 const axes=[[.665,.45],[-.62,.48],[.48,.54]][step];
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 const icons={
   start:'<path d="M7.5 5.5L18.5 12 7.5 18.5Z" fill="currentColor" stroke="none"/>',
   stop:'<path d="M9 5.5v13M15 5.5v13" stroke-width="3"/>',
   replay:'<path d="M5.2 8.15a7.6 7.6 0 1 1-.5 6.8M5.2 3v5.5h5.5"/>',
   home:'<path d="M12 5a7 7 0 1 0 .01 0M12 1.8v5m0 10.4v5m10.2-10.2h-5M6.8 12h-5M11 12h2"/>'
 };
 function icon(action){
   return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[action]+'</svg>';
 }
 const desc=L('拖动图形旋转，双击复原视角','Drag to rotate. Double-click to reset.');
 const scrubLabel=L('演示进度','Animation progress'),reset=L('复原视角','Reset view');
 root.className='cq-mmp';
 root.innerHTML='<style>'+
 '.cq-mmp{position:absolute;inset:0;color:var(--ink);display:grid;grid-template-rows:auto minmax(0,1fr) auto auto;font:clamp(12px,1.14vw,17px)/1.35 var(--sans,system-ui);min-height:0;user-select:none;container:sculpture / size}'+
 '.cq-mmp canvas{display:block;position:static;cursor:grab;width:100%;height:100%;touch-action:none;min-height:0}'+
 '.cq-mmp canvas:active{cursor:grabbing}'+
 '.cq-mmp .mm-cap,.cq-mmp .mm-nav{display:flex;justify-content:center;align-items:center;gap:8px;color:var(--dim)}'+
 '.cq-mmp .mm-cap{line-height:1.45;letter-spacing:.045em;font-size:1em;color:var(--gold)}'+
 '.cq-mmp .mm-cap:before,.cq-mmp .mm-cap:after{content:"";width:1.9em;height:1px;background:var(--rule)}'+
 '.cq-mmp .mm-copy{text-align:center;line-height:1.6;font:1.17em/1.6 var(--serif,Georgia,serif);color:var(--ink)}'+
 '.cq-mmp .mm-nav{margin:5px auto 0;width:94%;max-width:590px;justify-content:space-between}'+
 '.cq-mmp button{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;min-height:32px;min-width:32px;border:1px solid transparent;background:transparent;box-shadow:none;margin:0;padding:0;color:var(--ink);border-radius:50%}'+
 '.cq-mmp .mm-play{background:var(--ink);color:var(--paper);width:34px;height:34px}'+
 '.cq-mmp button:hover{background:var(--wash);color:var(--gold)}'+
 '.cq-mmp button:focus-visible,.cq-mmp input:focus-visible{outline:2px solid var(--gold);outline-offset:1px}'+
 '.cq-mmp button svg{width:19px;height:19px}'+
 '.cq-mmp .mm-scrub{display:grid;grid-template-rows:20px 21px;align-items:center;flex:1;min-width:0;margin:0 5px}'+
 '.cq-mmp .mm-scrub input{cursor:pointer;width:100%;min-width:0;accent-color:var(--accent);border:0;height:20px;margin:0;padding:0;background:none;appearance:none}'+
 '.cq-mmp .mm-scrub input::-webkit-slider-runnable-track{height:3px;border-radius:2px;background:linear-gradient(90deg,var(--accent) var(--p),var(--rule) var(--p))}'+
 '.cq-mmp .mm-scrub input::-webkit-slider-thumb{width:13px;height:13px;border-radius:100%;background:var(--accent);appearance:none;margin-top:-5px;border:1px solid var(--paper);box-shadow:0 0 0 1px var(--accent)}'+
 '.cq-mmp .mm-scrub input::-moz-range-track{background:var(--rule);height:3px}.cq-mmp .mm-scrub input::-moz-range-progress{background:var(--accent);height:3px}'+
 '.cq-mmp .mm-scrub input::-moz-range-thumb{background:var(--accent);border:1px solid white}'+
 '.cq-mmp .mm-stops{display:flex;justify-content:space-between;align-items:center}'+
 '.cq-mmp .mm-stops button{display:inline-block;font:italic 1.15em/1.25 Georgia,serif;color:var(--dim);white-space:nowrap;border-radius:0;min-width:0;min-height:22px}'+
 '.cq-mmp .mm-stops button:hover,.cq-mmp .mm-stops button[aria-pressed=true]{color:var(--contrast);background:transparent}'+
 '@container sculpture (max-width:420px){.cq-mmp .mm-nav{width:99%;gap:4px}.cq-mmp .mm-copy{font-size:12px}}'+
 '@container sculpture (max-height:265px){.cq-mmp .mm-cap{display:none}.cq-mmp canvas{grid-row:1/3}.cq-mmp .mm-nav{margin-top:1px}}'+
 '</style><div class="mm-cap">'+text[0]+'</div><canvas role="img" aria-label="'+text[0]+' · '+desc+'" title="'+desc+'"></canvas>'+
 '<div class="mm-copy"></div><div class="mm-nav"><button type="button" class="mm-play"></button>'+
 '<div class="mm-scrub"><input aria-label="'+scrubLabel+'" type="range" min="0" max="1000" value="0"><div class="mm-stops">'+
 stops.map(label=>'<button type="button">'+label+'</button>').join('')+
 '</div></div><button type="button" title="'+reset+'" aria-label="'+reset+'" class="mm-reset">'+icon('home')+'</button></div>';
 host.appendChild(root);
 const $=q=>root.querySelector(q), canvas=$('canvas'),ctx=canvas.getContext('2d');
 const play=$('.mm-play'),resetView=$('.mm-reset'),range=$('input'),summary=$('.mm-copy');
 const targets=[...root.querySelectorAll('.mm-stops button')];
 let W=0,H=0,s=0,unit=1,project;
 function view(yaw,tilt,scale,x,y){
   const sa=sin(yaw),ca=cos(yaw),sb=sin(tilt),cb=cos(tilt);
   project=(u,v,h)=>[x+scale*(ca*u-sa*v),y+scale*(sb*(sa*u+ca*v)-cb*h),cb*(sa*u+ca*v)+sb*h];
 }
 function stroke(points,color,width=1,alpha=1,dash=null){
   if(alpha<=0)return;
   ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
   for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);
   ctx.lineWidth=width*unit;ctx.strokeStyle=color;ctx.globalAlpha=clamp(alpha);
   if(dash)ctx.setLineDash(dash);
   ctx.stroke();
   if(dash)ctx.setLineDash([]);
 }
 function fill(points,paint,alpha=1){
   ctx.globalAlpha=alpha;ctx.fillStyle=paint;ctx.beginPath();ctx.moveTo(...points[0].slice(0,2));
   for(let j=1;j<points.length;j++)ctx.lineTo(points[j][0],points[j][1]);
   ctx.closePath();ctx.fill();
 }
 function spot([x,y],radius,paint,alpha=1){
   ctx.globalAlpha=alpha;ctx.fillStyle=paint;
   ctx.beginPath();ctx.arc(x,y,radius,0,tau);ctx.fill();
 }
 function jewel(p,r,c,alpha=1){
   const [x,y]=p;r*=unit;
   spot(p,r+1.6*unit,c,alpha*.6);
   spot(p,r+.8*unit,paper,alpha);
   const lit=ctx.createRadialGradient(x-.37*r,y-.44*r,0,x,y,r);
   lit.addColorStop(0,'#fffff5');lit.addColorStop(.18,'#fff0c6');lit.addColorStop(.48,c);lit.addColorStop(1,ink);
   spot(p,r,lit,alpha);
 }
 function rim(p,c,w=1,a=1){stroke([...p,p[0]],c,w,a)}
 function paint(a,b,colors){
   const g=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);
   colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));
   return g;
 }
 function shadow(x,y,rx,ry,opacity=.15){
   ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
   const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#052f3c');g.addColorStop(1,'rgba(5,47,60,0)');
   spot([0,0],1,g,opacity);ctx.restore();
 }
 function lerp(a,b,t){return [mix(a[0],b[0],t),mix(a[1],b[1],t)]}
 function caption(str,p,c=ink,opacity=1){
   if(opacity<=0)return;
   const size=max(14,21*unit),x=clamp(p[0],size*1.6,W-size*1.6),y=clamp(p[1],size*.72,H-size*.72);
   ctx.globalAlpha=opacity;ctx.font='italic '+size+'px Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.strokeStyle=paper;ctx.lineWidth=4*unit;ctx.strokeText(str,x,y);ctx.fillStyle=c;ctx.fillText(str,x,y);
 }
 function shine(line,width,alpha=1){
   stroke(line,'#562910',width+1.1,alpha*.8);stroke(line,paint(line[0],line[line.length-1],['#8a4614','#c98133','#fff0a8','#c47d22','#fce5a5','#874911']),width,alpha);
 }

 // Moment polyhedron: a neighbourhood of a toric fixed point is truncated by
 // x+y+z ≥ t in the positive octant. The far edges are just a viewing window.
 function corner(t,a,b){
   const k=t, q=.965*(1-k);
   const width=sin(a)+cos(a),bottom=width*sin(b);
   const scale=min(.82*W/width,.81*H/(bottom+cos(b)));
   const x=W/2+scale*(sin(a)-cos(a))/2,y=H*.49+scale*(cos(b)-bottom)/2;
   view(a,b,scale,x,y);
   const O=project(0,0,0);
   const A=[project(1,0,0),project(0,1,0),project(0,0,1)];
   const B=[project(1,1,0),project(0,1,1),project(1,0,1)];
   const E=A.map(p=>lerp(O,p,q));
   const hue=[[surface[4],surface[3],surface[1]],[surface[4],surface[2],surface[0]],[surface[4],surface[3],surface[1]]];
   shadow(W/2,y+scale*bottom,.9*scale*width,.15*scale,.17);
   if(b>0){
     const back=project(1,1,1);
     for(const end of B)stroke([back,end],ink,.78,.3,[4,4]);
   }
   for(let i=0;i<3;i++){
     const j=(i+1)%3;
     const poly=[E[i],A[i],B[i],A[j],E[j]];
     fill(poly,paint(B[i],O,hue[i]),.96);rim(poly,ink,.74,.68);
     for(let h=1;h<16;h++){
       const d=h/16,m=max(0,q-d),gap=lerp(O,A[i],d);
       const st=lerp(gap,lerp(A[j],B[i],d),m);
       const end=lerp(A[j],B[i],d);
       stroke([st,end],paper,h%4?.55:1.04,h%4?.36:.59);
       const p=lerp(O,A[j],d),r=lerp(A[i],B[i],d);
       stroke([lerp(p,r,m),r],ink,h%4?.54:1.1,h%4?.26:.46);
     }
     stroke([E[i],A[i]],ink,1.3,.9);
   }
   if(t<.999){
     fill(E,paint(E[2],E[1],['#fff7c7','#f3bf6b','#d17b2b','#ab481e']));
     for(let i=0;i<3;i++){
       const j=(i+1)%3,l=(i+2)%3;
       for(let n=1;n<12;n++){
         stroke([lerp(E[i],E[j],n/12),lerp(E[i],E[l],n/12)],n%3?'#ffefbc':'#733f1d',n%3?.7:1,n%3?.66:.45);
       }
       shine([E[i],E[j]],2.65);
       jewel(E[i],3.55,gold,1);
     }
     caption('E',[x,y],ink,ease(q*3));
   }
   // A delicate outline preserves the original size when the face vanishes.
   if(k>.08)for(let j=0;j<3;j++){
     stroke([lerp(O,A[j],.965),lerp(O,A[(j+1)%3],.965)],'#fbe6b9',1.5,.72*ease((k-.08)*3),[3,5]);
   }
   const end=ease((k-.84)/.16);
   if(end>.001){
     spot(O,14*unit,gold,.16*end);jewel(O,6,gold,end);
     caption('0',[x+16*unit,y+12*unit],ink,end);
   }
 }

 // (u,v) ↦ [1:u:v:uv] on the exceptional quadric of the common resolution.
 // The interpolations show fibres of pr₁ and pr₂. They are not a flip.
 function rulings(t,a,b){
   const r=2*t-1,one=min(1,1-r),two=min(1,1+r);
   // In the disk u²+v² ≤ 1 the extremal heights of the saddle occur
   // on the boundary. Keep the entire common resolution in frame.
   const bend=1.22;
   view(a,b,1,0,0);
   const edge=(fn,n=96)=>Array.from({length:n+1},(_,i)=>fn(cos(tau*i/n),sin(tau*i/n)));
   const bounds=edge((u,v)=>project(u,v,bend*u*v)[1]);
   const lo=min(...bounds,-abs(sin(b))),hi=max(...bounds,abs(sin(b)));
   const scale=min(.42*W,.80*H/(hi-lo));
   const x=W/2, y=H*.49-scale*(hi+lo)/2;
   view(a,b,scale,x,y);
   const point=(u,v,h=one,k=two)=>project(u*h,v*k,bend*u*v*h*k);
   const size=t=>sqrt(max(0,1-t*t));
   const row=(v,h,k)=>[point(-size(v),v,h,k),point(size(v),v,h,k)];
   const col=(u,h,k)=>[point(u,-size(u),h,k),point(u,size(u),h,k)];
   const extent=abs(r);
   shadow(x,y+hi*scale,scale*1.18,scale*.16,.12);
   if(extent>.03){
     for(let i=-6;i<=6;i++){
       const d=i/6;
       stroke(row(d,1,1),rust,.96,extent*.26);stroke(col(d,1,1),primary,.96,extent*.24);
       if(i%2===0)for(const j of [-1,1]){
         const f=j*size(d);
         const from=r<0?point(d,f,1,1):point(f,d,1,1);
         const to=r<0?point(d,f):point(f,d);
         stroke([from,to],ink,.72,extent*.41,[2,4]);
       }
     }
   }
   // Translucent strips keep both families of straight lines visible.
   const density=88;
   for(let j=0;j<density;j++){
     const lo=cos(j*PI/density),hi=cos((j+1)*PI/density);
     const p=row(lo),q=row(hi);
     const lit=paint(p[0],p[1],[surface[0],surface[2],surface[3],surface[4],'#c78856']);
     fill([p[0],p[1],q[1],q[0]],lit,.43);
   }
   for(let j=-10;j<=10;j++){
     const d=j/10, w=j%2?.87:1.43;
     stroke(row(d),rust,w,(j%2?.53:.9)*one*(.25+.75*two));
     stroke(col(d),primary,w,(j%2?.53:.9)*two*(.25+.75*one));
   }
   const outline=edge((u,v)=>point(u,v),144);
   stroke(outline,ink,2.6,.81*one*two);stroke(outline,paint([x-scale,y],[x+scale,y],[surface[2],'#ddb071',surface[1]]),1.55,one*two);
   const selected=.20,red=row(selected),blue=col(selected);
   stroke(red,paper,5.6,one);stroke(red,rust,3.3,one);
   stroke(blue,paper,5.6,two);stroke(blue,primary,3.3,two);
   for(let j=-5;j<=5;j++){
     if(j%2===0)continue;
     const d=j*.18;
     jewel(point(d,selected),2.72,rust,one);
     jewel(point(selected,d),2.72,primary,two);
   }
   const marker=point(selected,selected);
   jewel(marker,5.3,gold);
   if(extent>.58){
     const curve=r<0?red:blue;
     const tip=curve[r<0?1:0];
     caption(r<0?'C':'C⁺',[tip[0]+14*unit,tip[1]-22*unit],r<0?rust:primary,ease((extent-.58)/.3));
   }else{
     const tip=outline.reduce((p,q)=>q[0]>p[0]?q:p);
     caption('E',[tip[0]+16*unit,tip[1]-10*unit],ink,1-ease((extent-.32)/.26));
   }
 }
 function globe([x,y],r,highlight,opacity){
   if(r<.2)return;
   const hue=highlight?['#fffee6','#f6d390','#c5742d','#763914','#4f260e','#e9b559']:[surface[4],surface[3],surface[1],surface[0],surface[0],surface[2]];
   const light=ctx.createRadialGradient(x-.36*r,y-.41*r,r*.04,x,y,r);
   hue.forEach((c,i)=>light.addColorStop([0,.23,.54,.8,.94,1][i],c));
   spot([x,y],r,light,opacity);
   if(r<3)return;
   ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.clip();
   const toScreen=(u,v)=>{
     const h=sin(v),f=cos(v),hor=f*sin(u),into=f*cos(u);
     return [x+r*hor,y+r*(-.9*h+.43589*into),.43589*h+.9*into];
   };
   for(let j=-4;j<=4;j++){
     for(let k=0;k<2;k++){
       const segment=[];
       for(let i=-18;i<=18;i++){
         const P=k===0?toScreen(j*.392699,i*PI/36):toScreen(i*PI/18,j*.314159);
         if(P[2]>0)segment.push(P);
         else if(segment.length>0){stroke(segment,paper,.85,.43*opacity);segment.length=0}
       }
       if(segment.length>1)stroke(segment,paper,.85,.43*opacity);
     }
   }
   ctx.translate(x-.33*r,y-.45*r);ctx.rotate(-.62);ctx.scale(1,.43);
   spot([0,0],r*.21,'#fffde6',opacity*.7);ctx.restore();
 }
 // Spheres represent whole complex projective lines; this finite grid is a
 // sample of base points and makes no claim to embed the total space in R³.
 function fibres(t,a,b){
   const sa=abs(sin(a)),ca=abs(cos(a));
   const bottom=(sa+.81*ca)*sin(b);
   const top=max(bottom,(.78*sa+.56*ca)*sin(b)+.83*cos(b)+.127);
   const scale=min(.86*W/(2*(ca+.81*sa)),.83*H/(top+bottom));
   const x=W*.5,y=H*.48+(top-bottom)*scale*(1-t)/2;
   view(a,b,scale,x,y);
   const P=(u,v)=>project(u,v,0);
   const corners=[P(-1,-.81),P(1,-.81),P(1,.81),P(-1,.81)];
   shadow(x,y+.2*scale,1.36*scale,.71*scale,.17);
   fill(corners,paint(corners[0],corners[2],[surface[0],surface[2],surface[3],surface[4]]));
   rim(corners,ink,1.5);
   for(let j=-9;j<=9;j++){
     const d=j/10;
     stroke([P(d,-.81),P(d,.81)],paper,j%2?.55:1,j%2?.24:.49);
     stroke([P(-1,d*.81),P(1,d*.81)],paper,j%2?.55:1,j%2?.24:.46);
   }
   shine([corners[1],corners[2],corners[3]],1.8,.85);
   const data=[];
   for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
     const u=i*.39,v=j*.56,sel=i===0&&j===0;
     const dot=P(u,v),top=project(u,v,(1-t)*.83);
     const radius=scale*(1-t)*(sel?.183:.127);
     data.push({dot,top,radius,sel});
   }
   data.sort((p,q)=>q.dot[2]-p.dot[2]);
   for(const {dot,top,radius,sel} of data){
     shadow(dot[0],dot[1],max(1,radius*1.1),max(1,radius*.43),.44);
     stroke([top,dot],paper,sel?4:2.2,.6);
     stroke([top,dot],sel?rust:primary,sel?2.3:1.2,.9);
     jewel(dot,sel?4.9:2.7,sel?gold:primary);
   }
   for(const {top,radius,sel} of data)globe(top,radius,sel,1-ease((t-.89)/.11));
   caption('A',[corners[2][0]+12*unit,corners[2][1]+15*unit]);
 }

 // Each knot is [time in seconds, slider position]; long holds give the
 // lecturer time to identify the exceptional object before it disappears.
 const sequence=segre?[[0,.5],[1.8,.5],[4.8,0],[6.4,0],[8.9,.5],[10.4,.5],[13.4,1],[15,1],[17.5,.5]]:
  [[0,0],[1.8,0],[5.45,1],[8,1],[10.75,0]];
 const final=sequence[sequence.length-1][0];
 let phase=sequence[0][1],yaw=axes[0],tilt=axes[1],elapsed=0,playing=!reduce.matches;
 let raf=0,prev=0,destroyed=false,motion=null,pointer=null,visible=!document.hidden,detail=-1;
 const renderer=[corner,rulings,fibres][step];
 function draw(){
   if(!W||!H||destroyed)return;
   ctx.setTransform(s,0,0,s,0,0);ctx.clearRect(0,0,W,H);
   ctx.lineJoin='round';ctx.lineCap='round';
   renderer(phase,yaw,tilt);
   const label=segre?(phase<.36?1:phase>.64?3:2):(phase<.48?1:2);
   if(label!==detail){summary.textContent=text[label];detail=label;}
   range.value=Math.round(1000*phase);
   range.style.setProperty('--p',phase*100+'%');
   range.setAttribute('aria-valuetext',text[label]);
   targets.forEach((el,i)=>el.setAttribute('aria-pressed',String(abs(i/(stops.length-1)-phase)<.003)));
 }
 function resize(){
   W=canvas.clientWidth;H=canvas.clientHeight;if(!W||!H)return;
   s=min(window.devicePixelRatio||1,2.2);unit=clamp(min(W/550,H/310),.77,1.8);
   canvas.width=Math.round(W*s);canvas.height=Math.round(H*s);
   draw();
 }
 function updateControls(){
   const pause=playing||motion!==null;
   const name=pause?L('暂停动画','Pause'):elapsed!=null&&elapsed<final?L('继续动画','Play'):L('重播动画','Replay');
   play.ariaLabel=name;play.title=name;
   play.innerHTML=icon(pause?'stop':elapsed!=null&&elapsed<final?'start':'replay');
 }
 function tick(now){
   raf=0;
   if(!visible||destroyed)return;
   const delta=prev?clamp((now-prev)/1000,0,.06):0;prev=now;
   if(motion){
     motion.t+=delta;
     const u=ease(motion.t/motion.duration);
     phase=mix(motion.from,motion.to,u);
     if(u>=1){motion=null;updateControls();}
   }else if(playing){
     elapsed=min(final,elapsed+delta);
     for(let j=1;j<sequence.length;j++){
       const [t1,v1]=sequence[j], [t0,v0]=sequence[j-1];
       if(elapsed<=t1){phase=mix(v0,v1,ease((elapsed-t0)/(t1-t0)));break}
     }
     if(elapsed>=final){playing=false;updateControls();}
   }
   draw();
   if(playing||motion)raf=requestAnimationFrame(tick);
 }
 function launch(){
   prev=0;updateControls();cancelAnimationFrame(raf);
   if(visible&&!destroyed&&(playing||motion))raf=requestAnimationFrame(tick);
 }
 function stop(){playing=false;motion=null;elapsed=null;launch();}
 listen(play,'click',()=>{
   if(motion){stop();return;}
   if(!playing&&(elapsed==null||elapsed>=final)){elapsed=0;phase=sequence[0][1]}
   playing=!playing;launch();
 });
 listen(resetView,'click',resetCamera);
 listen(range,'input',()=>{stop();phase=Number(range.value)/1000;draw()});
 targets.forEach((btn,i)=>listen(btn,'click',()=>{
   stop();const to=i/(stops.length-1);
   if(reduce.matches||abs(phase-to)<.002){phase=to;draw();return;}
   motion={t:0,from:phase,to,duration:segre?2.8*abs(phase-to):1.8};launch();
 }));
 function resetCamera(){[yaw,tilt]=axes;draw();}
 listen(canvas,'dblclick',resetCamera);
 listen(canvas,'pointerdown',e=>{
   if(e.button||pointer)return;
   pointer={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,tilt};canvas.setPointerCapture(e.pointerId);
 });
 listen(canvas,'pointermove',e=>{
   if(!pointer||pointer.id!==e.pointerId)return;
   const dX=(e.clientX-pointer.x)/max(190,W),dY=(e.clientY-pointer.y)/max(180,H);
   yaw=pointer.yaw+3.5*dX;tilt=pointer.tilt-2.6*dY;
   if(step===0){yaw=clamp(yaw,.13,1.44);tilt=clamp(tilt,.14,1.34);}
   else if(segre)tilt=clamp(tilt,-1.49,1.49);
   else tilt=clamp(tilt,.16,.91);
   draw();
 });
 listen(canvas,'lostpointercapture',e=>{if(pointer?.id===e.pointerId)pointer=null});
 for(const type of ['click','touchstart','touchend','pointerdown','pointerup'])listen(root,type,e=>e.stopPropagation());
 listen(root,'keydown',e=>{
   if(e.key==='Enter'||e.key===' '||e.target===range&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))e.stopPropagation();
 });
 listen(reduce,'change',()=>{if(reduce.matches){stop();phase=sequence[0][1];draw()}});
 listen(document,'visibilitychange',()=>{visible=!document.hidden;launch()});
 destroy.snapshot=()=>({phase,yaw,tilt,playing,elapsed,motion});
 if(state)({phase,yaw,tilt,playing,elapsed,motion}=state);
 const observer=new ResizeObserver(resize);observer.observe(canvas);resize();launch();
 function destroy(){
   if(destroyed)return;
   destroyed=true;cancelAnimationFrame(raf);controller.abort();observer.disconnect();root.remove();
   active.delete(host);
 }
 active.set(host,destroy);
 return destroy;
};
})();

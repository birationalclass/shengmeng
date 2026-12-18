/* Real charts of projective dynamics. A single camera acts on the curves,
   the ruled projections and every marked point. No external dependencies. */
(() => {
  'use strict';

  const {sin,cos,PI,abs,sqrt,exp,min,max,hypot}=Math, tau=2*PI;
  const clamp=(t,a=0,b=1)=>min(b,max(t,a));
  const lerp=(a,b,t)=>a+(b-a)*t;
  const blend=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
  const ease=t=>{t=clamp(t);return t*t*t*(10+t*(6*t-15))};
  const range=(a,b,n,f)=>Array.from({length:n+1},(_,i)=>f(lerp(a,b,i/n),i));
  const active=new WeakMap();
  window.spaceView=function(host,kind,step=0,en=false,state=null) {
    active.get(host)?.();
    const {ink,accent:primary,bright:sea,contrast:russet,gold,dim:fog,paper,third:mulberry,surface,wash}=window.cqTheme.active;
    const say=(cn,eng)=>en?eng:cn;
    const doc=host.ownerDocument;
    const stop=new AbortController(), on=(el,k,fn)=>el.addEventListener(k,fn,{signal:stop.signal});
    const still=matchMedia('(prefers-reduced-motion: reduce)');
    let optedIn=false;
    const quiet=()=>still.matches&&!optedIn;
    const el=(tag,parent,css,txt='')=>{
      const obj=doc.createElement(tag);obj.style.cssText=css;obj.textContent=txt;parent.append(obj);return obj;
    };
    const box=el('div',host,'position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;min-height:0;user-select:none;-webkit-user-select:none;color:'+ink);
    const pane=el('div',box,'position:relative;flex:1;min-height:0;isolation:isolate;');
    const cvs=el('canvas',pane,'position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:none;cursor:grab');
    const ctx=cvs.getContext('2d');
    const names=
      [say('两条椭圆曲线的连接线','Lines joining the two elliptic curves'),say('源与目标的纤维坐标','Source and target fibre coordinates'),say('例外截面上的收缩','Contraction of the exceptional sections')];
    cvs.setAttribute('role','img');cvs.setAttribute('aria-label',names[step]);
    cvs.title=say('拖动旋转，双击复位','Drag to rotate, double-click to reset');
    const bar=el('div',box,'display:flex;flex:none;align-items:center;justify-content:center;gap:clamp(5px,1vw,13px);padding:4px 0;min-height:36px;border-top:1px solid #b69d754d;white-space:nowrap;font:500 clamp(12px,1.08vw,15px)/1.2 var(--sans,system-ui);');
    let width=0,height=0,scale=1,frame=0,closed=false,drag=null,lastTap=null;
    let live=true,elapsed=0,previous=0,pressed=false,auto=true,contractLeft=true;
    let key=.68,n=0;
    const angles=[.01,.32];
    let yaw=angles[0],pitch=angles[1];
    let slider,action,select,swap;
    const text=(t='')=>el('span',bar,'min-width:0;text-align:center;font-variant-numeric:tabular-nums;color:'+ink,t);
    const button=(t,title,fn,parent=bar)=>{
      const b=el('button',parent,'appearance:none;display:inline-flex;justify-content:center;align-items:center;min-height:28px;min-width:29px;border-radius:5px;padding:3px 7px;border:1px solid #b698685c;background:var(--paper);color:'+ink+';font:inherit;cursor:pointer;white-space:nowrap;',t);
      b.type='button';b.title=title;b.setAttribute('aria-label',title);
      on(b,'click',e=>{e.stopPropagation();fn();redraw()});
      on(b,'keydown',e=>{if(e.key==='Enter'||e.key===' ')e.stopPropagation()});
      on(b,'pointerenter',()=>{b.style.background=wash});on(b,'pointerleave',()=>{b.style.background=paper});
      return b;
    };
    const rangeControl=(lo,hi,inc,v,title,update)=>{
      const control=el('input',bar,'flex:1 1 36%;width:0;min-width:52px;max-width:220px;accent-color:'+primary+';cursor:ew-resize;height:25px;margin:0;touch-action:none;');
      control.type='range';control.min=lo;control.max=hi;control.step=inc;control.value=v;
      control.setAttribute('aria-label',title);
      on(control,'input',()=>{update(+control.value);redraw()});
      on(control,'keydown',e=>{if(e.key.startsWith('Arrow')||['Home','End','PageDown','PageUp'].includes(e.key))e.stopPropagation()});
      return control;
    };
    function reset(){yaw=angles[0];pitch=angles[1];drag=null;pressed=false}
    const resetBtn=button('⟳',say('复位视角','Reset view'),reset,pane);
    resetBtn.style.cssText+=';position:absolute;right:4px;top:4px;z-index:1;border:0;background:transparent;font:21px/1 Georgia,serif;color:var(--gold);';
    const instruction=el('span',pane,'position:absolute;left:3px;top:8px;font:500 clamp(11px,1vw,14px)/1.15 var(--sans,system-ui);color:var(--dim);pointer-events:none;',say('拖动旋转','Drag to rotate'));
    function scrub(value){
      key=value;auto=false;if(slider)slider.value=value;
    }
    function chooseLeft(left){
      contractLeft=left;elapsed=0;live=true;
      for(const [b,selected] of [[select,left],[swap,!left]]){
        b.style.color=selected?primary:ink;b.style.borderColor=selected?primary:'#b698685c';
        b.setAttribute('aria-pressed',String(selected));
      }
    }
    function replay(){
      reset();elapsed=0;previous=0;live=true;n=0;optedIn=true;
    }
    const again=()=>button('↻ '+say('重播','Replay'),say('重播当前演示','Replay demonstration'),replay);
    if(step===0){
      text(say('实分支的投影','Projected real ovals'));action=again();
    }else if(step===1){
      slider=rangeControl(0,1,.005,key,say('源纤维参数','Source fibre coordinate'),scrub);
      action=button('↻',say('重播纤维上的幂映射','Replay fibre power map'),()=>{auto=true;replay();key=.68});
    }else{
      select=button(say('收缩至 E₁','Onto E₁'),say('固定第一端点','Fix the first endpoint'),()=>chooseLeft(true));
      swap=button(say('收缩至 E₂','Onto E₂'),say('固定第二端点','Fix the second endpoint'),()=>chooseLeft(false));
      chooseLeft(true);action=again();
    }
    function path(points,c,w=1,a=1,dash=[],fill=null){
      if(a<.002||!points.length)return;
      ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
      for(let j=1;j<points.length;j++)ctx.lineTo(points[j][0],points[j][1]);
      ctx.globalAlpha=clamp(a);ctx.setLineDash(dash);
      if(fill){ctx.fillStyle=fill;ctx.fill()}
      if(w>0){ctx.lineWidth=w*scale;ctx.strokeStyle=c;ctx.stroke()}
    }
    function line(p,q,c,w=1,a=1,dash=[]){path([p,q],c,w,a,dash)}
    function rail(points,c,w=3,alpha=1) {
      path(points,paper,w+2.8,alpha*.86);path(points,c,w,alpha);
      path(points.map(([x,y])=>[x-.45,y-.55]),'#fff6dc',.52,alpha*.65);
    }
    function circle(p,r,c,a=1,width=0) {
      if(a<.001||r<=0)return;
      ctx.globalAlpha=clamp(a);ctx.beginPath();ctx.arc(p[0],p[1],r*scale,0,tau);
      if(width){ctx.lineWidth=width*scale;ctx.strokeStyle=c;ctx.setLineDash([]);ctx.stroke()}
      else {ctx.fillStyle=c;ctx.fill()}
    }
    function glow([x,y],r,c,a=1){
      if(a<.001||r<=0)return;
      const g=ctx.createRadialGradient(x,y,0,x,y,r*scale);g.addColorStop(0,c);g.addColorStop(1,c+'00');
      circle([x,y],r,g,a);
    }
    function point(p,c=primary,r=5,a=1){
      if(a<.002)return;
      circle(p,r+4,c,.12*a);circle(p,r+2.2,paper,a);circle(p,r+2.1,c,.9*a,1.05);
      circle(p,r,c,a);circle([p[0]-r*.31*scale,p[1]-r*.36*scale],r*.29,'#fff4d8',.72*a);
    }
    const used=[];
    function label(p,t,c=ink,dx=0,dy=-20,size=17,alpha=1,serif=true,avoid=true){
      if(alpha<.02)return;
      const fs=max(size*scale,serif?13.8:12.2);
      ctx.font=(serif?'italic ':'500 ')+fs+'px '+(serif?'Georgia, "Times New Roman", serif':'"DM Sans", system-ui, sans-serif');
      const hw=ctx.measureText(t).width/2+3,hh=fs*.59;
      let x,y;
      for(const pair of [[dx,dy],[-dx,-dy],[0,-23],[0,23],[24,0],[-24,0]]){
        x=clamp(p[0]+pair[0]*scale,hw+2,width-hw-2);y=clamp(p[1]+pair[1]*scale,hh+3,height-hh-3);
        if(!avoid||!used.some(([u,v,r,s])=>abs(x-u)<hw+r&&abs(y-v)<hh+s))break;
      }
      used.push([x,y,hw,hh]);ctx.globalAlpha=clamp(alpha);ctx.setLineDash([]);
      ctx.strokeStyle=paper;ctx.lineWidth=4.6*scale;ctx.strokeText(t,x,y);
      ctx.fillStyle=c;ctx.fillText(t,x,y);
    }
    function arrow(p,q,c=ink,a=.5,w=1.03){
      const phi=Math.atan2(q[1]-p[1],q[0]-p[0]);
      const arm=v=>[q[0]-6.8*scale*cos(phi+v),q[1]-6.8*scale*sin(phi+v)];
      line(p,q,c,w,a);
      path([arm(.44),q,arm(-.44)],c,w,a);
    }
    // Orthographic camera, with one affine fit for all reference samples.
    function camera(angle,elev,basis,bounds,padding=32){
      const ca=cos(angle),sa=sin(angle),ce=cos(elev),se=sin(elev);
      // Scale drawing units with the host's shape. The map remains affine,
      // so projectors, tangencies and incidences stay aligned at any width.
      const aspect=1;
      const project=([x,y,z])=>{
        x*=basis[0];y*=basis[1];z*=basis[2];
        const u=ca*x+sa*y,v=-sa*x+ca*y;
        return [u*aspect,-(se*v+ce*z),ce*v-se*z];
      };
      let a=Infinity,b=-a,c=a,d=-a;
      for(const p of bounds){
        const [i,j]=project(p);a=min(a,i);b=max(b,i);c=min(c,j);d=max(d,j);
      }
      const margin=padding*scale, top=max(28,margin);
      const k=min(max(1,width-margin*2)/max(b-a,.1),max(1,height-margin-top)/max(d-c,.1));
      const x=width/2-k*(a+b)/2,y=(height+top-margin)/2-k*(c+d)/2;
      return p=>{const [i,j,v]=project(p);return [x+k*i,y+k*j,k*v]};
    }
    // The compact oval of Y²=X³−X is parameterised by
    // X=−(1+cos θ)/2, Y=sin θ sqrt(1−X)/2. Each frame uses an affine
    // projection of two complementary planes, not an embedding in R³.
    function drawJoin(t){
      const frame=(j,u,v)=>[j*1.56+.61*u,.96*u*j+.14*v,.94*v-.13*j*u];
      const oval=(j,theta)=>{
        const x=-(1+cos(theta))/2,y=.5*sin(theta)*sqrt(1-x);
        return frame(j,2*x+1,y/.65);
      };
      const corners=j=>[[-1.12,-1.14],[1.12,-1.14],[1.12,1.14],[-1.12,1.14],[-1.12,-1.14]].map(p=>frame(j,...p));
      const P=camera(yaw,pitch,[1,1,1],[...corners(-1),...corners(1)],34);
      const L=a=>P(oval(-1,a)),R=b=>P(oval(1,b));
      const A=L(PI*.72),B=R(PI*1.19);
      const arm=quiet()?1:ease(.4+t*.43);
      const resolved=step===2?(quiet()?1:ease((t-.52)/3.4)):0;
      const mesh=(l,r,s)=>range(0,tau,110,v=>blend(l(v),r(v),s));
      for(const j of [-1,1]){
        const c=j===-1?primary:russet;
        path(corners(j).map(P),c,1,.38,[],j===-1?surface[3]:'#f2d9c6');
        for(let i=-4;i<=4;i++){
          line(P(frame(j,-1.12,.22*i)),P(frame(j,1.12,.22*i)),c,.64,.16);
          line(P(frame(j,.22*i,-1.14)),P(frame(j,.22*i,1.14)),c,.64,.16);
        }
      }
      if(step===0){
        for(let i=0;i<34;i++){
          const u=tau*i/34, l=L(u),r=R(2*u-.66);
          const c=i%3===0?gold:i%3===1?primary:ink;
          line(l,blend(l,r,arm),c,1,.26);
        }
        for(let i=0;i<16;i++){
          const l=L(tau*i/16),r=R(.64-tau*i/16);
          line(l,blend(l,r,arm),mulberry,.9,.22);
        }
      }
      if(step===2){
        const fixed=contractLeft?A:B, free=contractLeft?R:L, tint=contractLeft?russet:primary;
        const loop=mesh(free,()=>fixed,resolved);
        for(let i=0;i<52;i++){
          const p=free(tau*i/52),q=free(tau*(i+1)/52);
          path([fixed,p,q],tint,0,.038,[],tint);
          line(p,fixed,tint,.94,.25);
          const k=blend(p,fixed,resolved);
          if(i%4===0)circle(k,2.4,gold,.98);
        }
        if(resolved<.995)rail(loop,gold,2.6);
        point(fixed,gold,5);
      }
      for(const [j,C,c] of [[-1,L,primary],[1,R,russet]]){
        rail(range(0,tau,136,C),c,3.3);
        label(P(frame(j,0,-1.13)),j<0?'E₁':'E₂',c,0,21,22);
      }
      if(step===0||step===1){
        const u=step===0?(quiet()?0:t*.41):0;
        const a=step===0?L(PI*.72+u):A,b=step===0?R(PI*1.19-.72*u):B;
        rail([a,b],ink,2.3);
        point(a,primary,5);point(b,russet,5);
        if(step===1){
          if(auto&&!quiet()){
            key=.5+.25*sin(.8+t*.88);slider.value=key;
          }
          const r=key**4/(key**4+(1-key)**4);
          const src=blend(a,b,key),dst=blend(a,b,r);
          const txt=say('源','Source'),img=say('像','Image');
          line(src,dst,gold,3);
          point(src,ink,5.4);point(dst,gold,4.3);
          label(src,txt,ink,0,-21,15,1,false,false);
          label(dst,img,gold,0,21,15,1,false,false);
        }
      }else{
        const q=contractLeft?A:B;
        glow(q,26,'#edae32',.56);point(q,gold,5.5);
        label(q,contractLeft?'[x : 0]':'[0 : y]',ink,0,-25,18);
      }
    }

    function redraw(){
      if(!closed&&!frame)frame=requestAnimationFrame(paint);
    }
    function paint(stamp){
      frame=0;
      if(closed||!width||!height)return;
      if(previous&&live&&!drag&&!document.hidden&&!quiet())elapsed+=min(.10,(stamp-previous)/1000);
      previous=stamp;
      ctx.clearRect(0,0,width,height);
      ctx.lineCap='round';ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle';ctx.globalAlpha=1;
      used.length=0;
      const t=quiet()?40:elapsed;
      drawJoin(t);
      if(!quiet()&&!document.hidden&&!drag&&live){
        if(step===0||(step===1&&auto)||(step===2&&t<4))redraw();
      }
    }
    function size(){
      width=pane.clientWidth;height=pane.clientHeight;
      if(!width||!height)return;
      const dpr=min(2.25,max(1,devicePixelRatio||1));
      cvs.width=Math.round(width*dpr);cvs.height=Math.round(height*dpr);
      ctx.setTransform(cvs.width/width,0,0,cvs.height/height,0,0);
      scale=clamp(min(width/536,height/365),.78,1.46);
      bar.style.fontSize=width<385?'12px':'clamp(12px,1.08vw,15px)';
      bar.style.gap=width<385?'5px':'clamp(5px,1vw,13px)';
      instruction.style.visibility=height<235?'hidden':'visible';
      redraw();
    }
    function local(e){const b=cvs.getBoundingClientRect();return [(e.clientX-b.left)*width/b.width,(e.clientY-b.top)*height/b.height]}
    on(cvs,'pointerdown',e=>{
      if(e.button!==0||drag)return;
      const [x,y]=local(e);
      drag={x,y,yaw,pitch,id:e.pointerId};cvs.setPointerCapture(e.pointerId);
      cvs.style.cursor='grabbing';e.stopPropagation();
    });
    on(cvs,'pointermove',e=>{
      if(drag?.id!==e.pointerId)return;
      const [x,y]=local(e),dx=x-drag.x,dy=y-drag.y;
      if(!drag.moved&&hypot(dx,dy)<3)return;
      pressed=true;drag.moved=true;
      yaw=drag.yaw+dx*4.85/width;
      pitch=clamp(drag.pitch-dy*3.5/height,-1.53,1.57);
      redraw();
    });
    function end(e){
      if(drag?.id!==e.pointerId)return;
      const {x,y,moved}=drag;drag=null;cvs.style.cursor='grab';
      if(!moved&&e.type==='pointerup'){
        const now=performance.now();
        if(lastTap&&now-lastTap.now<360&&hypot(lastTap.x-x,lastTap.y-y)<20){
          reset();lastTap=null;
        }else{
          lastTap={x,y,now};
        }
      }
      previous=0;redraw();
    }
    for(const evt of ['pointerup','pointercancel','lostpointercapture'])on(cvs,evt,end);
    on(cvs,'dblclick',()=>{reset();redraw()});
    for(const evt of ['click','touchstart','touchend','pointerdown','pointerup'])on(box,evt,e=>e.stopPropagation());
    on(doc,'visibilitychange',()=>{previous=0;redraw()});on(still,'change',()=>{previous=0;optedIn=false;redraw()});
    const ro=new ResizeObserver(size);ro.observe(pane);size();
    function dispose(){
      if(closed)return;
      closed=true;cancelAnimationFrame(frame);stop.abort();ro.disconnect();
      box.remove();cvs.width=cvs.height=1;active.delete(host);
    }
    dispose.snapshot=()=>({yaw,pitch,pressed,contractLeft,key,n,elapsed,live,auto,optedIn});
    if(state){
      if(select)chooseLeft(state.contractLeft);
      ({yaw,pitch,pressed,contractLeft,key,n,elapsed,live,auto,optedIn}=state);
      if(slider)slider.value=key;
      redraw();
    }
    active.set(host,dispose);
    return dispose;
  };
})();

/* Two real charts. Geometry and marks share one orthographic camera.
   No external textures, saved frames, or network dependencies. */
(() => {
  'use strict';
  const {sin,cos,PI,abs,min,max,sqrt,hypot,round,exp}=Math;
  const tau=2*PI, sat=(n,a=0,b=1)=>min(max(n,a),b);
  const mix=(a,b,t)=>a+(b-a)*t;
  const ease=t=>{t=sat(t);return t*t*t*(10+t*(6*t-15))};
  const active=new WeakMap(), cache={};
  const scenes=window.cqMotions ||= {};
  const span=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
  function mount(host,kind,{step,lang,math,state}){
    active.get(host)?.();
    const node=kind==='node';
    if(node&&step<2)return ()=>{};
    const {paper,ink,dim,accent,contrast,metal,bright,gold,surface}=window.cqTheme.active;
    const doc=host.ownerDocument, stop=new AbortController(), reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const on=(target,name,fn)=>target.addEventListener(name,fn,{signal:stop.signal});
    function add(tag,css,parent=host){
      const el=doc.createElement(tag); el.style.cssText=css; parent.append(el);return el;
    }
    const box=add('div','position:absolute;inset:0;overflow:hidden;user-select:none;-webkit-user-select:none;isolation:isolate;');
    const cv=add('canvas','position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:none;cursor:grab',box);
    cv.title=lang?'Drag to rotate · Double-click to reset':'拖动旋转，双击复位视角';
    cv.setAttribute('role','img');
    let maps;
    if(node){
      maps=add('div','');
      maps.className='node-maps';
      add('div','color:'+contrast,maps).innerHTML=math(String.raw`f\colon(x,y)\longmapsto(2x^2-1,\,2y^2-1)`);
      add('div','color:'+ink,maps).innerHTML=math(String.raw`\nu\colon z\longmapsto(2z^2-1,\,4z^3-3z)`);
      add('div','color:'+accent,maps).innerHTML=math(String.raw`f^\nu\colon z\longmapsto 2z^2-1`);
      host.classList.add('node-figure');
      box.style.position='relative';
    }else{
      const caption=add('div','');
      caption.className='kummer-note';
      caption.textContent=lang
        ?'Unroll both angles to reveal the 4 × 4 nodes.'
        :'展开两个角坐标，看清分支线交点处的 4 × 4 个结点。';
      box.style.bottom='2.65em';
    }
    function describe(){
      cv.setAttribute('aria-label',node?
        (lang?['Nodal cubic','Normalization','Equivariant normalization'][min(step-2,2)]:['结点三次曲线','正规化','等变正规化交换图'][min(step-2,2)]):
        (lang?'Real angular chart of a Kummer surface with sixteen nodes':'Kummer 曲面实角坐标图与十六个结点'));
      if(maps)for(const row of maps.children)row.setAttribute('aria-hidden',String(row!==maps.firstElementChild&&step<3));
    }
    describe();
    const g=cv.getContext('2d');
    let W=0,H=0,U=1,frame=0,drag=null,dead=false,stamp=0,vx=0,vy=0,labels=[];
    const memory=cache[kind],prev=memory&&performance.now()-memory.end<550?memory:null;
    const prior=state||(prev&&prev.step!==step?prev:null);
    let t=state?.t??(node?(step===5?4.42:step===4?2.3:0):(step===2?6.84:0)), dx=prior?.dx||0,dy=prior?.dy||0,turned=!!prior?.turned;
    function redraw(){if(!dead&&!frame)frame=requestAnimationFrame(draw)}
    function resize(){
      W=box.clientWidth;H=box.clientHeight;
      if(!W||!H)return;
      const dpr=min(2.65,max(1.8,devicePixelRatio||1),sqrt(3750000/(W*H)));
      if(cv.width!==round(W*dpr))cv.width=round(W*dpr);if(cv.height!==round(H*dpr))cv.height=round(H*dpr);g.setTransform(cv.width/W,0,0,cv.height/H,0,0);
      U=sat(min(W/480,H/420),.68,1.75);g.lineCap='round';g.lineJoin='round';redraw();
    }
    function path(points,color,width,opacity,fill=false,dash=[]){
      if(opacity<.001)return;
      g.beginPath();g.moveTo(...points[0]);for(let i=1;i<points.length;i++)g.lineTo(...points[i]);
      g.globalAlpha=sat(opacity);
      if(fill){g.fillStyle=color;g.fill()}
      if(width){g.setLineDash(dash);g.lineWidth=width*U;g.strokeStyle=color;g.stroke()}
    }
    function arrow(a,b,alpha,width=1.5,color=ink,amount=1){
      const x=mix(a[0],b[0],amount),y=mix(a[1],b[1],amount);
      const phi=Math.atan2(b[1]-a[1],b[0]-a[0]);
      const tip=u=>[x-6.8*U*width*cos(phi+u),y-6.8*U*width*sin(phi+u)];
      path([a,[x,y]],color,width,alpha);
      path([tip(-.39),[x,y],tip(.39)],color,width,alpha);
    }
    function circle([x,y],r,color,a=1,w=0) {
      if(a<.001||r<=0)return;
      g.globalAlpha=sat(a);g.beginPath();g.arc(x,y,r*U,0,tau);
      if(w){g.strokeStyle=color;g.setLineDash([]);g.lineWidth=w*U;g.stroke()}
      else {g.fillStyle=color;g.fill()}
    }
    function mark(p,c,r=5,a=1){
      circle(p,r*2.55,c,.088*a);circle(p,r*1.5,paper,a);circle(p,r*1.5,c,.95*a,1.2);
      circle(p,r,c,a);circle([p[0]-.28*r*U,p[1]-.28*r*U],r*.23,'#fff9e0',.72*a);
    }
    function rail(pts,c,w,a){
      path(pts,paper,w+2.45,a*.82);
      path(pts,c,w,a);
      path(pts.map(([x,y])=>[x-.15*U,y-.6*U]),'#fffceb',w*.17,a*.41);
    }
    let count=0;
    function tag(p,tex,c=ink,size=18,a=1){
      if(a<.01)return;
      const label=labels[count] ||= add('div','display:block;position:absolute;top:0;left:0;white-space:nowrap;pointer-events:none;line-height:1.08;transform-origin:center center;text-shadow:1px 1px 2px '+paper+', -1px -1px 2px '+paper,box);
      count++;
      if(label.formula!==tex){label.innerHTML=math(tex);label.formula=tex}
      const css=label.style;
      css.display='block';css.fontSize=max(12.6,U*size)+'px';css.color=c;css.opacity=a;
      const x=sat(p[0],12,W-12),y=sat(p[1],13,H-13);
      css.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%)';
    }
    // x=T2(t), y=T3(t). The two preimages of (1/2,0) are ±sqrt(3)/2.
    const cubic=(t,a=1)=>[2*t*t-1,t*(4*t*t-3),a*t];
    const end=1.092, root=sqrt(3)/2;
    const sample=span(296,u=>cubic((2*u-1)*end));
    const region=[[-1.23,-2.10,0],[-1.23,2.10,0],[1.56,2.10,0],[1.56,-2.10,0]];
    function view(ry,rp,points,cx,cy,w,h){
      const c=cos(ry),s=sin(ry),j=sin(rp),k=cos(rp);
      const project=([x,y,z])=>[y*c-x*s,(x*c+y*s)*j-z*k*1.62];
      let x0=Infinity,x1=-Infinity,y0=x0,y1=x1;
      for(const p of points){
        const [u,v]=project(p);x0=min(x0,u);y0=min(y0,v);x1=max(x1,u);y1=max(y1,v);
      }
      const scale=min(w/max(.01,x1-x0),h/max(.01,y1-y0));
      return p=>{const [u,v]=project(p);return [cx+scale*(u-(x1+x0)/2),cy+scale*(v-(y1+y0)/2)]};
    }
    function curve(t){
      const elevate=ease(t/1.55),lift=ease((t-.48)/1.78);
      const grid=ease((t-2.3)/1.32),line=ease((t-3.34)/.76),upright=ease((t-3.68)/.68);
      const phi=PI/2-elevate*1.29+dy,theta=elevate*.236+dx;
      const lifted=sample.map(([x,y,z])=>[x,y,z*lift]);
      const base=sample.map(([x,y])=>[x,y,0]);
      const spanZ=[0,0,1.22*elevate];
      const P=view(theta,phi,[...region,...lifted,...base,spanZ,[0,0,-1.23*elevate]],W*.5,H*.51,W*.85,H*.86);
      const f=1-ease(grid*1.8);
      if(f>.001){
        for(let i=-4;i<=6;i++){
          path([P([i/4,-2.03,0]),P([i/4,2.03,0])],dim,.75,.145*f);
        }
        for(let i=-8;i<=8;i++){
          path([P([-1.16,i/4,0]),P([1.48,i/4,0])],dim,.75,.145*f);
        }
        const x=P([1.54,0,0]),y=P([0,2.11,0]);
        arrow(P([-1.22,0,0]),x,.55*f,.96,dim);
        arrow(P([0,-2.11,0]),y,.55*f,.96,dim);
        tag([x[0]+(10-21*elevate)*U,x[1]+12*U],'x',ink,16,.85*f);
        tag([y[0]+13*U,y[1]],'y',ink,16,.85*f);
        if(elevate>0){
          const z=P(spanZ),neg=P([0,0,-1.19*elevate]);
          const a=ease((abs(z[1]-neg[1])/U-15)/30)*elevate*f;
          arrow(neg,z,a*.57,1.08,dim);
          tag([z[0]+12*U,z[1]],'z',ink,16,a);
        }
        if(lift>.001){
          for(const sign of [-1,1]){
            const a=span(90,u=>P(cubic(u*end*sign,lift))),b=span(90,u=>P(cubic(u*end*sign,0)));
            path(a.concat(b.reverse()),accent,0,lift*f*.07,true);
          }
          for(let i=-31;i<=31;i++){
            const val=i*end/31;
            path([P(cubic(val,0)),P(cubic(val,lift))],accent,.8,.17*f*lift);
          }
          const array=[P([.5,0,-root*lift]),P([.5,0,root*lift])];
          path(array,accent,1.42,lift*.9*f,false,[3.6,4.5]);
        }
      }
      // Keep the source vertices fixed in parameter space while moving each
      // copy into the square. The bottom row is the projection z=0.
      const top=.25,low=.75;
      const baseW=W*.326,baseH=H*.295;
      for(const right of [0,1]){
        const xc=W*(right?.765:.235);
        const copy=right?ease((grid-.50)/.5):1;
        if(copy<.001)continue;
        for(const upper of [0,1]){
          const alpha=copy*(upper?lift:1);if(alpha<.001)continue;
          const anchor=H*(upper?top:low),shape=upper?lifted:base;
          const cam=view((upper?.16:0)+dx*.6, (upper?.27:PI/2)+dy*.6,shape,xc,anchor,baseW,baseH);
          const warped=p=>{const a=P(p),b=cam(p),small=1-(1-grid)**2;
            return [mix(a[0],b[0],small),mix(a[1],b[1],small)]};
          const color=upper?accent:contrast;
          const pts=shape.map(warped);
          rail(pts,color,mix(3.85,2.9,grid),alpha);
          // T₂ maps both preimages of the node to 1/2. The right-hand
          // marked image is smooth at ν(1/2)=(-1/2,-1), not another node.
          if(right){
            const p=warped(cubic(.5,upper));
            mark(p,color,4.2,alpha);
          }else if(upper){
            for(const sign of [-1,1]) mark(warped([.5,0,sign*root*lift]),color,mix(4.7,3.5,grid),alpha);
          }else mark(warped([.5,0,0]),color,mix(5.5,4.1,grid),alpha);
          tag([xc,anchor+(upper?-1:1)*H*.192],upper?'X^\\nu':'X',color,18,ease((grid-.74)/.26));
        }
      }
      if(line>.001){
        for(const upper of [0,1]){
          const y=H*(upper?top:low);
          arrow([.423*W,y],[.577*W,y],line,1.55,ink,line);
          tag([W*.5,y-19*U],upper?'f^\\nu':'f',ink,18,line);
        }
      }
      if(upright>.001){
        for(const X of [W*.235,W*.765]){
          arrow([X,H*.425],[X,H*.575],upright,1.45,ink,upright);
          tag([X-17*U,H*.501],'\\nu',ink,18,upright);
        }
      }
    }

    /*
      E: u²=P(x)=x⁴-6x²+1, origin chosen at a ramification point.
      The quotient by simultaneous sign change on E×E has w=uv and
      w²=P(x)P(y). Put x=tan(θ/2), y=tan(φ/2). In the angular chart
      Z=w/((1+x²)(1+y²)), Z²=cos(2θ)cos(2φ). Each zero pair yields
      exactly one A1 point, locally w²=UV. Opposite chart edges agree.
      The parameter mesh is split on all branch lines, including every
      node exactly. The height unit is chosen for a readable projection.
    */
    function kummerMesh(n=48){
      const points=[],triangles=[],nodes=[],h=.80;
      for(let i=0;i<4;i++)for(let j=0;j<4;j++){
        nodes.push([(i-1.5)*PI/2,(j-1.5)*PI/2,0]);
      }
      // Parametrizing by a sine near a branch locus samples both sides
      // of the vertical tangent well, without ever crossing the cut.
      function angles(k){
        const range=[];
        for(let a=(k===-2?n/2:0);a<=(k===2?n/2:n);a++){
          const theta=k*(PI/2)+PI/4*sin((a/n-.5)*PI);
          range.push([theta,(a===0||a===n)?0:cos(2*theta),sin(2*theta),a]);
        }
        return range;
      }
      for(let k=-2;k<=2;k++)for(let l=-2;l<=2;l++)if((k+l)%2===0){
        const A=angles(k),B=angles(l),stride=B.length;
        for(const sign of [-1,1]){

          for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++){
            const [x,a,sa,ia]=A[i],[y,b,sb,ib]=B[j],z=sign*h*sqrt(max(0,a*b));
            const nx=h*h*sa*b,ny=h*h*sb*a,nz=z;
            const length=hypot(nx,ny,nz)||1;
            const edge=ia===0||ia===n||ib===0||ib===n;
            const line=edge?.075:ia%8===0||ib%8===0?.044:0;
            points.push([x,y,z,nx/length,ny/length,nz/length,line]);
            if(i&&j){
              const d=points.length-1,a=d-stride-1,b=d-stride,c=d-1;
              triangles.push(a,b,c,b,d,c);
            }
          }
        }
      }
      return {verts:Float32Array.from(points.flat()),faces:Uint32Array.from(triangles),nodes};
    }
    // Depth-buffered CPU surface rasterization works in offline browsers
    // and on machines with hardware acceleration disabled. Smooth lighting
    // is interpolated across the exact 3D chart, before high-DPI resolve.
    function kummerSurface(){
      const {verts,faces,nodes}=kummerMesh();
      const xyzi=new Float32Array(verts.length/7*4),lut=new Uint32Array(2048);
      let pixels,zbuf,w=0,h=0,marks=[],last=[],lastQ=0;
      const layer=doc.createElement('canvas'),out=layer.getContext('2d');
      const colors=[surface[0],surface[1],surface[2],surface[3],surface[4],'#fffcea'];
      const rgb=colors.map(col=>col.slice(1).match(/../g).map(s=>parseInt(s,16)));
      const little=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;
      for(let i=0;i<lut.length;i++){
        const u=i*(rgb.length-1)/(lut.length-1),k=min(rgb.length-2,Math.floor(u));
        const [r,g,b]=rgb[k].map((v,j)=>round(mix(v,rgb[k+1][j],u-k)));
        lut[i]=little?0xff000000|(b<<16)|(g<<8)|r:((r<<24)|(g<<16)|(b<<8)|255);
      }
      function build(yaw,pitch,quality,unfold){
        const scale=min(2.5,max(1.8,devicePixelRatio||1),sqrt((quality?1650000:610000)/(W*H)));
        const ww=round(W*scale),hh=round(H*scale);
        if(w!==ww||h!==hh){
          w=layer.width=ww;h=layer.height=hh;
          pixels=out.createImageData(w,h);zbuf=new Float32Array(w*h);
        }
        const buf=new Uint32Array(pixels.data.buffer);buf.fill(0);zbuf.fill(-999);
        const co=cos(yaw),si=sin(yaw),up=sin(pitch),fw=cos(pitch);
        /* The two angle circles of the real base start closed. Unroll
           longitude first, then latitude. At opening A, the angular
           interval maps to radius R/A and angular length 2πA. Compensate
           the translation before A→0. This is an isometric parameter change
           along the central circle, not an affine morph between pictures. */
        const A=1-ease((unfold-1.03)/1.52), B=1-ease((unfold-2.55)/1.48);
        const R=1+1.15*B,r=1-.03*B,C=.98-.32*B;
        const cc=cos((1-B)*PI/2),ss=sin((1-B)*PI/2);
        const viewPoint=(x,y,z,u,v,s,line)=>{
          const sx=sin(A*x),cx=cos(A*x),sy=sin(B*y),cy=cos(B*y);
          const d=(B?r*(cy-1)/B+r*B:0)+C*z*cy,f=(B?r*sy/B:r*y)+C*z*sy;
          const X=(A?R*sx/A:R*x)+d*sx,base=(A?R*(cx-1)/A+R*A:0)+d*cx;
          const Y=cc*base-ss*f,Z=ss*base+cc*f;
          const dep=X*si+Y*co;
          const px=X*co-Y*si,py=dep*up-Z*fw,pz=dep*fw+Z*up;
          if(u===undefined)return [px,py,pz];
          // Pull the normal through the inverse transpose differential.
          const nu=u/(R+A*d),nv=v/(r+B*C*z),nw=s/C;
          const np=-nv*sy+nw*cy,nq=nv*cy+nw*sy;
          const ex=nu*cx+np*sx,radial=-nu*sx+np*cx;
          const ey=cc*radial-ss*nq,ez=ss*radial+cc*nq;
          const norm=1/(sqrt(ex*ex+ey*ey+ez*ez)||1);
          const nd=(ex*si+ey*co)*norm;
          let nx=(ex*co-ey*si)*norm,ny=nd*up-ez*norm*fw,nz=nd*fw+ez*norm*up;
          const side=nz<0?-1:1;
          nx*=side;ny*=side;nz*=side;
          const key=max(0,-.46*nx-.67*ny+.58*nz);
          const rim=max(0,.68*nx-.73*ny+.07*nz);
          const spec=max(0,-.24*nx-.36*ny+.9*nz);
          const fresnel=(1-nz)*(1-nz);
          const color=.136+.53*key+.18*(.5+.5*nz)+.18*rim**4+.29*spec**36
            -.14*fresnel-.10*max(0,ny)+.052*z-.068*(side<0)-line;
          xyzi[b++]=px;xyzi[b++]=py;xyzi[b++]=pz;xyzi[b++]=sat(color)*2046;
          x0=min(x0,px);x1=max(x1,px);y0=min(y0,py);y1=max(y1,py);
        };
        let b=0,x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
        for(let i=0;i<verts.length;i+=7)
          viewPoint(verts[i],verts[i+1],verts[i+2],verts[i+3],verts[i+4],verts[i+5],verts[i+6]);
        const unit=.922*min(w/(x1-x0),h/(y1-y0)),mx=(x1+x0)*.5,my=(y1+y0)*.5;
        for(let i=0;i<xyzi.length;i+=4){
          xyzi[i]=w*.5+(xyzi[i]-mx)*unit;
          xyzi[i+1]=h*.5+(xyzi[i+1]-my)*unit;
        }
        for(let i=0;i<faces.length;i+=3){
          const A=4*faces[i],B=4*faces[i+1],C=4*faces[i+2];
          const ax=xyzi[A],ay=xyzi[A+1],az=xyzi[A+2],al=xyzi[A+3];
          const bX=xyzi[B],bY=xyzi[B+1],cX=xyzi[C],cY=xyzi[C+1];
          const x0=max(0,Math.ceil(min(ax,bX,cX))),x1=min(w-1,Math.floor(max(ax,bX,cX)));
          const y0=max(0,Math.ceil(min(ay,bY,cY))),y1=min(h-1,Math.floor(max(ay,bY,cY)));
          if(y0>y1||x0>x1)continue;
          const bx=bX-ax,by=bY-ay,cx=cX-ax,cy=cY-ay;
          const det=bx*cy-by*cx;if(abs(det)<1e-6)continue;
          const ux=cy/det,uy=-cx/det,vx=-by/det,vy=bx/det;
          const bz=xyzi[B+2]-az,cz=xyzi[C+2]-az,bl=xyzi[B+3]-al,cl=xyzi[C+3]-al;
          for(let y=y0;y<=y1;y++){
            let u=(x0-ax)*ux+(y-ay)*uy,v=(x0-ax)*vx+(y-ay)*vy,p=y*w+x0;
            for(let x=x0;x<=x1;x++,p++,u+=ux,v+=vx){
              if(u<-.00001||v<-.00001||u+v>1.00001)continue;
              const z=az+u*bz+v*cz;
              if(z<=zbuf[p])continue;
              zbuf[p]=z;buf[p]=lut[round(al+u*bl+v*cl)];
            }
          }
        }
        out.putImageData(pixels,0,0);
        marks=nodes.map(([x,y],id)=>{
          const [xx,yy,zz]=viewPoint(x,y,0);
          return {x:W*.5+(xx-mx)*unit*W/w,y:H*.5+(yy-my)*unit*H/h,z:zz,id};
        });
      }
      function paint(t,yaw,pitch,quality){
        const unfold=min(4.1,t);
        if(last[4]!==unfold||last[0]!==yaw||last[1]!==pitch||W!==last[2]||H!==last[3]||quality!==lastQ){
          build(yaw,pitch,quality,unfold);last=[yaw,pitch,W,H,unfold];lastQ=quality;
        }
        g.globalAlpha=1;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
        g.drawImage(layer,0,0,W,H);
        if(t>0)for(const {x,y,id} of marks){
          const phase=t-3.92-id*.116,show=ease(phase/.31);if(show<=0)continue;
          const pulse=1-ease((phase-.2)/.78);
          const radius=(3.7+1.7*pulse)*show;
          const halo=g.createRadialGradient(x,y,0,x,y,19*U);
          halo.addColorStop(0,'#fff2ae');halo.addColorStop(.43,'#feb73f8a');halo.addColorStop(1,'#ed942200');
          circle([x,y],19,halo,show*.9);
          circle([x,y],11+11*(1-pulse),metal,pulse*show*.88,1);
          circle([x,y],radius+2,ink,show*.9);circle([x,y],radius+1.2,'#ffefa6',show);
          circle([x,y],radius,'#df8818',show);
          circle([x-U,y-1.1*U],radius*.52,'#ffdf76',show);
          circle([x-1.1*U,y-1.3*U],radius*.26,'#fffbea',show);
        }
      }
      paint.release=()=>{layer.width=layer.height=1;pixels=zbuf=null};
      return paint;
    }
    const surfaceDraw=node?null:kummerSurface();
    let phase=state?.age??t;
    function draw(ms){
      frame=0;
      if(dead||!W||!H||doc.hidden)return;
      const dt=stamp?min(.09,(ms-stamp)/1000):0;stamp=ms;
      const steady=reduced.matches;
      // Move towards the requested build on the existing timeline. Reversing
      // a step changes direction, not the canvas or the user's viewing angle.
      const goal=node?(step===2?0:step===3?2.30:4.42):(step===0?0:6.84);
      if(steady)t=goal;
      else t+=sat(goal-t,-dt*(node?1.45:2.6),dt);
      if(!drag){
        dx+=vx*dt;dy=sat(dy+vy*dt,-1.45,1.45);
        vx*=exp(-7*dt);vy*=exp(-7*dt);
      }
      const motion=abs(vx)+abs(vy)>.025,playing=t!==goal;
      if(!node&&!turned)phase=t;
      count=0;g.clearRect(0,0,W,H);
      if(node)curve(t);
      else{
        const drift=ease(phase/6.84);
        surfaceDraw(t,-.59+.17*drift+dx,.82+.14*drift+dy,!motion&&!drag&&!playing);
      }
      while(labels.length>count)labels.pop().remove();
      if(!steady&&(playing||motion))redraw();
    }
    on(cv,'pointerdown',e=>{
      if(drag||e.button!==0)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:performance.now()};
      vx=vy=0;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';e.stopPropagation();
    });
    on(cv,'pointermove',e=>{
      if(e.pointerId!==drag?.id)return;
      const now=performance.now(),dt=sat((now-drag.time)/1000,.01,.20);
      const x=(e.clientX-drag.x)*4/W, y=(e.clientY-drag.y)*2.7/H;
      turned=true;dx+=x;dy=sat(dy+y,-1.45,1.45);
      if(!reduced.matches){
        vx=sat(mix(vx,x/dt,.42),-3.6,3.6);vy=sat(mix(vy,y/dt,.42),-2.15,2.15);
      }
      drag.x=e.clientX;drag.y=e.clientY;drag.time=now;redraw();
    });
    for(const kind of ['pointerup','pointercancel','lostpointercapture'])on(cv,kind,e=>{
      if(e.pointerId!==drag?.id)return;
      if(performance.now()-drag.time>80)vx=vy=0;
      drag=null;cv.style.cursor='grab';redraw();e.stopPropagation();
    });
    for(const kind of ['touchstart','touchend','click'])on(box,kind,e=>e.stopPropagation());
    on(cv,'dblclick',()=>{dx=dy=vx=vy=phase=0;turned=false;redraw()});
    on(doc,'visibilitychange',()=>{stamp=0;redraw()});on(reduced,'change',redraw);
    const ro=new ResizeObserver(resize);
    ro.observe(box);resize();
    function dispose(){
      if(dead)return;
      cache[kind]=dispose.snapshot();
      dead=true;stop.abort();ro.disconnect();cancelAnimationFrame(frame);
      surfaceDraw?.release();maps?.remove();box.remove();cv.width=cv.height=1;active.delete(host);
    }
    dispose.advance=to=>{
      if(step===to)return true;
      step=to;stamp=0;describe();redraw();return true;
    };
    dispose.snapshot=()=>({step,dx,dy,turned,t,age:phase,end:performance.now()});
    active.set(host,dispose);return dispose;
  }
  for(const scene of ['node','kummer'])scenes[scene]=(el,opts)=>mount(el,scene,opts);
})();

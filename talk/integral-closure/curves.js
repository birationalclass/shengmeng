/* Coordinate rings and their normalisations. All plot coordinates are real. */
(() => {
  'use strict';
  const ink = '#102a47', green = '#21665c', rust = '#a4502b', gold = '#ae8443';
  const paper = '#fbf8f1', text = '#4f6373';
  const serif = 'Georgia,"Cambria Math","Times New Roman","Songti SC",SimSun,serif';
  const clamp = (n, a=0, b=1) => Math.min(b,Math.max(a,n));
  const ease = n => (n=clamp(n), n*n*(3-2*n));
  const settle = n => (n=clamp(n), n*n*n*(10+n*(6*n-15)));
  const mix = (a,b,u) => a+(b-a)*u;
  const W=620, H=398;
  const number = v => (Math.abs(v)<.005?0:v).toFixed(2).replace('-', '−');
  const current = new WeakMap();
  window.mountCurves = function mountCurves(host,kind,step=0) {
    current.get(host)?.destroy();
    const node = kind==='nodeLift', shift = node ? 1 : 0, limit = node ? 1.30 : 1.10;
    const special = node ? [1,-1] : [0];
    const flatName = node?'结点曲线，原点处两支相交。':'尖点曲线，尖点在原点。';
    const spaceName = '青绿色为正规化曲线，赭色为原曲线。拖动旋转，双击复位。点选原点上方的点或拖动参数，查看对应的极大理想。';
    const stop=new AbortController();
    const on=(el,name,fn) => el.addEventListener(name,fn,{signal:stop.signal});
    const still=window.matchMedia('(prefers-reduced-motion: reduce)');
    const root=document.createElement('div');
    root.dataset.curves=kind;
    root.style.cssText='position:relative;width:100%;height:100%;isolation:isolate;overflow:hidden;';
    const frame=document.createElement('div');
    frame.style.cssText='position:absolute;width:620px;height:398px;transform-origin:0 0;user-select:none;-webkit-user-select:none;';
    root.appendChild(frame);
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
    canvas.style.cssText='position:absolute;inset:0;display:block;width:100%;height:100%;';
    canvas.setAttribute('role','img');
    frame.appendChild(canvas);
    host.appendChild(root);

    let mode=clamp(Math.round(step)||0,0,2), t=shift;
    let state=mode===1?0:mode, initial=state, start=performance.now(), duration=4100;
    let moving=mode===1, raf=0, disposed=false, density=1, focus=false, compact=false;
    const slider=document.createElement('input'), lo=90, hi=400;
    slider.type='range';slider.min=-limit;slider.max=limit;slider.step='.01';
    slider.setAttribute('aria-label','参数 a');
    slider.style.cssText='position:absolute;left:79px;top:344px;width:332px;height:51px;opacity:0;margin:0;touch-action:none;cursor:ew-resize;';
    frame.appendChild(slider);
    const replay=document.createElement('button');
    replay.type='button';replay.className='liftReplay';replay.textContent='↻  重播吹起';
    on(replay,'click',e=>{e.stopPropagation();transition(mode,true)});
    frame.appendChild(replay);

    function stroke(points,col=ink,width=1,opacity=1,dashes=[]){
      if(opacity<=.001 || points.length<2)return;
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for(let j=1;j<points.length;j++)ctx.lineTo(...points[j]);
      ctx.strokeStyle=col;ctx.lineWidth=width;ctx.setLineDash(dashes);
      ctx.globalAlpha=clamp(opacity);ctx.stroke();
    }
    function dot(x,y,col=ink,r=4,a=1,outline=0) {
      if(a<=.001)return;
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.globalAlpha=clamp(a);
      if(outline){
        ctx.strokeStyle=col;ctx.lineWidth=outline;ctx.setLineDash([]);ctx.stroke();
      }else{ctx.fillStyle=col;ctx.fill();}
    }
    function jewel(p,col,a=1,r=5) {
      if(a<.001)return;
      dot(...p,col,r+8,a*.076);
      dot(...p,paper,r+2.2,a);
      dot(...p,col,r,a);
      const shade=ctx.createRadialGradient(p[0]-r*.32,p[1]-r*.46,0,p[0],p[1],r);
      shade.addColorStop(0,'rgba(255,255,238,.62)');
      shade.addColorStop(.49,'rgba(255,253,236,0)');
      shade.addColorStop(1,'rgba(12,30,45,.23)');
      dot(...p,shade,r,a);
      dot(...p,col,r+3.1,a*.8,1.05);
    }
    function wash(x,y,rx,ry,c,a) {
      if(a<.001)return;
      ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
      const g=ctx.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,c);g.addColorStop(1,c+'00');
      ctx.fillStyle=g;ctx.globalAlpha=a;ctx.fillRect(-1,-1,2,2);ctx.restore();
    }
    // The camera moves by fractions of a pixel. Rasterise moving glyphs
    // and their outlines together once, then filter at the projected position
    // instead of letting the browser grid-fit each text run on every frame.
    const glyphs=new Map();
    function label(val,x,y,col=ink,size=18,a=1,italic=false,align='center') {
      if(a<=.001)return;
      ctx.globalAlpha=clamp(a);
      const font=(italic?'italic ':'')+(compact?Math.max(21,size):size)+'px '+serif;
      if(!italic){
        ctx.fillStyle=col;ctx.font=font;
        ctx.textAlign=align;ctx.textBaseline='middle';
        ctx.fillText(val,x,y);
        return;
      }
      const key=val+'|'+font+'|'+col;
      let glyph=glyphs.get(key);
      if(!glyph){
        // 5× keeps the source oversampled even on a 4× presentation canvas.
        glyph=document.createElement('canvas');
        glyph.width=320;glyph.height=220;
        const g=glyph.getContext('2d');
        g.scale(5,5);g.font=font;g.textAlign='center';g.textBaseline='middle';
        g.strokeStyle=paper;g.lineWidth=4.4;g.lineJoin='round';
        g.strokeText(val,32,22);g.fillStyle=col;g.fillText(val,32,22);
        glyphs.set(key,glyph);
      }
      ctx.drawImage(glyph,x-32,y-22,64,44);
    }
    function arrow(p,q,col=ink,width=1.1,a=.65,dashes=[],head=7){
      stroke([p,q],col,width,a,dashes);
      const u=Math.atan2(q[1]-p[1],q[0]-p[0]);
      const arm=v=>[q[0]-head*Math.cos(v),q[1]-head*Math.sin(v)];
      stroke([arm(u-.44),q,arm(u+.44)],col,width,a);
    }
    // All coordinates on these slides are polynomials of degree at most 3.
    // Invert the cubic Bernstein interpolation at 0, 1/3, 2/3 and 1.
    function bezier(f,from,to,pen=new Path2D(),join=false){
      const p=f(from),a=f(mix(from,to,1/3)),b=f(mix(from,to,2/3)),q=f(to);
      const A=[0,0],B=[0,0];
      for(let j=0;j<2;j++){
        const u=27*a[j]-8*p[j]-q[j],v=27*b[j]-p[j]-8*q[j];
        A[j]=(2*u-v)/18;B[j]=(2*v-u)/18;
      }
      if(join)pen.lineTo(...p);else pen.moveTo(...p);
      pen.bezierCurveTo(...A,...B,...q);
      return pen;
    }
    // A single stroked cubic reverses tangent at the cusp. Some accelerated
    // canvas renderers intermittently insert a chord there. Trace both arms
    // outwards from the exact same origin, with fixed parameter subdivisions
    // so no change of camera angle can switch the tessellation.
    function cuspOutline(f){
      const arms=new Path2D(),origin=f(0),segments=128;
      for(const sign of [-1,1]){
        arms.moveTo(...origin);
        for(let j=1;j<=segments;j++)arms.lineTo(...f(sign*limit*j/segments));
      }
      return arms;
    }
    function path(outline,col,width,alpha=1){
      if(alpha<=.001)return;
      // Stroke the same geometry for the halo, ink and fine highlight.
      ctx.setLineDash([]);ctx.strokeStyle=col;
      ctx.lineWidth=width+4;ctx.globalAlpha=alpha*.075;ctx.stroke(outline);
      ctx.lineWidth=width;ctx.globalAlpha=alpha;ctx.stroke(outline);
      ctx.save();ctx.translate(-.5,-.4);
      ctx.strokeStyle=paper;ctx.lineWidth=.61;ctx.globalAlpha=alpha*.34;
      ctx.stroke(outline);ctx.restore();
    }
    function ribbon(f,g,from,to,col,alpha=1){
      if(alpha<.001)return;
      const curtain=bezier(f,from,to);
      bezier(g,to,from,curtain,true);curtain.closePath();
      const a=f(to),b=g(to);
      const grad=ctx.createLinearGradient(...a,...b);
      grad.addColorStop(0,col+'36');grad.addColorStop(1,col+'06');
      ctx.fillStyle=grad;ctx.globalAlpha=alpha;ctx.fill(curtain);
    }
    function rule(y,alpha=1){
      const fade=ctx.createLinearGradient(16,y,604,y);
      fade.addColorStop(0,gold+'00');fade.addColorStop(.5,gold);fade.addColorStop(1,gold+'00');
      stroke([[16,y],[604,y]],fade,1.2,.64*alpha);
    }
    function control(a,caption){
      const display=a>.8?'block':'none';
      if(slider.style.display!==display)slider.style.display=display;
      if(a<=.001)return;
      const x=u=>mix(lo,hi,(u/limit+1)/2), y=368;
      const c=green;
      rule(339,a);
      label('参数',42,y,text,18,a);
      stroke([[lo,y],[x(0),y]],green,2.7,.5*a);
      stroke([[x(0),y],[hi,y]],green,2.7,.5*a);
      stroke([[x(0),y],[x(t),y]],c,3.4,a);
      for(let i=-5;i<=5;i++){
        const len=i%5?2.7:6.5;
        stroke([[x(i/5),y-len],[x(i/5),y+len]],ink,1,(i%5 ? .34 : .69)*a);
      }
      jewel([x(t),y],c,a,6.8);
      if(focus)dot(x(t),y,gold,13,a,1.1);
      label(caption,507,y,c,20,a);
    }
    const defaultYaw=node ? .42 : .28;
    const view={yaw:defaultYaw,pitch:.50,idle:0,stamp:0,held:null,rest:0,flash:0,points:[]};
    let tagKey='';
    function makeTags(){
      const tag=(name,clickable)=>{
        const el=document.createElement(clickable?'button':'div');
        el.className='idealTag '+name;
        if(clickable)el.type='button';
        el.hidden=true;frame.appendChild(el);
        return el;
      };
      const plus=tag('sourceTag',true),minus=tag('sourceTag',true),q=tag('sourceTag'),image=tag('targetTag');
      for(const [button,value] of [[plus,1],[minus,-1]]){
        button.dataset.branch=String(value);
        on(button,'click',e=>{e.stopPropagation();selectBranch(value);});
      }
      const key=document.createElement('div');key.className='curveLegend';
      key.innerHTML='<span>正规化后</span><span>原曲线</span>';
      frame.appendChild(key);
      const help=document.createElement('div');help.className='orbitHint';help.textContent='拖动旋转 · 双击复位';
      frame.appendChild(help);
      return {plus,minus,q,image,key,help};
    }
    const mathText=s=>katex.renderToString(s.replaceAll('@','\\'),{throwOnError:true,output:'html'});
    const decimal=n=>String(Number(n.toFixed(6)));
    const generator=(letter,n)=>letter+(n===0?'':n>0?'-'+decimal(n):'+'+decimal(-n));
    const tags=makeTags();
    // At a real point a of the normalization, the contracted ideal is
    // (x-p(a), y-q(a)). Compute at hundredths, without rounding the image.
    function idealTags(a,pair,alpha){
      const {plus,minus,q,image}=tags;
      const key=alpha<=0?'off':pair?'pair':decimal(a);
      if(key!==tagKey){
        tagKey=key;
        const fill=(el,title,ideal)=>{
          el.innerHTML='<span>'+mathText(title)+'</span><strong>'+mathText(ideal)+'</strong>';
        };
        q.hidden=pair||alpha<=0;plus.hidden=minus.hidden=!pair||alpha<=0;image.hidden=alpha<=0;
        if(alpha<=0)return;
        if(pair){
          fill(plus,'Q_1@quad a=1','@mathfrak n_1=(t-1)');
          fill(minus,'Q_{-1}@quad a=-1','@mathfrak n_{-1}=(t+1)');
          fill(image,'O=(0,0)','@mathfrak m_O=(x,y)');
        }else if(!node&&!a){
          fill(q,'Q_0@quad a=0','@mathfrak n_0=(t)');
          fill(image,'O=(0,0)','@mathfrak m_O=(x,y)');
        }else{
          const k=Math.round(a*100),d=k*k-10000*shift,x=d/10000,y=k*d/1000000;
          fill(q,'Q_a@quad a='+decimal(a),'@mathfrak n_a=('+generator('t',a)+')');
          const f=generator('x',x),g=generator('y',y);
          const expr='('+f+','+g+')';
          fill(image,'P=@nu(Q_a)',expr.length>12?
            '@begin{gathered}@mathfrak m_P=('+f+',@@[-.18em]@phantom{@mathfrak m_P=}'+g+')@end{gathered}':'@mathfrak m_P='+expr);
        }
      }
      if(alpha<=0)return;
      for(const el of pair?[plus,minus,image]:[q,image]){
        if(alpha<1||el.style.opacity!=='1')el.style.opacity=String(alpha);
        if(pair&&el!==image){
          const selected=Number(el.dataset.branch)===a;
          if(el.getAttribute('aria-pressed')!==String(selected))el.setAttribute('aria-pressed',String(selected));
        }
      }
    }
    function sync(){
      slider.value=t;
      slider.setAttribute('aria-valuetext','a = '+decimal(t)+(special.includes(t)?'，像为原点，极大理想为 (x,y)':''));
      window.syncCurveIdeals(host.closest('.sheet'),kind,t);
      canvas.tabIndex=mode?0:-1;
      canvas.style.touchAction=mode?'none':'auto';
      canvas.style.cursor=mode?'grab':'default';
      canvas.setAttribute('aria-label',mode?spaceName:flatName);
      replay.hidden=!mode||still.matches;
    }
    function tie(el,p,cy,alpha,target=false,selected=true){
      const y=clamp(cy,89,285);
      const col=target?rust:green;
      const x=target?441:172;
      el.style.transform='translate3d(0,'+y.toFixed(1)+'px,0) translateY(-50%)';
      const v=target?-1:1;
      const tip=[p[0]-v*10,p[1]],bend=Math.min(32,.47*Math.abs(tip[0]-x));
      ctx.beginPath();ctx.moveTo(x,y);
      ctx.bezierCurveTo(x+v*bend,y,tip[0]-v*bend,tip[1],...tip);
      ctx.setLineDash([]);ctx.strokeStyle=col;ctx.lineWidth=selected?1.45:1;
      ctx.globalAlpha=alpha*(selected ? .76 : .40);ctx.stroke();
      dot(x,y,col,3.2,.94*alpha);
    }
    function projector(q,p,strength=1){
      if(Math.hypot(q[0]-p[0],q[1]-p[1])<6)return;
      const grad=ctx.createLinearGradient(...q,...p);
      grad.addColorStop(0,green);grad.addColorStop(.52,'#b59453');grad.addColorStop(1,rust);
      stroke([q,p],grad,6,.11*strength);
      stroke([q,p],grad,2.25,.97*strength);
      if(view.flash>0){
        const sweep=ctx.createLinearGradient(...q,...p);
        const level=1-view.flash;
        for(let i=0;i<=18;i++){
          const w=Math.max(0,1-Math.abs(i/18-level)/.34);
          sweep.addColorStop(i/18,'rgba(255,249,203,'+w.toFixed(2)+')');
        }
        stroke([q,p],sweep,2.1,strength);
      }
    }
    // One orthographic camera for the base plane, the ruled projection
    // and the graph (p(a),a p(a),h a). At h=1 this is the strict transform.
    function draw(now) {
      const dt=view.stamp?clamp((now-view.stamp)/1000,0,.08):0;
      view.stamp=now;
      const tilt=settle(state/.81), height=settle((state-.20)/.80);
      const close=settle(state-1),alpha=ease((close-.26)/.74);
      if(!still.matches&&!view.held&&now>view.rest&&state>=1)
        view.idle+=dt*ease((now-view.rest)/1150);
      const yaw=tilt*(view.yaw+.225*Math.sin(view.idle*.189));
      const pitch=mix(Math.PI/2,view.pitch+.065*Math.sin(view.idle*.31),tilt);
      const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch);
      const xScale=node?mix(229,277-97*close,tilt):mix(260,272-82*close,tilt);
      const yScale=node?mix(178,142+19*close,tilt):mix(120,99+close,tilt);
      const zScale=node?90:99;
      const mid=node?-.155:.605;
      // Keep the full artwork in view as the camera turns, leaving space
      // on either side only when the live ideal labels are present.
      const maxX=xScale*limit*limit/2,maxY=yScale*limit*(limit*limit-shift);
      const edgeX=Math.abs(ca)*maxX+Math.abs(sa)*maxY;
      const edgeY=Math.abs(sb)*(Math.abs(sa)*maxX+Math.abs(ca)*maxY)+cb*limit*height*zScale;
      const zoom=Math.min(1,mix(238,116,close)/edgeX,mix(163,129,tilt)/edgeY);
      const cx=307,cy=mix(198,188,tilt);
      const chart=(x,y,z=0)=>{
        const u=xScale*(x-mid)*zoom,v=yScale*y*zoom,w=zScale*z*zoom;
        return [cx+ca*u+sa*v,cy+sb*(sa*u-ca*v)-cb*w];
      };
      const curve=a=>chart(a*a-shift,a*(a*a-shift),height*a);
      const base=a=>chart(a*a-shift,a*(a*a-shift));
      const P=base(t),Q=curve(t),O=chart(0,0);
      const pair=node&&Math.abs(t)===1;
      const ui=ease((state-.38)/.5);
      tags.key.style.opacity=tags.help.style.opacity=String(ui);
      tags.key.style.visibility=tags.help.style.visibility=ui===0?'hidden':'visible';
      idealTags(t,pair,alpha);
      wash(cx,cy,256,157,rust,.048*(1-tilt));
      wash(cx,cy,256,157,green,.048*tilt);
      ctx.save();ctx.beginPath();ctx.rect(0,tilt*42,W,398-tilt*64-tilt*42);ctx.clip();
      const rangeX=mix(node ? 1.24 : .37,node ? 1.20 : .45,tilt);
      const endX=mix(node ? .975 : 1.58,node ? 1.11 : 1.55,tilt);
      const endY=node ? .965 : 1.425;
      if(tilt>0){
        for(let j=-7;j<=7;j++){
          const u=j*.22;
          if(j&&Math.abs(u)<endY)stroke([chart(-rangeX,u),chart(endX,u)],ink,.84,.108*tilt);
          if(j&&u>-rangeX&&u<endX)stroke([chart(u,-endY),chart(u,endY)],ink,.84,.108*tilt);
        }
      }
      for(const [start,end,letter] of [
        [chart(-rangeX,0),chart(endX,0),'x'],[chart(0,-endY),chart(0,endY),'y']
      ]){
        arrow(start,end,ink,1.13,.54-.12*tilt);
        const dx=end[0]-O[0],dy=end[1]-O[1],dist=Math.max(1,Math.hypot(dx,dy));
        const adjacent=letter==='y'?tilt:0;
        const tx=end[0]+mix(dx*15/dist,dx>0?16:-16,adjacent);
        const ty=end[1]+mix(dy*15/dist,5,adjacent);
        if(dist<18||ty<tilt*42+8||ty>389-tilt*64||(alpha&&(tx<183||tx>430)))continue;
        // Fade the letter when rotation would place it over a moving curve.
        const gap=([x,y])=>Math.hypot(x-tx,y-ty);
        let clear=Math.min(gap(Q),gap(P))-10;
        for(let j=-24;j<=24&&clear>7;j++){
          const u=limit*j/24;
          clear=Math.min(clear,gap(base(u)),gap(curve(u)));
        }
        const visible=1-tilt*(1-ease((Math.abs(dx)-8)/17));
        label(letter,tx,ty,ink,20,.90*visible*ease((clear-7)/8),true);
      }
      if(tilt>.25){
        const zTop=Math.min(1.93,(O[1]-58)/Math.max(1,cb*zScale*zoom));
        const top=chart(0,0,zTop),af=ease((tilt-.25)/.62);
        arrow(chart(0,0,-zTop),top,ink,1.05,.47*af);
        if(!alpha||top[0]>194&&top[0]<420)label('t',top[0]-13,top[1],ink,19,.88*af,true);
      }
      if(height>0){
        // A translucent curtain records that x and y stay fixed in the lift.
        for(const sign of [-1,1]){
          const end=sign*limit;
          ribbon(curve,base,0,end,green,.62*height);
          for(let j=1;j<=24;j++){
            const u=end*j/24;
            stroke([curve(u),base(u)],green,.83,(j%4?.093:.193)*height);
          }
        }
      }
      const front=sb>=0?limit:-limit;
      const lifted=ease(height*7), flat=1-ease(tilt*2);
      path(bezier(curve,-front,0),green,3.5,lifted);
      path(node?bezier(base,-limit,limit):cuspOutline(base),rust,3.28);
      path(bezier(curve,0,front),green,3.5,lifted);
      if(flat){
        jewel(O,rust,flat,6);
        label('O',O[0]-(node?-18:19),O[1]-(node?41:19),ink,21,flat,true);
      }
      view.points=height>.35?special.map(curve):[];
      const annotation=ease((height-.17)/.72)*(1-ease(close*2));
      if(pair){
        for(const val of special){
          const q=curve(val);
          projector(q,O,lifted*(val===t?1:.61));
          if(alpha)tie(val>0?tags.plus:tags.minus,q,q[1]-val*30,alpha,false,val===t);
          if(annotation)label(val>0?'Q₁':'Q₋₁',q[0]-27,q[1]-val*12,green,19,annotation,true);
        }
      }else{
        projector(Q,P,lifted);
        if(alpha)tie(tags.q,Q,Q[1]+(t<0?41:-41),alpha);
        if(annotation) label(t===0?'Q₀':'Qₐ',Q[0]-25,Q[1]+(t<0?20:-20),green,20,annotation,true);
      }
      if(alpha)tie(tags.image,P,P[1]+16,alpha,true);
      if(annotation){
        const origin=special.includes(t);
        const dx=origin ? (node ? 23 : -26) : 22;
        const dy=origin&&node ? -20 : 23;
        label(origin?'O':'P',P[0]+dx,P[1]+dy,rust,20,annotation,true);
      }
      if(node)for(const val of special){
        const q=curve(val),selected=t===val;
        jewel(q,green,lifted*(selected||pair?1:.58),selected?6.7:4.6);
        if(selected)dot(...q,green,13,.52*lifted,1.25);
      }
      if(!special.includes(t))jewel(O,rust,.60*tilt,3);
      const apart=ease(Math.abs(Q[1]-P[1])/15);
      if(!pair)jewel(Q,green,lifted,mix(9,6.3,apart));
      jewel(P,rust,1-flat,mix(5.8,3.5,lifted*(1-apart)));
      ctx.restore();
      control(ui,'a = '+number(t));
    }
    function paint(now=performance.now()){
      ctx.setTransform(density,0,0,density,0,0);
      ctx.clearRect(0,0,W,H);
      ctx.lineCap='round';ctx.lineJoin='round';
      draw(now);
    }
    function needsFrame(){
      return mode!==0&&!still.matches&&!disposed&&!document.hidden&&(view.flash>0||(!view.held&&performance.now()>=view.rest));
    }
    function resumeMotion(){
      if(!disposed&&!raf&&!still.matches&&!document.hidden&&(moving||mode))raf=requestAnimationFrame(animate);
    }
    function holdCamera(){
      view.rest=performance.now()+2900;
      clearTimeout(view.restart);
      view.restart=setTimeout(resumeMotion,2940);
    }
    function selectBranch(a){
      change(a);
      if(!still.matches){view.flash=1;resumeMotion();}
    }
    function animate(now){
      raf=0;
      if(disposed)return;
      if(moving){
        const p=still.matches?1:clamp((now-start)/duration);
        state=mix(initial,mode,p);
        if(p>=1){
          moving=false;state=mode;
          if(!mode){view.yaw=defaultYaw;view.pitch=.50;view.idle=0;}
        }
      }
      if(view.flash>0&&(!moving||state>1.3))view.flash=still.matches?0:Math.max(0,view.flash-clamp((now-view.stamp)/1000,0,.08)/1.32);
      paint(now);
      if((moving&&!document.hidden)||needsFrame())raf=requestAnimationFrame(animate);
    }
    function transition(next,restart=false){
      if(disposed)return;
      next=clamp(Math.round(next)||0,0,2);
      if(!restart&&mode===next)return;
      if(restart||!next)t=shift;
      if(restart){state=0;view.yaw=defaultYaw;view.pitch=.50;view.idle=0;}
      mode=next;initial=state;
      sync();
      view.flash=mode===2&&!still.matches?1:0;
      start=performance.now();moving=true;
      duration=Math.max(650,Math.abs(mode-initial)*(mode===0?1470:initial>=1?1580:mode===2?2690:4100));
      cancelAnimationFrame(raf);animate(start);
    }
    function refresh(){
      const k=Math.min(root.clientWidth/W,root.clientHeight/H);
      if(!k)return;
      compact=k<.76;
      frame.style.transform='translate('+((root.clientWidth-k*W)/2)+'px,'+((root.clientHeight-k*H)/2)+'px) scale('+k+')';
      density=Math.min(4,Math.max(2,devicePixelRatio*k));
      if(canvas.width!==Math.ceil(W*density))canvas.width=Math.ceil(W*density);
      if(canvas.height!==Math.ceil(H*density))canvas.height=Math.ceil(H*density);
      paint();
    }
    const size=new ResizeObserver(refresh);
    size.observe(root);
    function change(v){
      if(!mode)return;
      const next=clamp(Math.round(v*100)/100,-limit,limit);
      if(t!==next){
        t=next;
        if(special.includes(t)&&!still.matches)view.flash=1;
        sync();
        holdCamera();
        paint();
      }
      if(needsFrame())resumeMotion();
    }
    {
      on(slider,'input',()=>change(+slider.value));
      on(slider,'focus',()=>{focus=true;paint();});
      on(slider,'blur',()=>{focus=false;paint();});
      on(slider,'keydown',e=>{
        const inc=e.shiftKey ? .1 : .01;
        const v={ArrowUp:t+inc,ArrowDown:t-inc,ArrowLeft:t-inc,ArrowRight:t+inc,Home:-limit,End:limit}[e.key];
        if(v!=null){e.preventDefault();e.stopPropagation();change(v);}
      });
      let pointer=null;
      function drag(e){
        if(e.pointerId!==pointer)return;
        const box=frame.getBoundingClientRect();
        const v=((e.clientX-box.left)*W/box.width-lo)/(hi-lo);
        const num=limit*(2*v-1);
        change(Math.abs(Math.round(num)-num)<.029?Math.round(num):num);
      }
      on(slider,'pointerdown',e=>{
        if(pointer!==null || e.button!==0)return;
        e.preventDefault();pointer=e.pointerId;slider.setPointerCapture(pointer);
        slider.focus({preventScroll:true});drag(e);
      });
      on(slider,'pointermove',drag);
      on(slider,'lostpointercapture',()=>{pointer=null;});
      for(const event of ['pointerdown','pointermove','pointerup','click','dblclick','touchstart','touchend'])
        on(slider,event,e=>e.stopPropagation());
    }
    {
      // Pointer capture keeps rotation continuous outside the plot. The range
      // and the two ideal labels own their own gestures and never turn pages.
      const local=e=>{
        const r=canvas.getBoundingClientRect();
        return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];
      };
      const picked=([x,y])=>view.points.findIndex(([u,v])=>Math.hypot(x-u,y-v)<=17);
      const reset=()=>{
        view.yaw=defaultYaw;view.pitch=.50;view.idle=0;
        holdCamera();paint();
      };
      on(canvas,'pointerdown',e=>{
        if(!mode||view.held||e.button!==0)return;
        const [x,y]=local(e);
        if(y>=339)return;
        e.preventDefault();canvas.setPointerCapture(e.pointerId);
        view.held={id:e.pointerId,x,y,yaw:view.yaw,pitch:view.pitch,moved:false};
        canvas.style.cursor='grabbing';
      });
      on(canvas,'pointermove',e=>{
        if(!mode)return;
        const xy=local(e),h=view.held;
        if(!h){canvas.style.cursor=picked(xy)>=0?'pointer':xy[1]<339?'grab':'default';return;}
        if(e.pointerId!==h.id)return;
        const dx=xy[0]-h.x,dy=xy[1]-h.y;
        if(!h.moved&&Math.hypot(dx,dy)<3)return;
        h.moved=true;
        view.yaw=h.yaw+dx*.011;
        view.pitch=clamp(h.pitch+dy*.008,-1.09,1.09);
        paint();
      });
      const drop=e=>{
        const h=view.held;
        if(!h||h.id!==e.pointerId)return;
        view.held=null;canvas.style.cursor='grab';holdCamera();
        if(!h.moved&&e.type==='pointerup'){
          const n=picked(local(e));
          if(n!==-1)selectBranch(special[n]);
        }
      };
      for(const event of ['pointerup','pointercancel','lostpointercapture'])on(canvas,event,drop);
      on(canvas,'dblclick',e=>{e.preventDefault();if(mode&&picked(local(e))===-1)reset();});
      on(canvas,'keydown',e=>{
        const d={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];
        if(!d&&e.key!=='Home')return;
        e.preventDefault();e.stopPropagation();
        if(!d){reset();return;}
        view.yaw+=d[0];view.pitch=clamp(view.pitch+d[1],-1.09,1.09);
        holdCamera();paint();
      });
      on(document,'visibilitychange',()=>{if(!document.hidden)resumeMotion();});
    }
    on(still,'change',()=>{sync();if(still.matches){cancelAnimationFrame(raf);animate(performance.now());}else resumeMotion()});
    if(still.matches){state=mode;moving=false;}
    sync();refresh();if(mode)resumeMotion();
    const controller={
      update(next){transition(next);},
      destroy(){
        if(disposed)return;
        disposed=true;
        clearTimeout(view.restart);cancelAnimationFrame(raf);size.disconnect();stop.abort();glyphs.clear();root.remove();current.delete(host);
      }
    };
    current.set(host,controller);
    return controller;
  };
})();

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
    const liftTime=19700;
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
    let state=mode===1?0:mode, initial=state, start=performance.now(), duration=liftTime;
    let axisEnd=0,moving=mode===1, raf=0, disposed=false, density=1, focus=false, compact=false;
    const slider=document.createElement('input'), lo=90, hi=400;
    slider.type='range';slider.min=-limit;slider.max=limit;slider.step='.01';
    slider.setAttribute('aria-label','参数 a');
    slider.style.cssText='position:absolute;left:79px;top:344px;width:332px;height:51px;opacity:0;margin:0;touch-action:none;cursor:ew-resize;';
    frame.appendChild(slider);
    const replay=document.createElement('button');
    replay.type='button';replay.className='liftReplay';replay.textContent='↻  重播爆破';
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
    // Time is measured in seconds from the start of the geometric illustration.
    // The second coordinate of (1, m) is the slope recorded on the new axis.
    const TAU=2*Math.PI;
    // One half-turn of a diametrical pair parametrises RP¹. Draw a finite
    // sample as context, and sweep continuously, including the vertical line.
    const tangentAt=7.3,fallAt=9.35,impactAt=10.65,jetAt=12.63,axisAt=14.14,liftAt=17.02;
    const phases=[[0,'plane'],[1.9,'directions'],[tangentAt,'tangents'],[fallAt,'fall'],
      [impactAt,'burst'],[impactAt+.65,'collapse'],[jetAt,'jet'],
      [axisAt,'axis'],[liftAt,'lift'],[liftTime/1000,'orbit']];
    function paired(center,delta,color,width,opacity,head=6){
      if(opacity<=.001)return;
      for(const side of [-1,1]){
        const end=[center[0]+side*delta[0],center[1]+side*delta[1]];
        arrow(center,end,color,width,opacity,[],head);
      }
    }
    function directionField(chart,O,s,xScale,yScale,zoom){
      if(s<1.9||s>=impactAt+1)return;
      const age=s-1.9,appear=settle(age/.82),shrink=settle((s-impactAt-.08)/.84);
      const subdued=ease((s-tangentAt+.25)/.68);
      const opacity=ease(age/.5)*(1-shrink);
      const radius=(node?138:119)*appear*(1-.95*shrink);
      if(radius<3)return;
      // The plotting units of x and y differ. Normalise in the drawing
      // plane first, then apply exactly the same camera as for the curve.
      const vector=(theta,k=1)=>{
        const [x,y]=chart(k*radius*Math.cos(theta)/(xScale*zoom),k*radius*Math.sin(theta)/(yScale*zoom));
        return [x-O[0],y-O[1]];
      };
      const circle=[];
      for(let j=0;j<=128;j++){
        const v=vector(TAU*j/128,1.055);circle.push([O[0]+v[0],O[1]+v[1]]);
      }
      stroke(circle,'#98631f',1.1,opacity*(.59-.36*subdued));
      for(let j=0;j<24;j++){
        const theta=Math.PI*j/24,major=j%4===0;
        const level=(major?.68:.48)*opacity*(1-.55*subdued);
        paired(O,vector(theta),j===12?'#8b5c1d':'#29587c',major?1.55:1.15,level,major?7.2:5.7);
      }
      const upper=vector(Math.PI/2,1.10);
      label('∞',O[0]+upper[0]+3,O[1]+upper[1]-11,'#77440b',23,opacity*(1-subdued)*ease((age-.45)/.37),true);
      const sweep=ease((age-.56)/.43)*(1-ease((s-tangentAt+.24)/.36));
      const theta=Math.PI*.5*(ease((age-.76)/1.83)+ease((age-3.29)/1.82));
      const delta=vector(theta);
      paired(O,delta,paper,6,sweep*.9,10);
      paired(O,delta,green,3.05,sweep,10);
      for(const dir of [-1,1]){
        const x=O[0]+dir*delta[0],y=O[1]+dir*delta[1];
        wash(x,y,17,17,'#66c2a5',sweep*.60);
      }
    }
    // The finite chart y=tx. Move a pair of arrows for each sampled slope
    // onto its own height, leaving the vertical direction in the other chart.
    function directionLevels(chart,O,s){
      const show=ease((s-axisAt)/.38)*(1-ease((s-liftAt+.33)/.84));
      if(!show)return;
      const spread=settle((s-axisAt-.17)/1.18);
      const select=ease((s-axisAt-1.36)/.58);
      for(let j=-6;j<=6;j++){
        const slope=j/5,active=special.includes(slope);
        const weight=show*(1-(active?0:.85)*select);
        const q=chart(0,0,slope*spread),end=chart(1,slope,0);
        const dx=end[0]-O[0],dy=end[1]-O[1],r=mix(68,32,spread)/Math.max(1,Math.hypot(dx,dy));
        paired(q,[dx*r,dy*r],active?'#a5630e':green,active?2:1.3,weight*(active?.98:.70),5);
        dot(...q,active?gold:green,active?3.5:2.1,weight);
      }
    }
    function directionNotes(s){
      const line=(txt,start,end,col=ink)=>{
        const a=ease((s-start)/.32)*(1-ease((s-end+.32)/.32));
        if(a>.001)label(txt,W/2,361,col,18.5,a);
      };
      line('一对相反的箭头表示过 O 的同一个直线方向。',2,4.45);
      line('竖直方向记作 ∞，其余方向用斜率表示。',4.45,tangentAt,'#785023');
      line(node?'结点有两个切方向，斜率为 1 和 −1。':'尖点只有一个切方向，斜率为 0。',tangentAt,impactAt,'#865018');
      line('平面在 O 处爆破，每个方向都变成射影直线上的一个点。',impactAt,axisAt);
      line('直线 y = tx 对应 t 轴上的点，竖直方向在另一张坐标图中。',axisAt,liftAt-.44);
      line(node?'抬升后的曲线与 t 轴交于 t = ±1。':'抬升后的曲线与 t 轴交于 t = 0。',liftAt-.44,liftAt+2.14,green);
    }
    function tangents(chart,O,s){
      if(s<=tangentAt||s>=impactAt+.35)return;
      for(const m of special){
        const u=settle((s-tangentAt-(m===-1?.42:0))/.88);
        const opacity=ease(u*3)*(1-ease((s-impactAt+.12)/.47));
        if(!opacity)continue;
        const [x,y]=chart(1,m);
        const length=Math.hypot(x-O[0],y-O[1]);
        if(length<1)continue;
        const dx=(x-O[0])/length,dy=(y-O[1])/length;
        const along=v=>[O[0]+v*dx,O[1]+v*dy];
        const r=(node?105:123)*u,tip=along(r);
        const tone='#955506',shine='#ffdc87';
        ctx.save();ctx.translate(...O);ctx.rotate(Math.atan2(dy,dx));
        const metal=ctx.createLinearGradient(0,-3,0,3);
        for(const [k,col] of [[0,'#7e420a'],[.32,'#ffe6a0'],[.59,'#e9a83d'],[1,'#893d08']])metal.addColorStop(k,col);
        const shaft=[[-r,0],[r,0]];
        stroke(shaft,paper,7,.86*opacity);
        stroke(shaft,tone,4.9,opacity);
        stroke(shaft,metal,3.5,opacity);
        for(const k of [-1,1]){
          ctx.beginPath();ctx.moveTo(k*(r+4),0);ctx.lineTo(k*(r-11),-6.2);
          ctx.lineTo(k*(r-8),0);ctx.lineTo(k*(r-11),6.2);ctx.closePath();
          ctx.globalAlpha=opacity;ctx.lineWidth=3;ctx.strokeStyle=paper;ctx.stroke();
          ctx.lineWidth=1;ctx.strokeStyle=tone;ctx.fillStyle=metal;ctx.fill();ctx.stroke();
        }
        ctx.restore();
        for(const k of [-1,1])wash(...along(k*r),21,21,shine,.45*opacity);
        const a=opacity*ease((u-.60)/.4),side=m===-1?1:-1;
        label(m===1?'y = x':m===-1?'y = −x':'y = 0',tip[0]+(m===-1?55:12),tip[1]+(m===-1?5:m===0?-40:side*24),tone,19,a,true);
      }
    }
    // A tiny enamel illustration on a parabolic trajectory. The trail and
    // sparks use deterministic positions so replay and reverse are stable.
    function fallingOrb(O,s){
      if(s<fallAt||s>impactAt+.12)return;
      const u=clamp((s-fallAt)/(impactAt-fallAt)),a=ease(u/.16)*(1-ease((s-impactAt)/.12));
      const reach=Math.min(185,O[0]-31),arc=Math.min(116,O[1]-76);
      const pos=v=>[O[0]-reach*(1-v)-9*v,O[1]-arc*(1-v)*(1+1.9*v)*.88-19*v];
      const [x,y]=pos(u);
      for(let j=1;j<=32;j++){
        const q=u-.006*j;if(q<0)break;
        const [tx,ty]=pos(q),d=1-j/33;
        dot(tx,ty,'#b9791e',.4+1.3*d,d*a*.52);
      }
      wash(O[0],O[1],32-11*u,9,'#573912',.35*u*a);
      ctx.save();ctx.translate(x,y);ctx.rotate(-.72+1.45*u);
      const vanish=1-.96*ease((s-impactAt)/.12);ctx.scale(vanish,vanish);
      const r=14.5+2*u;
      ctx.globalAlpha=a;ctx.beginPath();ctx.moveTo(0,-r);ctx.bezierCurveTo(-2,-32,11,-18,11,-32);
      ctx.lineWidth=2.4;ctx.strokeStyle='#54351d';ctx.setLineDash([]);ctx.stroke();
      const spark=[11,-32];
      wash(...spark,18,18,'#ff9c0c',.85*a);
      for(let i=0;i<9;i++){
        const theta=TAU*i/9+u*1.5,d=7+3*Math.sin(12*u+i*2.2);
        stroke([spark,[11+d*Math.cos(theta),-32+d*Math.sin(theta)]],i%3?'#d88514':'#ffda61',1.5,a);
      }
      dot(...spark,'#fffbdc',3.3,a);
      const brass=ctx.createLinearGradient(-6,0,6,0);
      brass.addColorStop(0,'#784314');brass.addColorStop(.32,'#ffe6a3');brass.addColorStop(1,'#a7620c');
      ctx.fillStyle=brass;ctx.fillRect(-5,-r-4.5,10,7);
      const enamel=ctx.createRadialGradient(-5,-8,0,0,0,r);
      for(const [k,c] of [[0,'#e4f0e8'],[.15,'#879caf'],[.44,'#2e455d'],[.87,'#091529'],[1,'#384659']])enamel.addColorStop(k,c);
      dot(0,0,enamel,r,a);dot(0,0,'#112132',r,a,1);
      ctx.beginPath();ctx.arc(0,0,r-2,.15,1.59);ctx.strokeStyle='#efc375';ctx.lineWidth=1.1;ctx.stroke();
      ctx.restore();
    }
    function orbitRing(x,y,r,flat,rotation,width,color,a,from=0,span=TAU){
      if(a<=.001||r<.01)return;
      ctx.beginPath();ctx.ellipse(x,y,r,r*flat,rotation,from,from+span);
      ctx.strokeStyle=color;ctx.setLineDash([]);ctx.lineWidth=width;ctx.globalAlpha=clamp(a);ctx.stroke();
    }
    // This marker is always the original singular point, even at impact.
    // Its rim contracts, turns dark, and expands into the accretion disk.
    function singularity(O,s){
      const u=s-impactAt,[x,y]=O;
      const fade=1-ease((s-13.49)/.87);
      if(fade<=0)return;
      const compress=settle((u-.1)/.64);
      const dark=ease((u-.27)/.59);
      const expand=settle((u-.72)/.98);
      const r=mix(mix(5.9,2.95,compress),20.5,expand)*(.32+.68*fade);
      const heat=ease(u/.12)*(1-ease((u-.19)/.47));
      const a=ease((u-.55)/.63)*fade;
      if(heat>0)wash(x,y,24,24,'#ff9b12',heat);
      if(dark<1)jewel(O,rust,1-dark,r);
      if(heat>.001)dot(x,y,'#ffdc80',r*.77,.87*heat);
      if(dark>.001){
        const core=ctx.createRadialGradient(x-r*.1,y+r*.05,r*.25,x,y,r);
        core.addColorStop(0,'#02081a');core.addColorStop(.74,'#07162a');core.addColorStop(1,'#513b38');
        dot(x,y,'#f7a533',r+2.8,dark*.76*fade);
        dot(x,y,'#fff7c7',r+1.26,dark*fade);
        dot(x,y,core,r,dark*fade);
        orbitRing(x,y,r*1.07,1,-.35,2.2,'#fff1b9',a,3.14,2.8);
        orbitRing(x,y,r*1.12,1,-.35,1.3,'#ffb345',.82*a,2.95,2.7);
        orbitRing(x,y,r+1.5,1,0,1.1,'#ffd783',a);
        for(let j=0;j<7;j++){
          const theta=.1+.12*j;
          orbitRing(x,y,r*(1.77+j*.234),.20,-.09,j===2?1.83:.85,j%2?'#f8ad44':'#fff0b2',.91*a,theta,Math.PI-2*theta);
        }
      }
      const pin=ease((s-1.9)/.6);
      const field=ease((s-1.74)/.36)*(1-ease((s-impactAt-.15)/.64));
      const tag=(1-field)*(1-ease((s-jetAt-.17)/.68));
      if(tag>0){
        const dx=mix(node?18:-19,-55,pin),dy=mix(node?-41:-19,49,pin);
        const d=Math.max(1,Math.hypot(dx,dy)),tx=x+dx,ty=y+dy;
        const at=v=>[x+v*dx/d,y+v*dy/d];
        const leader=pin*tag;
        stroke([at(r+4.8),at(d-13)],paper,3,.67*leader);
        stroke([at(r+4.8),at(d-13)],ink,1.09,.80*leader);
        label('O',tx,ty,ink,21,tag,true);
      }
    }
    function outburst(O,above,below,s){
      const u=s-impactAt;
      if(u<0||s>=axisAt+.75)return;
      const [x,y]=O,fade=1-ease((u-3.17)/1.08),a=ease((u-.46)/.73)*fade;
      const flash=ease(u/.12)*(1-ease((u-.12)/.52));
      const open=settle((u-.72)/.98);
      const radius=(11+66*open)*Math.sqrt(fade);
      const ripple=1-Math.pow(1-clamp(u/1.28),2);
      const plane=Math.max(.18,Math.abs(Math.sin(view.pitch))*.61);
      wash(x,y,161,121,'#0c2242',.68*a);
      wash(x,y,98,83,'#061329',.92*a);
      // The two transient wave fronts lie on the original plane.
      for(const k of [0,1]){
        const r=148*ripple-k*16;
        if(r>0)orbitRing(x,y,r,plane,0,k?1:2,k?'#fff7cf':'#ce8621',.85*flash*(1-ripple*.66));
      }
      if(a>.001){
        // Annulus, light bending around the dark centre, and two polar jets.
        wash(x,y,radius*1.42,radius*.42,'#f7a241',a*.92);
        for(let j=0;j<21;j++){
          const q=j/20,theta=TAU*(j*.382-.69*u);
          orbitRing(x,y,radius*(.32+q*.78),plane*.67,-.09,
            .64+(1-q)*2.15,j%3===0?'#faf6cf':j%2?'#ffb544':'#e68135',a*(.95-.5*q),theta,2.18+q);
        }
        for(const sign of [-1,1]){
          const limit=sign<0?above:below,travel=clamp((s-jetAt)/1.13);
          const distance=Math.max(0,limit*(1-Math.pow(1-travel,2)));
          if(distance<1)continue;
          const power=a*ease(travel*4.3)*(1-ease((u-3.13)/.81));
          const z=y+sign*distance;
          const beam=ctx.createLinearGradient(x,y,x,z);
          for(const [k,c] of [[0,'#ffbd59'],[.24,'#fff3b6'],[.59,'#52edde'],[1,'#127f9a']])beam.addColorStop(k,c);
          wash(x,(z+y)/2,24,distance*.66,'#11a5a3',.53*power);
          for(let j=0;j<16;j++){
            const strand=[];
            for(let k=0;k<=27;k++){
              const q=k/27,v=q*distance/Math.max(1,limit);
              const r=(2.6+15*v*v)*(1+.36*Math.cos(j*1.73))*(1-.63*ease((q-.82)/.18));
              const phi=j*2.4+9*v-5.7*u;
              strand.push([x+Math.sin(phi)*r,y+sign*q*distance]);
            }
            stroke(strand,j%3===0?'#147d94':j%3===1?'#fafcd5':beam,.82,.62*power);
          }
          const spine=[[x,y],[x,z]];
          stroke(spine,'#097887',7,.49*power);
          stroke(spine,beam,4.2,.94*power);
          stroke(spine,'#fffce6',1.45,power);
          for(let j=1;j<=46;j++){
            const v=(u*.97+j*.618034)%1,phi=2.4*j+sign*u;
            const dx=(1+v*v*19)*Math.sin(phi);
            const yy=y+sign*distance*v;
            stroke([[x+dx,yy],[x+dx*.9,yy-sign*4*v]],j%3?'#007c89':'#fff7ba',1.23,power*Math.sin(v*Math.PI)*.87);
          }
        }
      }
      wash(x,y,58,58,'#ffcc6f',flash);
      wash(x,y,37,37,'#fffbde',flash);
      for(let j=0;j<38;j++){
        const angle=TAU*j*.381966,co=Math.cos(angle),si=Math.sin(angle);
        const r=(.47+.53*Math.cos(4.1*j)**2)*(1-Math.pow(1-clamp(u/1.04),2))*105;
        stroke([[x+.69*r*co,y+.69*r*si],[x+r*co,y+r*si]],j%3?'#f8b447':'#fffbde',1.22,flash*.9);
      }
    }
    // One orthographic camera for the base plane, the ruled projection
    // and the graph (p(a),a p(a),h a). At h=1 this is the strict transform.
    function draw(now) {
      const dt=view.stamp?clamp((now-view.stamp)/1000,0,.08):0;
      view.stamp=now;
      const s=state*liftTime/1000;
      const phase=phases.findLast(([at])=>s>=at)[1];
      if(root.dataset.stage!==phase)root.dataset.stage=phase;
      const tilt=settle(s/1.9),height=settle((s-liftAt)/2.68);
      const axis=ease((s-axisAt+1.05)/1.16), axisLabel=ease((s-axisAt)/.38);
      const close=settle(state-1),alpha=ease((close-.26)/.74);
      if(!still.matches&&!view.held&&now>view.rest&&state>=1)
        view.idle+=dt*ease((now-view.rest)/1150);
      const yaw=tilt*(view.yaw+.225*Math.sin(view.idle*.189));
      const overview=.28*ease((s-1.2)/.97)*(1-ease((s-tangentAt+.66)/1.01));
      const pitch=mix(Math.PI/2,view.pitch+overview+.065*Math.sin(view.idle*.31),tilt);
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
      const ui=ease((s-liftAt-2.08)/.60);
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
        const axisFade=letter==='y'?1-ease((s-1.9)/.56)*(1-ease((s-impactAt-.27)/.78)):1;
        if(!axisFade)continue;
        arrow(start,end,ink,1.13,(.54-.12*tilt)*axisFade);
        const dx=end[0]-O[0],dy=end[1]-O[1],dist=Math.max(1,Math.hypot(dx,dy));
        const adjacent=letter==='y'?tilt:0;
        const tx=end[0]+mix(dx*15/dist,dx>0?16:-16,adjacent);
        const ty=end[1]+mix(dy*15/dist,5,adjacent);
        if(dist<18||ty<tilt*42+8||ty>389-tilt*64||(alpha&&(tx<183||tx>430)))continue;
        // Fade the letter when rotation would place it over a moving curve.
        const gap=([x,y])=>Math.hypot(x-tx,y-ty);
        let clear=Math.min(gap(Q),gap(P))-10;
        for(let j=-64;j<=64&&clear>7;j++){
          const u=limit*j/64;
          clear=Math.min(clear,gap(base(u)),gap(curve(u)));
        }
        const visible=1-tilt*(1-ease((Math.abs(dx)-8)/17));
        label(letter,tx,ty,ink,20,.90*visible*ease((clear-7)/8)*axisFade,true);
      }
      const above=Math.max(0,Math.min(O[1]-58,1.93*cb*zScale*zoom));
      const below=Math.max(0,Math.min(320-O[1],1.93*cb*zScale*zoom));
      if(axis>.001){
        const top=[O[0],O[1]-above*axis];
        arrow([O[0],O[1]+below*axis],top,ink,1.05,.52*axis);
        if(!alpha||top[0]>194&&top[0]<420)label('t',top[0]-13,top[1],ink,19,.88*axisLabel,true);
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
      const lifted=ease(height*7);
      const focusTangent=ease((s-1.9)/.58)*(1-ease((s-impactAt+.1)/1.31));
      path(bezier(curve,-front,0),green,3.5,lifted);
      path(node?bezier(base,-limit,limit):cuspOutline(base),rust,3.28,1-.54*focusTangent);
      path(bezier(curve,0,front),green,3.5,lifted);
      directionField(chart,O,s,xScale,yScale,zoom);
      tangents(chart,O,s);
      fallingOrb(O,s);
      outburst(O,above,below,s);
      singularity(O,s);
      directionLevels(chart,O,s);
      const ticks=ease((s-axisAt-1.23)/.56)*(1-ease((s-liftAt-.87)/.61));
      if(ticks>.001)for(const slope of special){
        const [x,y]=chart(0,0,slope);
        stroke([[x-5,y],[x+5,y]],gold,1.9,ticks);
        jewel([x,y],gold,ticks,3.5);
        label(slope===1?'t = 1':slope===-1?'t = −1':'t = 0',x-67,y+(node?0:-16),'#8b4c11',18,ticks,true);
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
      if(!special.includes(t))jewel(O,rust,.60*lifted,3);
      const apart=ease(Math.abs(Q[1]-P[1])/15);
      if(!pair)jewel(Q,green,lifted,mix(9,6.3,apart));
      jewel(P,rust,ease((s-liftAt+.42)/.53),mix(5.8,3.5,lifted*(1-apart)));
      ctx.restore();
      directionNotes(s);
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
        state=axisEnd?(p<axisEnd?mix(initial,1,p/axisEnd):1+(p-axisEnd)/(1-axisEnd)):mix(initial,mode,p);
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
      // Replay runs the full sequence, including when requested on the
      // ideals page. Normal forward/back navigation can still skip a scene.
      duration=Math.max(650,Math.abs(mode-initial)*(mode===0?2360:initial>=1?1580:mode===2?2690:liftTime));
      if(mode===2&&initial<1){
        const first=(1-initial)*(restart?liftTime:2150);
        duration=first+1580;
        axisEnd=first/duration;
      }else axisEnd=0;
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

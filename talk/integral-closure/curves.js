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
  const tex = String.raw, W=620, H=398;
  const number = v => (Math.abs(v)<.005?0:v).toFixed(2).replace('-', '−');
  const hue = v => v<0 ? rust : v>0 ? green : gold;
  const current = new WeakMap();
  // Durations in milliseconds. The spatial views get time for the viewpoint
  // change, the separation of the two points, and the return projection.
  const revealTime=1420;
  const duration={cuspNormal:1690,values:1640,nodeNormal:2110,compare:1960};

  window.mountCurves = function mountCurves(host,kind,step=0) {
    current.get(host)?.destroy();
    const cusp=kind==='cuspNormal', values=kind==='values', both=kind==='compare';
    const limit=values ? 1 : both ? 1.1 : 1.3;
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
    canvas.setAttribute('aria-label',cusp?'补入缺少的一次幂，再按奇偶次幂分解。':
      values?'比较多项式在参数负一和一处的取值。':
      both?'尖点的原点对应一个参数，结点的原点对应两个参数。':'在平面结点曲线上添加第三个坐标 t，分开原点的两个原像。');
    frame.appendChild(canvas);
    host.appendChild(root);

    // KaTeX is typeset once. During a transition only the opacity and position vary.
    const types=[];
    function formula(stage,x,y,source,size=21,color=ink) {
      const el=document.createElement('div');
      el.style.cssText='position:absolute;white-space:nowrap;pointer-events:none;line-height:1.2;'+
        'left:'+x+'px;top:'+y+'px;color:'+color+';font-size:'+size+'px;';
      el.innerHTML=window.katex.renderToString(source,{throwOnError:true,output:'htmlAndMathml'});
      frame.appendChild(el);
      types.push({stage,el,size});
    }
    if(cusp){
      formula(0,310,35,tex`R=\mathbb R[t^2,t^3]`);
      formula(0,310,298,tex`t=\dfrac yx=\dfrac{t^3}{t^2}\in Q(R)`,22,rust);
      formula(1,310,35,tex`x=t^2,\qquad t^{2j}=x^j,\quad t^{2j+1}=tx^j`);
      formula(1,62,130,tex`\mathbb R[x]`,18,green);
      formula(1,62,230,tex`t\mathbb R[x]`,18,rust);
      formula(1,310,320,tex`\mathbb R[t]=\mathbb R[x]+t\mathbb R[x]`,21);
      formula(2,310,35,tex`R\subset R[t]\subset Q(R)`);
      formula(2,310,300,tex`\overline R=\mathbb R[t]=R+Rt`,24,green);
    } else if(values){
      formula(0,162,26,tex`x(t)=t^2-1`,20,green);
      formula(0,455,26,tex`y(t)=t(t^2-1)`,20,rust);
      formula(1,310,26,tex`F(t)=c+\tfrac12\big(x(t)+y(t)\big)`,20,green);
      formula(2,207,26,tex`F(-1)=F(1)=c`,19,green);
      formula(2,482,26,tex`G(t)=t\notin R`,19,rust);
    } else if(both){
      formula(0,157,52,tex`F'(0)=0`,17);
      formula(0,462,52,tex`F(-1)=F(1)`,17,text);
      formula(1,157,52,tex`F'(0)=0`,17);
      formula(1,462,52,tex`F(-1)=F(1)`,17);
      formula(2,157,52,tex`\nu^{-1}(O)=\{0\}`,17,green);
      formula(2,462,52,tex`\nu^{-1}(O)=\{-1,1\}`,17,green);
    } else {
      formula(0,310,29,tex`t=\dfrac yx,\qquad t^2=x+1`,19);
      formula(1,310,28,tex`B=R+Rt=\mathbb R[t]`,22,green);
      formula(2,310,28,tex`(x,y,t)\ \longmapsto\ (x,y)`,21);
    }

    let mode=clamp(Math.round(step)||0,0,2), state=mode, start=0, initial=mode;
    const sample=phase=>values ? .6 : both ? [0,-1,1][phase] : [.74,1,-1][phase];
    let t=sample(mode);
    let old=t, target=t, moving=false, raf=0, disposed=false, born=performance.now();
    let density=1, focus=false, compact=false, reveal=still.matches?1:0;
    let lastState=-1;
    const slider=document.createElement('input'), lo=90, hi=400;
    if(!cusp) {
      slider.type='range';slider.min=-limit;slider.max=limit;slider.step='.01';
      slider.setAttribute('aria-label',values?'常数 c':'参数 t');
      slider.style.cssText='position:absolute;left:79px;top:344px;width:332px;height:51px;opacity:0;margin:0;touch-action:none;cursor:ew-resize;';
      frame.appendChild(slider);
    }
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
    function label(val,x,y,col=ink,size=18,a=1,italic=false,align='center') {
      if(a<=.001)return;
      ctx.fillStyle=col;ctx.globalAlpha=clamp(a);
      ctx.font=(italic?'italic ':'')+(compact?Math.max(21,size):size)+'px '+serif;
      ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(val,x,y);
    }
    function arrow(p,q,col=ink,width=1.1,a=.65,dashes=[],head=7){
      stroke([p,q],col,width,a,dashes);
      const u=Math.atan2(q[1]-p[1],q[0]-p[0]);
      const arm=v=>[q[0]-head*Math.cos(v),q[1]-head*Math.sin(v)];
      stroke([arm(u-.44),q,arm(u+.44)],col,width,a);
    }
    // All coordinates on these slides are polynomials of degree at most 3.
    // Invert the cubic Bernstein interpolation at 0, 1/3, 2/3 and 1.
    function bezier(f,from,to,join=false){
      const p=f(from),a=f(mix(from,to,1/3)),b=f(mix(from,to,2/3)),q=f(to);
      const A=[0,0],B=[0,0];
      for(let j=0;j<2;j++){
        const u=27*a[j]-8*p[j]-q[j],v=27*b[j]-p[j]-8*q[j];
        A[j]=(2*u-v)/18;B[j]=(2*v-u)/18;
      }
      if(join)ctx.lineTo(...p);else ctx.moveTo(...p);
      ctx.bezierCurveTo(...A,...B,...q);
    }
    function path(f,from,to,col,width=2.7,alpha=1,dashes=[]){
      if(alpha<=.001)return;
      ctx.beginPath();bezier(f,from,to);
      ctx.setLineDash(dashes);ctx.strokeStyle=col;
      if(!dashes.length && width>=2){
        ctx.lineWidth=width+4;ctx.globalAlpha=alpha*.075;ctx.stroke();
      }
      ctx.lineWidth=width;ctx.globalAlpha=alpha;ctx.stroke();
      if(!dashes.length&&width>=2){
        ctx.save();ctx.translate(-.5,-.4);ctx.beginPath();bezier(f,from,to);
        ctx.strokeStyle=paper;ctx.lineWidth=.61;ctx.globalAlpha=alpha*.34;ctx.stroke();ctx.restore();
      }
    }
    function ribbon(f,g,from,to,col,alpha=1){
      if(alpha<.001)return;
      ctx.beginPath();bezier(f,from,to);bezier(g,to,from,true);ctx.closePath();
      const a=f(to),b=g(to);
      const grad=ctx.createLinearGradient(...a,...b);
      grad.addColorStop(0,col+'36');grad.addColorStop(1,col+'06');
      ctx.fillStyle=grad;ctx.globalAlpha=alpha;ctx.fill();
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
      slider.value=t;
      const x=u=>mix(lo,hi,(u/limit+1)/2), y=368;
      const c=values?green:hue(t);
      rule(339,a);
      label('拖动',42,y,text,18,a);
      stroke([[lo,y],[x(0),y]],values?green:rust,2.7,.5*a);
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
    function powers(s) {
      const split=ease(s), join=ease(s-1), spread=split-join;
      const x=j=>132+j*60, y=j=>mix(176,j%2?230:130,spread);
      const powers=['1','t','t²','t³','t⁴','t⁵','t⁶','t⁷'];
      wash(311,178,294,144,gold,.09);
      for(let i=0;i<8;i++){
        const u=x(i), col=i===1?gold:i%2?rust:green;
        const a=ease((s-.1-i*.029)/.48)-ease((s-1.12-i*.024)/.58);
        stroke([[u,176],[u,mix(176,y(i),a)]],col,1.3,.6*a,[1.6,4]);
        dot(u,176,col,3,.37*spread);
      }
      const guide=(j,op)=>{
        const v=y(j);
        arrow([107,v],[593,v],ink,1.15,op*.54);
        for(let i=0;i<8;i++)stroke([[x(i),v-5],[x(i),v+5]],ink,.95,.48*op);
      };
      guide(0,1-join);
      guide(1,split);
      label('R',64,176,ink,29,1-split,true);
      label('B',64,176,ink,29,join,true);
      for(let i=0;i<8;i++){
        const k=ease((s-.03*i)/.75)-ease((s-1.01-.026*i)/.77);
        const col=i===1?gold:i%2?rust:green, v=mix(176,i%2?230:130,k);
        const a=(i===1?split:1)*ease(reveal*2.1-i*.13);
        if(i===1){
          dot(x(i),176,paper,10,1-split);
          dot(x(i),176,rust,8,1-split,1.45);
          dot(x(i),176,rust,13,.29*(1-split),1);
          label('缺项',x(i),211,rust,17,1-ease(s*3));
        }
        jewel([x(i),v],col,a,i===1?6.6:4.5);
        const drop=i%2?ease(k):0;
        if(drop<1)label(powers[i],x(i),v-31,col,26,a*(1-ease(2*drop)),i!==0);
        if(drop>0)label(powers[i],x(i),v+30,col,26,a*ease(2*drop-1),i!==0);
      }
      const a=1-ease(s*2.9);
      ctx.beginPath();
      ctx.moveTo(x(3),125);
      ctx.bezierCurveTo(x(3),84,x(1),65,x(1),150);
      ctx.strokeStyle=gold;ctx.lineWidth=1.6;ctx.globalAlpha=a;ctx.setLineDash([]);ctx.stroke();
      arrow([x(1),149],[x(1),157],gold,1.6,a);
      label('÷ t²',245,72,rust,21,a,true);
      label('多项式环整闭',310,243,text,19,join);
      stroke([[x(1),192],[x(1),229],[225,229]],gold,1.4,join);
      label('添入 t',194,249,rust,17,join);
    }
    function evaluate(s) {
      const blend=ease(s), contrast=ease(s-1), c=t;
      const p=(u,v)=>[310+173*u,189-58*v];
      const x=u=>u*u-1, y=u=>u*x(u), f=u=>c+(x(u)+y(u))/2;
      const max=1.41;
      wash(310,189,259,145,green,.052);
      for(let j=-14;j<=14;j++){
        const len=j%5===0?4:2;
        const X=p(j/10,0)[0];
        stroke([[X,189-len],[X,189+len]],ink,.85,.34);
      }
      for(const u of [-2,-1,1,2])stroke([p(-1.43,u),p(1.43,u)],ink,.85,.17,[2,5]);
      for(const u of [-1,1]){
        stroke([p(u,-2.1),p(u,2.16)],ink,1.1,.38,[3,5]);
        label(u<0?'−1':'1',p(u,0)[0],324,ink,17);
      }
      arrow(p(-1.48,0),p(1.48,0));
      arrow(p(0,-2.09),p(0,2.25));
      label('t',583,188,ink,20,1,true);
      const G=u=>p(u,mix(x(u),f(u),blend)), K=u=>p(u,mix(y(u),f(u),blend));
      const end=1+(max-1)*reveal;
      const v=c*blend;
      for(const side of [-1,1]){
        ribbon(G, K, 0, side, side<0?green:rust, (1-blend)*.85);
        const height=side*contrast;
        stroke([p(side,v),p(side,height)],rust,5.4,.16*contrast);
      }
      path(G,-end,end,green,3.15);
      path(K,-end,end,rust,2.95,1-blend);
      stroke([p(-1,v),p(1,v)],green,6,blend*.10);
      stroke([p(-1.41,v),p(1.41,v)],green,1.55,blend*.74,[4,4]);
      label('c',44,p(0,v)[1],green,20,blend,true);
      path(u=>p(u,u),-max,max,rust,2.1,contrast,[6,4]);
      label('G',569,102,rust,19,contrast,true);
      for(const u of [-1,1]){
        const [a,b]=p(u,v);
        jewel([a,b],blend>.1?green:gold);
        const h=p(u,u);
        dot(...h,rust,9.1,contrast,2);
        label(u<0?'−1':'1',h[0]-u*19,h[1]-u*15,rust,17,contrast);
      }
      label('偶函数',160,364,green,20,1-blend);
      label('奇函数',457,364,rust,20,1-blend);
      control(blend,'c = '+number(c));
    }
    function lifted(s) {
      const view=ease(s/.89), lift=ease((s-.115)/.885), project=ease(s-1);
      // Linear projection of the graph (x,y,t). The old plane is z=0.
      const chart=(x,y,z)=>[309+(152-12*view)*x+(18+29*view-10*project)*y,
        194-8*view*x-(101-47*view)*y-50*z];
      const curve=(v,h=lift)=>chart(v*v-1,v*(v*v-1),h*v);
      const O=chart(0,0,0);
      const ext=1.2+.23*view;
      wash(309,195,233,145,gold,.115);
      for(let j=-6;j<=6;j++){
        const m=j*.20, a=j%2 ? .08 : .16;
        stroke([chart(m,-ext,0),chart(m,ext,0)],ink,.8,a);
        stroke([chart(-1.3,m,0),chart(1.3,m,0)],ink,.8,a);
      }
      arrow(chart(-1.52,0,0),chart(1.53,0,0),ink,1.15,.55);
      const reach=124/(101-47*view);
      arrow(chart(0,-reach,0),chart(0,reach,0),ink,1.15,.55);
      label('x',chart(1.53,0,0)[0]+15,194-12*view,ink,19,1,true);
      label('y',chart(0,reach,0)[0]+12,60,ink,19,1,true);
      arrow(chart(0,0,-2.4),chart(0,0,2.4),ink,1.12,lift*.61);
      label('t',297,78,ink,20,lift,true);
      for(const sign of [-1,1]){
        const color=hue(sign);
        ribbon(v=>curve(v),v=>curve(v,0),0,sign*limit,color,lift);
        path(v=>curve(v,0),0,sign*limit,color,2.25,lift*(.23+.46*project));
        for(let j=1;j<=35;j++){
          const u=limit*j/35;
          stroke([curve(sign*u),curve(sign*u,0)],color,j%5 ? .55 : 1,lift*(j%5 ? .14 : .39));
        }
        path(v=>curve(v),0,sign*limit,color,3.25);
      }
      const selected=curve(t), floor=curve(t,0);
      if(Math.abs(t)>.01 && lift>.02){
        arrow(selected,floor,gold,1.9,lift,[4,3],6);
        dot(...floor,gold,4.8,lift);
      }
      for(const u of [-1,1]){
        const p=curve(u);
        if(project>.03){
          const shift=u*11;
          arrow([p[0]+shift,p[1]+u*8],[O[0]+shift,O[1]-u*7],hue(u),1.55,project,[3,3],6);
        }
        jewel(p,hue(u),lift);
        const mark=ease((lift-.58)/.42);
        if(u<0)stroke([[p[0]-77,p[1]+30],[p[0]-11,p[1]+4]],rust,1,.6*mark,[2,4]);
        label(u<0?'t = −1':'t = 1',p[0]-(u<0?113:42),p[1]-u*30,hue(u),18,mark);
      }
      jewel(O,gold);
      stroke([[O[0]+11,O[1]+2],[O[0]+33,O[1]+8]],ink,1,.55,[2,3]);
      label('O',O[0]+46,O[1]+10,ink,18,1,true);
      jewel(selected,hue(t),1,5.9);
      control(1,'t = '+number(t));
    }
    function compare(s) {
      const b=ease(s), closure=ease(s-1);
      stroke([[310,14],[310,320]],gold,1,.36);
      function connect(p,q,col,a,extend=1){
        const d=(p[1]-q[1])*.46;
        ctx.beginPath();ctx.moveTo(...p);ctx.bezierCurveTo(p[0],p[1]-d,q[0],q[1]+d,...q);
        ctx.strokeStyle=col;ctx.globalAlpha=a;ctx.lineWidth=1.45;ctx.setLineDash([2.15,4]);ctx.stroke();
        if(extend>.4){
          const x=(p[0]+q[0])/2,y=(p[1]+q[1])/2;
          const theta=Math.atan2(q[1]-p[1]+d,q[0]-p[0]);
          ctx.setLineDash([]);ctx.save();ctx.translate(x,y);ctx.rotate(theta);
          ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(-4,3.6);ctx.lineTo(-2,0);ctx.lineTo(-4,-3.6);
          ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.restore();
        }
      }
      for(const node of [false,true]){
        const a=node ? .58+.42*b : 1-.15*(b-closure);
        const mid=node?462:157, origin=node?456:107, y=171, k=node?72:74;
        const pt=u=>{const x=u*u-(+node);return [origin+x*k,y-x*u*k];};
        const rail=u=>[mid+88*u,286];
        const points=node?[-1,1]:[0];
        wash(mid,163,136,126,gold,.10*a);
        label(node?'结点':'尖点',mid,18,ink,22,a);
        arrow([mid-118,y],[mid+119,y],ink,1,a*.38);
        arrow([origin,247],[origin,86],ink,1,a*.38);
        for(let j=-4;j<=4;j++){
          const x=origin+j*k/4;
          if(x<mid+116&&x>mid-116)stroke([[x,y-3],[x,y+3]],ink,1,.28*a);
        }
        if(node){
          ctx.beginPath();bezier(pt,-1,1);ctx.closePath();ctx.fillStyle=green;ctx.globalAlpha=.062*a;ctx.fill();
        }
        for(const u of [-1,1]){
          path(pt,0,u*(node?1.36:1.105),hue(u),3,a);
          if(node||u===1)stroke([[origin-47,y+(node?47*u:0)],[origin+48,y-(node?48*u:0)]],
            node?hue(u):gold,1.5,.77*closure,[5,4]);
        }
        label('O',origin+(node?-34:-16),y-(node?11:14),ink,17,a,true);
        arrow([mid-119,286],[mid+118,286],ink,1.1,a*.66);
        label('t',mid+129,286,ink,17,a,true);
        for(const u of points){
          const p=rail(u), col=hue(u);
          const dist=node?Math.abs(t-u):Math.abs(t);
          const active=1-ease(dist/.27);
          connect(p,[origin,y],col,a*(.65+.35*active));
          jewel(p,col,a,4.6);
          label(u<0?'−1':String(u),p[0],312,col,19,a);
        }
        jewel([origin,y],gold,a,4.7);
        const p=rail(t), q=pt(t);
        const far=ease(Math.min(...points.map(v=>Math.abs(t-v)))/.27);
        connect(p,q,hue(t),a*.68*far,0);
        dot(...p,hue(t),11,a*.83,1.35);
        dot(...p,hue(t),4.5,a);
        jewel(q,hue(t),a,5);
      }
      control(1,'t = '+number(t));
    }
    const draw=cusp?powers:values?evaluate:both?compare:lifted;
    function paint(now=performance.now()){
      reveal=still.matches?1:ease((now-born)/revealTime);
      ctx.setTransform(density,0,0,density,0,0);
      ctx.clearRect(0,0,W,H);
      ctx.lineCap='round';ctx.lineJoin='round';
      if(state!==lastState)for(const {el,stage} of types){
        const dist=stage-state;
        el.style.opacity=String(ease(1-2*Math.abs(dist)));
        el.style.transform='translate(-50%,-50%) translateY('+(dist*7)+'px)';
      }
      lastState=state;
      draw(state);
    }
    function animate(now){
      raf=0;
      if(disposed)return;
      const p=still.matches?1:clamp((now-start)/duration[kind]);
      if(moving){
        state=mix(initial,mode,settle(p));
        if(!values&&!cusp)t=mix(old,target,settle(p));
        if(p>=1){moving=false;state=mode;t=target;}
      }
      paint(now);
      if(moving || (!still.matches&&(cusp||values)&&reveal<1))raf=requestAnimationFrame(animate);
    }
    function refresh(){
      const k=Math.min(root.clientWidth/W,root.clientHeight/H);
      if(!k)return;
      compact=k<.76;
      for(const {el,size} of types)el.style.fontSize=(compact?Math.max(19,size):size)+'px';
      frame.style.transform='translate('+((root.clientWidth-k*W)/2)+'px,'+((root.clientHeight-k*H)/2)+'px) scale('+k+')';
      density=Math.min(4,Math.max(2,devicePixelRatio*k));
      if(canvas.width!==Math.ceil(W*density))canvas.width=Math.ceil(W*density);
      if(canvas.height!==Math.ceil(H*density))canvas.height=Math.ceil(H*density);
      paint();
    }
    const size=new ResizeObserver(refresh);
    size.observe(root);
    function change(v){
      if(raf){cancelAnimationFrame(raf);raf=0;}
      state=mode;moving=false;reveal=1;born=-Infinity;
      const next=clamp(Math.round(v*100)/100,-limit,limit);
      if(next===t && lastState===state)return;
      t=next;
      paint();
    }
    if(!cusp){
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
      // The two little parameter axes and the horizontal c-line are handles too.
      if(values||both){
        let hand=null;
        const coord=e=>{
          const r=canvas.getBoundingClientRect();
          return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];
        };
        const hit=([x,y])=>both ? Math.abs(y-286)<21 && Math.abs(x-(x<310?157:462))<123 :
          mode>0&&Math.abs(y-189+58*t)<21;
        const pull=ev=>{
          if(!hand||ev.pointerId!==hand.id)return;
          const [x,y]=coord(ev);
          const v=values?(189-y)/58:(x-hand.origin)/88;
          change(Math.abs(v-Math.round(v))<.035?Math.round(v):v);
        };
        on(canvas,'pointerdown',e=>{
          const pos=coord(e);
          if(hand||e.button!==0||!hit(pos))return;
          e.preventDefault();canvas.setPointerCapture(e.pointerId);
          hand={id:e.pointerId,origin:pos[0]<310?157:462};pull(e);
        });
        on(canvas,'pointermove',e=>{
          canvas.style.cursor=hand||hit(coord(e))?(values?'ns-resize':'ew-resize'):'';
          pull(e);
        });
        on(canvas,'lostpointercapture',()=>{hand=null;});
        canvas.style.touchAction=both?'pan-y':'pan-x';
      }
    }
    on(still,'change',()=>{if(still.matches){cancelAnimationFrame(raf);animate(performance.now());}});
    refresh();
    if(!still.matches)raf=requestAnimationFrame(animate);
    const controller={
      update(next){
        next=clamp(Math.round(next)||0,0,2);
        if(disposed||next===mode)return;
        mode=next;initial=state;old=t;
        target=values||cusp?t:sample(mode);
        start=performance.now();moving=true;
        cancelAnimationFrame(raf);animate(start);
      },
      destroy(){
        if(disposed)return;
        disposed=true;
        cancelAnimationFrame(raf);size.disconnect();stop.abort();root.remove();current.delete(host);
      }
    };
    current.set(host,controller);
    return controller;
  };
})();

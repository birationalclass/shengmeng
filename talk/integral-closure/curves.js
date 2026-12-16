/* Coordinate rings and their normalisations. All plot coordinates are real. */
(() => {
  'use strict';
  const ink = '#102a47', green = '#21665c', rust = '#a4502b', gold = '#ad833a';
  const paper = '#fbf8f1', text = '#4f6373';
  const serif = 'Georgia,"Cambria Math","Times New Roman","Songti SC",SimSun,serif';
  const clamp = (n, a=0, b=1) => Math.min(b,Math.max(a,n));
  const ease = n => (n=clamp(n), n*n*(3-2*n));
  const mix = (a,b,u) => a+(b-a)*u;
  const tex = String.raw, W=620, H=398;
  const number = v => (Math.abs(v)<.005?0:v).toFixed(2).replace('-', '−');
  const hue = v => v<0 ? rust : v>0 ? green : gold;
  const current = new WeakMap();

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
      types.push({stage,el});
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
    let density=1, focus=false;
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
      dot(...p,paper,r+2,a);dot(...p,col,r,a);dot(...p,col,r+3.1,a*.82,1.2);
    }
    function label(val,x,y,col=ink,size=18,a=1,italic=false,align='center') {
      if(a<=.001)return;
      ctx.fillStyle=col;ctx.globalAlpha=clamp(a);
      ctx.font=(italic?'italic ':'')+size+'px '+serif;
      ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(val,x,y);
    }
    function arrow(p,q,col=ink,width=1.1,a=.65,dashes=[],head=7){
      stroke([p,q],col,width,a,dashes);
      const u=Math.atan2(q[1]-p[1],q[0]-p[0]);
      const arm=v=>[q[0]-head*Math.cos(v),q[1]-head*Math.sin(v)];
      stroke([arm(u-.44),q,arm(u+.44)],col,width,a);
    }
    function path(f,from,to,col,width=2.7,alpha=1,dashes=[]){
      if(alpha<=.001)return;
      const pts=[];
      for(let j=0;j<=192;j++)pts.push(f(mix(from,to,j/192)));
      stroke(pts,col,width,alpha,dashes);
    }
    function rule(y,alpha=1){stroke([[16,y],[604,y]],gold,1,.44*alpha);}
    function control(a,caption){
      slider.style.display=a>.8?'block':'none';
      if(a<=.001)return;
      slider.value=t;
      const x=u=>mix(lo,hi,(u/limit+1)/2), y=368;
      const c=values?green:hue(t);
      rule(339,a);
      label('拖动',42,y,text,17,a);
      stroke([[lo,y],[x(0),y]],values?green:rust,3,.64*a);
      stroke([[x(0),y],[hi,y]],green,3,.64*a);
      for(const u of [-1,0,1])stroke([[x(u),y-6],[x(u),y+6]],ink,1,.56*a);
      dot(x(t),y,paper,8,a);dot(x(t),y,c,6.1,a);
      if(focus)dot(x(t),y,gold,11,a,1);
      label(caption,507,y,c,18,a);
    }
    function powers(s) {
      const split=ease(s), join=ease(s-1), spread=split-join;
      const x=j=>132+j*60, y=j=>mix(176,j%2?230:130,spread);
      const powers=['1','t','t²','t³','t⁴','t⁵','t⁶','t⁷'];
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
        const col=i===1?gold:i%2?rust:green, v=y(i);
        const a=i===1?split:1;
        if(i===1){
          dot(x(i),176,paper,10,1-split);
          dot(x(i),176,rust,8,1-split,1.45);
          label('缺项',x(i),211,rust,17,1-split);
        }
        dot(x(i),v,col,i===1?6.6:4.8,a);
        label(powers[i],x(i),v-31,col,25,a,i!==0);
      }
      const a=1-split;
      stroke([[x(2),128],[x(2),105],[x(3),105],[x(3),128]],gold,1.55,a);
      arrow([x(2.5),105],[x(1),105],gold,1.45,a);
      arrow([x(1),105],[x(1),155],gold,1.45,a,[2,4]);
      label('相除',x(1.88),84,rust,16,a);
      label('多项式环整闭',310,243,text,19,join);
      label('添入一次项',310,353,rust,18,join);
    }
    function evaluate(s) {
      const blend=ease(s), contrast=ease(s-1), c=t;
      const p=(u,v)=>[310+173*u,189-58*v];
      const x=u=>u*u-1, y=u=>u*x(u), f=u=>c+(x(u)+y(u))/2;
      const max=1.41;
      for(const u of [-2,-1,1,2])stroke([p(-1.43,u),p(1.43,u)],ink,.85,.17,[2,5]);
      for(const u of [-1,1]){
        stroke([p(u,-2.1),p(u,2.16)],ink,1.1,.38,[3,5]);
        label(u<0?'−1':'1',p(u,0)[0],324,ink,17);
      }
      arrow(p(-1.48,0),p(1.48,0));
      arrow(p(0,-2.09),p(0,2.25));
      label('t',583,188,ink,20,1,true);
      path(u=>p(u,mix(x(u),f(u),blend)),-max,max,green,2.9);
      path(u=>p(u,mix(y(u),f(u),blend)),-max,max,rust,2.7,1-blend);
      const v=c*blend;
      stroke([p(-1.41,v),p(1.41,v)],green,1.55,blend*.74,[4,4]);
      label('c',44,p(0,v)[1],green,20,blend,true);
      path(u=>p(u,u),-max,max,rust,2.1,contrast,[6,4]);
      label('G',569,102,rust,19,contrast,true);
      for(const u of [-1,1]){
        const [a,b]=p(u,v);
        jewel([a,b],blend>.1?green:gold);
        const h=p(u,u);
        dot(...h,rust,7.4,contrast,2.2);
        label(u<0?'−1':'1',h[0]-u*19,h[1]-u*15,rust,17,contrast);
      }
      label('偶函数',160,364,green,20,1-blend);
      label('奇函数',457,364,rust,20,1-blend);
      control(blend,'c = '+number(c));
    }
    function lifted(s) {
      const lift=ease(s), project=ease(s-1);
      // Linear projection of the graph (x,y,t). The old plane is z=0.
      const chart=(x,y,z)=>[312+136*x+37*y,194-8*x-57*y-50*z];
      const curve=(v,h=lift)=>chart(v*v-1,v*(v*v-1),h*v);
      const O=chart(0,0,0);
      for(let j=-3;j<=3;j++){
        const m=j*.4;
        stroke([chart(m,-1.45,0),chart(m,1.45,0)],ink,.7,.12);
        stroke([chart(-1.3,m,0),chart(1.3,m,0)],ink,.7,.12);
      }
      arrow(chart(-1.52,0,0),chart(1.53,0,0),ink,1.15,.55);
      arrow(chart(0,-1.98,0),chart(0,2.1,0),ink,1.15,.55);
      label('x',534,182,ink,18,1,true);label('y',395,60,ink,18,1,true);
      arrow(chart(0,0,-2.4),chart(0,0,2.4),ink,1.12,lift*.61);
      label('t',297,78,ink,20,lift,true);
      for(const sign of [-1,1]){
        const color=hue(sign);
        path(v=>curve(v,0),0,sign*limit,color,2.25,lift*(.23+.46*project));
        for(const u of [.35,.58,.8,1,1.16]){
          stroke([curve(sign*u),curve(sign*u,0)],color,1,lift*.32,[2,4]);
        }
        path(v=>curve(v),0,sign*limit,color,2.95);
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
      for(const node of [false,true]){
        const a=node ? .48+.52*b : 1-.15*(b-closure);
        const mid=node?462:157, origin=node?456:107, y=171, k=node?72:74;
        const pt=u=>{const x=u*u-(+node);return [origin+x*k,y-x*u*k];};
        const rail=u=>[mid+88*u,286];
        const points=node?[-1,1]:[0];
        label(node?'结点':'尖点',mid,18,ink,21,a);
        arrow([mid-118,y],[mid+119,y],ink,1,a*.38);
        arrow([origin,247],[origin,86],ink,1,a*.38);
        for(const u of [-1,1])path(pt,0,u*(node?1.36:1.105),hue(u),2.6,a);
        label('O',origin+(node?-36:-16),y-(node?11:14),ink,17,a,true);
        arrow([mid-119,286],[mid+118,286],ink,1.1,a*.66);
        label('t',mid+129,286,ink,17,a,true);
        for(const u of points){
          const p=rail(u), col=hue(u);
          const dist=node?Math.abs(t-u):Math.abs(t);
          const active=1-ease(dist/.27);
          stroke([p,[origin,y]],col,1.35,a*(.5+.45*active),[2,4]);
          jewel(p,col,a,4);
          label(u<0?'−1':String(u),p[0],310,col,17,a);
        }
        jewel([origin,y],gold,a,4);
        const p=rail(t), q=pt(t);
        stroke([p,q],hue(t),1.15,a*.56,[5,4]);
        dot(...p,hue(t),10,a*.83,1.5);
        dot(...p,hue(t),4.5,a);
        jewel(q,hue(t),a,5);
      }
      control(1,'t = '+number(t));
    }
    const draw=cusp?powers:values?evaluate:both?compare:lifted;
    function paint(now=performance.now()){
      const u=still.matches?1:ease((now-born)/670);
      ctx.setTransform(density,0,0,density,0,0);
      ctx.clearRect(0,0,W,H);
      ctx.lineCap='round';ctx.lineJoin='round';
      for(const {el,stage} of types){
        const dist=stage-state;
        el.style.opacity=String(ease(1-2*Math.abs(dist)));
        el.style.transform='translate(-50%,-50%) translateY('+(dist*7)+'px)';
      }
      frame.style.opacity=String(.35+.65*u);
      draw(state);
    }
    function animate(now){
      raf=0;
      if(disposed)return;
      const p=still.matches?1:clamp((now-start)/880);
      if(moving){
        state=mix(initial,mode,ease(p));
        if(!values&&!cusp)t=mix(old,target,ease(p));
        if(p>=1){moving=false;state=mode;t=target;}
      }
      paint(now);
      if(moving || (!still.matches&&now-born<680))raf=requestAnimationFrame(animate);
    }
    function refresh(){
      const k=Math.min(root.clientWidth/W,root.clientHeight/H);
      if(!k)return;
      frame.style.transform='translate('+((root.clientWidth-k*W)/2)+'px,'+((root.clientHeight-k*H)/2)+'px) scale('+k+')';
      density=Math.min(4,Math.max(2,devicePixelRatio*k));
      canvas.width=Math.ceil(W*density);canvas.height=Math.ceil(H*density);
      paint();
    }
    const size=new ResizeObserver(refresh);
    size.observe(root);
    function change(v){
      state=mode;moving=false;
      t=clamp(Math.round(v*100)/100,-limit,limit);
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
    }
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

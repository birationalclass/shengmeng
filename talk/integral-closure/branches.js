/* A cubic parametrisation and its real fibres. The two axes use the same unit. */
(() => {
  'use strict';
  const ink = '#102a47', green = '#21665c', rust = '#a4502b', gold = '#ad833a';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = u => (u = clamp(u, 0, 1), u*u*(3 - 2*u));
  const mix = (a, b, u) => a + u * (b - a);
  const fmt = v => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('-', '−');
  const mounts = new WeakMap();

  window.mountBranches = function mountBranches(host, kind, step = 0) {
    mounts.get(host)?.destroy();
    const node = kind === 'node';
    const W = 620, H = 398, X = node ? 409 : 342, Y = 169;
    const scale = node ? 113 : 108, limit = node ? 1.36 : 1.10;
    const rail = 63, railUnit = 129 / limit, start = 117, end = 318;
    const root = document.createElement('div');
    root.dataset.branches = kind;
    root.style.cssText = 'width:100%;height:100%;position:relative;isolation:isolate;display:grid;place-items:center';
    host.appendChild(root);
    const shadow = root.attachShadow({mode:'open'});
    const at = t => {
      const x = t*t - Number(node);
      return [X + scale * x, Y - scale * t * x];
    };
    const derivative = t => [scale*2*t, -scale*(3*t*t - Number(node))];
    // A cubic Hermite segment is exact here, even at a stationary cusp.
    function cubic(a, b) {
      const p = at(a), q = at(b), v = derivative(a), w = derivative(b), h = (b-a)/3;
      return 'M'+p+' C'+[p[0]+h*v[0],p[1]+h*v[1]]+' '+[q[0]-h*w[0],q[1]-h*w[1]]+' '+q;
    }
    const line = (ax, ay, bx, by, more='') =>
      '<path d="M'+ax+' '+ay+' L'+bx+' '+by+'" '+more+'/>';
    const label = (x,y,s,more='') =>
      '<text x="'+x+'" y="'+y+'" '+more+'>'+s+'</text>';
    const hudY = t => Y - railUnit*t;
    const route = (t,x,y) => {
      const a = hudY(t);
      return 'M'+(rail+9)+' '+a+' C'+(rail+103)+' '+a+' '+(x-94)+' '+y+' '+x+' '+y;
    };
    // At one half of the Bézier interval this connector passes through the midpoint.
    const chevron = (t,x,y) => {
      const angle = Math.atan2(y-hudY(t),x-rail-9-94)*180/Math.PI;
      return 'translate('+((rail+9+x)/2)+' '+((hudY(t)+y)/2)+') rotate('+angle+')';
    };
    const railPos = t => start + (end-start)*(t/limit+1)/2;
    const axis = (n, m) => {
      const c = n < 0 ? rust : n > 0 ? green : ink;
      return line(rail-5, hudY(n), rail+5, hudY(n), 'stroke="'+c+'" stroke-width="1.5"')+
        label(rail-15,hudY(n)+6,m,'text-anchor="end" fill="'+c+'"');
    };
    const singular = node ? [-1,1] : [0];
    const links = singular.map(t => {
      const c = !node ? gold : t<0 ? rust : green;
      return '<path class="fibre" d="'+route(t,X,Y)+'" stroke="'+c+
        '" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="1 5"/>'+
        '<path d="M-5 -4 L4 0 -5 4 -3 0 Z" fill="'+c+'" transform="'+chevron(t,X,Y)+'"/>'+
        '<circle cx="'+rail+'" cy="'+hudY(t)+'" r="6" fill="'+c+'" stroke="#fffaf1" stroke-width="2"/>';
    }).join('');
    const trackMarks = [-1,0,1].map(t => line(railPos(t),361,railPos(t),375,
      'stroke="'+(t===0 ? ink : t<0 ? rust : green)+'" stroke-width="1.2" opacity=".55"')).join('');
    const tLimit = node ? 1.379 : 1.119;
    const marks = [-1,1].map(u => {
      const xx = X+u*scale, yy = Y-u*scale;
      return line(xx,31,xx,307)+line(237,yy,584,yy);
    }).join('');
    const xticks = [-1,1].filter(u => node || u>0).map(u => {
      const x = X+u*scale;
      return line(x,Y-4,x,Y+4,'stroke="'+ink+'" opacity=".48"')+
        label(x-(u<0?17:0),Y+24,u<0?'−1':'1','text-anchor="middle" class="tick"');
    }).join('');
    const reference = node ? '' : [-1,1].map(t => {
      const [x,y] = at(t), c = t<0 ? rust : green;
      return '<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="'+c+'"/>'+
        label(x+23,y+6,'(1, '+(t<0?'−':'')+'1)','fill="'+c+'" font-size="16"');
    }).join('');
    const tangentLines = node ?
      '<path d="M-125 125 L125 -125" stroke="'+green+'"/><path d="M-125 -125 L125 125" stroke="'+rust+'"/>'+
      label(109,-78,'y = x','fill="'+green+'" class="math"')+
      label(109,88,'y = −x','fill="'+rust+'" class="math"') :
      '<path d="M-102 0 H228" stroke="'+gold+'"/>'+
      label(153,-14,'y = 0','fill="'+rust+'" class="math"');
    shadow.innerHTML = [
      '<style>',
      ':host{min-width:0;min-height:0;color:'+ink+'} .arena{width:100%;max-width:100%;position:relative;aspect-ratio:620/398;user-select:none;-webkit-user-select:none}',
      'svg{display:block;width:100%;height:100%;overflow:visible;font:18px Georgia,"Times New Roman","Songti SC",SimSun,serif;fill:currentColor;outline:none}',
      'text{pointer-events:none;stroke:none}.math{font-style:italic;font-size:19px}.tick{font-size:14px;opacity:.67}.body{font:17px "Songti SC",SimSun,serif}.digits{font-variant-numeric:tabular-nums;font-family:Georgia,serif;font-size:17px}',
      '.touch{cursor:grab;touch-action:none;pointer-events:all}.touch:active{cursor:grabbing}',
      'button,input{position:absolute;box-sizing:border-box;display:block;background:transparent;border:0;margin:0;cursor:pointer;touch-action:none;outline:none;-webkit-tap-highlight-color:transparent}',
      'button{left:1%;width:15%;top:86%;height:13%;border-radius:5px;padding:0}button:focus-visible{outline:2px solid '+gold+'}button:hover~svg #playGlyph{fill:'+rust+'}',
      'input{left:17.25%;width:35.5%;top:86%;height:13%;opacity:0}.focus{opacity:0}input:focus-visible~svg .focus{opacity:.68}',
      '</style>',
      '<div class="arena"><button type="button" aria-label="播放"></button>',
      '<input type="range" aria-label="参数 t" min="'+(-limit)+'" max="'+limit+'" step="0.001">',
      '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+
        (node?'结点曲线，参数负一和一都映到原点，切线斜率分别为负一和一。':'尖点曲线，参数零映到原点，两侧的极限切线都为横轴。')+'">',
      '<defs><clipPath id="plot"><rect x="224" y="14" width="374" height="310" rx="4"/></clipPath></defs>',
      '<g stroke="'+ink+'" stroke-width=".8" stroke-dasharray="2 5" opacity=".155" fill="none">'+marks+'</g>',
      '<g stroke="'+ink+'" stroke-width="1.2" opacity=".66" fill="none">',
        line(225,Y,590,Y),line(X,323,X,16),
        '<path d="M582 165 l8 4 -8 4 M'+(X-4)+' 24 l4 -8 4 8"/>',
        line(rail,307,rail,30),'<path d="M59 38 l4 -8 4 8"/>',
      '</g>',
      '<g stroke-width="2.1" opacity=".64">'+line(rail,Y,rail,40,'stroke="'+green+'"')+line(rail,Y,rail,298,'stroke="'+rust+'"')+'</g>',
      label(rail,20,'参数 <tspan font-family="Georgia" font-style="italic">t</tspan>','text-anchor="middle" class="body"'),
      axis(-1,'−1'),axis(0,'0'),axis(1,'1'),
      label(599,Y+6,'x','class="math"'),label(X+11,24,'y','class="math"'),
      label(node?X+17:X-21,Y+(node?43:29),'O','id="origin" class="math" text-anchor="middle"'),
      '<g id="xMarks">'+xticks+'</g>',
      '<g id="fibre" opacity="0">'+links+'</g>',
      '<g id="currentRoute" fill="none" stroke-linecap="round"><path id="guide" stroke-width="1.45" opacity=".48" stroke-dasharray="3 5"/><path id="trace" stroke="none" d="M-5 -4 L4 0 -5 4 -3 0 Z"/></g>',
      '<g id="tanContainer" transform="translate('+X+' '+Y+')" opacity="0"><g id="tans" fill="none" stroke-dasharray="7 4" stroke-width="1.75" stroke-linecap="round">'+tangentLines+'</g></g>',
      '<g clip-path="url(#plot)" fill="none" stroke-linecap="round" stroke-linejoin="round">',
        '<path d="'+cubic(-tLimit,0)+'" stroke="'+rust+'" stroke-width="2.8"/>',
        '<path d="'+cubic(0,tLimit)+'" stroke="'+green+'" stroke-width="2.8"/>',
        '<path id="tail" stroke-width="4.1"/>',
        '<path id="tangent" stroke-width="1.8" stroke="'+gold+'"/>',
      '</g>',
      reference,
      '<circle cx="'+X+'" cy="'+Y+'" r="3.35" fill="'+ink+'"/>',
      '<g id="meeting" transform="translate('+X+' '+Y+')" opacity="0">',
        '<circle r="8" fill="#fffaf0" stroke="'+gold+'" stroke-width="1.4"/>',
        node?'<path d="M0 -5 A5 5 0 0 1 0 5 Z" fill="'+green+'"/><path d="M0 5 A5 5 0 0 1 0 -5 Z" fill="'+rust+'"/>':'<circle r="4.8" fill="'+gold+'"/>',
      '</g>',
      '<g id="point"><circle r="8.8" fill="none" stroke-width="1.1" stroke="currentColor" opacity=".52"/><circle r="5.9" stroke="#fffbf4" stroke-width="1.9" fill="currentColor"/></g>',
      '<g id="param"><circle r="8.3" fill="#fffaf1" stroke="currentColor" stroke-width="1.2"/><circle r="5.4" fill="currentColor"/></g>',
      '<rect id="inputRail" class="touch" x="9" y="25" width="103" height="292" fill="transparent"/>',
      '<path id="hit" d="'+cubic(-tLimit,tLimit)+'" fill="none" stroke="transparent" stroke-width="38" style="pointer-events:stroke" class="touch"/>',
      '<g stroke="'+gold+'" stroke-width="1" opacity=".45">'+line(16,337,604,337)+'</g>',
      '<g id="playGlyph" fill="'+green+'"><path id="icon" transform="translate(23 368)"/>'+label(42,374,'','class="body" id="playText"')+'</g>',
      '<g stroke-width="3" stroke-linecap="round">'+line(start,368,(end+start)/2,368,'stroke="'+rust+'" opacity=".65"')+line((end+start)/2,368,end,368,'stroke="'+green+'" opacity=".65"')+'</g>',
      trackMarks,
      '<g id="knob"><circle class="focus" r="12" fill="none" stroke="'+gold+'" stroke-width="2"/><circle r="6.8" stroke="#faf5eb" stroke-width="2" fill="currentColor"/></g>',
      label(344,374,'','id="value" class="digits"'),label(444,374,'','id="xy" class="digits"'),
      '</svg></div>'
    ].join('');
    const $ = q => shadow.querySelector(q);
    const arena = $('.arena'), svg = $('svg'), button = $('button'), range = $('input');
    const dom = {};
    shadow.querySelectorAll('[id]').forEach(el => dom[el.id] = el);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const tan = (v, k) => {
      const p = at(v);
      const [vx,vy] = node ? derivative(v) : [2, -3*v];
      const half = k/Math.hypot(vx,vy);
      return 'M'+[p[0]-vx*half,p[1]-vy*half]+' L'+[p[0]+vx*half,p[1]+vy*half];
    };
    const place = (obj,x,y,color) => {
      obj.setAttribute('transform','translate('+x+' '+y+')');
      if (color) obj.setAttribute('color',color);
    };
    let mode = clamp(Math.round(step)||0,0,2);
    let t = mode ? Number(node) : node ? -0.78 : -0.88;
    let focus = +(mode>0), tangent = +(mode===2), tween = null;
    let active = !mode && !motion.matches, visible = true, destroyed = false;
    let phi = Math.asin(t/limit), direction = 1, drift = 0, frame = 0, last;
    let drag = null;
    function paint() {
      const [px,py] = at(t);
      const c = Math.abs(t)<.0001 ? (node ? ink : gold) : t<0 ? rust : green;
      const near = Math.min(1,Math.hypot(px-X,py-Y)/12);
      const d = route(t,px,py);
      dom.guide.setAttribute('d',d);
      dom.guide.setAttribute('stroke-dashoffset', -8*drift);
      dom.trace.setAttribute('transform',chevron(t,px,py));
      dom.trace.setAttribute('fill',c);
      dom.currentRoute.setAttribute('stroke',c);
      dom.currentRoute.style.opacity = (1-focus)+focus*near*.75;
      dom.fibre.style.opacity = focus*(1-tangent*.62);
      dom.fibre.querySelectorAll('path').forEach(item => item.setAttribute('stroke-dashoffset',6*(1-focus)));
      dom.meeting.style.opacity = focus;
      dom.origin.style.opacity = 1-tangent*near;
      dom.point.style.opacity = 1-focus*(1-near);
      dom.tanContainer.style.opacity = tangent;
      dom.tans.setAttribute('transform','scale('+(0.60+tangent*.40)+')');
      dom.tangent.style.opacity = tangent*near*.92;
      dom.tangent.setAttribute('d',tan(t,63));
      dom.tail.setAttribute('d',cubic(clamp(t-direction*.105,-limit,limit),t));
      dom.tail.setAttribute('stroke',c);
      dom.tail.style.opacity = active ? '.68' : '0';
      dom.xMarks.style.opacity = 1-tangent*.85;
      place(dom.param,rail,hudY(t),c);
      place(dom.point,px,py,c);
      place(dom.knob,railPos(t),368,c);
      dom.value.setAttribute('fill',c);
      dom.value.textContent = 't = '+fmt(t);
      const exact = Math.abs(t-Math.round(t))<1e-8;
      const xy='('+fmt(t*t-Number(node))+', '+fmt(t*(t*t-Number(node)))+')';
      dom.xy.textContent = (exact?'P = ':'P ≈ ')+xy;
      range.value = String(t);
      range.setAttribute('aria-valuetext',fmt(t)+'，对应点 '+xy);
      dom.icon.setAttribute('d',active?'M-5 -7h3v14h-3z M2 -7h3v14h-3z':'M-5 -8L7 0 -5 8Z');
      dom.playText.textContent = active?'暂停':'演示';
      button.setAttribute('aria-label',active?'暂停参数变化':'演示参数变化');
    }
    function sync() {
      phi = Math.asin(clamp(t/limit,-1,1));
      if(direction<0) phi = Math.PI - phi;
    }
    function request() {
      if (!frame && visible && !document.hidden && !destroyed && (active||tween))
        frame = requestAnimationFrame(tick);
    }
    function tick(now) {
      frame = 0;
      if (destroyed || !visible || document.hidden) { last = null; return; }
      const dt = last==null ? 0 : Math.min(55,now-last);
      last = now;
      if (tween) {
        const u = tween.elapsed += dt;
        t = mix(tween.t,tween.end,ease(u/690));
        focus = mix(tween.focus,+(mode>0),ease(u/520));
        tangent = mix(tween.tangent,+(mode===2),ease((u-(mode===2?110:0))/660));
        if (u>=780) { tween = null; sync(); }
      } else if (active) {
        phi += dt*2*Math.PI/12800;
        t = limit*Math.sin(phi);
        direction = Math.cos(phi)<0 ? -1 : 1;
        drift = (drift+dt/1400)%1;
      }
      paint();
      request();
    }
    function manual(value) {
      active=false; tween=null; last=null;
      focus=+(mode>0); tangent=+(mode===2);
      value=clamp(value,-limit,limit);
      if(Math.abs(value-t)>.001) direction=Math.sign(value-t);
      t=value; sync(); paint();
    }
    function local(e) {
      const rect=svg.getBoundingClientRect();
      return [(e.clientX-rect.left)*W/rect.width,(e.clientY-rect.top)*H/rect.height];
    }
    function snap(v) {
      const i=Math.round(v);
      return Math.abs(v-i)<.027?i:v;
    }
    // Resolve the two possible parameters at the node by continuity along the drag.
    function nearest(x,y) {
      if (Math.hypot(x-X,y-Y)<5) return node ? (t<0?-1:1) : 0;
      let best=t, score=Infinity;
      const dist=v => {
        const p=at(v);
        return (x-p[0])**2+(y-p[1])**2+(drag?.started ? 35*(v-t)**2 : 0);
      };
      for(let j=0;j<=180;j++) {
        const v = limit*(j/90-1), cost=dist(v);
        if(cost<score){score=cost;best=v;}
      }
      let lo=best-limit/90, hi=best+limit/90;
      for(let n=0;n<12;n++) {
        const a=(lo*2+hi)/3,b=(hi*2+lo)/3;
        if(dist(a)<dist(b)) hi=b; else lo=a;
      }
      return (lo+hi)/2;
    }
    const events = new AbortController();
    const on = (obj,type,fn) => obj.addEventListener(type,fn,{signal:events.signal});
    function move(e) {
      if (!drag || drag.id!==e.pointerId) return;
      const [x,y]=local(e);
      const v=drag.slider ? (2*(x-start)/(end-start)-1)*limit :
        drag.rail ? (Y-y)/railUnit : nearest(x,y);
      manual(snap(v));
      drag.started=true;
      e.stopPropagation();
    }
    for (const el of [dom.inputRail,dom.hit,range]) {
      on(el,'pointerdown',e=>{
        if(drag || e.button!==0)return;
        el.setPointerCapture(e.pointerId);
        drag={id:e.pointerId,rail:el===dom.inputRail,slider:el===range,started:false};
        if(el===range) range.focus({preventScroll:true});
        move(e);e.preventDefault();
      });
      on(el,'pointermove',move);
      for(const name of ['pointerup','pointercancel','lostpointercapture']) on(el,name,e=>{
        if (e.pointerId===drag?.id) drag=null;
      });
    }
    on(button,'click',()=>{
      tween=null;focus=+(mode>0);tangent=+(mode===2);
      active=!active;last=null;sync();paint();request();
    });
    on(range,'input',()=>manual(snap(Number(range.value))));
    on(range,'keydown',e=>{
      const step = e.shiftKey ? .1 : .01;
      const target = {ArrowRight:t+step,ArrowUp:t+step,ArrowLeft:t-step,ArrowDown:t-step,
        Home:-limit,End:limit,PageUp:t+.1,PageDown:t-.1}[e.key];
      if(target!=null){e.preventDefault();manual(Math.round(target*100)/100);}
    });
    for (const ev of ['click','dblclick','pointerdown','pointermove','pointerup','touchstart','touchend']) on(root,ev,e=>e.stopPropagation());
    on(root,'keydown',e=>{
      if([' ','Enter','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(e.key))
        e.stopPropagation();
    });
    function resize() {
      const w = root.clientWidth, h = root.clientHeight;
      if (w>0 && h>0) arena.style.width = Math.min(w,h*W/H)+'px';
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    const observer = new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      last=null; request();
    });
    observer.observe(root);
    on(document,'visibilitychange',()=>{ last=null; request(); });
    resize(); paint(); request();
    const controller = {
      update(nextStep) {
        if(destroyed)return;
        const next=clamp(Math.round(nextStep)||0,0,2);
        if(next===mode)return;
        mode=next;
        const end=next===0?t:node?(t<0?-1:1):0;
        active=!next&&!motion.matches;
        last=null;
        if(motion.matches) manual(end);
        else {tween={t,end,focus,tangent,elapsed:0};request();}
      },
      destroy() {
        if (destroyed)return;
        destroyed=true;
        cancelAnimationFrame(frame);
        observer.disconnect();resizeObserver.disconnect();events.abort();
        root.remove();
        mounts.delete(host);
      }
    };
    mounts.set(host,controller);
    return controller;
  };
})();

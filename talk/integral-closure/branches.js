/* A cubic parametrisation and its real fibres. The two axes use the same unit. */
(() => {
  'use strict';
  const ink = '#102a47', green = '#21665c', rust = '#a4502b', gold = '#ae8443';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = u => (u = clamp(u, 0, 1), u*u*u*(10 + u*(6*u-15)));
  const mix = (a, b, u) => a + u * (b - a);
  const fmt = v => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('-', '−');
  const mounts = new WeakMap();
  // Milliseconds for the automatic demonstration only. Pointer and keyboard
  // input set the actual parameter immediately, including while an arc travels.
  const pacing = {
    travel:1.7, singularPause:1440, pause:390, flow:1510,
    approach:1440, fibre:1200, angleDelay:200, tangent:1350
  };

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
      const c = node ? green : n < 0 ? rust : n > 0 ? green : ink;
      return line(rail-5, hudY(n), rail+5, hudY(n), 'stroke="'+c+'" stroke-width="1.5"')+
        label(rail-15,hudY(n)+6,m,'text-anchor="end" fill="'+c+'"');
    };
    const singular = node ? [-1,1] : [0];
    const tint=v=>{
      if(node)return rust;
      if(Math.abs(v)>.11)return v<0?rust:green;
      const a=ease(Math.abs(v)/.11),zero=node?[16,42,71]:[174,132,67];
      const to=v<0?[164,80,43]:[33,102,92];
      return 'rgb('+zero.map((z,i)=>Math.round(mix(z,to[i],a))).join(',')+')';
    };
    const links = singular.map(t => {
      const c = node ? green : gold;
      return '<path class="fibre" d="'+route(t,X,Y)+'" stroke="'+c+
        '" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="1 5"/>'+
        '<path d="M-5 -4 L4 0 -5 4 -3 0 Z" fill="'+c+'" transform="'+chevron(t,X,Y)+'"/>'+
        '<circle cx="'+rail+'" cy="'+hudY(t)+'" r="6" fill="'+c+'" stroke="#fffaf1" stroke-width="2"/>';
    }).join('');
    const trackMarks = [-1,0,1].map(t => line(railPos(t),361,railPos(t),375,
      'stroke="'+(node ? green : t===0 ? ink : t<0 ? rust : green)+'" stroke-width="1.2" opacity=".55"')).join('');
    const tLimit = node ? 1.379 : 1.119;
    // Short engraved divisions, with major ticks at 0 and ±1.
    let marks='', graduations='';
    for(let j=-15;j<=20;j++){
      const xx=X+j*scale/10, yy=Y-j*scale/10, len=j%5===0?4:1.9;
      if(j && xx>234 && xx<578){
        graduations+=line(xx,Y-len,xx,Y+len);
        if(j%5===0)marks+=line(xx,28,xx,310);
      }
      if(j && yy>30 && yy<309){
        graduations+=line(X-len,yy,X+len,yy);
        if(j%5===0)marks+=line(234,yy,577,yy);
      }
      if(j%10 && Math.abs(j/10)<limit)graduations+=line(rail-len,hudY(j/10),rail+len,hudY(j/10));
    }
    const strokes=[-1,1].map(u=>{
      const c=node?rust:u<0?rust:green,d=cubic(0,u*tLimit);
      return '<path d="'+d+'" stroke="'+c+'" stroke-width="7.5" opacity=".066"/>'+
        '<path d="'+d+'" stroke="'+c+'" stroke-width="3.25"/>'+
        '<path d="'+d+'" stroke="#fff9e6" transform="translate(-.66 -.44)" stroke-width=".72" opacity=".36"/>';
    }).join('');
    const slopeGuides=(node?[-1,1]:[0]).map(u=>{
      const c=node?ink:u<0?rust:u>0?green:gold;
      let layer='';
      for(let j=1;j<=7;j++){
        const v=u+(u<0?-1:1)*j*.025;
        const size=node?92:159;
        layer+=line(X-(node?size:0),Y+(node?size*v:0),X+size,Y-size*v,
          'stroke="'+c+'" stroke-width=".82" opacity="'+(.21-j*.02)+'"');
        if(!node)layer+=line(X,Y,X+size,Y+size*v,
          'stroke="'+c+'" stroke-width=".82" opacity="'+(.21-j*.02)+'"');
      }
      return layer;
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
      '<path d="M-125 125 L125 -125" stroke="'+rust+'"/><path d="M-125 -125 L125 125" stroke="'+rust+'"/>'+
      label(109,-78,'y = x','fill="'+rust+'" class="math"')+
      label(109,88,'y = −x','fill="'+rust+'" class="math"') :
      '<path d="M-102 0 H228" stroke="'+gold+'"/>'+
      label(153,-14,'y = 0','fill="'+rust+'" class="math"');
    shadow.innerHTML = [
      '<style>',
      ':host{min-width:0;min-height:0;color:'+ink+'} .arena{width:100%;max-width:100%;position:relative;aspect-ratio:620/398;user-select:none;-webkit-user-select:none}',
      'svg{display:block;width:100%;height:100%;overflow:visible;font:18px Georgia,"Times New Roman","Songti SC",SimSun,serif;fill:currentColor;outline:none}',
      'text{pointer-events:none;stroke:none}.math{font-style:italic;font-size:20px}.tick{font-size:15px;opacity:.69}.body{font:18px "Songti SC",SimSun,serif}.digits{font-variant-numeric:lining-nums tabular-nums;font-family:Cambria,Georgia,serif;font-size:19px}',
      '.ink{paint-order:stroke;stroke:#fbf8f1;stroke-width:4;stroke-linejoin:round}.aside{font-style:italic;font-size:20px}.aside tspan{font-size:18px}',
      '.small svg{font-size:20px}.small .body,.small .digits{font-size:20px}.small .aside,.small .math{font-size:22px}.small .tick{font-size:17px}',
      '.touch{cursor:grab;touch-action:none;pointer-events:all}.touch:active{cursor:grabbing}',
      'button,input{position:absolute;box-sizing:border-box;display:block;background:transparent;border:0;margin:0;cursor:pointer;touch-action:none;outline:none;-webkit-tap-highlight-color:transparent}',
      'button{left:1%;width:15%;top:86%;height:13%;border-radius:5px;padding:0}button:focus-visible{outline:2px solid '+gold+'}button:hover~svg #playGlyph{fill:'+rust+'}',
      'input{left:17.25%;width:35.5%;top:86%;height:13%;opacity:0}.focus{opacity:0}input:focus-visible~svg .focus{opacity:.68}',
      '</style>',
      '<div class="arena"><button type="button" aria-label="播放"></button>',
      '<input type="range" aria-label="参数 t" min="'+(-limit)+'" max="'+limit+'" step="0.001">',
      '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+
        (node?'结点曲线，参数负一和一都映到原点，切线斜率分别为负一和一。':'尖点曲线，参数零映到原点，两侧的极限切线都为横轴。')+'">',
      '<defs><clipPath id="plot"><rect x="224" y="14" width="374" height="310" rx="4"/></clipPath>',
      '<radialGradient id="light" cx="36%" cy="25%" r="74%"><stop stop-color="#fffcdf" stop-opacity=".65"/><stop offset=".42" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#071c34" stop-opacity=".2"/></radialGradient>',
      '<radialGradient id="wash"><stop stop-color="#bca573" stop-opacity=".13"/><stop offset="1" stop-color="#bca573" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="under" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+rust+'" stop-opacity=".11"/><stop offset=".5" stop-color="#c3af7c" stop-opacity=".04"/><stop offset="1" stop-color="'+rust+'" stop-opacity=".10"/></linearGradient>',
      '<linearGradient id="trail"><stop stop-color="'+gold+'" stop-opacity="0"/><stop offset=".5" stop-color="'+gold+'"/><stop offset="1" stop-color="'+gold+'" stop-opacity="0"/></linearGradient>',
      '</defs>',
      '<ellipse cx="'+X+'" cy="'+Y+'" rx="182" ry="159" fill="url(#wash)"/>',
      (node?'<path d="'+cubic(-1,1)+' Z" fill="url(#under)"/>':''),
      '<g stroke="'+ink+'" stroke-width=".8" stroke-dasharray="1.3 5" opacity=".16" fill="none">'+marks+'</g>',
      '<g stroke="'+ink+'" stroke-width=".85" opacity=".34">'+graduations+'</g>',
      '<g id="proj" clip-path="url(#plot)"><path id="projection" fill="none" stroke-dasharray="3 4" stroke-width="1.2"/><path id="area" stroke="none" opacity=".053"/><path id="slope" stroke-width="1.4" stroke-dasharray="4 3"/></g>',
      '<g stroke="'+ink+'" stroke-width="1.2" opacity=".66" fill="none">',
        line(225,Y,590,Y),line(X,323,X,16),
        '<path d="M582 165 l8 4 -8 4 M'+(X-4)+' 24 l4 -8 4 8"/>',
        line(rail,307,rail,30),'<path d="M59 38 l4 -8 4 8"/>',
      '</g>',
      '<g stroke-width="2.1" opacity=".64">'+line(rail,Y,rail,40,'stroke="'+green+'"')+line(rail,Y,rail,298,'stroke="'+(node?green:rust)+'"')+'</g>',
      label(rail,20,'参数 <tspan font-family="Georgia" font-style="italic">t</tspan>','text-anchor="middle" class="body"'),
      axis(-1,'−1'),axis(0,'0'),axis(1,'1'),
      label(599,Y+6,'x','class="math"'),label(X+11,24,'y','class="math"'),
      '<g id="annotation">'+
        label(116,29,'ν(t) = '+(node?'(t² − 1, t³ − t)':'(t², t³)'),'class="aside"')+'</g>',
      '<g id="preimage">'+label(116,29,node?'ν⁻¹(O) = {−1, 1}':'ν⁻¹(O) = {0}','class="aside" fill="'+green+'"')+'</g>',
      '<g id="limits">'+label(116,29,node?'y / x → ±1':'y / x → 0','class="aside" fill="'+rust+'"')+'</g>',
      '<g id="xMarks">'+xticks+'</g>',
      '<g id="fibre" opacity="0">'+links+'</g>',
      '<g id="currentRoute" fill="none" stroke-linecap="round"><path id="guide" stroke-width="1.45" opacity=".48" stroke-dasharray="3 5"/><path id="trace" stroke="none" d="M-5 -4 L4 0 -5 4 -3 0 Z"/></g>',
      '<g id="fan" opacity="0">'+slopeGuides+'</g>',
      '<g id="tanContainer" transform="translate('+X+' '+Y+')" opacity="0"><g id="tans" fill="none" stroke-dasharray="7 4" stroke-width="2" stroke-linecap="round">'+tangentLines+'</g></g>',
      '<g clip-path="url(#plot)" fill="none" stroke-linecap="round" stroke-linejoin="round">',
        strokes,
        '<path id="tail" stroke-width="4.1"/>',
        '<path id="tangent" stroke-width="1.8" stroke="'+gold+'"/>',
      '</g>',
      reference,
      label(node?X-11:X-23,Y+(node?-25:29),'O','id="origin" class="math ink" text-anchor="middle"'),
      '<circle cx="'+X+'" cy="'+Y+'" r="3.35" fill="'+ink+'"/>',
      '<g id="meeting" transform="translate('+X+' '+Y+')" opacity="0">',
        '<circle r="8" fill="#fffaf0" stroke="'+gold+'" stroke-width="1.4"/>',
        node?'<circle r="5" fill="'+rust+'"/>':'<circle r="4.8" fill="'+gold+'"/>',
      '</g>',
      '<g id="point"><circle r="14" fill="currentColor" opacity=".085"/><circle r="9.2" fill="none" stroke-width="1.1" stroke="currentColor" opacity=".85"/><circle r="6.9" stroke="#fffbf4" stroke-width="2" fill="currentColor"/><circle r="5.9" fill="url(#light)"/></g>',
      '<g id="param"><circle r="14" fill="currentColor" opacity=".085"/><circle r="9" fill="#fffaf1" stroke="currentColor" stroke-width="1.2"/><circle r="6.2" fill="currentColor"/><circle r="6.2" fill="url(#light)"/></g>',
      '<rect id="inputRail" class="touch" x="9" y="25" width="103" height="292" fill="transparent"/>',
      '<path id="hit" d="'+cubic(-tLimit,tLimit)+'" fill="none" stroke="transparent" stroke-width="38" style="pointer-events:stroke" class="touch"/>',
      '<g stroke="url(#trail)" stroke-width="1.2" opacity=".7"><path d="M16 337 L604 337.01"/></g>',
      '<g id="playGlyph" fill="'+green+'"><path id="icon" transform="translate(23 368)"/>'+label(42,374,'','class="body" id="playText"')+'</g>',
      '<g stroke-width="3" stroke-linecap="round">'+line(start,368,(end+start)/2,368,'stroke="'+(node?green:rust)+'" opacity=".65"')+line((end+start)/2,368,end,368,'stroke="'+green+'" opacity=".65"')+'</g>',
      trackMarks,
      '<g id="knob"><circle class="focus" r="13" fill="none" stroke="'+gold+'" stroke-width="1.5"/><circle r="9" stroke="#fbf8f1" stroke-width="2" fill="currentColor"/><circle r="8" fill="url(#light)"/></g>',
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
    let direction = 1, drift = 0, frame = 0, last, segment=null;
    const anchors=[-limit,-1,0,1,limit];
    let drag = null, lastStage='', lastButton, lastXY='', lastT='', lastReadout=0;
    function stage(){
      const key=focus+':'+tangent;
      if(lastStage===key)return;
      lastStage=key;
      dom.fibre.style.opacity=focus*(1-tangent*.55);
      dom.meeting.style.opacity=focus;
      dom.tanContainer.style.opacity=tangent;
      dom.fan.style.opacity=tangent;
      dom.tans.setAttribute('transform','scale('+(0.55+tangent*.45)+')');
      dom.xMarks.style.opacity=1-tangent*.91;
      dom.annotation.style.opacity=ease(1-1.86*focus);
      dom.preimage.style.opacity=ease(1.86*focus-.86)*ease(1-1.86*tangent);
      dom.limits.style.opacity=ease(1.86*tangent-.86);
    }
    function paint() {
      stage();
      const [px,py] = at(t);
      const c=tint(t);
      const near = Math.min(1,Math.hypot(px-X,py-Y)/12);
      const d = route(t,px,py);
      dom.guide.setAttribute('d',d);
      dom.guide.setAttribute('stroke-dashoffset', -8*drift);
      dom.trace.setAttribute('transform',chevron(t,px,py));
      dom.trace.setAttribute('fill',c);
      dom.currentRoute.setAttribute('stroke',c);
      dom.currentRoute.style.opacity = (1-focus)+focus*near*.75;
      dom.proj.style.opacity=near*(1-.38*focus);
      dom.projection.setAttribute('d','M'+X+' '+py+' H'+px+' V'+Y);
      dom.projection.setAttribute('stroke',c);
      dom.projection.style.opacity=.62;
      dom.area.setAttribute('d','M'+X+' '+Y+' L'+px+' '+py+' V'+Y+' Z');
      dom.area.setAttribute('fill',c);
      dom.slope.setAttribute('d','M'+X+' '+Y+' L'+px+' '+py);
      dom.slope.setAttribute('stroke',c);
      dom.slope.style.opacity=.33+.66*focus;
      dom.origin.style.opacity = (1-tangent*near)*(node?ease((Math.hypot(px-X+11,py-Y+30)-12)/18):1);
      dom.point.style.opacity = 1-focus*(1-near);
      dom.tangent.style.opacity = tangent*near*.92;
      dom.tangent.setAttribute('d',tan(t,63));
      const length=direction*Math.min(Math.abs(t),.105*(segment?.speed||0));
      dom.tail.setAttribute('d',cubic(clamp(t-length,-limit,limit),t));
      dom.tail.setAttribute('stroke',c);
      dom.tail.style.opacity = active ? '.68' : '0';
      place(dom.param,rail,hudY(t),node?green:c);
      place(dom.point,px,py,c);
      place(dom.knob,railPos(t),368,node?green:c);
      if(active!==lastButton){
        dom.icon.setAttribute('d',active?'M-5 -7h3v14h-3z M2 -7h3v14h-3z':'M-5 -8L7 0 -5 8Z');
        dom.playText.textContent = active?'暂停':'演示';
        button.setAttribute('aria-label',active?'暂停参数变化':'演示参数变化');
        lastButton=active;
      }
      const now=performance.now(),exact=Math.abs(t-Math.round(t))<1e-8;
      if(active&&!exact&&now-lastReadout<64&&Math.abs(t)!==limit)return;
      lastReadout=now;
      const value=fmt(t),xy='('+fmt(t*t-Number(node))+', '+fmt(t*(t*t-Number(node)))+')';
      const point=(exact?'P = ':'P ≈ ')+xy;
      if(value!==lastT){
        dom.value.setAttribute('fill',node?green:c);
        dom.value.textContent='t = '+value;
        lastT=value;
      }
      if(lastXY!==point){dom.xy.textContent=point;lastXY=point;}
      range.value=String(t);
      range.setAttribute('aria-valuetext',value+'，对应点 '+xy);
    }
    function sync() {
      segment=null;
    }
    // Travel more slowly on the steep parts. Actually reach the distinguished
    // parameters, including both preimages of the node, before moving on.
    function travel(dt) {
      if(!segment){
        if(t>=limit-1e-7)direction=-1;
        if(t<=-limit+1e-7)direction=1;
        const next=(direction<0?anchors.slice().reverse():anchors).find(u=>(u-t)*direction>1e-8);
        const p=at(t),q=at(next),span=Math.abs(next-t);
        const distance=Math.hypot(p[0]-q[0],p[1]-q[1],railUnit*span);
        const duration=pacing.travel*clamp(290+distance*8,400,2120);
        segment={start:t,next,duration,elapsed:0,
          rest:singular.includes(next)?pacing.singularPause:pacing.pause};
      }
      const m=segment;
      m.elapsed+=dt;
      const p=clamp(m.elapsed/m.duration,0,1);
      m.speed=4*p*(1-p);
      t=p===1?m.next:mix(m.start,m.next,p*p*(3-2*p));
      if(m.elapsed>=m.duration+m.rest)segment=null;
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
        const delay=mode===2?pacing.angleDelay:0;
        t=mix(tween.t,tween.end,ease(u/pacing.approach));
        focus=mix(tween.focus,+(mode>0),ease(u/pacing.fibre));
        tangent=mix(tween.tangent,+(mode===2),ease((u-delay)/pacing.tangent));
        if(u>=Math.max(pacing.approach,delay+pacing.tangent)){
          t=tween.end;focus=+(mode>0);tangent=+(mode===2);tween=null;sync();
        }
      } else if (active) {
        const prev=t;
        travel(dt);
        drift = (drift+dt/pacing.flow)%1;
        if(prev===t && dt>0){request();return;}
      }
      paint();
      request();
    }
    function manual(value) {
      if(frame){cancelAnimationFrame(frame);frame=0;}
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
      if(w>0&&h>0){
        const width=Math.min(w,h*W/H);
        arena.style.width=width+'px';
        arena.classList.toggle('small',width<480);
      }
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    const observer = new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      last=null; request();
    });
    observer.observe(root);
    on(motion,'change',()=>{if(motion.matches)manual(tween?.end??t);});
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

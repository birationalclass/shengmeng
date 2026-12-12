/* Two alternate editions of the server-rendered home page.
 * Run before home-ink.js so its language switch binds the labels below. */
(() => {
  'use strict';
  const root = document.documentElement;
  const edition = root.dataset.homeStyle;
  const night = edition === 'night';
  if (!night && edition !== 'journal') return;

  const get = selector => document.querySelector(selector);
  const hero = get('.landscape');
  const title = get('#heroTitle');
  const quote = get('.inscription');
  const affiliation = get('.affiliation');
  const papers = get('#research');
  if (!hero || !title || !quote || !affiliation || !papers) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'edition-conic';
  canvas.setAttribute('role','img');
  const turn = document.createElement('button');
  turn.type = 'button';
  turn.className = 'edition-turn';
  const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" aria-hidden="true"><path d="M3 11a9 9 0 0 1 15-5l3 3m0-6v6h-6M21 13a9 9 0 0 1-15 5l-3-3m0 6v-6h6"/></svg>';
  const chineseName = title.querySelector('span');
  if (night) {
    affiliation.prepend(chineseName);
    title.innerHTML = 'Sheng <em>Meng</em>';
    title.lang = 'en';
    hero.prepend(canvas);
    turn.innerHTML = '<span data-en="Pascal line">帕斯卡直线</span>' + arrow;
    get('.horizon').append(turn);
  } else {
    get('#mainNav').before(hero);
    papers.after(quote);
    title.append(chineseName);
    const figure = document.createElement('figure');
    figure.className = 'edition-plate';
    const caption = document.createElement('figcaption');
    caption.innerHTML = '<div><em>Fig. 1</em> <span data-en="Pascal’s theorem">帕斯卡定理</span></div>';
    turn.innerHTML = arrow + '<span data-en="Vary points">变换六点</span>';
    caption.append(turn);
    figure.append(canvas,caption);
    get('.publication-list').after(figure);
  }

  function describe() {
    const english = root.lang === 'en';
    canvas.setAttribute('aria-label', english
      ? 'Six points A to F on an ellipse. The three intersections G, H and K of opposite sides lie on the Pascal line.'
      : '椭圆上依次取六点 A 至 F，六边形三组对边的交点 G、H、K 共线。');
    turn.title = english ? 'Vary the six points on the ellipse' : '变换椭圆上的六个点';
    turn.setAttribute('aria-label', (night ? (english ? 'Pascal line · ' : '帕斯卡直线 · ') : '') + turn.title);
  }
  describe();
  new MutationObserver(describe).observe(root, {attributes:true, attributeFilter:['lang']});
  const theme = get('meta[name="theme-color"]');
  if (theme) theme.content = night ? '#0c1f35' : '#fffefa';

  // Keep the layout, seeded star field and six hexagons of the design preview.
  const TAU = 2 * Math.PI;
  function seeded(n) {
    return () => ((n = Math.imul(n,1664525) + 1013904223 >>> 0) / 4294967296);
  }
  function init(surface) {
    const W = surface.clientWidth, H = surface.clientHeight;
    if (!W || !H) return null;
    const scale = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
    surface.width = Math.round(W * scale);
    surface.height = Math.round(H * scale);
    const ctx = surface.getContext('2d');
    if (!ctx) return null;
    ctx.scale(scale,scale);
    return {W,H,ctx};
  }
  function geometry(canvas,night,step,accent,detail){
    const field=init(canvas);if(!field)return;
    const {W,H,ctx:c}=field,r=seeded(726);
    const mobile=matchMedia('(max-width: 660px)').matches && night;
    const x=night?(mobile?W*.5:W*.686):W*.5;
    const y=night?(mobile?H*.631:H*.469):H*.5;
    const rx=night?(mobile?Math.min(W*.355,139):Math.min(W*.255,H*.68)):Math.min(W*.414,H*.61);
    const ry=rx*(mobile?.51:night?.562:.60);
    const theta=night?-.26:-.135;
    const a=Math.cos(theta),d=Math.sin(theta);
    const at=t=>[x+a*rx*Math.cos(t)-d*ry*Math.sin(t),y+d*rx*Math.cos(t)+a*ry*Math.sin(t)];
    const line=(p,q,col,width=1,dash=[])=>{
      c.beginPath();c.moveTo(...p);c.lineTo(...q);c.strokeStyle=col;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([]);
    };
    const circle=(p,radius,fill)=>{
      c.beginPath();c.arc(...p,radius,0,TAU);c.fillStyle=fill;c.fill();
    };
    const ellipse=(R,S,angle,color,lineWidth=1)=>{
      c.beginPath();c.ellipse(x,y,R,S,angle,0,TAU);c.lineWidth=lineWidth;c.strokeStyle=color;c.stroke();
    };
    if(night){
      for(let j=0;j<1690*detail;j++){
        const xx=r()*W,yy=r()*H;
        const alpha=mobile&&yy<126?.1:xx<W*.32?.24:1;
        const width=.09+r()**10*.83,op=(.3+.55*r())*alpha;
        circle([xx,yy],width,'rgba(211,229,253,'+op+')');
        if(j%137===0){
          line([xx-3,yy],[xx+3,yy],'rgba(247,241,208,'+op+')',.45);
          line([xx,yy-3],[xx,yy+3],'rgba(247,241,208,'+op+')',.45);
        }
      }
      c.save();c.globalAlpha=.8;
      for(let j=0;j<28;j++){
        const t=(j+1)/28;
        ellipse(rx*(1+.21*t),ry*(1+.26*t),theta-.23*t,'rgba(168,210,229,'+(.125*detail)+')',.55);
        ellipse(rx*(1+.12*t),ry*(1-.67*t),theta+.45*t,'rgba(190,218,233,'+(.092*detail)+')',.45);
      }
      ellipse(rx*1.54,ry*.8,theta-.24,'#7796a8',.53);
      ellipse(rx*.92,ry*1.45,theta-.8,'#7f96aa',.57);
      for(let j=0;j<180;j++){
        const th=TAU*j/180+theta;
        const outer=[x+rx*1.192*Math.cos(th),y+rx*1.192*Math.sin(th)];
        const inner=[x+rx*(j%9===0?1.155:1.18)*Math.cos(th),y+rx*(j%9===0?1.155:1.18)*Math.sin(th)];
        if(!mobile)line(inner,outer,'#9babb5',.52);
      }
      c.restore();
    }else{
      line([.023*W,y],[W*.97,y],'#cec9bd',.75,[4,4]);
      line([x,.06*H],[x,.94*H],'#cec9bd',.75,[4,4]);
      for(let i=0;i<72;i++){
        const t=i*TAU/72,pt=at(t),thick=i%3===0?.032:.016;
        line(pt,[x+(pt[0]-x)*(1+thick),y+(pt[1]-y)*(1+thick)],'#a09b89',.55);
      }
    }
    const ang=[2.52,-1.78048,.177963,-2.762482,1.39834,-.858647];
    const pts=ang.map((t,i)=>at(t+.17*Math.sin(i*2.4+step)*Math.min(1,step)));
    const intersection=(A,B,C,D)=>{
      const ux=B[0]-A[0],uy=B[1]-A[1],vx=D[0]-C[0],vy=D[1]-C[1];
      const k=((C[0]-A[0])*vy-(C[1]-A[1])*vx)/(ux*vy-uy*vx);
      return [A[0]+k*ux,A[1]+k*uy];
    };
    const hits=[0,1,2].map(i=>intersection(pts[i],pts[i+1],pts[i+3],pts[(i+4)%6]));
    ellipse(rx,ry,theta,night?'#ecdfac':'#1c2726',night?1:1.35);
    pts.forEach((p,i)=>line(p,pts[(i+1)%6],night?'#aacee4':'#36403e',night?.85:.9));
    const [G,K]=hits;
    function axis(v){return [G[0]+v*(K[0]-G[0]),G[1]+v*(K[1]-G[1])];}
    line(axis(-.83),axis(1.98),accent,night?1.16:1.5);
    c.font='italic '+(night&&!mobile?15:13)+'px Georgia,serif';c.textAlign='center';c.textBaseline='middle';
    [...pts,...hits].forEach((p,i)=>{
      const color=i<6?(night?'#fffcf2':'#15231e'):accent;
      if(night){
        const g=c.createRadialGradient(...p,0,...p,12);
        g.addColorStop(0,i<6?'#d9ebffb8':'#f5c574dd');g.addColorStop(1,'#e0efff00');circle(p,12,g);
      }
      circle(p,night?3.15:2.8,color);
      let shift=Math.atan2(p[1]-y,p[0]-x);
      const dx=i<6?Math.cos(shift)*14:3,dy=i<6?Math.sin(shift)*14:(i===8?-14:15);
      c.fillStyle=color;c.fillText('ABCDEFGKH'[i],p[0]+dx,p[1]+dy);
    });
  }
  let step = 0;
  function paint() {
    geometry(canvas,night,step,getComputedStyle(root).getPropertyValue('--tone').trim(),1);
  }
  turn.addEventListener('click', () => {
    step = (step + 1) % 6;
    paint();
  });
  paint();
  if (window.ResizeObserver) new ResizeObserver(paint).observe(canvas);
  else window.addEventListener('resize', paint);
})();

/* Only the home page loads this file. All publication links are in the HTML. */
(() => {
  'use strict';
  const select = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const langButton = select('#languageButton');
  const more = select('details.more');
  const papers = all('.publication-row');
  const toggle = select('#showPapers');
  const title = select('#researchTitle span');
  const subtitle = select('#researchTitle em');
  const edition = document.documentElement.dataset.homeStyle;
  const shortList = edition === 'ink' ? 3 : 2;
  let expanded = false;
  let language = 'zh';
  let saved;
  try { saved = localStorage.getItem('shengmeng.home.language'); } catch {}
  const preferred = new URLSearchParams(location.search).get('lang') || saved;
  const textPairs = all('[data-en]').map(el => [el, el.textContent, el.dataset.en]);
  const paperNotes = {
    logCyErratum: '发表版定理 2.6 的证明存在论证不完整之处，已在 2025 年 9 月 2 日的 arXiv v3 中修订。请以最新 arXiv 版本中的修正证明为准。',
    publisherPdfPending: '正式出版 PDF 待补，当前提供作者预印本。',
    preprint: '预印本'
  };
  for (const el of all('[data-i18n]')) {
    const translation = paperNotes[el.dataset.i18n];
    if (translation) textPairs.push([el, translation, el.textContent]);
  }
  for (const el of all('.paper-venue')) {
    if (el.textContent !== 'Preprint') continue;
    if (el.closest('li').querySelector('.paper-link[aria-label^="Preprint PDF"]')) {
      el.classList.add('preprint-label');
    } else textPairs.push([el, '预印本', 'Preprint']);
  }
  const sourceLabels = {
    'Published PDF':'发表版 PDF', 'Preprint PDF':'预印本 PDF',
    'Corrected PDF':'修订版 PDF', 'arXiv latest':'arXiv 最新版'
  };
  for (const el of all('.paper-link')) {
    const source = el.firstChild.textContent;
    if (sourceLabels[source]) textPairs.push([el.firstChild, sourceLabels[source], source]);
  }
  for (const el of all('.paper-erratum strong')) textPairs.push([el, '勘误。', el.textContent]);

  function paperHeading() {
    const en = language === 'en';
    const label = expanded ? 'Papers and preprints' : 'Recent papers';
    title.textContent = en ? label : (expanded ? '论文与预印本' : '近期论文');
    subtitle.textContent = label;
    toggle.textContent = expanded ? (en ? 'Show recent' : '收起列表') : (en ? 'More papers' : '更多论文');
    toggle.setAttribute('aria-expanded',String(expanded));
  }
  function showAll(value) {
    expanded = value;
    for (const row of papers.slice(shortList)) {
      if (expanded) row.removeAttribute('hidden');
      else row.setAttribute('hidden','until-found');
    }
    paperHeading();
  }
  function revealPaper() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.matches('.publication-row')) return;
    if (!expanded) showAll(true);
    target.scrollIntoView({block:'start'});
  }
  select('.complete-paper-list').id = 'paperList';
  toggle.setAttribute('aria-controls', 'paperList');
  toggle.hidden = papers.length <= shortList;
  select('#paperCount').textContent = papers.length;
  toggle.addEventListener('click', () => {
    showAll(!expanded);
    if (!expanded && location.hash.startsWith('#paper-')) history.replaceState(null,'','#research');
  });
  select('#paperList').addEventListener('beforematch', () => showAll(true), true);
  window.addEventListener('hashchange', revealPaper);
  showAll(location.hash.startsWith('#paper-'));
  if (expanded) requestAnimationFrame(revealPaper);

  function localize(value) {
    language = value === 'en' ? 'en' : 'zh';
    const en = language === 'en';
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    document.title = en ? 'Sheng Meng · 孟晟' : '孟晟 · Sheng Meng';
    for (const [node,zh,english] of textPairs) node.textContent = en ? english : zh;
    for (const link of all('[data-game-library]')) link.href = 'ai4games/index.html?lang=' + language;
    langButton.textContent = en ? '中文' : 'EN';
    langButton.lang = en ? 'zh-CN' : 'en';
    langButton.setAttribute('aria-label',en ? '切换到中文' : 'Switch to English');
    select('#mainNav').setAttribute('aria-label',en ? 'Main navigation' : '主导航');
    paperHeading();
  }
  localize(preferred);
  langButton.hidden = false;
  langButton.addEventListener('click', () => {
    localize(language === 'en' ? 'zh' : 'en');
    try { localStorage.setItem('shengmeng.home.language',language); } catch {}
    const here = new URL(location.href);
    if (here.searchParams.has('lang')) {
      here.searchParams.set('lang',language);
      try { history.replaceState(null,'',here); } catch {}
    }
  });
  document.addEventListener('click', e => {
    if (!more.contains(e.target) || e.target.closest('a')) more.open = false;
  });
  document.addEventListener('focusin', e => { if (!more.contains(e.target)) more.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && more.open) { more.open = false; more.querySelector('summary').focus(); }
  });
  select('#currentYear').textContent = new Date().getFullYear();
  if (window.createPascalHeroSimulation) window.pascalHeroSimulation = window.createPascalHeroSimulation();

  // The inscription uses the original character medians as moving ink masks.
  // It never covers a control, locks scrolling or consumes the first click.
  async function writeQuote() {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || location.protocol === 'file:' || !document.fonts || !Element.prototype.animate) return;
    const lines = all('#quote > span');
    const chars = lines.flatMap(el => Array.from(el.textContent));
    const font = '400 100px "Zhi Mang Xing Title"';
    const [data] = await Promise.all([
      Promise.all(chars.map(async letter => {
        const response = await fetch('assets/hanzi-strokes/' + encodeURIComponent(letter) + '.json?v=20260812-uniform-running-script');
        if (!response.ok) throw new Error('No stroke data');
        return (await response.json()).medians;
      })),
      document.fonts.load(font)
    ]);
    if (motion.matches || window.scrollY > 50 || document.hidden) return;
    const svg = (name, attributes) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg',name);
      for (const [key,value] of Object.entries(attributes)) el.setAttribute(key,value);
      return el;
    };
    let i = 0, wait = 0;
    const jobs = [];
    for (const line of lines) {
      const words = Array.from(line.textContent);
      const group = document.createDocumentFragment();
      for (const char of words) {
        const wrap = document.createElement('span');
        const view = svg('svg',{viewBox:'0 0 1024 1024','aria-hidden':'true'});
        const base = svg('text',{x:512,y:512,'text-anchor':'middle','dominant-baseline':'central','font-size':1024,'font-family':'Zhi Mang Xing Title'});
        base.textContent = char;
        const ink = base.cloneNode(true);
        base.setAttribute('class','writing-base');
        const mask = svg('mask',{id:'writing-'+i,maskUnits:'userSpaceOnUse',x:0,y:0,width:1024,height:1024});
        ink.setAttribute('mask','url(#writing-'+i+')');ink.setAttribute('fill','currentColor');
        const paths=[];
        for (const points of data[i++]) {
          const d=points.map(([x,y],k)=>(k?'L':'M')+x+' '+(900-y)).join(' ');
          const trace=svg('path',{d,fill:'none',stroke:'white','stroke-width':270,'stroke-linecap':'round','stroke-linejoin':'round',visibility:'hidden'});
          mask.append(trace);paths.push(trace);
        }
        view.append(base,mask,ink);wrap.append(view);group.append(wrap);jobs.push({wrap,paths,ink,mask});
      }
      line.setAttribute('aria-label',words.join(''));
      line.classList.add('written');
      line.replaceChildren(group);
    }
    for (const {wrap,paths,ink,mask} of jobs) {
      for(const path of paths) {
        const length=Math.max(1,path.getTotalLength());
        const duration=Math.min(85,Math.max(36,length*.095));
        path.style.strokeDasharray=String(length);
        path.animate([{strokeDashoffset:length,visibility:'visible'},{strokeDashoffset:0,visibility:'visible'}],
          {duration,delay:wait,fill:'forwards',easing:'ease-in-out'});
        wait+=duration;
      }
      setTimeout(()=>{wrap.classList.add('finished');ink.remove();mask.remove();},wait+20);
      wait+=75;
    }
  }
  if (edition !== 'ink') return;
  writeQuote().catch(()=>{ /* The static text is also the offline and reduced-motion version. */ });

  // Seeded pen marks keep the same composition when a window changes size.
  const TAU=2*Math.PI;
  function seeded(n){
    return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
  }
  function init(canvas){
    const W=canvas.clientWidth,H=canvas.clientHeight;
    if(!W||!H)return null;
    const r=Math.min(2, Math.max(1.25, window.devicePixelRatio || 1));
    canvas.width=W*r;canvas.height=H*r;
    const ctx=canvas.getContext('2d');if(!ctx)return null;ctx.scale(r,r);
    return {W,H,ctx};
  }
  function hills(canvas,amount,accent){
    const field=init(canvas);if(!field)return;
    const {W,H,ctx:c}=field,r=seeded(1593);
    const mobile=W<=660;
    const w=1000,h=360;
    const sx=W/w,sy=H/h;
    c.scale(sx,sy);
    const ink=(v,a)=>'rgba('+(v-6)+','+(v+3)+','+v+','+a+')';
    function line(x,y,u,v,color,width){
      c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
    }
    function dot(x,y,rx,ry,color,theta=0){
      c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,theta,0,TAU);c.fill();
    }
    function ridge(x,start,end,f){
      const seed=f*14.13;
      let k=0;
      for(let i=0;i<7;i++)k+=Math.sin((x+31)*.024*Math.pow(2.17,i)+seed+i*3.4)*Math.pow(.54,i);
      return Math.pow(Math.max(0,1-Math.abs((x-start)/end)),.66)*(1+k*.18);
    }
    function pine(x,y,size,opacity){
      const lean=(r()-.55)*size*.49;
      const tint=ink(42,opacity);
      line(x,y,x+lean,y-size,tint,Math.max(.55,size*.031));
      for(let j=0;j<13;j++){
        const t=.24+j*.059;
        const x0=x+t*lean,y0=y-t*size;
        const dx=(j%2?1:-1)*(.17+r()*.31)*size*(1.12-t);
        line(x0,y0,x0+dx,y0-size*.07,tint,Math.max(.4,.013*size));
        for(let i=0;i<14;i++){
          dot(x0+dx*(.58+.58*r()),y0-size*(.055+.057*r()),size*(.008+r()*.04),size*.013,ink(38,opacity*(.35+r()*.5)),(r()-.5)*.8);
        }
      }
    }
    c.save();
    c.globalAlpha=amount;
    const sunX=mobile?617:680,sunY=mobile?195:93;
    c.save();c.translate(sunX,sunY);c.scale(1,sx/sy);
    c.globalAlpha*=.66;dot(0,0,mobile?21:17,mobile?21:17,accent);c.restore();
    const ranges=mobile?[
      [[544,227,50],[700,186,75],[970,224,60],[795,200,48]],
      [[610,163,46],[735,164,60],[964,220,67],[428,160,19]],
      [[-2,350,32],[520,190,25],[703,163,47],[950,240,73]],
      [[8,215,27],[940,215,58],[813,141,33]]
    ]:[
      [[483,136,62],[597,134,87],[746,184,98],[895,110,48],[990,97,65]],
      [[489,138,50],[689,125,94],[584,136,62],[771,66,46],[980,176,75]],
      [[-12,180,38],[370,260,48],[510,125,40],[580,126,47],[695,123,59],[795,128,76],[941,133,34],[1001,93,80]],
      [[-10,169,38],[389,143,19],[678,121,18],[775,160,46],[907,116,49],[969,110,70],[1040,80,82]]
    ];
    const bases=mobile?[257,271,285,301]:[196,224,260,285];
    ranges.forEach((peaks,j)=>{
      const y=bases[j],v=94-14*j;
      const top=x=>y-Math.max(...peaks.map(([m,s,amp],n)=>amp*ridge(x,m,s,n+5*j)))+.7*Math.sin(.68*x+j);
      for(let pass=0;pass<6;pass++){
        const shade=c.createLinearGradient(0,y-(mobile?67:84),0,y+2);
        shade.addColorStop(0,ink(v,.023+.011*j));shade.addColorStop(.72,ink(v,.011+.007*j));shade.addColorStop(1,ink(v,0));
        c.beginPath();c.moveTo(0,y);
        for(let x=0;x<=w;x+=1)c.lineTo(x,Math.min(y,top(x)+r()*5-2+pass*1.3));
        c.lineTo(w,y);c.fillStyle=shade;c.fill();
      }
      for(let x=0;x<w;x+=.78){
        const yt=top(x),depth=y-yt;
        if(depth<4)continue;
        for(let q=0;q<8;q++){
          const b=r(),yy=yt+depth*b*b;
          const shade=(1-b)*(.07+.043*j);
          const len=Math.min(y-yy,r()*24);
          if(j>0)line(x,yy,x-len*(.4+.3*Math.sin(x/10)),yy+len,ink(v,shade*.41),r()*.7+.14);
          dot(x+r()*4,yy,r()*1.28+.15,r()*.87+.15,ink(v,shade));
        }
        if(j>=2&&depth>12&&r()<.16)pine(x,yt+3,3+r()*8,.25+.09*j);
      }
    });
    for(let i=0;i<365;i++){
      const x=r()*w,y=250+r()*99;
      line(x,y,x+r()*54,y+r()*.65,ink(76,r()*.17),.24+r()*.54);
    }
    const near=(x,y,extent,treeCount)=>{
      const level=u=>y-11*Math.sqrt(Math.max(0,1-((u-x)/extent)**2))-4*Math.sin(.05*u)-1.8*Math.cos(.11*u);
      for(let i=0;i<1200;i++){
        const xx=x-extent+2*r()*extent,yy=level(xx),thick=Math.abs((xx-x)/extent);
        dot(xx,yy+(y-yy)*r(),r()*5+.1,r()*1.6,ink(41,.14+r()*.29),-.1);
        if(i<140)line(xx,y+3+r()*8,xx+r()*25,y+4+r()*8,ink(66,.096),.66);
        if(i<treeCount)pine(xx,yy+4,(1-thick)*48*r()+6,.42+r()*.47);
      }
    };
    near(978,311,157,65);near(-14,327,165,55);
    pine(957,297,65,.85);pine(97,317,51,.78);pine(58,318,70,.87);
    const bx=mobile?528:539,by=mobile?309:304;
    c.save();c.translate(bx,by);c.scale(mobile?1.58:1,mobile?.61:1);
    c.fillStyle='#373930';c.beginPath();c.moveTo(-23,-5);c.quadraticCurveTo(0,-2,22,-7);c.lineTo(14,-1);c.lineTo(-12,0);c.fill();
    c.beginPath();c.moveTo(-9,-5);c.quadraticCurveTo(-6,-17,5,-11);c.lineTo(10,-5);c.fill();
    dot(12,-16,1.4,1.6,ink(35,.93));line(12,-15,11,-6,ink(37,1),2.4);line(9,-19,21,0,ink(29,.8),.69);
    for(let i=0;i<17;i++){const y=r()*6+2;line(-25+r()*35,y,r()*32,y+.2,ink(46,r()*.19),.67)}
    c.restore();
    for(let i=0;i<6;i++){
      const x=(mobile?544:443)+i*14+r()*20,y=(mobile?139:100)+r()*23-Math.sin(i*.75)*13;
      const z=r()*3.3+2.2;
      c.strokeStyle=ink(46,.75);c.lineWidth=.95;c.beginPath();c.moveTo(x-z,y-z*.47);c.quadraticCurveTo(x-z*.5,y-z*.49,x,y);c.quadraticCurveTo(x+z*.36,y-z*.84,x+z*1.36,y-z*.76);c.stroke();
    }
    c.restore();
    const haze=(x,y,rx,ry)=>{
      c.save();c.translate(x,y);c.scale(rx,ry);
      const wash=c.createRadialGradient(0,0,0,0,0,1);
      wash.addColorStop(0,'#f7f5edee');wash.addColorStop(.48,'#f7f5edc9');wash.addColorStop(1,'#f7f5ed00');
      c.fillStyle=wash;c.fillRect(-1,-1,2,2);c.restore();
    };
    haze(861,203,98,129);
    haze(mobile?235:153,155,mobile?370:245,88);
    const grain=c.getImageData(0,0,canvas.width,canvas.height),pixels=grain.data;
    for(let i=0;i<pixels.length;i+=4){
      const a=pixels[i+3];
      if(a>8) pixels[i+3]=Math.max(0,Math.min(255,a*(.78+.43*r())));
      else if(r()<.36){pixels[i]=75;pixels[i+1]=60;pixels[i+2]=36;pixels[i+3]=Math.floor(r()*10);}
    }
    c.putImageData(grain,0,0);
  }
  const canvas=select('#mountains');
  let width=0,height=0,scheduled;
  function paint(){
    if (canvas.clientWidth===width && canvas.clientHeight===height) return;
    width=canvas.clientWidth;height=canvas.clientHeight;
    hills(canvas,1,'#9e3e26');
  }
  function schedule() {
    clearTimeout(scheduled);
    scheduled=setTimeout(paint,125);
  }
  paint();
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(canvas);
  else addEventListener('resize',schedule);
})();

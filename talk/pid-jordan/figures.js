(()=>{
'use strict';
const ns='http://www.w3.org/2000/svg';
const ink='#142745', rule='#c7bead', gold='#b57824', paper='#fbf8f1', colors=['#305797','#a94829',gold];
const tau=2*Math.PI, print=matchMedia('print'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
function svg(tag,attrs,parent) {
 const el=document.createElementNS(ns,tag);
 for(const [key,val] of Object.entries(attrs))el.setAttribute(key,val);
 parent.append(el);return el;
}
function cover(host){
 const chart=svg('svg',{viewBox:'0 0 650 650',width:'100%',height:'100%','aria-hidden':'true'},host);
 const circ=(parent,x,y,r,fill,stroke='none',strokeWidth=1)=>svg('circle',{cx:x,cy:y,r,fill,stroke,'stroke-width':strokeWidth},parent);
 const pos=(x,y,r,a)=>[x+r*Math.cos(a),y+r*Math.sin(a)];
 const rotors=[];
 function orbit(x,y,r,a,color,size,duration){
  const g=svg('g',{},chart),[cx,cy]=pos(x,y,r,a);
  circ(g,cx,cy,size*2,color+'19');circ(g,cx,cy,size,color,paper,2.5);
  rotors.push({g,x,y,duration});
 }
 circ(chart,325,325,303,'none',rule);
 for(let i=0;i<81;i++){
  const a=tau*i/81,[x1,y1]=pos(325,325,303,a),[x2,y2]=pos(325,325,i%9===0?318:i%3===0?312:308,a);
  svg('line',{x1,y1,x2,y2,stroke:i%9===0?gold:rule,'stroke-width':i%9===0?1.8:1},chart);
 }
 const radius=288;
 circ(chart,325,325,radius,ink+'04',ink+'d5',2.3);
 for(let i=0;i<3;i++){
  const k=3-i,color=colors[i],a=-Math.PI/2+i*tau/3,[x,y]=pos(325,325,radius*.533,a),r=radius*.446;
  circ(chart,x,y,r,color+'04',color+'d5',1.85);
  const subs=['₁','₂','₃'];
  const label=svg('text',{x,y:y-r*.64,fill:color,'font-size':21,'font-family':'Cambria, Georgia, serif','text-anchor':'middle'},chart);
  label.textContent='J'+subs[k-1]+'(0)';
  // The k nested disks stand for the strictly increasing kernels of N, ..., N^k in this block.
  for(let j=k;j>0;j--){
   const rr=r*(.22+.41*j/k),cy=y+r*.16+(k-j)*r*.09;
   circ(chart,x,cy,rr,color+'07',color+(j===k?'d5':'ad'),j===k?1.45:1.16);
   orbit(x,cy,rr,a+j*.69,color,3.5,(31+4*j)*(i===1?-1:1));
  }
  const zero=svg('text',{x,y:y+r*.16+(k-1)*r*.09+7,fill:color,'font-size':21,'font-family':'Cambria, Georgia, serif','text-anchor':'middle'},chart);zero.textContent='0';
  orbit(x,y,r,a+.75,color,4.8,(35+i*3)*(i===1?-1:1));
 }
 orbit(325,325,radius,.37,gold,8,42);
 return {paint(t){for(const q of rotors)q.g.setAttribute('transform','rotate('+(t/q.duration*360%360)+' '+q.x+' '+q.y+')')},resize(){},dispose(){}};
}
function mount(root,en=false){
 const host=document.createElement('div');
 host.style.cssText='position:relative;width:100%;height:100%;display:grid;place-items:center;overflow:hidden';
 host.setAttribute('role','img');
 host.setAttribute('aria-label',(en?'The nilpotent Jordan blocks of sizes three, two and one. Nested disks show the increasing kernels inside each block.':'三个幂零若当块的阶数为三、二、一。每个块内的小圆盘表示逐级增长的核。'));
 root.append(host);
 const renderer=cover(host);
 let tick=0,elapsed=0,last=0,dead=false,visible=true;
 function stop(){cancelAnimationFrame(tick);tick=0;last=0}
 function live(){return !dead&&visible&&!document.hidden&&!print.matches&&!reduced.matches}
 function frame(ts){
  if(!live()){stop();return}
  if(!last||ts-last>=55){if(last)elapsed+=(ts-last)/1000;last=ts;renderer.paint(elapsed)}
  tick=requestAnimationFrame(frame);
 }
 function update(){stop();if(dead)return;renderer.resize();renderer.paint(reduced.matches||print.matches?0:elapsed);if(live())tick=requestAnimationFrame(frame)}
 const ro=new ResizeObserver(update);ro.observe(host);
 const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting!==visible){visible=entry.isIntersecting;visible?update():stop()}});io.observe(host);
 document.addEventListener('visibilitychange',update);reduced.addEventListener('change',update);print.addEventListener('change',update);
 update();
 return ()=>{if(dead)return;dead=true;stop();ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',update);reduced.removeEventListener('change',update);print.removeEventListener('change',update);renderer.dispose();host.remove()};
}
window.PidFront={mount};
})();
;
/* The same chains illustrate nilpotent action, cyclic bases and the kernel filtration. */
(() => {
'use strict';
const r=String.raw, seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const choice=(key,values,current)=>`<div class="choices">${values.map(([v,label])=>`<button data-key="${key}" data-value="${v}" aria-pressed="${v===current}">${label}</button>`).join('')}</div>`;
const mat=(rows,hi=-1,col=-1)=>r`\begin{pmatrix}${rows.map((row,i)=>row.map((v,j)=>i===hi||j===col?r`\textcolor{#b36209}{${v}}`:v).join('&')).join('\\\\')}\end{pmatrix}`;
window.PIDFigures=({id,step,t,math,opts})=>{
  const big=tex=>`<div class="big">${math(tex)}</div>`;
  const line=tex=>`<div class="equation">${math(tex)}</div>`;

  const integer=(key,min,max)=>choice(key,Array.from({length:max-min+1},(_,i)=>[i+min,i+min]),opts[key]);
  switch(id){

    case 'block':{
      const k=opts.size,j=Math.min(k,opts.col);
      const values=Array.from({length:k},(_,a)=>Array.from({length:k},(_,b)=>a===b?'\\lambda':a===b-1?'1':'0'));
      return line(r`(e_1,\ldots,e_${k})=(${Array.from({length:k},(_,i)=>i===k-1?'1':i===k-2?'u':'u^{'+(k-i-1)+'}').join(',')})`)+
        `<div class="rowcontrol">${math('k')}${integer('size',2,5)}</div>`+
        `<div class="blockmat">${math(r`J_{${k}}(\lambda)=${mat(values,-1,j-1)}`)}</div>`+
        `<div class="rowcontrol">${math('j')}${integer('col',1,k)}</div>`+
        line(r`Te_{${j}}=\lambda e_{${j}}${j>1?'+e_{'+(j-1)+'}':''}`);
    }
    case 'basis':return big(r`A=\begin{pmatrix}2&1&0\\-1&0&0\\0&0&3\end{pmatrix}`)+(step===1?line(r`v\xrightarrow{A-I}w\xrightarrow{A-I}0`):step===2?line(r`P=\begin{pmatrix}1&1&0\\-1&0&0\\0&0&1\end{pmatrix}\!,\quad J=\begin{pmatrix}1&1&0\\0&1&0\\0&0&3\end{pmatrix}`):'');

    case 'combine':{
      const rows=[[3],[1,2],[1,1,1]],cols=[[2],[1,1]];
      const a=rows[opts.two],b=cols[opts.three],n=Math.max(a.length,b.length);
      const pad=s=>[...Array(n-s.length).fill(0),...s],u=pad(a),v=pad(b),d=u.map((x,i)=>2**x*3**v[i]);
      const chooser=(key,items)=>choice(key,items.map((row,i)=>[i,row.join(' + ')]),opts[key]);
      const table=r`\begin{array}{c|${'c'.repeat(n)}} 2 & ${u.map(k=>'2^{'+k+'}').join('&')}\\ 3 & ${v.map(k=>'3^{'+k+'}').join('&')}\\ \hline d_i & ${d.join('&')} \end{array}`;
      return '<div class="pairs"><div>'+math('3=')+chooser('two',rows)+'</div><div>'+math('2=')+chooser('three',cols)+'</div></div>'+
       big(table)+line('G\\cong '+d.map(v=>'C_{'+v+'}').join('\\oplus '));
    }
    case 'classification':{
      const table=[
        ['','C_9','C_3\\oplus C_3'],
        ['C_8','C_{72}','C_3\\oplus C_{24}'],
        ['C_2\\oplus C_4','C_2\\oplus C_{36}','C_6\\oplus C_{12}'],
        ['C_2^{\\,3}','C_2^{\\,2}\\oplus C_{18}','C_2\\oplus C_6^{\\,2}']
      ];
      return '<table class="orders">'+table.map((row,a)=>'<tr>'+row.map((cell,b)=>!a&&!b?'<th>'+math('G_2\\,\\backslash\\,G_3',false)+'</th>':!a||!b?'<th>'+math(cell,false)+'</th>':'<td>'+math(cell,false)+'</td>').join('')+'</tr>').join('')+'</table>'+line(r`C_d^{\,k}=\underbrace{C_d\oplus\cdots\oplus C_d}_{k}.`);
    }
  }
};
})();


;
/* A deterministic ink landscape. Coordinates follow the mountain-and-water composition. */
(() => {
  'use strict';
  window.paintJianghu = function paintJianghu(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    if (!ctx || !w || !h) return;
    const mobile = h > w*1.2, W = mobile ? 840 : 1440, H = 780;
    const scaleX = w/W, scaleY = (mobile ? h*.51 : h)/H, offsetY = mobile ? h*.49 : 0;
    let seed = 19740813;
    function rand() { seed=(Math.imul(1664525,seed)+1013904223)>>>0; return seed/4294967296; }
    const range=(a,b)=>a+(b-a)*rand(), tau=2*Math.PI;
    function hash(i,s) { let a=Math.imul(i+331,1597334677)^Math.imul(s,3812015801); a=Math.imul(a^(a>>>16),2246822507); return ((a^(a>>>13))>>>0)/4294967295; }
    function noise(x,s) { const i=Math.floor(x), t=x-i, u=t*t*(3-2*t); return hash(i,s)*(1-u)+hash(i+1,s)*u; }
    const rgba=(a,v)=>'rgba('+a.join(',')+','+v+')';
    function stroke(points,color,width) {
      ctx.beginPath(); ctx.moveTo(...points[0]); for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]); ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
    }
    function shape(points,color) {
      ctx.beginPath();ctx.moveTo(...points[0]); for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);ctx.closePath();ctx.fillStyle=color;ctx.fill();
    }
    function dab(x,y,rx,ry,angle,color){
      ctx.beginPath();ctx.ellipse(x,y,Math.max(.15,rx),Math.max(.13,ry),angle,0,tau);ctx.fillStyle=color;ctx.fill();
    }
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    ctx.fillStyle='#f7f1e2';ctx.fillRect(0,0,w,h);
    // Individual paper fibres remain visible in the empty portion of a tall sheet.
    ctx.save();ctx.scale(w/1000,h/(1000*h/w));
    const pageH=1000*h/w;
    for(let i=0;i<Math.min(12500,Math.round(pageH*9));i++){
      const x=range(0,1000),y=range(0,pageH);
      dab(x,y,range(.27,1.4),range(.13,.36),range(-1.2,1.2),rand()<.58?'rgba(133,112,73,.062)':'rgba(255,255,251,.23)');
    }
    ctx.restore();
    ctx.setTransform(scaleX,0,0,scaleY,0,offsetY);ctx.lineCap='round';ctx.lineJoin='round';
    // The solar disk follows the printed aspect ratio, including on portrait paper.
    const sunX=W*(mobile?.70:.349),sunY=mobile?213:259,sunR=mobile?34:39;
    ctx.save();ctx.translate(sunX,sunY);ctx.scale(1,scaleX/scaleY);
    const red=ctx.createLinearGradient(0,-sunR,0,sunR);red.addColorStop(0,'#b9533e');red.addColorStop(.58,'#c16853');red.addColorStop(1,'#d59d7c');
    ctx.beginPath();for(let i=0;i<=145;i++){const a=tau*i/145,r=sunR+range(-.4,.4);i?ctx.lineTo(r*Math.cos(a),r*Math.sin(a)):ctx.moveTo(r,0)}
    ctx.fillStyle=red;ctx.fill();ctx.clip();
    for(let i=0;i<850;i++)dab(range(-sunR,sunR),range(-sunR,sunR),range(.2,1.2),range(.13,.4),0,'rgba(249,234,205,.16)');
    ctx.restore();
    // A ridge is first washed as a whole; folds then descend from its actual crest.
    function mountains(anchors,base,tone,opacity,seedId,detail){
      const knots=anchors.map(([x,y])=>[x*W,y]);
      function ridge(x){
        let i=1;while(i<knots.length-1&&knots[i][0]<x)i++;
        const [ax,ay]=knots[i-1],[bx,by]=knots[i],t=Math.max(0,Math.min(1,(x-ax)/(bx-ax)));
        const v=ay+(by-ay)*(t*t*(3-2*t)*.54+t*.46);
        const teeth=(noise(x/56,seedId)-.5)*18+(noise(x/19,seedId+3)-.5)*8+(noise(x/6,seedId+5)-.5)*3.2;
        return v+teeth*detail;
      }
      const line=[];for(let x=-8;x<W+10;x+=3)line.push([x,ridge(x)]);
      const grad=ctx.createLinearGradient(0,Math.min(...knots.map(k=>k[1])),0,base);
      grad.addColorStop(0,rgba(tone,opacity));grad.addColorStop(.50,rgba(tone,opacity*.72));grad.addColorStop(.82,rgba(tone,opacity*.18));grad.addColorStop(1,rgba(tone,0));
      ctx.save();ctx.beginPath();ctx.moveTo(-12,base);for(const p of line)ctx.lineTo(...p);ctx.lineTo(W+12,base);ctx.closePath();ctx.fillStyle=grad;ctx.fill();ctx.clip();
      const groups=Math.round(W/(detail>.8?36:59));
      for(let i=0;i<groups;i++){
        const x=range(-12,W+8),y=ridge(x)-2;
        const span=Math.min(base-y,range(43,147)*(.52+.56*detail));
        const lean=range(8,42)*(ridge(x+4)>ridge(x-4)?1:-1);
        const width=range(4,21),strands=Math.round(range(2,7));
        const fold=ctx.createLinearGradient(x,y,x+lean,y+span);
        fold.addColorStop(0,rgba(tone,opacity*.19));fold.addColorStop(1,rgba(tone,0));
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+lean*.19,y+span*.48,x+lean,y+span);
        ctx.quadraticCurveTo(x+lean*.16+width,y+span*.35,x+width*.30,y);ctx.fillStyle=fold;ctx.fill();
        for(let j=0;j<strands;j++){
          const xx=x+range(-3,width*.7),yy=ridge(xx)+range(1,12),dy=span*range(.31,.97),dx=lean*dy/span;
          const path=[];for(let k=0;k<=10;k++){const t=k/10;path.push([xx+dx*t*t+(noise(t*3+i,j+91)-.5)*6*t,yy+dy*t]);}
          stroke(path,rgba(tone,opacity*range(.10,.32)),range(.38,1.1)*detail);
        }
      }
      // Moss gathers in broken groups, rather than in an evenly outlined border.
      for(let i=0;i<W*.36*detail;i++){
        const x=range(0,W),a=noise(x/45,seedId+13);if(a<.48)continue;
        const dy=Math.pow(rand(),2)*32;
        dab(x,ridge(x)+dy,range(.4,2.7)*detail,range(.3,1.2)*detail,range(-1.1,1.1),rgba(tone,opacity*range(.23,.72)));
      }
      ctx.restore();
    }
    mountains([[-.02,346],[.06,302],[.12,326],[.20,279],[.245,282],[.31,341],[.385,312],[.414,328],[.453,324],[.505,396],[.57,414],[.64,523],[.72,536],[.81,556],[.94,537],[1.02,560]],620,[99,125,128],.23,9,.6);
    mountains([[-.02,407],[.04,344],[.09,360],[.135,313],[.178,365],[.203,348],[.263,420],[.292,403],[.353,389],[.385,420],[.42,429],[.47,480],[.51,457],[.555,498],[.64,540],[.72,589],[.82,583],[.93,551],[1.02,570]],675,[82,108,111],.37,19,.89);
    mountains([[-.03,458],[.048,390],[.085,421],[.14,386],[.196,448],[.227,421],[.272,438],[.323,505],[.351,487],[.402,537],[.458,514],[.491,521],[.55,579],[.69,637],[.78,651],[.86,620],[.90,629],[.968,598],[1.03,633]],710,[65,92,94],.49,27,1.14);
    // River mist is built from horizontal paper washes with vanishing ends.
    for(let i=0;i<30;i++){
      const x=range(-W*.09,W*.96),y=range(485,697),a=range(18,90);
      const fog=ctx.createLinearGradient(x-a,y,x+a,y);fog.addColorStop(0,'rgba(250,245,232,0)');fog.addColorStop(.46,'rgba(250,245,232,.36)');fog.addColorStop(1,'rgba(250,245,232,0)');
      dab(x,y,a,range(.7,2.7),range(-.028,.028),fog);
    }
    mountains([[-.03,593],[.047,581],[.105,590],[.16,542],[.195,557],[.21,553],[.267,584],[.309,566],[.356,600],[.401,588],[.477,625],[.511,618],[.562,658],[.65,673],[.72,690],[.79,659],[.865,647],[.895,660],[.957,631],[1.03,619]],795,[45,68,68],.59,57,1.28);
    // A single contiguous rock carries both the pine roots and the traveller.
    const cliffX=W*(mobile?.365:.29), shelf=538;
    const profile=[
      [-20,633],[cliffX*.105,615],[cliffX*.20,597],[cliffX*.35,584],[cliffX*.48,566],[cliffX*.61,564],
      [cliffX*.70,550],[cliffX*.78,553],[cliffX*.855,542],[cliffX*.92,544],[cliffX*.963,538],[cliffX,538],
      [cliffX*.98,548],[cliffX*.91,553],[cliffX*.84,573],[cliffX*.82,585],[cliffX*.77,592],
      [cliffX*.69,618],[cliffX*.71,623],[cliffX*.64,644],[cliffX*.62,659],[cliffX*.57,665],[cliffX*.55,689],
      [cliffX*.39,712],[cliffX*.37,730],[cliffX*.26,742],[cliffX*.18,777],[cliffX*.09,792],[-20,798]];
    const crag=ctx.createLinearGradient(0,535,cliffX*.2,797);
    crag.addColorStop(0,'#44514c');crag.addColorStop(.30,'#62706a');crag.addColorStop(.74,'#84928a');crag.addColorStop(1,'#a8b1a6');
    shape(profile,crag);ctx.save();ctx.clip();
    for(let i=0;i<160;i++){
      const x=range(-35,cliffX+39),y=range(538,770),dx=range(-72,-20),dy=range(21,122);
      const s=range(0,1);const g=ctx.createLinearGradient(x,y,x+dx,y+dy);g.addColorStop(0,s<.58?'rgba(35,47,43,.17)':'rgba(239,229,203,.42)');g.addColorStop(1,s<.58?'rgba(35,47,43,0)':'rgba(239,229,203,0)');
      const d=range(1,8);shape([[x,y],[x+2*d,y-2],[x+dx*.35+d,y+dy*.53],[x+dx,y+dy],[x+dx*.55,y+dy*.48]],g);
    }
    for(let i=0;i<590;i++){const x=range(0,cliffX),y=range(539,783);stroke([[x,y],[x-2,y+4],[x-range(4,17),y+range(8,35)]],rand()<.45?'rgba(33,44,38,.12)':'rgba(245,238,218,.18)',range(.35,1.15))}
    ctx.restore();
    stroke(profile.slice(0,12),'rgba(41,52,45,.77)',2);
    // Each needle cushion grows at the end of a crooked branch. Exposed bark stays angular.
    const px=cliffX*.48,py=567,ps=mobile?.85:1.02;
    ctx.save();ctx.translate(px,py);ctx.scale(ps,ps);
    const bark='#39433c';
    function limb(points,widths){
      const left=[],right=[];
      for(let i=0;i<points.length;i++){
        const p=points[i],a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
        left.push([p[0]+nx*widths[i],p[1]+ny*widths[i]]);right.push([p[0]-nx*widths[i],p[1]-ny*widths[i]]);
      }
      shape(left.concat(right.reverse()),bark);
      stroke(left,'rgba(125,127,103,.79)',1.2);
    }
    function foliage(x,y,size){
      for(let j=0;j<7;j++){
        const cx=x+range(-size,size),cy=y+range(-size*.24,size*.25),rr=range(.30,.63)*size;
        dab(cx,cy,rr,rr*.32,range(-.22,.22),'rgba(44,63,51,.63)');
        for(let k=0;k<24;k++){
          const xx=cx+range(-rr*.75,rr*.75),yy=cy+range(-rr*.11,rr*.12),a=range(-3.25,-.05),l=range(2.2,rr*.66);
          stroke([[xx,yy],[xx+l*Math.cos(a),yy+l*Math.sin(a)]],rand()<.32?'rgba(97,109,85,.62)':'rgba(44,59,47,.83)',range(.5,1.2));
        }
      }
    }
    limb([[-20,6],[-3,0],[8,-25],[-8,-45],[-4,-69],[18,-92],[23,-121],[16,-147],[29,-163]],[6,12,10,8,7,5.5,3.6,2.3,.7]);
    for(let i=0;i<8;i++){const d=i%2===0?-1:1;stroke([[2,-2],[d*range(8,17),1],[d*range(19,42),range(3,10)]],bark,range(.8,2.6))}
    const branches=[
      [[1,-61],[-18,-70],[-38,-63],[-65,-72],[-90,-70]],
      [[-5,-72],[1,-83],[-23,-88],[-42,-106],[-65,-101]],
      [[12,-90],[34,-96],[56,-88],[72,-103],[94,-100]],
      [[22,-114],[0,-119],[-13,-140],[-44,-135]],
      [[22,-129],[43,-140],[60,-133],[77,-142]],
      [[16,-145],[23,-159],[12,-175],[-6,-176]],
      [[26,-161],[41,-177],[61,-176]]
    ];
    for(const pts of branches){
      limb(pts,pts.map((_,i)=>4.5*(1-i/(pts.length-.4))+.28));
      const tip=pts[pts.length-1],prev=pts[pts.length-2];foliage(tip[0],tip[1]-3,range(15,24));
      const x=prev[0]+range(-9,9),y=prev[1]-range(5,16);stroke([prev,[x,y]],bark,1.5);foliage(x,y,range(9,15));
    }
    ctx.restore();
    // A pea-sized head, tied hair, scabbard, robe and two feet make the figure read at a glance.
    const fx=cliffX*.965,fy=shelf-.7,sz=mobile?.81:.91;
    ctx.save();ctx.translate(fx,fy);ctx.scale(sz,sz);
    const figure='#303b36';stroke([[-2,-4],[-3,0],[-5,0]],figure,1.65);stroke([[2,-4],[3.5,0],[5,0]],figure,1.45);
    shape([[-3,-18],[1,-19],[3,-16],[3,-11],[6,-4],[1,-3],[-1,-4],[-4.5,-3],[-7,-5],[-4,-12]],figure);
    stroke([[0,-17],[3,-12],[6,-11]],figure,1.8);
    stroke([[-6,-25],[-1,-16],[6,-4]],'#39443b',1.5);stroke([[-5.5,-23],[-7,-21]],figure,1.3);
    dab(-.35,-21,2.9,3.15,0,figure);dab(-1.3,-24.3,1.5,1.4,0,figure);
    stroke([[-2,-22],[-5,-20],[-8,-21]],figure,.9);ctx.restore();
    // Distant geese form an open, uneven echelon, kept clear of the inscription.
    const birdX=W*(mobile?.47:.385),birdY=mobile?192:197;
    for(let i=0;i<5;i++){
      const x=birdX+i*(mobile?12:15),y=birdY+Math.sin(i*.64)*8-i*2.3,s=1-i*.09;
      ctx.beginPath();ctx.moveTo(x-4.8*s,y-1.6*s);ctx.quadraticCurveTo(x-2*s,y-1.8*s,x,y+1.1*s);
      ctx.quadraticCurveTo(x+1.1*s,y-1.5*s,x+4*s,y-3.1*s);ctx.strokeStyle='rgba(65,74,66,.71)';ctx.lineWidth=.95*s;ctx.stroke();
    }
    ctx.restore();
  };
})();
;

/* The last two leaves are lecture-controlled, with no forced advance. */
(()=>{
const chapters=[
 ['一','分合篇','万殊之中，求其所同。','两门若共一人，便是一门。',
  'One and many','Amid ten thousand forms, seek what they share.','Two schools that share a disciple are one.',
  '同一等价关系下，两个等价类若有交集，就必相等。'],
 ['二','化形篇','一人左乘，满门易位。','欲知来者为谁，但看幺元何往。',
  'Changing forms','One left translation permutes the whole company.','To know the mover, follow the identity.',
  '左乘给出群上的置换。幺元在左乘下的像，恰是左乘它的群元。'],
 ['三','归一篇','凡归于一者，尽收于核。','化核为一，则商与像同形。',
  'Returning to one','All who reach the identity form the kernel.','Make them one, and the quotient mirrors the image.',
  '群同态的核是幺元的原像，原群对核的商群与像同构。'],
 ['四','乘势篇','一身之所至，千招共一轨。','两招若同归，惟差守身一式。',
  'The art of motion','From one stance, a thousand moves trace one orbit.','Moves with one end differ by a move that fixes the start.',
  '固定起点，两群元将它送到同一点，当且仅当它们属于稳定子群的同一左陪集。'],
 ['五','铸环篇','门内相减不出，左右乘之不离。','举一门而归于零，余类自成环。',
  'Forging a ring','Close under differences and products from either side.','Send the ideal to zero. Its cosets form a ring.',
  '非空子集对减法封闭，且能吸收环中任意元素的左右乘法，就成为双边理想，可以据此作商环。'],
 ['六','辨素篇','素者，两因在外，其积亦在外。','极大者，商中非零之元皆可逆。',
  'Testing the ideal','Outside a prime ideal, products stay outside.','Modulo a maximal ideal, every nonzero class has an inverse.',
  '在交换幺环中，真理想为素当且仅当商环为整环，为极大当且仅当商环为域。'],
 ['七','析因篇','析之又析，至不可约而止。','序可易，伴可换，诸因重数不移。',
  'The final factors','Split until no factor yields.','Order and associates may change. Multiplicities endure.',
  '在唯一分解整环中，非零非单位元的不可约分解只差因子的次序和相伴。'],
 ['八','观微篇','两数相加，深浅不齐则从浅。','是故惟其同深，乃有相消之机。',
  'Measuring depth','Add two terms of unequal depth. The shallower prevails.','Only equal depths can yield a deeper sum.',
  '两项赋值不同时，和的赋值等于较小者。两项赋值相同，和的赋值才可能严格增大。'],
 ['九','归元篇','以整数观群，以多项式观变。','入门虽二，其法惟一，皆以循环为宗。',
  'Two paths, one art','Study groups through integers, maps through polynomials.','Two paths, one art. Split the module into cyclic parts.',
  '有限阿贝尔群是整数模，有限维线性变换给出一元多项式环上的模。两者都可用主理想整环上的有限生成模结构定理分解为循环模。']
];
const seal=label=>`<span class="red-seal">${label}</span>`;
const inscription=(en)=>{
 const lines=['天之道','损有余而补不足','是故虚胜实','不足胜有余'];
 let count=0;
 const verse=en?'<div class="verse-en"><p>The way of Heaven</p><p>takes from abundance<br>and gives to need.</p><p>Thus the yielding overcomes the firm,<br>and the little prevails over the many.</p></div>':
 `<div class="verse" aria-label="天之道，损有余而补不足。是故虚胜实，不足胜有余。">${lines.map((s,i)=>`<span class="verse-line" aria-hidden="true">${Array.from(s).map(c=>`<i style="--delay:${(count++*.175+i*.38).toFixed(3)}s">${c}</i>`).join('')}<em>${i%2?'。':'，'}</em></span>`).join('')}${seal('卷末')}</div>`;
 return `<section class="epilogue"><canvas aria-hidden="true"></canvas>${verse}</section>`;
};
function phrase(text){
  return text.replace(/([^，。])([，。])/g,(_,last,mark)=>'<span class="cadence">'+last+'<span class="cinnabar">'+mark+'</span></span>');
}
function article(row,en){
  const [n,title,one,two,eng,a,b,note]=row;
  const hint=en?'':' title="'+note+'"';
  return '<section class="art-chapter"'+hint+'><h3><b>'+n+'</b>'+(en?eng:title)+'</h3><p>'+(en?a:phrase(one))+'</p><p>'+(en?b:phrase(two))+'</p></section>';
}
const leaf=(side,rows,en)=>`<article class="leaf ${side}"><div class="frame">
 ${side==='right'?`<header class="manual-title"><span>${en?'Algebra I':'代数学'}</span><strong>${en?'Nine maxims':'心法总纲'}</strong>${seal('壹')}</header>`:''}
 ${rows.map(row=>article(row,en)).join('')}
 </div><span class="signature">${en?(side==='right'?'Volume I　·　Groups':'Volume II　·　Rings and modules'):(side==='right'?'上卷　群论':'下卷　环与模')}</span></article>`;
function manual(en){
 return `<section class="archive ${en?'english':''}"><div class="codex-book">${leaf('right',chapters.slice(0,4),en)}${leaf('left',chapters.slice(4),en)}<i class="binding" aria-hidden="true"></i></div></section>`;
}
function draw(canvas){
 let task=0;
 const paint=()=>{
   const rect=canvas.getBoundingClientRect();
   if(!rect.width||!rect.height)return;
   const scale=Math.min(2,Math.max(1,devicePixelRatio),3000/Math.max(rect.width,rect.height));
   const w=Math.round(rect.width*scale),h=Math.round(rect.height*scale);
   if(canvas.width===w&&canvas.height===h)return;
   canvas.width=w;canvas.height=h;window.paintJianghu(canvas);
 };
 const ro=new ResizeObserver(()=>{clearTimeout(task);task=setTimeout(paint,100)});
 ro.observe(canvas);paint();
 return ()=>{clearTimeout(task);ro.disconnect()};
}
window.PIDFinale={inscription,manual,draw};
})();

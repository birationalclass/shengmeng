/* One-dimensional dynamics. The left lattice records a signed elliptic
   parameter, the right orbit graph records its actual x-coordinate. */
(() => {
  'use strict';
  const active = new WeakMap();
  const {PI, sin, cos, sqrt, min, max, abs, floor, round, log, hypot} = Math;
  const clamp=(x,a=0,b=1)=>max(a,min(b,x));
  const mix=(a,b,t)=>a+(b-a)*t;
  const ease=x=>(x=clamp(x), x*x*(3-2*x));
  const sq=([x,y])=>[x*x-y*y-1, 2*x*y];
  const fmt=(x,n=2)=> (abs(x)<.5*10**(-n)?0:x).toFixed(n).replace('-','−');
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const signed=u=>u>0 ? u-Math.ceil(u-.5) : u+Math.ceil(-u-.5);

  // x = wp(Omega*u; 4,0) for y²=x³−x. Evaluate the Laurent expansion
  // near 0, then duplicate 1/x nine times to avoid overflow at infinity.
  function quotient(u){
    u=abs(signed(u));
    if(u<1e-12)return '∞';
    const w=(2.62205755429211981*u/512)**2;
    let h=w/(1+w*w/5+w**4/75);
    for(let i=0;i<9;i++)h=4*h*(1-h*h)/(1+h*h)**2;
    return u===.5?'1':'≈ '+fmt(1/h);
  }
  const frac=k=>k===0?'0':(k<0?'−':'')+({1:'1/20',2:'1/10',4:'1/5',8:'2/5'})[abs(k)];

  // A bounded, symmetric escape-time image. For points in the immediate
  // basin, |z|<.16 is a trapping disk for f². The number of iterates
  // needed to reach it gives the interior a smooth depth scale.
  function julia(w,h,p,theme){
    const {paper,surface,metal,bright,wash}=theme;
    const dst=document.createElement('canvas');
    dst.width=w;dst.height=h;
    const cx=dst.getContext('2d');
    const image=cx.createImageData(w,h),data=image.data;
    const night=rgb(paper)[0]<80;
    const ramps=[paper,wash,surface[4],surface[3],surface[2],surface[1],surface[0],bright,metal].map(rgb);
    function gradient(ST){
      const arr=new Uint32Array(1025);
      for(let i=0,j=0;i<=1024;i++){
        const f=i/1024;
        while(ST[j+1][0]<f)j++;
        const a=ST[j],b=ST[j+1],t=(f-a[0])/(b[0]-a[0]);
        const c=k=>mix(ramps[a[1]][k],ramps[b[1]][k],t);
        arr[i]=round(c(0))+round(c(1))*256+round(c(2))*65536;
      }
      return arr;
    }
    const outside=gradient(night?[[0,0],[.23,1],[.7,5],[.9,7],[1,2]]:[[0,0],[.28,1],[.65,3],[.94,7],[1,5]]);
    const inside=gradient(night?[[0,3],[.6,4],[.87,6],[1,8]]:[[0,6],[.55,5],[.90,4],[1,8]]);
    const lx=(w-1)/2,ly=(h-1)/2;
    for(let j=0;j<=ly;j++){
      const y0=(ly-j)/p;
      for(let i=0;i<=lx;i++){
        let x=(i-lx)/p,y=y0,d=x*x+y*y,k=0;
        while(d<=64 && d>.0256 && k<115){
          const nx=x*x-y*y-1;
          y=2*x*y;x=nx;d=x*x+y*y;k++;
        }
        let color;
        if(d>64){
          const a=max(0,k+1-log(.5*log(d))/Math.LN2);
          const tint=1-Math.exp(-a*.093);
          const wave=.045*(.45+.55*tint)*cos(a*PI*2);
          color=outside[round(1024*clamp(tint+wave))];
        }else{
          const a=k-2*log(max(.01,-.5*log(max(d,1e-24))-.693147))/Math.LN2;
          color=inside[round(1024*clamp(1-Math.exp(-.053*(a+6))))];
        }
        const pos=(j*w+i)*4;
        data[pos]=color&255;data[pos+1]=(color>>8)&255;data[pos+2]=color>>16;data[pos+3]=255;
        data.copyWithin((j*w+w-1-i)*4,pos,pos+4);
      }
      data.copyWithin((h-1-j)*4*w,j*4*w,(j+1)*4*w);
    }
    cx.putImageData(image,0,0);
    return dst;
  }
  window.complexView=function(host,kind,step=0,en=false,state=null){
    active.get(host)?.();
    const theme=window.cqTheme.active;
    const {ink,contrast,accent,bright,paper,dim,rule,metal,wash,surface}=theme;
    const say=(cn,eng)=>en?eng:cn;
    const basil=kind==='basilica';
    const doc=host.ownerDocument;
    const events=new AbortController();
    const on=(el,name,fn)=>el.addEventListener(name,fn,{signal:events.signal});
    const still=matchMedia('(prefers-reduced-motion: reduce)');
    const el=(tag,parent,css,txt='')=>{
      const node=doc.createElement(tag);
      node.style.cssText=css;node.textContent=txt;parent.append(node);return node;
    };
    const box=el('div',host,'position:absolute;inset:0;display:flex;flex-direction:column;overflow:hidden;user-select:none;-webkit-user-select:none;');
    const pane=el('div',box,'position:relative;flex:1;min-height:0;');
    const canvas=el('canvas',pane,'position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:'+(step?'pointer':basil?'crosshair':'ew-resize'));
    const c=canvas.getContext('2d');
    const title=basil?say('填充 Julia 集与二次迭代','Filled Julia set and quadratic iteration'):say('椭圆曲线倍点及其商轨道','Doubling on the elliptic curve and its quotient orbit');
    canvas.tabIndex=0;canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',title);
    canvas.title=step?say('单击推进一步','Click for one iterate'):basil?say('拖动选择复数','Drag to choose a complex number'):say('在方格中拖动实参数 u','Drag in the grid to change real u');
    const bar=el('div',box,'display:flex;align-items:center;justify-content:center;min-height:36px;padding:4px 0;white-space:nowrap;border-top:1px solid '+rule+';color:'+ink+';font:500 14px/1.25 var(--ui,system-ui);font-variant-numeric:tabular-nums;');
    const readout=el('span',bar,'text-align:center;');
    const update=(node,str)=>{if(node.textContent!==str)node.textContent=str};
    const btn=(txt,aria,fn)=>{
      const b=el('button',bar,'appearance:none;cursor:pointer;background:'+paper+';color:'+ink+';padding:3px 7px;min-height:29px;min-width:29px;border:1px solid '+rule+';border-radius:5px;font:inherit;',txt);
      b.type='button';b.setAttribute('aria-label',aria);b.title=aria;
      on(b,'pointerenter',()=>b.style.background=wash);
      on(b,'pointerleave',()=>b.style.background=paper);
      on(b,'keydown',e=>{if(['Enter',' '].includes(e.key))e.stopPropagation()});
      on(b,'click',()=>{fn();redraw()});return b;
    };
    let w=0,h=0,S=1,unit=1,frame=0,prev=0,closed=false,tile=null,drag=null;
    let z=[.32,.43],u=.17,turn=0,phase=0,play=!still.matches;
    if(state?.kind===kind&&state.step===step)({z,u,turn,phase,play}=state);
    let playBtn,slider,pick;
    const count=step===2?4:2;
    const iter=i=>i<count?i:count-2+(i-count)%2;
    function forward(){turn++;play=false;phase=0;prev=0;redraw()}
    function reset(){
      turn=phase=prev=0;play=!still.matches;
      z=[.32,.43];u=.17;if(slider)slider.value=u;
    }
    if(step){
      const hint=say('自动播放或暂停','Play or pause');
      playBtn=btn('',hint,()=>{play=!play;prev=0});
      btn(say('下一步','Next'),say('迭代一次','One iterate'),forward);
    }else if(!basil){
      slider=el('input',bar,'width:0;min-width:60px;flex:1;max-width:230px;cursor:ew-resize;accent-color:'+accent+';margin:0;');
      slider.type='range';slider.min='-.5';slider.max='.5';slider.step='.005';slider.value=u;
      slider.setAttribute('aria-label',say('归一化的实参数 u','Normalized real parameter u'));
      on(slider,'input',()=>{u=+slider.value;redraw()});
      on(slider,'keydown',e=>{if(e.key.length>1)e.stopPropagation()});
    }
    btn('↻',say('复位','Reset'),reset);

    function line(pts,col=ink,a=1,l=1,dash=[]){
      c.globalAlpha=a;c.lineWidth=l*S;c.strokeStyle=col;c.setLineDash(dash);
      c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
    }
    function dot([x,y],col,r=4.6,focus=false){
      const ring=(rad,tint,alpha=1)=>{
        c.globalAlpha=alpha;c.fillStyle=tint;c.beginPath();c.arc(x,y,rad*S,0,2*PI);c.fill();
      };
      if(focus){ring(r+8,col,.19);ring(r+4,col,.35)}
      ring(r+2,paper);ring(r+.6,col);ring(r*.32,paper,.93);
    }
    function txt(x,y,str,col=ink,fs=16,italic=false,halo=false,cap=2*w){
      c.font=(italic?'italic ':'500 ')+max(12,fs*S)+'px '+(italic?'Georgia,serif':'system-ui,sans-serif');
      c.fillStyle=col;c.globalAlpha=1;
      if(halo){c.strokeStyle=paper;c.setLineDash([]);c.lineWidth=4*S;c.strokeText(str,x,y,cap)}
      c.fillText(str,x,y,cap);
    }
    function tip(x,y,a,color,alpha=1){
      const d=7*S;
      c.fillStyle=color;c.globalAlpha=alpha;c.beginPath();c.moveTo(x,y);
      for(const b of [a+.44,a-.44])c.lineTo(x-d*cos(b),y-d*sin(b));c.fill();
    }
    function curve(A,M,B,color,hot=false){
      const at=t=>[0,1].map(i=>(1-t)**2*A[i]+2*t*(1-t)*M[i]+t*t*B[i]);
      const pts=Array.from({length:39},(_,i)=>at(i/38));
      line(pts,paper,.72,hot?4:3);
      line(pts,color,hot?1:.62,hot?2.25:1.45);
      const p=at(.53),q=at(.51);
      tip(p[0],p[1],Math.atan2(p[1]-q[1],p[0]-q[0]),color);
      if(hot&&phase>.02)dot(at(ease(phase)),metal,2.8);
    }
    function drawBasil(){
      const ox=w/2,oy=h/2;
      const point=([x,y])=>[ox+x*unit,oy-y*unit];
      c.globalAlpha=1;c.drawImage(tile,0,0,w,h);
      line([[9*S,oy],[w-9*S,oy]],ink,.32,1,[4,4]);
      line([[ox,8*S],[ox,h-8*S]],ink,.25,1,[4,4]);
      if(!step){
        const inside=(P,margin)=>[clamp(P[0],margin,w-margin),clamp(P[1],margin,h-margin)];
        pick=(x,y)=>z=[(x-ox)/unit,(oy-y)/unit];
        const dest=sq(z),A=point(z),raw=point(dest);
        const k=min(1,(ox-11*S)/max(.001,abs(raw[0]-ox)),(oy-11*S)/max(.001,abs(raw[1]-oy)));
        const B=[ox+(raw[0]-ox)*k,oy+(raw[1]-oy)*k];
        line([A,B],paper,.88,3.4);line([A,B],contrast,.87,1.65,[4,3]);
        if(k<1)tip(B[0],B[1],Math.atan2(raw[1]-oy,raw[0]-ox),contrast);
        else dot(B,contrast,4.9,true);
        dot(inside(A,6*S),accent,4.9,true);
        const num=([x,y])=>fmt(x)+(y<-.005?'−':'+')+fmt(abs(y))+'i';
        const str='z = '+num(z)+'    →    '+(w>390?'f(z) = ':'')+num(dest);
        update(readout,str);
        // Fit point tags inside the plot and keep them apart even at
        // fixed points and when either point reaches the edge.
        const occupied=[A,B].map(([x,y])=>[x,y,10*S,10*S]);
        function tag([x,y],s,color,size,hw,candidates){
          const hh=12*S;
          for(const [dx,dy] of candidates){
            const q=clamp(x+dx*S,hw+1,w-hw-1),r=clamp(y+dy*S,hh+1,h-hh-1);
            if(occupied.some(([a,b,wr,hr])=>abs(q-a)<hw+wr&&abs(r-b)<hh+hr))continue;
            txt(q,r,s,color,size,true,true);
            occupied.push([q,r,hw,hh]);break;
          }
        }
        const opts=[[0,-25],[0,25],[37,0],[-37,0],[31,26],[-31,26],[31,-26],[-31,-26],[0,49],[0,-49]];
        tag(B,'f(z)',contrast,18,19*S,opts);
        tag(A,'z',accent,18,10*S,[[0,-25],[0,25],[23,0],[-23,0],...opts]);
        tag([w-21*S,oy],'Re',dim,14,14*S,[[0,17],[0,-17]]);
        tag([ox,14*S],'Im',dim,14,14*S,[[20,0],[-20,0]]);
        return;
      }
      const labels=step===2?['√2','1','0','−1']:['0','−1'];
      const pts=(step===2?[sqrt(2),1,0,-1]:[0,-1]).map(x=>point([x,0]));
      const id=iter(turn);
      for(let i=0;i<count;i++){
        const A=pts[i],B=pts[iter(i+1)];
        const dy=i===count-1?1:-1;
        const height=min(h*.29,max(22*S,abs(A[0]-B[0])*.46));
        curve(A,[(A[0]+B[0])/2,oy+height*dy],B,i>=count-2?accent:contrast,i===id);
      }
      pts.forEach((p,i)=>{
        const color=i>=count-2?accent:contrast;
        dot(p,i===id?metal:color,i===id?6.4:4.3,i===id);
        txt(p[0],p[1]+(i>=count-2?1:-1)*24*S,labels[i],ink,19,false,true);
      });
      update(readout,labels[id]+'   →   '+labels[iter(turn+1)]);
    }

    function drawLattes(){
      const id=iter(turn);
      const units=step===2?[1,2,4,8]:[4,8];
      const sign=turn<count?1:(floor((turn-count+2)/2)%2?-1:1);
      const a=step?units[id]*sign/20:u;
      const b=signed(2*a);
      const next=iter(turn+1);
      const gap=clamp(w*.03,9,18),wide=w>423;
      const side=min(.511*w,h-56*S);
      const left=(w-side-min(w*.40,207*S)-gap)/2;
      const ox=left+side/2,oy=h/2;
      const gx=t=>ox+side*t;
      const x1=left+side+gap,x2=w-max(left,4),col=x2-x1;
      const top=oy-side/2;
      const grid=c.createLinearGradient(left,top,left+side,top+side);
      grid.addColorStop(0,wash);grid.addColorStop(.5,paper);grid.addColorStop(1,wash);
      c.globalAlpha=1;c.fillStyle=grid;c.fillRect(left,top,side,side);
      const cells=side<230?10:20;
      for(let k=0;k<=cells;k++){
        const t=side*k/cells;
        const opacity=(k===0||k===cells)?.56:(k===cells/2?.62:.145);
        line([[left+t,top],[left+t,top+side]],accent,opacity,1);
        line([[left,top+t],[left+side,top+t]],accent,opacity,1);
      }
      for(const k of [0,1]){
          const end=left+side*k,base=top+side*k;
          tip(end,oy-.32*side,-PI/2,contrast,.74);
          tip(ox+.32*side,base,0,accent,.75);
      }
      txt(ox,top-15*S,'E  =  ℂ / Λ',ink,17,true);
      txt(left+6*S,top+side+16*S,'−½',dim,15);
      txt(ox,top+side+16*S,'0',dim,15);
      txt(left+side-5*S,top+side+16*S,'½',dim,15);
      txt(left+side-11*S,oy-17*S,'u',ink,18,true,true);
      // Two lifts in the same quotient fibre. Split trajectories at
      // opposite edges rather than drawing a false chord across the square.
      function arc(source,primary){
        const tx=t=>source*(1+t),color=primary?accent:contrast;
        const amp=clamp(side*(.13+abs(source)*.3),12,side*.28)*(primary?-1:1);
        const f=(t,delta)=>[gx(tx(t)-delta),oy+amp*sin(PI*t)];
        const cut=abs(source)>.25?.5/abs(source)-1:1;
        for(const [l,r,offset] of [[0,cut,0],[cut,1,Math.sign(source)]]){
          if(r-l<.001)continue;
          const pts=Array.from({length:43},(_,i)=>f(mix(l,r,i/42),offset));
          line(pts,color,primary?.92:.68,primary?2:1.5,primary?[]:[4,3]);
          const d=pts[20],p=pts[23];
          if(r-l>.35)tip(...p,Math.atan2(p[1]-d[1],p[0]-d[0]),color,.95);
          const t=ease(phase);
          if(step&&t>l&&t<r)dot(f(t,offset),metal,2.7);
        }
      }
      if(abs(a)>.002){arc(-a,false);arc(a,true)}
      const radius=clamp(side*.017/S,2.5,5);
      for(const j of [-1,1]){
        dot([gx(j*b),oy],j>0?accent:contrast,radius*.76);
        dot([gx(j*a),oy],j>0?accent:contrast,radius,j>0);
      }
      if(!step){
        pick=(x,y)=>{
          if(x>left+side+4 || x<left-4)return;
          u=clamp(round((x-ox)/side*200)/200,-.5,.5);slider.value=u;
        };
        update(readout,'u = '+fmt(a,3)+'   →   '+fmt(b,3));
      }else{
        update(readout,'u  '+frac(sign*units[id])+'   →   '+frac(round(20*b)));
      }
      // The right-hand diagram is a labelled orbit graph, not a z-axis.
      const graphH=min(h-36*S,max(157*S,side));
      const hi=oy-graphH/2, rows=step?count:2;
      const rowH=graphH/rows;
      const x=x1+col*.16,xText=x1+col*.655;
      txt(x1+col*.51,hi-12*S,wide?say('商轨道   z = π(u)','Quotient   z = π(u)'):'z = π(u)',dim,15,false,false,col);
      const row=i=>hi+(i+.5)*rowH;
      for(let i=0;i<rows-1;i++){
        const y1=row(i),y2=row(i+1);
        const color=step&&i<count-2?contrast:accent;
        line([[x,y1],[x,y2]],color,i===id?1:.48,i===id?2.2:1.35);
        tip(x,(y1+y2)/2+3*S,PI/2,color);
      }
      if(step){
        curve([x,row(rows-1)],[x-.27*col,row(rows-1)-rowH/2],[x,row(rows-2)],accent,id===rows-1);
      }
      for(let i=0;i<rows;i++){
        const color=step&&i<count-2?contrast:accent;
        const y=row(i);
        dot([x,y],color,i===id?5.6:3.3,i===id);
        const caption=step?'π('+frac(units[i])+')':(i?'π(±2u)':'π(±u)');
        const image=quotient(step?units[i]/20:i?b:a);
        const gapY=min(rowH*.22,12*S);
        txt(xText,y-gapY,caption,ink,17,true,false,col*.68);
        txt(xText,y+gapY,image,color,15.5,false,false,col*.68);
      }
      if(step&&next>id&&phase>.03)dot([x,mix(row(id),row(next),ease(phase))],metal,2.55);
      if(side>123)txt(ox,top+.117*side,'u  ∼  −u',dim,17,true,true);
    }
    function redraw(){if(!closed&&!frame)frame=requestAnimationFrame(draw)}
    function draw(now){
      frame=0;if(closed||!w||!h)return;
      if(prev&&play&&step&&!doc.hidden){
        phase+=min(.15,(now-prev)/1000)/1.8;
        if(phase>=1){turn++;phase-=1}
      }
      prev=now;
      c.globalAlpha=1;c.clearRect(0,0,w,h);
      c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineCap='round';
      if(basil)drawBasil();else drawLattes();
      if(playBtn){
        const t=play?say('暂停','Pause'):say('播放','Play');
        if(playBtn.textContent!==t){playBtn.textContent=playBtn.title=t;playBtn.setAttribute('aria-label',t)}
      }
      if(play&&step&&!doc.hidden)redraw();
    }
    function resize(){
      const nw=pane.clientWidth,nh=pane.clientHeight;
      if(!nw||!nh)return;
      const dpr=clamp(devicePixelRatio||1,1,2.25);
      if(nw===w&&nh===h&&canvas.width===round(w*dpr))return;
      w=nw;h=nh;S=clamp(min(w/550,h/357),.77,1.5);
      canvas.width=round(w*dpr);canvas.height=round(h*dpr);
      c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
      unit=min(w/3.7,h/2.15);
      bar.style.fontSize=w<395?'12px':'clamp(13px,1.08vw,16px)';
      bar.style.gap=w<395?'5px':'clamp(7px,1vw,14px)';
      if(basil){
        const sample=min(max(1.65,dpr),sqrt(1550000/(w*h)));
        tile=julia(round(w*sample),round(h*sample),unit*sample,theme);
      }
      redraw();
    }
    function interact(e){
      const r=canvas.getBoundingClientRect();
      pick?.(clamp((e.clientX-r.left)*w/r.width,0,w),clamp((e.clientY-r.top)*h/r.height,0,h));
      redraw();
    }
    on(canvas,'pointerdown',e=>{
      if(e.button!==0)return;
      if(step){forward();return}
      drag=e.pointerId;canvas.setPointerCapture(drag);interact(e);
    });
    on(canvas,'pointermove',e=>{if(drag===e.pointerId)interact(e)});
    for(const evt of ['pointerup','pointercancel','lostpointercapture'])on(canvas,evt,()=>{drag=null});
    on(canvas,'keydown',e=>{
      const k=e.key;
      if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Enter',' '].includes(k))return;
      e.stopPropagation();e.preventDefault();
      if(step){
        if(k==='ArrowLeft'||k==='ArrowUp'){turn=max(0,turn-1);play=false;phase=0}
        else forward();
      }else if(k==='Enter'||k===' ')reset();
      else if(basil){
        const j=k==='ArrowLeft'||k==='ArrowRight'?0:1;
        const bound=(j?h:w)/2/unit;
        z[j]=clamp(z[j]+(k==='ArrowLeft'||k==='ArrowDown'?-.02:.02),-bound,bound);
      }else{u=clamp(u+(k==='ArrowLeft'||k==='ArrowDown'?-.005:.005),-.5,.5);slider.value=u}
      redraw();
    });
    for(const evt of ['click','touchstart','touchend','pointerdown','pointerup'])on(box,evt,e=>e.stopPropagation());
    on(doc,'visibilitychange',()=>{prev=0;redraw()});
    on(still,'change',()=>{if(still.matches)play=false;prev=0;redraw()});
    const watch=new ResizeObserver(resize);
    watch.observe(pane);resize();
    function dispose(){
      if(closed)return;
      closed=true;cancelAnimationFrame(frame);events.abort();watch.disconnect();
      canvas.width=canvas.height=1;tile=null;box.remove();active.delete(host);
    }
    dispose.snapshot=()=>({kind,step,z:z.slice(),u,turn,phase,play});
    active.set(host,dispose);
    return dispose;
  };
})();

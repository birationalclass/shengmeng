/* Real charts of projective dynamics. A single camera acts on the curves,
   the ruled projections and every marked point. No external dependencies. */
(() => {
  'use strict';

  const {sin,cos,PI,abs,sqrt,exp,min,max,hypot}=Math, tau=2*PI;
  const clamp=(t,a=0,b=1)=>min(b,max(t,a));
  const lerp=(a,b,t)=>a+(b-a)*t;
  const blend=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
  const ease=t=>{t=clamp(t);return t*t*t*(10+t*(6*t-15))};
  const range=(a,b,n,f)=>Array.from({length:n+1},(_,i)=>f(lerp(a,b,i/n),i));
  const fmt=t=>(abs(t)<.0001?0:t).toFixed(2).replace('-','−');
  const subscript='₀₁₂₃₄₅₆₇₈₉';
  const active=new WeakMap();
  window.spaceView=function(host,kind,step=0,en=false,state=null) {
    active.get(host)?.();
    const {ink,accent:primary,bright:sea,contrast:russet,gold,dim:fog,paper,third:mulberry,surface,wash}=window.cqTheme.active;
    const say=(cn,eng)=>en?eng:cn;
    const node=kind==='node', join=kind==='join', space=kind==='space';
    const doc=host.ownerDocument;
    const stop=new AbortController(), on=(el,k,fn)=>el.addEventListener(k,fn,{signal:stop.signal});
    const still=matchMedia('(prefers-reduced-motion: reduce)');
    let optedIn=false;
    const quiet=()=>still.matches&&!optedIn;
    const el=(tag,parent,css,txt='')=>{
      const obj=doc.createElement(tag);obj.style.cssText=css;obj.textContent=txt;parent.append(obj);return obj;
    };
    const box=el('div',host,'position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;min-height:0;user-select:none;-webkit-user-select:none;color:'+ink);
    const pane=el('div',box,'position:relative;flex:1;min-height:0;isolation:isolate;');
    const cvs=el('canvas',pane,'position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:none;cursor:grab');
    const ctx=cvs.getContext('2d');
    const names=node?
      [say('结点的两条切线','Two tangent lines at the node'),say('从结点到两支的分离','Separating the two branches'),say('结点曲线的正规化','Normalization of a nodal cubic')]:
      space?[say('扭三次曲线','Twisted cubic'),say('尖点三次曲线','Cuspidal cubic'),say('非正规曲面与奇异线','Nonnormal surface and its singular line')]:
      [say('两条椭圆曲线的连接线','Lines joining the two elliptic curves'),say('源与目标的纤维坐标','Source and target fibre coordinates'),say('例外截面上的收缩','Contraction of the exceptional sections')];
    cvs.setAttribute('role','img');cvs.setAttribute('aria-label',names[step]);
    cvs.title=say('拖动旋转，双击复位','Drag to rotate, double-click to reset');
    const bar=el('div',box,'display:flex;flex:none;align-items:center;justify-content:center;gap:clamp(5px,1vw,13px);padding:4px 0;min-height:36px;border-top:1px solid #b69d754d;white-space:nowrap;font:500 clamp(12px,1.08vw,15px)/1.2 var(--sans,system-ui);');
    let width=0,height=0,scale=1,frame=0,closed=false,drag=null,lastTap=null;
    let live=true,elapsed=0,previous=0,pressed=false,auto=true,contractLeft=true;
    let key=node?1:join ? .68 : -(2**(-1/16)),n=0;
    const angles=node?[1.46,.355]:join?[.01,.32]:[[1.25,.42],[.14,1.26],[1.405,.46]][step];
    let yaw=angles[0],pitch=angles[1];
    let status,slider,action,select,swap;
    const text=(t='')=>el('span',bar,'min-width:0;text-align:center;font-variant-numeric:tabular-nums;color:'+ink,t);
    const button=(t,title,fn,parent=bar)=>{
      const b=el('button',parent,'appearance:none;display:inline-flex;justify-content:center;align-items:center;min-height:28px;min-width:29px;border-radius:5px;padding:3px 7px;border:1px solid #b698685c;background:var(--paper);color:'+ink+';font:inherit;cursor:pointer;white-space:nowrap;',t);
      b.type='button';b.title=title;b.setAttribute('aria-label',title);
      on(b,'click',e=>{e.stopPropagation();fn();redraw()});
      on(b,'keydown',e=>{if(e.key==='Enter'||e.key===' ')e.stopPropagation()});
      on(b,'pointerenter',()=>{b.style.background=wash});on(b,'pointerleave',()=>{b.style.background=paper});
      return b;
    };
    const rangeControl=(lo,hi,inc,v,title,update)=>{
      const control=el('input',bar,'flex:1 1 36%;width:0;min-width:52px;max-width:220px;accent-color:'+primary+';cursor:ew-resize;height:25px;margin:0;touch-action:none;');
      control.type='range';control.min=lo;control.max=hi;control.step=inc;control.value=v;
      control.setAttribute('aria-label',title);
      on(control,'input',()=>{update(+control.value);redraw()});
      on(control,'keydown',e=>{if(e.key.startsWith('Arrow')||['Home','End','PageDown','PageUp'].includes(e.key))e.stopPropagation()});
      return control;
    };
    function reset(){yaw=angles[0];pitch=angles[1];drag=null;pressed=false}
    const resetBtn=button('⟳',say('复位视角','Reset view'),reset,pane);
    resetBtn.style.cssText+=';position:absolute;right:4px;top:4px;z-index:1;border:0;background:transparent;font:21px/1 Georgia,serif;color:var(--gold);';
    const instruction=el('span',pane,'position:absolute;left:3px;top:8px;font:500 clamp(11px,1vw,14px)/1.15 var(--sans,system-ui);color:var(--dim);pointer-events:none;',say('拖动旋转','Drag to rotate'));
    function scrub(value){
      key=value;auto=false;if(slider)slider.value=value;
      if(space){elapsed=0;n=0;live=!quiet()}
    }
    function chooseLeft(left){
      contractLeft=left;elapsed=0;live=true;
      for(const [b,selected] of [[select,left],[swap,!left]]){
        b.style.color=selected?primary:ink;b.style.borderColor=selected?primary:'#b698685c';
        b.setAttribute('aria-pressed',String(selected));
      }
    }
    function replay(){
      reset();elapsed=0;previous=0;live=true;n=0;optedIn=true;
      if(node&&step===2)scrub(1);
    }
    const again=()=>button('↻ '+say('重播','Replay'),say('重播当前演示','Replay demonstration'),replay);
    if(node && step===0){
      status=text();status.style.font='italic 17px Georgia,serif';
      status.innerHTML='<span style="color:'+primary+'">y = x</span>　 · 　<span style="color:'+mulberry+'">y = −x</span>';
    }else if(node&&step===1){
      status=text();action=again();
    }else if(node){
      button('−1','t = −1',()=>scrub(-1));status=text();
      slider=rangeControl(-1.3,1.3,.01,key,say('斜率参数 t','Slope parameter t'),scrub);
      button('+1','t = 1',()=>scrub(1));
    }else if(space){
      status=text();
      slider=rangeControl(-1,1,.001,key,say('初始参数','Initial parameter'),scrub);
      action=button('','',()=>{
        if(live&&!quiet()){live=false;return}
        if(quiet()){n=(n+1)%8;return}
        if(n===7)replay();else live=true;
      });
    }else if(step===0){
      status=text(say('实分支的投影','Projected real ovals'));action=again();
    }else if(step===1){
      status=text();
      slider=rangeControl(0,1,.005,key,say('源纤维参数','Source fibre coordinate'),scrub);
      action=button('↻',say('重播纤维上的幂映射','Replay fibre power map'),()=>{auto=true;replay();key=.68});
    }else{
      select=button(say('收缩至 E₁','Onto E₁'),say('固定第一端点','Fix the first endpoint'),()=>chooseLeft(true));
      swap=button(say('收缩至 E₂','Onto E₂'),say('固定第二端点','Fix the second endpoint'),()=>chooseLeft(false));
      chooseLeft(true);action=again();
    }
    const timeText=(obj,t)=>{if(obj&&obj.textContent!==t)obj.textContent=t};
    function path(points,c,w=1,a=1,dash=[],fill=null){
      if(a<.002||!points.length)return;
      ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
      for(let j=1;j<points.length;j++)ctx.lineTo(points[j][0],points[j][1]);
      ctx.globalAlpha=clamp(a);ctx.setLineDash(dash);
      if(fill){ctx.fillStyle=fill;ctx.fill()}
      if(w>0){ctx.lineWidth=w*scale;ctx.strokeStyle=c;ctx.stroke()}
    }
    function line(p,q,c,w=1,a=1,dash=[]){path([p,q],c,w,a,dash)}
    function rail(points,c,w=3,alpha=1) {
      path(points,paper,w+2.8,alpha*.86);path(points,c,w,alpha);
      path(points.map(([x,y])=>[x-.45,y-.55]),'#fff6dc',.52,alpha*.65);
    }
    function circle(p,r,c,a=1,width=0) {
      if(a<.001||r<=0)return;
      ctx.globalAlpha=clamp(a);ctx.beginPath();ctx.arc(p[0],p[1],r*scale,0,tau);
      if(width){ctx.lineWidth=width*scale;ctx.strokeStyle=c;ctx.setLineDash([]);ctx.stroke()}
      else {ctx.fillStyle=c;ctx.fill()}
    }
    function glow([x,y],r,c,a=1){
      if(a<.001||r<=0)return;
      const g=ctx.createRadialGradient(x,y,0,x,y,r*scale);g.addColorStop(0,c);g.addColorStop(1,c+'00');
      circle([x,y],r,g,a);
    }
    function point(p,c=primary,r=5,a=1){
      if(a<.002)return;
      circle(p,r+4,c,.12*a);circle(p,r+2.2,paper,a);circle(p,r+2.1,c,.9*a,1.05);
      circle(p,r,c,a);circle([p[0]-r*.31*scale,p[1]-r*.36*scale],r*.29,'#fff4d8',.72*a);
    }
    const used=[];
    function label(p,t,c=ink,dx=0,dy=-20,size=17,alpha=1,serif=true,avoid=true){
      if(alpha<.02)return;
      const fs=max(size*scale,serif?13.8:12.2);
      ctx.font=(serif?'italic ':'500 ')+fs+'px '+(serif?'Georgia, "Times New Roman", serif':'"DM Sans", system-ui, sans-serif');
      const hw=ctx.measureText(t).width/2+3,hh=fs*.59;
      let x,y;
      for(const pair of [[dx,dy],[-dx,-dy],[0,-23],[0,23],[24,0],[-24,0]]){
        x=clamp(p[0]+pair[0]*scale,hw+2,width-hw-2);y=clamp(p[1]+pair[1]*scale,hh+3,height-hh-3);
        if(!avoid||!used.some(([u,v,r,s])=>abs(x-u)<hw+r&&abs(y-v)<hh+s))break;
      }
      used.push([x,y,hw,hh]);ctx.globalAlpha=clamp(alpha);ctx.setLineDash([]);
      ctx.strokeStyle=paper;ctx.lineWidth=4.6*scale;ctx.strokeText(t,x,y);
      ctx.fillStyle=c;ctx.fillText(t,x,y);
    }
    function arrow(p,q,c=ink,a=.5,w=1.03){
      const phi=Math.atan2(q[1]-p[1],q[0]-p[0]);
      const arm=v=>[q[0]-6.8*scale*cos(phi+v),q[1]-6.8*scale*sin(phi+v)];
      line(p,q,c,w,a);
      path([arm(.44),q,arm(-.44)],c,w,a);
    }
    // Orthographic camera, with one affine fit for all reference samples.
    function camera(angle,elev,basis,bounds,padding=32){
      const ca=cos(angle),sa=sin(angle),ce=cos(elev),se=sin(elev);
      // Scale drawing units with the host's shape. The map remains affine,
      // so projectors, tangencies and incidences stay aligned at any width.
      const aspect=join?1:clamp((width/max(height,1))*(space&&step===2 ? .8 : .94),1,1.54);
      const project=([x,y,z])=>{
        x*=basis[0];y*=basis[1];z*=basis[2];
        const u=ca*x+sa*y,v=-sa*x+ca*y;
        return [u*aspect,-(se*v+ce*z),ce*v-se*z];
      };
      let a=Infinity,b=-a,c=a,d=-a;
      for(const p of bounds){
        const [i,j]=project(p);a=min(a,i);b=max(b,i);c=min(c,j);d=max(d,j);
      }
      const margin=padding*scale, top=max(28,margin);
      const k=min(max(1,width-margin*2)/max(b-a,.1),max(1,height-margin-top)/max(d-c,.1));
      const x=width/2-k*(a+b)/2,y=(height+top-margin)/2-k*(c+d)/2;
      return p=>{const [i,j,v]=project(p);return [x+k*i,y+k*j,k*v]};
    }
    function plane(P,x0,x1,y0,y1,z,opacity=1){
      const grid=(u,v)=>P([lerp(x0,x1,u),lerp(y0,y1,v),z]);
      for(let i=0;i<=12;i++){
        const w=i%3? .068:.147;
        line(grid(0,i/12),grid(1,i/12),ink,.85,w*opacity);
        line(grid(i/12,0),grid(i/12,1),ink,.85,w*opacity);
      }
    }
    function axis(P,p,q,t,c=ink,a=.44){
      const A=P(p),B=P(q),d=hypot(B[0]-A[0],B[1]-A[1]);
      if(d<30*scale||a<.01)return;
      arrow(A,B,c,a);
      label(B,t,c,12*(B[0]-A[0])/d,12*(B[1]-A[1])/d,16,a*1.6);
    }

    // Transient metaphor at O; opposite jets give way to the actual t-axis.
    function singularity(o,a,b,t) {
      const u=ease((t-.63)/.74)*(1-ease((t-3.75)/.91));
      if(u<=.001)return;
      const open=ease((t-.74)/1.07),r=3+16*open;
      glow(o,138,'#03162f',.88*u);glow(o,77,'#041124',u);
      const beam=ease((t-1.94)/1.23);
      if(beam>0)for(const end of [a,b]){
        const target=blend(o,end,beam);
        const light=ctx.createLinearGradient(o[0],o[1],target[0],target[1]);
        light.addColorStop(0,'#ffc363');light.addColorStop(.25,'#fff6c9');light.addColorStop(.64,sea);light.addColorStop(1,'#324b85');
        const k=u*ease(beam*3);
        line(o,target,light,9,.24*k);line(o,target,light,4.5,.75*k);line(o,target,'#fff7d9',1.4,k);
        for(let j=0;j<14;j++){
          const stream=range(0,1,29,v=>{
            const p=blend(o,target,v);
            const half=(.04+v*v)*(.7+cos(j*3)*.28)*18*scale*(1-.8*ease((v-.75)/.25));
            return [p[0]+half*sin(2.47*j+v*12-6*t),p[1]];
          });
          path(stream,j%3?light:surface[3],.94,.75*k);
          const i=Math.floor(((j*.618+t*.7)%1)*29);circle(stream[i],1.7,j%2?primary:'#ffe097',k);
        }
      }
      ctx.save();ctx.translate(o[0],o[1]);ctx.scale(scale,scale);
      const arc=(rx,ry,start,span,w,col,opacity)=>{
        ctx.beginPath();ctx.ellipse(0,0,rx,ry,-.113,start,start+span);
        ctx.lineWidth=w;ctx.strokeStyle=col;ctx.globalAlpha=clamp(u*opacity);ctx.stroke();
      };
      ctx.setLineDash([]);
      for(let i=0;i<76;i++){
        const h=(i+1)/76,A=(i*2.37+t*(1.1+3*(1-h)));
        const rx=r*(1.01+h*3.1);
        arc(rx,rx*.2,A,.7+1.3*abs(sin(i)),.6+(1-h)*2.9,i%4===1?'#f9eeac':i%3?'#f9a62e':'#c44816',(.97-.63*h)*open);
      }
      for(let i=0;i<12;i++)arc(r*(1.03+i*.026),r*(1.02+i*.017),PI+.08,PI-.12,1.3,i%2?'#ffac3f':'#ffedb5',1-i*.075);
      ctx.restore();
      circle(o,r,'#03091b',u);circle(o,r,'#ffda92',u,1.3);
      ctx.save();ctx.translate(o[0],o[1]);ctx.scale(scale,scale);
      for(let j=0;j<9;j++)arc(r*(1.5+j*.13),r*(.23+j*.043),.18,PI-.36,1.25,j%2?'#ffb847':'#fffecc',.91-j*.055);
      ctx.restore();
    }
    let targets=[];
    function drawNode(t){
      const anim=step===1;
      const at=anim?(quiet()?9:t):step===0?0:9;
      const tilt=step===0&&pressed?1:ease((at-.28)/1.75);
      const lift=ease((at-4.25)/2.9);
      const ang=yaw*tilt,elv=lerp(PI*.5,pitch,tilt);
      const real=(s,h=0)=>[s*s-1,s*(s*s-1),s*h];
      const limit=1.30;
      const samples=range(-limit,limit,76,s=>real(s));
      const P=camera(ang,elv,[1.12,1.18,.69],[
        ...samples,...samples.map((p,i)=>[p[0],p[1],lerp(-limit,limit,i/76)*tilt]),
        [-1.15,0,0],[.95,0,0],[0,-1.07,0],[0,1.07,0],[0,0,1.47*tilt],[0,0,-1.47*tilt]
      ],37);
      const base=s=>P(real(s)),raised=s=>P(real(s,lift));
      const O=P([0,0,0]),A=P([0,0,1]),B=P([0,0,-1]);
      plane(P,-1.05,.9,-1,1,0,.43+.57*tilt);
      const tAxis=step===0?0:ease((at-3.72)/.89);
      if(tAxis>0)axis(P,[0,0,-1.4],[0,0,1.44],'t',primary,.53*tAxis);
      axis(P,[-1.15,0,0],[.95,0,0],'x');axis(P,[0,-1.07,0],[0,1.07,0],'y');
      const tan=1-ease((at-.28)/1.32);
      if(tan>.001)for(const m of [-1,1]){
        const u=.78*(.12+.88*ease(t/.8+.13));
        const L=P([-u,-m*u,0]),R=P([u,m*u,0]),tint=m===1?primary:mulberry;
        line(L,R,tint,1.6,.86*tan,[6,3]);label(R,m===1?'y = x':'y = −x',tint,32,-m*3,18,tan);
      }
      if(lift>.001){
        for(let i=-63;i<63;i++) {
          const s=i*limit/63,v=(i+1)*limit/63;
          path([base(s),base(v),raised(v),raised(s)],primary,0,.097*lift,[],i<0?sea:primary);
          line(base(s),raised(s),primary,.75,(i%4 ? .108 : .253)*lift);
        }
      }
      rail(range(-limit,limit,155,base),russet,3.6);
      if(lift>0)rail(range(-limit,limit,155,raised),primary,3.5,lift);
      targets=[];
      point(O,russet,4.7,1-.94*ease(at/.78)*(1-ease((at-3.5)/1.17)));
      if(!anim||at<.7||at>4.6)label(O,'O',russet,0,24);
      if(anim&&at<4.72)singularity(O,A,B,at);
      const both=ease((at-3.11)/1.07);
      if(both>0){
        line(A,B,gold,1.65,.86*both,[4,4]);
        for(const s of [1,-1]){
          const q=s===1?A:B;
          const hot=step===2&&s===key;
          glow(q,15+3*sin(t*2),gold,.37*both);
          point(q,hot?primary:gold,hot?6.1:4.8,both);
          label(q,s>0?'t = 1':'t = −1',ink,36,-s*22,18,both);
          targets.push([q,s]);
        }
      }
      if(step===2&&abs(key)!==1){
        const u=base(key),v=raised(key);line(u,v,gold,2,.9,[4,3]);
        point(u,russet,4.3);point(v,primary,5.3);
        if(hypot(u[0]-O[0],u[1]-O[1])>28*scale)label(u,'P',russet,-13,15);
        label(v,'Q',primary,13,-15);
      }
      if(anim){
        const phase=at<1.9?say('两个切方向','Two tangent directions'):at<4.28?say('每个方向对应一个点','One point per direction'):at<7.15?say('严格变换','Strict transform'):'ν(−1) = ν(1) = O';
        timeText(status,phase);
      }
      if(step===2){
        const x=key*key-1;
        const coords=width>=500?'   ·   P ≈ ('+fmt(x)+', '+fmt(x*key)+')':'';
        timeText(status,'t = '+fmt(key)+coords);
      }
    }

    // w = 1. For the nonnormal cylinder the two parameters evolve
    // independently: (u,v) -> (u²,v²), with z = v−1.
    function drawSpace(t){
      const flat=step===1,cylinder=step===2;
      const lo=flat?0:-2.15,hi=flat?0:.15;
      const twisted=(s,z)=>[s*s,s*s*s,z];
      const slice=s=>twisted(s,flat?0:s-1);
      const P=camera(yaw,pitch,[1.44,1.24,1],[
        ...range(-1.08,1.08,36,s=>slice(s)),
        ...[0,1.24].flatMap(x=>[-1.27,1.27].flatMap(y=>[lo,hi].map(z=>[x,y,z]))),
      ],27);
      // Interpolated z argument only sweeps the ruled illustration. Orbit
      // dots below are evaluated exactly at the integer iterates.
      const x0=-.21,x1=1.24,y0=-1.31,y1=1.31,z0=flat?0:-2.15,z1=flat?0:.26;
      plane(P,x0,x1,y0,y1,cylinder?z0:0,.84);
      axis(P,[x0,0,0],[x1,0,0],'x');axis(P,[0,y0,0],[0,y1,0],'y');
      if(!flat)axis(P,[0,0,z0],[0,0,z1],'z');
      const tint=step===0?primary:step===1?russet:gold;
      const sweep=quiet()?1:ease(.45+t*.72);
      if(cylinder){
        const surf=(s,k)=>P(twisted(s,lerp(lo,hi,k)));
        const strips=[];
        for(let i=-64;i<64;i++){
          const a=1.08*i/64,b=1.08*(i+1)/64;
          const pts=[surf(a,0),surf(b,0),surf(b,1),surf(a,1)];
          const gloss=.5+.5*cos(2.66*a+1.52*yaw+.86);
          strips.push({pts,depth:pts[0][2]+pts[1][2],tone:a<0?surface[1]:sea,gloss,grid:i%3===0});
        }
        strips.sort((a,b)=>b.depth-a.depth);
        for(const {pts,tone,gloss,grid} of strips){
          const g=ctx.createLinearGradient(pts[0][0],pts[0][1],pts[3][0],pts[3][1]);
          g.addColorStop(0,tone);g.addColorStop(.55,surface[4]);g.addColorStop(1,tone);
          path(pts,tone,.46,(.52+.19*gloss)*sweep,[],g);
          if(grid)line(pts[0],pts[3],tone,.6,.43);
        }
        for(let j=0;j<=14;j++){
          const rim=j===0||j===14;
          for(const side of [-1,1]){
            path(range(0,1.08*side,48,s=>surf(s,j/14)),side===1?primary:mulberry,rim?1.98:.88,rim ? .95 : .42);
          }
        }
        const top=P([0,0,hi]),bottom=P([0,0,lo]);
        rail([bottom,top],russet,3.2);
        label(blend(bottom,top,.36),'L',russet,17,1,22);
      }else{
        const pts=range(-1.08,1.08,124,s=>P(slice(s)));
        if(!flat){
          for(let j=0;j<pts.length-1;j+=2){
            const u=lerp(-1.08,1.08,j/124),v=lerp(-1.08,1.08,(j+2)/124);
            const q=P(twisted(u,0)),r=P(twisted(v,0));
            path([q,r,pts[j+2],pts[j]],primary,0,.08,[],primary);
            line(q,pts[j],primary,.72,.16);
          }
          path(range(-1.08,1.08,124,s=>P(twisted(s,0))),fog,1.32,.55,[4,4]);
        }
        rail(pts,tint,2.1,.2);
        rail(pts.slice(0,2+Math.round(123*sweep)),tint,3.55);
        if(flat)label(P([0,0,0]),'O',russet,-17,20);
      }
      const points=[];
      let u=key,v=3**(-1/8);
      for(let i=0;i<=7;i++){
        points.push(P(cylinder?twisted(u,v-1):slice(u)));
        u*=u;v*=v;
      }
      if(live&&!quiet()){
        n=min(7,Math.floor(max(0,t-.66)/1.09));
        if(n===7)live=false;
      }
      for(let i=0;i<n;i++){
        const a=points[i],b=points[i+1];
        const d=hypot(b[0]-a[0],b[1]-a[1]);
        if(d>18)line(a,b,ink,1.35,.58,[3.4,4.5]);
        point(a,ink,2.85,.85);
      }
      const h=points[n];
      if(n!==0&&hypot(h[0]-points[0][0],h[1]-points[0][1])>42*scale)label(points[0],'P₀',ink,14,-17);
      glow(h,23,'#fac24c',.6);
      point(h,gold,5.6);
      label(h,'P'+subscript[n],ink,-16,-18,18);
      const cp=quiet()?say('下一点','Next'):n===7?say('重播','Replay'):live?say('暂停','Pause'):say('继续','Play');
      timeText(action,cp);action.title=cp;action.setAttribute('aria-label',cp);
      timeText(status,(cylinder?'u':'s')+'₀ ≈ '+fmt(key)+'   ·   n = '+n);
    }
    // The compact oval of Y²=X³−X is parameterised by
    // X=−(1+cos θ)/2, Y=sin θ sqrt(1−X)/2. Each frame uses an affine
    // projection of two complementary planes, not an embedding in R³.
    function drawJoin(t){
      const frame=(j,u,v)=>[j*1.56+.61*u,.96*u*j+.14*v,.94*v-.13*j*u];
      const oval=(j,theta)=>{
        const x=-(1+cos(theta))/2,y=.5*sin(theta)*sqrt(1-x);
        return frame(j,2*x+1,y/.65);
      };
      const corners=j=>[[-1.12,-1.14],[1.12,-1.14],[1.12,1.14],[-1.12,1.14],[-1.12,-1.14]].map(p=>frame(j,...p));
      const P=camera(yaw,pitch,[1,1,1],[...corners(-1),...corners(1)],34);
      const L=a=>P(oval(-1,a)),R=b=>P(oval(1,b));
      const A=L(PI*.72),B=R(PI*1.19);
      const arm=quiet()?1:ease(.4+t*.43);
      const resolved=step===2?(quiet()?1:ease((t-.52)/3.4)):0;
      const mesh=(l,r,s)=>range(0,tau,110,v=>blend(l(v),r(v),s));
      for(const j of [-1,1]){
        const c=j===-1?primary:russet;
        path(corners(j).map(P),c,1,.38,[],j===-1?surface[3]:'#f2d9c6');
        for(let i=-4;i<=4;i++){
          line(P(frame(j,-1.12,.22*i)),P(frame(j,1.12,.22*i)),c,.64,.16);
          line(P(frame(j,.22*i,-1.14)),P(frame(j,.22*i,1.14)),c,.64,.16);
        }
      }
      if(step===0){
        for(let i=0;i<34;i++){
          const u=tau*i/34, l=L(u),r=R(2*u-.66);
          const c=i%3===0?gold:i%3===1?primary:ink;
          line(l,blend(l,r,arm),c,1,.26);
        }
        for(let i=0;i<16;i++){
          const l=L(tau*i/16),r=R(.64-tau*i/16);
          line(l,blend(l,r,arm),mulberry,.9,.22);
        }
      }
      if(step===2){
        const fixed=contractLeft?A:B, free=contractLeft?R:L, tint=contractLeft?russet:primary;
        const loop=mesh(free,()=>fixed,resolved);
        for(let i=0;i<52;i++){
          const p=free(tau*i/52),q=free(tau*(i+1)/52);
          path([fixed,p,q],tint,0,.038,[],tint);
          line(p,fixed,tint,.94,.25);
          const k=blend(p,fixed,resolved);
          if(i%4===0)circle(k,2.4,gold,.98);
        }
        if(resolved<.995)rail(loop,gold,2.6);
        point(fixed,gold,5);
      }
      for(const [j,C,c] of [[-1,L,primary],[1,R,russet]]){
        rail(range(0,tau,136,C),c,3.3);
        label(P(frame(j,0,-1.13)),j<0?'E₁':'E₂',c,0,21,22);
      }
      if(step===0||step===1){
        const u=step===0?(quiet()?0:t*.41):0;
        const a=step===0?L(PI*.72+u):A,b=step===0?R(PI*1.19-.72*u):B;
        rail([a,b],ink,2.3);
        point(a,primary,5);point(b,russet,5);
        if(step===1){
          if(auto&&!quiet()){
            key=.5+.25*sin(.8+t*.88);slider.value=key;
          }
          const r=key**4/(key**4+(1-key)**4);
          const src=blend(a,b,key),dst=blend(a,b,r);
          const txt=say('源','Source'),img=say('像','Image');
          const wide=width>435;
          line(src,dst,gold,3);
          point(src,ink,5.4);point(dst,gold,4.3);
          label(src,txt,ink,0,-21,15,1,false,false);
          label(dst,img,gold,0,21,15,1,false,false);
          timeText(status,(wide?say('纤维坐标  ','Fibre chart  '):'')+(width>480?'λ = t/(s+t) ≈ ':'λ ')+fmt(key)+'  →  '+fmt(r));
        }
      }else{
        const q=contractLeft?A:B;
        glow(q,26,'#edae32',.56);point(q,gold,5.5);
        label(q,contractLeft?'[x : 0]':'[0 : y]',ink,0,-25,18);
      }
    }

    function redraw(){
      if(!closed&&!frame)frame=requestAnimationFrame(paint);
    }
    function paint(stamp){
      frame=0;
      if(closed||!width||!height)return;
      if(previous&&live&&!drag&&!document.hidden&&!quiet())elapsed+=min(.10,(stamp-previous)/1000);
      previous=stamp;
      ctx.clearRect(0,0,width,height);
      ctx.lineCap='round';ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle';ctx.globalAlpha=1;
      used.length=0;
      const t=quiet()?40:elapsed;
      if(node)drawNode(t);else if(space)drawSpace(t);else drawJoin(t);
      if(!quiet()&&!document.hidden&&!drag&&live){
        if((node&&t<([.8,7.25,0][step]))||space||(join&&(step===0||(step===1&&auto)||(step===2&&t<4))))redraw();
      }
    }
    function size(){
      width=pane.clientWidth;height=pane.clientHeight;
      if(!width||!height)return;
      const dpr=min(2.25,max(1,devicePixelRatio||1));
      cvs.width=Math.round(width*dpr);cvs.height=Math.round(height*dpr);
      ctx.setTransform(cvs.width/width,0,0,cvs.height/height,0,0);
      scale=clamp(min(width/536,height/365),.78,1.46);
      bar.style.fontSize=width<385?'12px':'clamp(12px,1.08vw,15px)';
      bar.style.gap=width<385?'5px':'clamp(5px,1vw,13px)';
      if(node&&step===1)action.style.paddingInline=width<345?'4px':'7px';
      instruction.style.visibility=height<235?'hidden':'visible';
      redraw();
    }
    function local(e){const b=cvs.getBoundingClientRect();return [(e.clientX-b.left)*width/b.width,(e.clientY-b.top)*height/b.height]}
    on(cvs,'pointerdown',e=>{
      if(e.button!==0||drag)return;
      if(node&&!step&&!pressed){yaw=0;pitch=PI/2}
      const [x,y]=local(e);
      drag={x,y,yaw,pitch,id:e.pointerId};cvs.setPointerCapture(e.pointerId);
      cvs.style.cursor='grabbing';e.stopPropagation();
    });
    on(cvs,'pointermove',e=>{
      if(drag?.id!==e.pointerId)return;
      const [x,y]=local(e),dx=x-drag.x,dy=y-drag.y;
      if(!drag.moved&&hypot(dx,dy)<3)return;
      pressed=true;drag.moved=true;
      if(node&&step===1&&elapsed<1.96)elapsed=1.96;
      yaw=drag.yaw+dx*4.85/width;
      pitch=clamp(drag.pitch-dy*3.5/height,-1.53,1.57);
      redraw();
    });
    function end(e){
      if(drag?.id!==e.pointerId)return;
      const {x,y,moved}=drag;drag=null;cvs.style.cursor='grab';
      if(!moved&&e.type==='pointerup'){
        const now=performance.now();
        if(lastTap&&now-lastTap.now<360&&hypot(lastTap.x-x,lastTap.y-y)<20){
          reset();lastTap=null;
        }else{
          lastTap={x,y,now};
          if(node&&step===2)for(const [p,t] of targets)if(hypot(p[0]-x,p[1]-y)<22) {scrub(t);break}
        }
      }
      previous=0;redraw();
    }
    for(const evt of ['pointerup','pointercancel','lostpointercapture'])on(cvs,evt,end);
    on(cvs,'dblclick',()=>{reset();redraw()});
    for(const evt of ['click','touchstart','touchend','pointerdown','pointerup'])on(box,evt,e=>e.stopPropagation());
    on(doc,'visibilitychange',()=>{previous=0;redraw()});on(still,'change',()=>{previous=0;optedIn=false;redraw()});
    const ro=new ResizeObserver(size);ro.observe(pane);size();
    function dispose(){
      if(closed)return;
      closed=true;cancelAnimationFrame(frame);stop.abort();ro.disconnect();
      box.remove();cvs.width=cvs.height=1;active.delete(host);
    }
    dispose.snapshot=()=>({yaw,pitch,pressed,contractLeft,key,n,elapsed,live,auto,optedIn});
    if(state){
      if(select)chooseLeft(state.contractLeft);
      ({yaw,pitch,pressed,contractLeft,key,n,elapsed,live,auto,optedIn}=state);
      if(slider)slider.value=key;
      redraw();
    }
    active.set(host,dispose);
    return dispose;
  };
})();

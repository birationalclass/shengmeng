/* Real and complex coordinates for the introductory orbits and Kummer fibres. */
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
  window.orbitView=function(host,kind,step=0,en=false,state=null) {
    active.get(host)?.();
    const {ink,accent:primary,bright:sea,contrast:russet,gold,dim:fog,paper,third:mulberry,surface,wash}=window.cqTheme.active;
    const say=(cn,eng)=>en?eng:cn;
    const circleMode=kind==='circle', mono=kind==='plane', kummer=kind==='kummer';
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
    const names=circleMode?say('单位圆上的倍角','Angle doubling on the unit circle'):mono?say('单项式曲线上的迭代','Iteration on monomial curves'):say('两条椭圆曲线的挠点网格','Torsion grid on the product of two elliptic curves');
    cvs.setAttribute('role','img');cvs.setAttribute('aria-label',names);
    cvs.style.cursor=mono?'default':circleMode&&!step?'grab':'pointer';
    if(mono)cvs.style.touchAction='auto';
    const bar=el('div',box,'display:flex;flex:none;align-items:center;justify-content:center;gap:clamp(5px,1vw,13px);padding:4px 0;min-height:36px;border-top:1px solid #b69d754d;white-space:nowrap;font:500 clamp(12px,1.08vw,15px)/1.2 var(--ui,system-ui);');
    let width=0,height=0,scale=1,frame=0,closed=false,drag=null,lastTap=null;

    let elapsed=0,previous=0,live=true,idx=0,slider,action,status;
    let u=51/360,a=.93,m=2,n=3,level=step?2:1,selected=step?5:0,clickAt=()=>{};
    const powers='⁰¹²³⁴⁵⁶⁷⁸⁹';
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


    const den=step===1?7:12,seq=step===1?[1,2,4]:[1,2,4,8];
    function restart(){live=true;elapsed=0;previous=0;idx=0;redraw()}
    const replay=say('重播','Replay');
    if(circleMode&&!step){
      status=text();
      slider=rangeControl(0,359,1,51,say('辐角（度）','Argument in degrees'),v=>{u=v/360;live=false});
      button('× 2',say('以像点为新起点','Use image as the next starting point'),()=>{u=(2*u)%1;slider.value=Math.round(u*360);live=false});
    }else if(circleMode){
      status=text();
      action=button('',say('控制迭代','Control iteration'),()=>{
        if(quiet()){idx=idx+1<seq.length?idx+1:(step===1?0:2);return}
        live=!live;previous=0;
      });
      button('↻',replay,restart);
    }else if(mono){
      status=text();
      slider=rangeControl(.08,.985,.005,a,say('初始参数 a','Initial a'),v=>{a=v;restart()});
      if(step===2){
        // Values from both parity classes show genuinely different real branches.
        const exps=[[2,3],[3,2],[3,4],[4,3],[3,5],[5,4],[5,7],[7,3]];
        const list=el('select',bar,'color:'+ink+';background:'+paper+';padding:4px 3px;border:1px solid #bfae8f;border-radius:4px;cursor:pointer;font:inherit;');
        list.setAttribute('aria-label',say('互素指数 m, n','Coprime exponents m, n'));
        exps.forEach(([i,j])=>el('option',list,'','(m,n) = ('+i+','+j+')'));
        on(list,'change',()=>{[m,n]=exps[list.selectedIndex];restart()});
        if(state)list.selectedIndex=state.ix;
        on(list,'keydown',e=>{if(e.key.length>1)e.stopPropagation()});
      }
      button('↻',replay,()=>{optedIn=true;restart()});
    }else if(kummer){
      status=text();
      if(step){
        for(const i of [1,2,3]){
          const b=button('n = '+i,'n = '+i,()=>{level=i;selected=i===1?0:i===2?5:150;restart()});
          b.dataset.level=i;
        }
      }
    }
    const panelText=(p,t,c,size)=>label(p,t,c,0,0,size,1,false,false);
    function circleScene(t){
      const r=max(20,min(width/2-47*scale,height/2-43*scale));
      const o=[width/2,height/2];
      const z=(v,d=r)=>[o[0]+d*cos(tau*v),o[1]-d*sin(tau*v)];
      const arc=(v,w,d,c,f,op=1)=>path(range(v,w,100,p=>z(p,d)),c,f,op);
      const unit=step?den:36;
      for(let i=0;i<unit;i++) {
        const k=i/unit;line(z(k,r-4*scale),z(k,r+(i%3?4:8)*scale),ink,1,.35);
        if(step)line(o,z(k),ink,.83,.13);
      }
      circle(o,r/scale,paper,.2);
      circle(o,r/scale,ink,.87,1.85);
      circle(o,r/scale-8,ink,.16,.84);
      circle(o,2,ink,.64);
      if(!step){
        if(live&&!quiet()){u=(54+Math.round(14*sin(t*.72)))/360;slider.value=Math.round(u*360)}
        clickAt=([x,y])=>{
          if(hypot(x-o[0],y-o[1])<12)return;
          u=(Math.round((Math.atan2(o[1]-y,x-o[0])/tau+1)*360)%360)/360;slider.value=Math.round(u*360);live=false;
        };
        const v=(2*u)%1;
        const A=z(u),B=z(v);
        const wedge=(q,d,c)=>path([o,...range(0,q,86,p=>z(p,d)),o],c,0,.10,[],c);
        wedge(v,r*.64,russet);wedge(u,r*.93,primary);
        line(z(.5,r*1.10),z(0,r*1.10),ink,1,.32);
        line(z(.75,r*1.10),z(.25,r*1.10),ink,1,.28);
        arc(0,u,.82*r,primary,2.5);arc(0,v,.55*r,russet,2.4);
        line(o,A,primary,2.35);line(o,B,russet,2.35);
        point(A,primary,5.9);point(B,russet,4.95);
        for(const [k,name,c] of [[u,'u',primary],[v,'u²',russet]]){
          label(z(k,r+21*scale),name,c,0,1,22);
        }
        if(abs(v-u)<.045||abs(v-u)>.955)label(z(u,.69*r),'u',primary,0,-18,17);
        if(min(u,v)>.075&&max(u,v)<.925)label(z(0,r+19*scale),'1',fog,0,0,17);
        const full=width>385?say('辐角  ','Angle  '):'';
        timeText(status,full+Math.round(360*u)+'° → '+Math.round(360*v)+'°');
        return;
      }
      const cycle=step===1?0:2;
      const pick=i=>i<seq.length?i:cycle+(i-cycle)%(seq.length-cycle);
      const k=t/1.22;
      if(live&&!quiet())idx=pick(Math.floor(k));
      const next=pick(idx+1);
      const palette=i=>i<cycle?russet:primary;
      const routes=[];
      for(let i=0;i<seq.length;i++){
        const j=pick(i+1),A=z(seq[i]/den),B=z(seq[j]/den);
        const offset=(step===2&&i>=cycle) ? .25 : .075;
        const C=[(A[0]+B[0])/2+(A[1]-B[1])*offset,(A[1]+B[1])/2+(B[0]-A[0])*offset];
        const curve=q=>blend(blend(A,C,q),blend(C,B,q),q);
        const pathColor=palette(i),weight=idx===i?1:.54;
        path(range(0,1,42,curve),pathColor,idx===i?2.75:1.6,weight);
        arrow(curve(.49),curve(.57),pathColor,.97,1.9);
        routes.push(curve);
      }
      for(let i=0;i<den;i++){
        const j=seq.indexOf(i),is=j>=0,here=z(i/den);
        if(is){
          if(j===idx)glow(here,24,gold,.66);
          point(here,palette(j),j===idx?6.4:4.8);
        }else circle(here,2.4,fog,.52);
        if(is||r>110)label(z(i/den,r+(is?29:22)*scale),is?i+'/'+den:i===0?'0':i+'/'+den,is?palette(j):fog,0,0,is?18:13,is?1:.62,false,false);
      }
      if(!quiet()&&live)point(routes[idx](ease(k%1)),gold,3.8);
      clickAt=p=>{
        let dist=31;
        seq.forEach((v,i)=>{const q=z(v/den),d=hypot(p[0]-q[0],p[1]-q[1]);if(d<dist){dist=d;idx=i;live=false;elapsed=i*1.22}});
      };
      timeText(status,(step===1?'1 → 2 → 4 → 1':'1 → 2 → 4 ⇄ 8')+'   (mod '+den+')');
      const cp=quiet()?say('下一步','Next'):live?say('暂停','Pause'):say('继续','Play');
      timeText(action,cp);action.title=cp;action.setAttribute('aria-label',cp);
    }
    function monomials(t){
      const xMin=m%2?-1.13:-.17,yMin=n%2?-1.13:-.19;
      const xMax=1.17,yMax=1.15;
      const left=32*scale,right=width-33*scale,top=30*scale,bottom=height-26*scale;
      const X=x=>lerp(left,right,(x-xMin)/(xMax-xMin));
      const Y=y=>lerp(bottom,top,(y-yMin)/(yMax-yMin));
      const graph=s=>[X(s**m),Y(s**n)];
      for(let i=-4;i<=4;i++){
        const v=i/4;if(v<xMax&&v>xMin)line([X(v),top],[X(v),bottom],ink,.9,.104);
        if(v<yMax&&v>yMin)line([left,Y(v)],[right,Y(v)],ink,.9,.104);
      }
      arrow([left,Y(0)],[right,Y(0)],ink,.59);
      arrow([X(0),bottom],[X(0),top],ink,.59);
      label([right,Y(0)],'x',ink,13,0,18);label([X(0),top],'y',ink,0,-14,18);
      label(graph(0),'O',ink,-15,16,18);
      for(const j of [1,-1]){
        if(j>xMin)label([X(j),Y(0)],String(j),fog,0,15,14,.85);
        if(j>yMin)label([X(0),Y(j)],String(j),fog,-16,0,14,.85);
      }
      if(step){
        const end=1.1**(1/max(m,n));
        const grow=quiet()?1:.1+.9*ease((t+.08)/1.3);
        for(const j of [-1,1])rail(range(0,j*end*grow,110,graph),j<0?russet:primary,3.36);
        const cap=[lerp(left,right,.63),bottom-13*scale];
        label(cap,'y'+powers[m]+' = x'+powers[n],ink,0,0,20,1,true,false);
      }
      const stage=quiet()?7:min(7,Math.floor(t/.7));
      let last=null;
      for(let i=0;i<=stage;i++){
        const p=graph(a**(2**i));
        if(last&&hypot(p[0]-last[0],p[1]-last[1])>15*scale&&!step){
          line(last,p,gold,1.3,.45,[3,5]);arrow(blend(last,p,.31),blend(last,p,.54),gold,.75);
        }
        if(hypot(p[0]-X(0),p[1]-Y(0))<2)continue;
        if(i===stage)glow(p,20,gold,.5);
        point(p,i===stage?gold:ink,i===stage?5.5:4);
        if(!last||hypot(p[0]-last[0],p[1]-last[1])>40*scale)label(p,'P'+subscript[i],ink,-13,-17,16);
        last=p;
      }
      timeText(status,'a = '+a.toFixed(3));
    }

    // E[d] ≅ (Z/dZ)². Row and column labels enumerate the two factors.
    // Each (i,j) is paired with its negative before passing to A/{±1}.
    function kummerScene(t){
      const d=2**level, count=d*d,total=count*count;
      const inv=k=>(-k%d+d)%d;
      const neg=i=>inv(Math.floor(i/d))*d+inv(i%d);
      const paired=k=>neg(Math.floor(k/count))*count+neg(k%count);
      const helper=i=>[Math.floor(i/d),i%d].join(',');
      const panel=width>435&&width>height*1.12;
      const base=panel?min(width*.59,height-62*scale):min(width-55*scale,height-70*scale);
      const side=max(35,base),gap=side/count,center=panel?width*.335:width*.5;
      const x=center-side/2,y=(height-side)/2+(panel?0:-5*scale);
      const at=(i,j)=>[x+gap*(i+.5),y+gap*(j+.5)];
      const grid=k=>at(k%count,Math.floor(k/count));
      const twin=paired(selected);
      const rad=min(gap*.27/scale,level===1?8.1:4.05);
      const labelH='E['+d+']';
      label([center,y],labelH,ink,0,-17,18);
      ctx.save();ctx.translate(x-20*scale,y+side/2);ctx.rotate(-PI/2);
      ctx.fillStyle=ink;ctx.globalAlpha=1;ctx.font='italic '+max(14,17*scale)+'px Georgia,serif';
      ctx.fillText(labelH,0,0);ctx.restore();
      ctx.fillStyle=wash;ctx.globalAlpha=.34;ctx.fillRect(x,y,side,side);
      for(let i=0;i<=count;i++){
        if(level===3&&i%d!==0)continue;
        const w=i%d===0 ? .32 : .114;
        line([x+gap*i,y],[x+gap*i,y+side],primary,1,w);
        line([x,y+gap*i],[x+side,y+gap*i],primary,1,w);
      }
      const pairedStep=step===2;
      if(twin!==selected&&pairedStep){
        const a=grid(selected),b=grid(twin);
        line(a,b,russet,1.4,.74,[4,3]);
        if(!quiet()&&t<1.6)glow(blend(a,b,ease(t/1.6)),9,russet,.65);
      }
      const p=quiet()?1:ease((t+.15)/1.07);
      for(let k=0;k<total;k++){
        const mirror=paired(k),fixed=k===mirror,pt=grid(k);
        const active=selected===k||(pairedStep&&k===twin);
        const color=fixed?gold:pairedStep&&mirror<k?fog:primary;
        const a=pairedStep&&!fixed&&mirror<k ? .44 : .98;
        if(active){
          glow(pt,max(12,rad*3.2),russet,.65);
          circle(pt,max(6,rad+3.9),russet,.97,1.5);
        }
        const factor=level===3?1:clamp(2*p-.8*k/total,.13,1);
        if(level===1)point(pt,color,rad*factor,.96);
        else circle(pt,max(fixed?1.82:.85,rad*(fixed?1.3:1))*factor,color,a);
      }
      clickAt=([mx,my])=>{
        const i=Math.floor((mx-x)/gap),j=Math.floor((my-y)/gap);
        if(i>=0&&j>=0&&i<count&&j<count){selected=i+j*count;elapsed=.78}
      };
      const vals=k=>'('+helper(k%count)+') × ('+helper(Math.floor(k/count))+')';
      if(panel){
        const col=lerp(x+side,width,.52),big=min(29,(width-side-x)*.143/scale);
        const textRow=(dy,t,c,fs)=>label([col,height*.5+dy*scale],t,c,0,0,fs,1,false,false);
        textRow(-82,'E['+d+'] × E['+d+']',ink,17);
        textRow(-49,count+' × '+count+' = '+total,primary,17);
        textRow(-12,say('取负不变 · 16','Fixed by −1  ·  16'),gold,15);
        if(pairedStep){
          textRow(23,say('商面原点的逆像','Over [0] in X'),fog,14);
          textRow(55,''+((total+16)/2),ink,big);
          textRow(88,'( '+total+' + 16 ) / 2',fog,14);
        }else{
          textRow(28,say('选中点的坐标','Selected point'),fog,14);
          textRow(58,vals(selected),ink,15);
          textRow(88,'mod '+d,fog,14);
        }
      }
      const foot=pairedStep?(panel?vals(selected)+'   ↔   '+vals(twin):say('原点逆像 ','Over [0]  ')+'('+total+' + 16)/2 = '+((total+16)/2)):
        panel?say('金色表示 2 挠点','Gold marks the 2-torsion points'):vals(selected);
      panelText([center,y+side+20*scale],foot,pairedStep?russet:fog,13.4);
      timeText(status,step===0?'E[2] × E[2]   ·   4 × 4 = 16':panel?say('逆像层数','Level'):''+count+'² = '+total);
      bar.querySelectorAll('[data-level]').forEach(b=>{
        const sel=+b.dataset.level===level;
        if(b.getAttribute('aria-pressed')!==String(sel)){
          b.setAttribute('aria-pressed',String(sel));
          b.style.borderColor=sel?primary:'#b698685c';b.style.color=sel?primary:ink;
        }
      });
    }
    function redraw(){if(!closed&&!frame)frame=requestAnimationFrame(paint)}
    function paint(stamp){
      frame=0;if(closed||!width||!height)return;
      if(previous&&live&&!document.hidden&&!quiet())elapsed+=min(.1,(stamp-previous)/1000);
      previous=stamp;
      ctx.clearRect(0,0,width,height);ctx.lineJoin='round';ctx.lineCap='round';
      ctx.textAlign='center';ctx.textBaseline='middle';used.length=0;
      if(kummer)kummerScene(elapsed);else if(mono)monomials(elapsed);else circleScene(elapsed);
      if(!quiet()&&live&&!document.hidden&&(circleMode||(kummer&&(elapsed<(step===2?1.7:1.2)))||(mono&&elapsed<5.15)))redraw();
    }
    function resize(){
      width=pane.clientWidth;height=pane.clientHeight;if(!width||!height)return;
      const dpr=min(2.25,max(1,devicePixelRatio||1));
      cvs.width=Math.round(width*dpr);cvs.height=Math.round(height*dpr);
      ctx.setTransform(cvs.width/width,0,0,cvs.height/height,0,0);
      scale=clamp(min(width/536,height/365),.78,1.48);
      bar.style.fontSize=width<380?'12px':'clamp(12px,1.08vw,15px)';
      bar.style.gap=width<380?'5px':'clamp(5px,1vw,13px)';
      redraw();
    }
    function hit(e){const b=cvs.getBoundingClientRect();clickAt([(e.clientX-b.left)*width/b.width,(e.clientY-b.top)*height/b.height]);redraw()}
    if(!mono){
      on(cvs,'pointerdown',e=>{if(e.button!==0)return;hit(e);drag=e.pointerId;cvs.setPointerCapture(drag)});
      on(cvs,'pointermove',e=>{if(e.pointerId===drag)hit(e)});
      for(const k of ['pointerup','pointercancel','lostpointercapture'])on(cvs,k,()=>{drag=null});
    }
    for(const k of ['click','touchstart','touchend','pointerdown','pointerup'])on(box,k,e=>e.stopPropagation());
    on(doc,'visibilitychange',()=>{previous=0;redraw()});
    on(still,'change',()=>{optedIn=false;previous=0;redraw()});
    const ro=new ResizeObserver(resize);ro.observe(pane);resize();
    function dispose(){
      if(closed)return;
      closed=true;cancelAnimationFrame(frame);stop.abort();ro.disconnect();
      box.remove();cvs.width=cvs.height=1;active.delete(host);
    }
    dispose.snapshot=()=>({elapsed,live,idx,level,selected,u,a,m,n,optedIn,ix:bar.querySelector('select')?.selectedIndex});
    if(state){
      ({elapsed,live,idx,level,selected,u,a,m,n,optedIn}=state);
      if(slider)slider.value=mono?a:Math.round(u*360);
      redraw();
    }
    active.set(host,dispose);return dispose;
  };
})();

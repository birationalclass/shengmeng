/* A ruled ribbon following a nodal lemniscate, and a reflection-symmetric
   three-lobed companion. All dimensions below are in CSS pixels. */
(()=>{
  'use strict';
  const {sin,cos,min,max,PI}=Math, tau=2*PI;
  const ink='#102a47',jade='#21665c',ochre='#ae8443',rust='#a4502b';
  window.mountFrontispiece=function(canvas,isBreak=false){
    const ctx=canvas.getContext('2d'),quiet=matchMedia('(prefers-reduced-motion: reduce)');
    let w=0,h=0,sx,sy,size,lines,steps,grid,active=true,removed=false;
    let frame=0,age=0,last=0;
    // At each parameter the transverse section is a quadratic in u.
    // Computing its coefficients only once keeps the cost of adding strands low.
    function sample(t,s,a,i){
      const x=sin(t),z=cos(t),y=sin(2*t);
      if(isBreak){
        const bend=.49+.39*sin(.27*s),turn=.72+.53*cos(.23*s);
        a[i]=.845*z;
        a[i+1]=.72*sin(3*t);
        a[i+2]=.105*cos(5*t)*cos(bend)+.082*cos(3*t)*sin(bend);
        a[i+3]=.23*sin(5*t)*sin(turn)+.19*sin(t)*cos(turn);
        a[i+4]=.022*cos(7*t);
        a[i+5]=.048*sin(7*t);
      }else{
        const angle=.46+.75*sin(.23*s),tilt=.09+.065*sin(.25*s);
        a[i]=.86*x;
        a[i+1]=.716*y+tilt*x;
        a[i+2]=-.125*x+.057*z*sin(t-angle);
        a[i+3]=.191*cos(3*t+angle)+.093*cos(t-angle);
        a[i+4]=.026*cos(2*t-angle);
        a[i+5]=.019*sin(4*t-angle);
      }
    }
    function draw(){
      const s=quiet.matches?0:age;
      for(let i=0;i<steps;i++)sample(i*tau/steps,s,grid,i*6);
      ctx.clearRect(0,0,w,h);
      ctx.save();
      ctx.translate(w/2,h/2);
      ctx.lineJoin='round';
      const thin=max(.58,size*.79);
      for(let j=0;j<=lines;j++){
        const u=j*2/lines-1,v=u*u,edge=j===0||j===lines;
        ctx.beginPath();
        for(let i=0;i<grid.length;i+=6){
          const x=sx*(grid[i]+u*grid[i+2]+v*grid[i+4]);
          const y=sy*(grid[i+1]+u*grid[i+3]+v*grid[i+5]);
          if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);
        }
        ctx.closePath();
        ctx.strokeStyle=u<-.58?rust:u<-.23?ochre:u<.45?jade:ink;
        ctx.globalAlpha=edge ? .95 : .73;
        ctx.lineWidth=edge?thin*1.75:thin;
        ctx.stroke();
      }
      ctx.globalAlpha=1;
      const p=new Float64Array(6);
      for(let j=0;j<2;j++){
        const u=j?1:-1,color=j?ink:rust;
        const t=(isBreak ? .62 : .81)+s*.218+j*(isBreak?PI:3.37);
        sample(t,s,p,0);
        const x=sx*(p[0]+u*p[2]+p[4]),y=sy*(p[1]+u*p[3]+p[5]);
        const r=min(w*.011,h*.016,max(3.3,5.1*size));
        const glow=ctx.createRadialGradient(x,y,0,x,y,r*3.2);
        glow.addColorStop(0,color+'82');glow.addColorStop(1,color+'00');
        ctx.fillStyle=glow;
        ctx.fillRect(x-3.2*r,y-3.2*r,6.4*r,6.4*r);
        ctx.beginPath();ctx.arc(x,y,r,0,tau);
        ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#fffdf7';ctx.lineWidth=r*.34;ctx.stroke();
      }
      ctx.restore();
    }
    function tick(now){
      if(!last||now-last>1000/36){
        if(last)age+=min(.1,(now-last)/1000);
        last=now;draw();
      }
      frame=requestAnimationFrame(tick);
    }
    function refresh(){
      cancelAnimationFrame(frame);last=0;
      if(removed||document.hidden||!active||!w||!h)return;
      if(quiet.matches)draw();
      else frame=requestAnimationFrame(tick);
    }
    function resize(){
      if(removed)return;
      const box=canvas.getBoundingClientRect();
      w=box.width;h=box.height;
      if(!w||!h){refresh();return;}
      const d=min(3,max(2,window.devicePixelRatio||1),2304/w,1250/h);
      canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
      ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
      sx=min(w*.455,h*1.57);sy=min(h*.415,w*.268);
      size=min(1.5,sx/400,sy/123);
      lines=2*Math.round(min(23,max(9,sy/7.3)));
      steps=8*Math.ceil(min(72,max(32,sx/8)));
      grid=new Float64Array(steps*6);
      refresh();
    }
    const watchSize=new ResizeObserver(resize);
    const watchView=new IntersectionObserver(entries=>{
      active=entries[entries.length-1].isIntersecting;
      refresh();
    });
    watchSize.observe(canvas);watchView.observe(canvas);
    quiet.addEventListener('change',refresh);
    document.addEventListener('visibilitychange',refresh);
    resize();
    return {destroy(){
      removed=true;cancelAnimationFrame(frame);
      watchSize.disconnect();watchView.disconnect();
      quiet.removeEventListener('change',refresh);
      document.removeEventListener('visibilitychange',refresh);
    }};
  };
})();

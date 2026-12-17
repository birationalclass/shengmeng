/* A family of ruled, closed ribbons. The drawing stops off screen. */
(() => {
  const TAU=2*Math.PI, {sin,cos}=Math, still=matchMedia('(prefers-reduced-motion: reduce)');
  window.inkPlate=function(canvas,kind=0,small=false){
    const ctx=canvas.getContext('2d');
    let raf=0,on=small,t0=performance.now(),w,h,d,dx=0,dy=0,x=0,y=0;
    // The chords of z ↦ z² on the unit circle envelope a cardioid.
    function doubling(s){
      const radius=small?222:213, count=small?50:192;
      function point(a){return [radius*cos(a),radius*sin(a)]}
      function chord(t){
        ctx.beginPath();
        ctx.moveTo(...point(t));ctx.lineTo(...point(2*t));ctx.stroke();
      }
      ctx.globalCompositeOperation='multiply';
      ctx.strokeStyle='#142745';
      ctx.lineWidth=small?4:1.1;
      ctx.beginPath();ctx.arc(0,0,radius,0,TAU);ctx.stroke();
      ctx.lineWidth=small?3.8:.92;
      for(let j=0;j<count;j++){
        const t=TAU*j/count;
        ctx.strokeStyle=t<Math.PI?'#334f94':'#142745';
        ctx.globalAlpha=.45+.16*cos(t*2+.45*s);
        chord(t);
      }
      ctx.globalAlpha=1;
      ctx.globalCompositeOperation='source-over';
      // The highlighted orbit starts at an angle chosen by the pointer.
      let angle=1.07+.075*s+x*1.25-y*.54;
      ctx.lineWidth=small?5:1.8;
      ctx.strokeStyle='#925719';
      for (let j=0;j<4;j++){
        if(j<3)chord(angle);
        ctx.fillStyle=j?'#925719':'#142745';
        ctx.beginPath();ctx.arc(...point(angle),small?12:j?4.5:6,0,TAU);ctx.fill();
        ctx.save();ctx.strokeStyle='#fbf8f1';ctx.lineWidth=small?2:1.2;ctx.stroke();ctx.restore();
        angle*=2;
      }
    }
    function draw(now){
      raf=0;
      if(!w||!h||!on)return;
      const s=small||still.matches ? 0 : (now-t0)/1000;
      x+=(dx-x)*.04; y+=(dy-y)*.04;
      ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
      const scale=Math.min(w/620,h/476);
      ctx.translate(w/2,h/2);ctx.scale(scale,scale);
      const n=small?32:69,m=small?152:372;
      const rot=.11*sin(s*.29)+x*.14, tilt=.13*sin(.36*s)-.16*y;
      if(kind===3){
        ctx.rotate(-.37+rot);
        doubling(s);
        if(!small&&!still.matches)raf=requestAnimationFrame(frame);
        return;
      }
      ctx.rotate(rot);
      const colors=['#334f94','#925719','#142745'];
      function pt(t,u){
        if(kind===1){
          const a=t+.12*s;
          return [220*cos(a)+55*u*sin(a),130*sin(a)*cos(a)+78*u-42*cos(2*a+u*1.1)+37*cos(a+tilt)];
        }
        if(kind===2){
          let z=t+.45*u, r=175+82*cos(5*t+tilt*2+.28*s)+14*u;
          return [1.03*r*cos(z),.84*r*sin(z)];
        }
        const a=2*t+.225*u+.1*sin(s*.23), b=3*t+1.23+.16*sin(.4*s);
        const r=163+77*cos(b+.925*u)+13*u;
        const z=112*sin(b+.925*u);
        return [r*cos(a)*1.07+z*(.16+tilt),r*sin(a)*.81-z*(.52+tilt*.4)+8];
      }
      ctx.globalCompositeOperation='multiply';
      for(let j=0;j<=n;j++){
        const u=2*j/n-1;
        ctx.beginPath();
        for(let i=0;i<=m;i++){
          const [a,b]=pt(TAU*i/m,u);
          if(i===0)ctx.moveTo(a,b);else ctx.lineTo(a,b);
        }
        ctx.closePath();
        ctx.strokeStyle=kind===0?(u<-.16?'#925719':u<.55?'#334f94':'#142745'):colors[kind];
        ctx.lineWidth=(small?2.4:.77)+(j%11===0?.48:0);
        ctx.globalAlpha=(small?.78:.65)+.12*cos(5*u);
        ctx.stroke();
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      if(!small){
        for(let j=0;j<2;j++){
          const [a,b]=pt(.32*s+2.3*j,j?1:-1);
          ctx.beginPath();ctx.arc(a,b,5.3,0,TAU);ctx.fillStyle=j?'#142745':'#925719';ctx.fill();
          ctx.strokeStyle='#fbf8f1';ctx.lineWidth=1.8;ctx.stroke();
        }
      }
      if(!small&&!still.matches)raf=requestAnimationFrame(frame);
    }
    let last=-60;
    function frame(now){if(now-last<35){raf=requestAnimationFrame(frame);return}last=now;draw(now)}
    function refresh(){cancelAnimationFrame(raf);draw(performance.now())}
    const resize=new ResizeObserver(()=>{
      w=canvas.clientWidth;h=canvas.clientHeight;d=Math.min(devicePixelRatio||1,2);
      canvas.width=Math.max(1,w*d);canvas.height=Math.max(1,h*d);refresh();
    });
    resize.observe(canvas);
    const view=small?null:new IntersectionObserver(([v])=>{on=v.isIntersecting;refresh()});
    view?.observe(canvas);
    canvas.onpointermove=e=>{if(still.matches||small)return;let r=canvas.getBoundingClientRect();dx=(e.clientX-r.left)/w-.5;dy=(e.clientY-r.top)/h-.5};
    canvas.onpointerleave=()=>dx=dy=0;
    still.addEventListener('change',refresh);
    return {set(k){kind=k;refresh()},destroy(){cancelAnimationFrame(raf);resize.disconnect();view?.disconnect();still.removeEventListener('change',refresh);canvas.onpointermove=canvas.onpointerleave=null}};
  };
})();

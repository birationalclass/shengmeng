/* A family of ruled, closed ribbons. The drawing stops off screen. */
(() => {
  const TAU=2*Math.PI, {sin,cos}=Math, still=matchMedia('(prefers-reduced-motion: reduce)');
  window.inkPlate=function(canvas,kind=0,small=false){
    const ctx=canvas.getContext('2d');
    let raf=0,on=false,t0=performance.now(),w,h,d,dx=0,dy=0,x=0,y=0;
    function draw(now){
      raf=0;
      if(!w||!on)return;
      const s=still.matches ? 0 : (now-t0)/1000;
      x+=(dx-x)*.04; y+=(dy-y)*.04;
      ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
      const scale=Math.min(w/620,h/476);
      ctx.translate(w/2,h/2);ctx.scale(scale,scale);
      const n=small?32:69,m=small?152:372;
      const rot=.11*sin(s*.29)+x*.14, tilt=.13*sin(.36*s)-.16*y;
      ctx.rotate(rot);
      const colors=['#125954','#a84222','#173b61'];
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
        ctx.strokeStyle=kind===0?(u<-.36?'#c7532a':u<-.16?'#b98a40':u<.55?'#197067':'#103656'):colors[kind];
        ctx.lineWidth=(small?2.4:.77)+(j%11===0?.48:0);
        ctx.globalAlpha=(small?.78:.65)+.12*cos(5*u);
        ctx.stroke();
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      if(!small){
        for(let j=0;j<2;j++){
          const [a,b]=pt(.32*s+2.3*j,j?1:-1);
          ctx.beginPath();ctx.arc(a,b,5.3,0,TAU);ctx.fillStyle=j?'#123755':'#c04920';ctx.fill();
          ctx.strokeStyle='#fffcf2';ctx.lineWidth=1.8;ctx.stroke();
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
    const view=new IntersectionObserver(([v])=>{on=v.isIntersecting;refresh()});
    view.observe(canvas);
    canvas.onpointermove=e=>{let r=canvas.getBoundingClientRect();dx=(e.clientX-r.left)/w-.5;dy=(e.clientY-r.top)/h-.5};
    canvas.onpointerleave=()=>dx=dy=0;
    still.addEventListener('change',refresh);
    return {set(k){kind=k;refresh()},destroy(){cancelAnimationFrame(raf);resize.disconnect();view.disconnect();still.removeEventListener('change',refresh);canvas.onpointermove=canvas.onpointerleave=null}};
  };
})();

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
    // Each residue class modulo 3^n has three children modulo 3^(n+1).
    function valuationPlate(time) {
      const palette = ['#334f94', '#a8522a', '#925719'];
      function cluster(cx, cy, radius, angle, depth, branch) {
        const ink = depth ? palette[branch] : '#142745';
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, TAU);
        ctx.fillStyle = ink + (depth === 4 ? '0f' : '04');
        ctx.fill();
        ctx.strokeStyle = ink + (depth < 3 ? 'd5' : 'ad');
        ctx.lineWidth = small ? 3.6 : 2.1 - .29 * depth;
        ctx.stroke();
        if (depth < (small ? 2 : 4)) {
          for (let j = 0; j < 3; ++j) {
            const a = angle + TAU * j / 3;
            cluster(cx + .533 * radius * cos(a), cy + .533 * radius * sin(a),
                    .446 * radius, a + .24, depth + 1, j);
          }
        } else {
          ctx.beginPath();
          ctx.arc(cx, cy, small ? 5 : 1.35, 0, TAU);
          ctx.fillStyle = ink;
          ctx.fill();
        }
        if (!small && depth <= 2) {
          const a = angle + 1 + (branch === 1 ? -1 : 1) * TAU * time / (42 - depth * 8 + 3 * branch);
          ctx.beginPath();
          ctx.arc(cx + radius * cos(a), cy + radius * sin(a), depth ? 4 - .45 * depth : 6, 0, TAU);
          ctx.fillStyle = depth ? ink : '#925719';
          ctx.fill();
          ctx.strokeStyle = '#fbf8f1';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }
      cluster(0, 0, small ? 226 : 211, -TAU / 4, 0, 0);
    }
    // A graph over the square. Its height changes, but its oriented rim stays fixed.
    function stokesPlate(s){
      const n=small?7:22, side=small?414:390;
      const yaw=.62+.13*sin(.27*s)+x*.52, pitch=.63+.055*sin(.38*s)+y*.26;
      const height=side*(.65+.092*sin(.57*s));
      ctx.save();
      if(!small && w<520){ctx.translate(0,-14);ctx.scale(.92,.92)}
      const offset=Math.min(37,229-side*.5*(sin(yaw)+cos(yaw))*sin(pitch));
      function point(i,j){
        const u=i/n-.5, v=j/n-.5, depth=side*(u*sin(yaw)-v*cos(yaw));
        const z=height*sin(Math.PI*i/n)*sin(Math.PI*j/n);
        return [side*(u*cos(yaw)+v*sin(yaw)),depth*sin(pitch)-z*cos(pitch)+offset,depth,z];
      }
      const grid=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>point(i,j)));
      const faces=[];
      function face(a,b,c){
        faces.push({a,b,c,depth:a[2]+b[2]+c[2]});
      }
      for(let i=0;i<n;i++)for(let j=0;j<n;j++){
        const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];
        face(a,b,c);face(a,c,d);
      }
      faces.sort((a,b)=>a.depth-b.depth);
      ctx.lineJoin='round';
      ctx.lineWidth=small?4:1.17;
      for(const {a,b,c} of faces){
        const level=(a[3]+b[3]+c[3])/(3*height);
        const normal=((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]))*(n/side)**2;
        ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();
        ctx.fillStyle='#fbf8f1';ctx.fill();
        ctx.fillStyle='rgba(51,79,148,'+(.04+.17*(1-level)+.13*Math.max(0,normal))+')';ctx.fill();
        ctx.strokeStyle=level>.68?'#334f94bf':normal>0?'#1427458c':'#142745ba';ctx.stroke();
      }
      const corners=[grid[0][0],grid[n][0],grid[n][n],grid[0][n]];
      for(let i=0;i<4;i++){
        const [ax,ay]=corners[i], [bx,by]=corners[(i+1)%4];
        const u=bx-ax,v=by-ay,t=(.5+s/4)%1;
        ctx.save();ctx.translate(ax,ay);ctx.rotate(Math.atan2(v,u));
        const length=Math.hypot(u,v);
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(length,0);
        const back=i>1;
        if(back&&!small)ctx.setLineDash([8,4]);
        ctx.strokeStyle='#fbf8f1';ctx.lineWidth=small?12:6;ctx.stroke();
        ctx.strokeStyle='#925719';ctx.lineWidth=small?8:back?2.4:3;ctx.stroke();
        ctx.translate(t*length,0);
        ctx.globalAlpha=Math.min(1,t*9,(1-t)*9);
        if(small)ctx.scale(1.75,1.75);
        ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(-9,-7);ctx.lineTo(-5,0);ctx.lineTo(-9,7);ctx.closePath();
        ctx.fillStyle='#925719';ctx.fill();
        ctx.restore();
      }
      for(const [a,b] of corners){
        ctx.beginPath();ctx.arc(a,b,small?10:5,0,TAU);
        ctx.fillStyle='#142745';ctx.fill();ctx.strokeStyle='#fbf8f1';ctx.lineWidth=small?3:1.5;ctx.stroke();
      }
      ctx.restore();
    }
    // J4(λ) ⊕ J3(λ) ⊕ J2(λ). Each chain stops at the edge of its square.
    function jordanPlate(s){
      const a=.39+.065*sin(.38*s)+x*.22, k=.73+.045*sin(.32*s)+y*.11;
      const unit=small?45:43, ink='#142745', paper='#fbf8f1';
      ctx.save();
      ctx.transform(cos(a),-k*sin(a),sin(a),k*cos(a),0,4);
      ctx.translate(-4.5*unit,-4.5*unit);
      const width=unit*9;
      ctx.lineJoin='round';
      // The zero entries share a fine grid. Leave a gap before the brackets.
      ctx.strokeStyle='#334f9450';ctx.lineWidth=small?3:.9;
      ctx.beginPath();
      for(let i=0;i<=9;i++){
        ctx.moveTo(0,i*unit);ctx.lineTo(width,i*unit);
        ctx.moveTo(i*unit,0);ctx.lineTo(i*unit,width);
      }
      ctx.stroke();
      ctx.strokeStyle=ink;ctx.lineWidth=small?7:3;
      for(const side of [-1,1]){
        const edge=side<0?-13:width+13;
        ctx.beginPath();ctx.moveTo(edge-side*23,-10);ctx.lineTo(edge,-10);
        ctx.lineTo(edge,width+10);ctx.lineTo(edge-side*23,width+10);ctx.stroke();
      }
      const blue='#334f94', gold='#995515';
      let start=0;
      for(const size of [4,3,2]){
        const span=size*unit;
        ctx.save();ctx.translate(start*unit,start*unit);
        ctx.fillStyle='#334f9410';ctx.fillRect(0,0,span,span);
        for(let j=0;j<size;j++)for(let d=0;d<2 && j+d<size;d++){
          ctx.save();ctx.translate((j+d)*unit,j*unit);
          const color=d?gold:blue;
          ctx.fillStyle=small?color:d?'#f0debf':'#d3dced';
          ctx.fillRect(0,0,unit,unit);
          if(!small){
            ctx.beginPath();
            for(let t=4;t<unit;t+=4){
              ctx.moveTo(t,0);ctx.lineTo(0,t);
              ctx.moveTo(t,unit);ctx.lineTo(unit,t);
            }
            ctx.lineWidth=.85;ctx.strokeStyle=color+'65';ctx.stroke();
            ctx.fillStyle=color;ctx.strokeStyle=paper;ctx.lineWidth=4;
            ctx.font=(d?'':'italic ')+'bold 29px Georgia,serif';
            ctx.textAlign='center';ctx.textBaseline='middle';
            const label=d?'1':'λ';
            ctx.strokeText(label,unit/2,unit/2+1);ctx.fillText(label,unit/2,unit/2+1);
          }
          ctx.lineWidth=small?2:1.5;ctx.strokeStyle=small?paper:color;
          ctx.strokeRect(0,0,unit,unit);ctx.restore();
        }
        ctx.strokeStyle=ink;ctx.lineWidth=small?5:2.1;ctx.strokeRect(0,0,span,span);
        ctx.restore();start+=size;
      }
      ctx.restore();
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
      if(kind===6){
        jordanPlate(s);
        if(!small&&!still.matches)raf=requestAnimationFrame(frame);
        return;
      }
      if(kind===5){
        stokesPlate(s);
        if(!small&&!still.matches)raf=requestAnimationFrame(frame);
        return;
      }
      if(kind===4){
        ctx.rotate(rot);
        valuationPlate(s);
        if(!small&&!still.matches)raf=requestAnimationFrame(frame);
        return;
      }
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

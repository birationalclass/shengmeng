// Draw in an 800 × 520 coordinate system. Only the presentation clock is external.
(() => {
  'use strict';
  const teal = '#59e0cc', gold = '#ffc978', rose = '#ff8396', blue = '#76acff',
        white = '#edf5ff', muted = '#a4bdd7', ink = '#08111e', pi = Math.PI;
  const clamp = x => Math.min(1, Math.max(0, x));
  const ease = (x, a, b) => { const f = clamp((x-a)/(b-a)); return f*f*(3-2*f); };
  const lerp = (a,b,t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
  const offset = (p,x,y) => [p[0]+x,p[1]+y];
  function path(c, points, stroke, width=1, fill, close=false) {
    c.beginPath();
    c.moveTo(...points[0]);
    for (let k=1;k<points.length;k++) c.lineTo(...points[k]);
    if (close) c.closePath();
    if (fill) { c.fillStyle=fill; c.fill(); }
    if (stroke) { c.lineWidth=width; c.strokeStyle=stroke; c.stroke(); }
  }
  function head(c, a, b, f, color, r=11) {
    const p=lerp(a,b,f), d=Math.atan2(b[1]-a[1], b[0]-a[0]), x=r*Math.cos(d), y=r*Math.sin(d);
    path(c, [offset(p,.78*x,.78*y), offset(p,-.7*x-.58*y,-.7*y+.58*x),
             offset(p,-.38*x,-.38*y), offset(p,-.7*x+.58*y,-.7*y-.58*x)], null,0,color,true);
  }
  function dot(c, p, r, color, halo=0) {
    if(halo) {
      const g=c.createRadialGradient(...p,0,...p,halo);
      g.addColorStop(0,color+'88'); g.addColorStop(1,color+'00');
      c.fillStyle=g; c.fillRect(p[0]-halo,p[1]-halo,2*halo,2*halo);
    }
    c.beginPath(); c.arc(...p,r,0,2*pi);
    c.fillStyle=color; c.fill();
  }
  function text(c,s,p,color=white,size=25,align='center',math=true) {
    c.font=(math ? 'italic '+size+'px "Cambria Math", Georgia, serif'
      : '500 '+size+'px "Segoe UI", "Microsoft YaHei", sans-serif');
    c.textAlign=align; c.textBaseline='middle'; c.fillStyle=color;
    c.fillText(s,...p);
  }
  function flow(c,a,b,time,color,period=3) {
    const f=(time/period)%1;
    const opacity=c.globalAlpha;
    c.globalAlpha*=Math.sin(pi*f);
    path(c,[lerp(a,b,Math.max(0,f-.11)),lerp(a,b,f)], color, 3.5);
    dot(c,lerp(a,b,f),2.5,white,10);
    c.globalAlpha=opacity;
  }
  function grid(c,O,X,Y,N) {
    for (let k=0;k<=N;k++) {
      const u=lerp(O,X,k/N), v=lerp(O,Y,k/N);
      path(c,[u,offset(u,Y[0]-O[0],Y[1]-O[1])],blue+'23',1);
      path(c,[v,offset(v,X[0]-O[0],X[1]-O[1])],blue+'23',1);
    }
  }

  function simplex(c,s,h,time) {
    const L=374, O=[150,428], A=offset(O,L,0), B=offset(O,0,-L);
    // h=0 fixes t₁=s. h=1 fixes t₂=s. The triangle itself never changes orientation.
    const F=h?B:A, V=h?A:B, low=lerp(O,F,s), high=lerp(V,F,s);
    grid(c,O,A,B,10);
    const g=c.createLinearGradient(...O,...F);
    g.addColorStop(0,blue+'4a'); g.addColorStop(1,teal+'38');
    path(c,[O,A,B],null,0,teal+'0e',true);
    path(c,[O,V,high,low],null,0,g,true);
    for (let k=1;k<28*s;k++) {
      path(c,[lerp(O,F,k/28),lerp(V,F,k/28)],teal+'46',1.2);
    }
    for (const [a,b,label,p] of [
      [offset(O,-32,0),offset(A,67,0),'t₁',offset(A,91,0)],
      [offset(O,0,31),offset(B,0,-34),'t₂',offset(B,-26,-28)]
    ]) {
      path(c,[a,b],muted,1.5); head(c,a,b,1,muted,9); text(c,label,p,white,28);
    }
    const edges=[[O,A],[A,B],[B,O]];
    edges.forEach(([a,b],i)=>{
      const col=(i===(h?0:2))?blue:teal;
      path(c,[a,b],col,2.6);
      if(i===(h?0:2)) {
        c.globalAlpha=ease(s,.02,.07);
        head(c,a,b,.6,col,13);
      } else {
        const f=i===1 ? (h?s:1-s) : i===0 ? s:1-s;
        const alpha=ease(f,.4,.6);
        c.globalAlpha=1-alpha; head(c,a,b,.72,col,13);
        c.globalAlpha=alpha; head(c,a,b,.28,col,13);
      }
      c.globalAlpha=1;
    });
    text(c,'0',offset(O,-22,23),muted,21);
    text(c,'1',offset(B,-19,0),muted,21);
    text(c,'1',offset(A,0,23),muted,21);
    const i=h?'₁':'₂', j=h?'₂':'₁';
    text(c,'t'+j+' = s', [629,70],muted,26);
    text(c,s.toFixed(2),[629,111],white,34,'center',false);
    path(c,[[535,146],[723,146]],blue+'54');
    text(c,'0 ≤ t'+i+' ≤ 1 − s',[629,182],gold,26);
    text(c,'1 − s = '+(1-s).toFixed(2),[629,223],white,25);
    const b=lerp(low,high,.5);
    path(c,[low,high],gold+'32',12);
    path(c,[low,high],gold,3.4);
    if ((1-s)*L>28) {
      head(c,low,high,.53,gold,12);
      flow(c,low,high,time,white,1.95);
    }
    dot(c,low,7,rose,23);
    dot(c,high,7,teal,23);
    if (s>.985) dot(c,b,3,rose);
    const p=h?offset(low,-45,0):offset(low,0,52);
    text(c,'L'+i+'(s)',p,rose,25,h?'right':'center');
    text(c,'U'+i+'(s)',offset(high,15,-19),teal,25,'left');
  }

  function mesh(c,t,opt,time,en) {
    const n=2**opt, N=2*n*n, count=3*n*n-2*n, side=360, center=[264,256], cell=side/n;
    const split=ease(t,.02,.22)*(1-ease(t,.47,.66));
    const settle=ease(t,.86,.97), O=offset(center,-side/2,side/2);
    const uv=(u,v)=>offset(O,cell*u,-cell*v);
    const corners=[O,uv(n,0),uv(n,n),uv(0,n)];
    const base=c.createLinearGradient(...corners[0],...corners[2]);
    base.addColorStop(0,blue+'28'); base.addColorStop(1,teal+'32');
    c.globalAlpha=1-split;
    path(c,corners,teal+'38',1,base,true);
    c.globalAlpha=1;
    // Associate both copies of every interior edge with the same key.
    const edges=new Map(), tiles=[];
    for (let v=0;v<n;v++) for(let u=0;u<n;u++) {
      const A=uv(u,v), B=uv(u+1,v), C=uv(u+1,v+1), D=uv(u,v+1);
      [[A,B,C],[A,C,D]].forEach((tri,k)=>{
        const mid=uv(u+(2-k)/3,v+(1+k)/3);
        const move=lerp(center,mid,1+.145*split);
        const pts=tri.map(p=>offset(move,(p[0]-mid[0])*(1-.13*split),(p[1]-mid[1])*(1-.13*split)));
        tiles.push({pts,k});
        for(let e=0;e<3;e++) {
          const j=(e+1)%3, key=lerp(tri[e],tri[j],.5).join(',');
          if(!edges.has(key)) edges.set(key,[]);
          edges.get(key).push({a:pts[e],b:pts[j],k});
        }
      });
    }
    c.globalAlpha=1-settle;
    for (const {pts,k} of tiles) {
      const grad=c.createLinearGradient(...pts[0],...pts[2]);
      grad.addColorStop(0,(k?teal:blue)+'40'); grad.addColorStop(1,(k?blue:teal)+'12');
      path(c,pts,null,0,grad,true);
    }
    c.globalAlpha=1;
    let done=0, index=0;
    for(const pair of edges.values()) {
      if(pair.length<2) continue;
      const start=.665+.148*(index++/count), f=ease(t,start,start+.084);
      if(f===1) { done++; continue; }
      for(const {a,b,k} of pair) {
        const l=Math.hypot(b[0]-a[0],b[1]-a[1]);
        // The left normal points inward for a counterclockwise traversal (screen y points down).
        const r=(1-split)*(1-f)*(n===4?6:8)/l, x=(b[1]-a[1])*r, y=-(b[0]-a[0])*r;
        const d=r*1.85+.47*f;
        const p=offset(lerp(a,b,d),x,y), q=offset(lerp(b,a,d),x,y);
        const col=k?gold:rose;
        c.globalAlpha=1-f;
        path(c,[p,q],col, n===4?1.9:2.6);
        head(c,p,q,.53,col,(n===4?9:13)*(1-f));
        if(n<4) flow(c,p,q,time,col,2.5);
      }
      if(f>0 && f<1) {
        c.globalAlpha=Math.sin(pi*f);
        dot(c,lerp(pair[0].a,pair[0].b,.5),3.8,white,26);
      }
      c.globalAlpha=1;
    }
    for (const pair of edges.values()) {
      if(pair.length!==1) continue;
      const {a,b}=pair[0];
      path(c,[a,b],teal+'24',10); path(c,[a,b],teal,3.4);
      head(c,a,b,.52,teal,n===4?10:14);
    }
    for(let j=0;j<4;j++) {
      const p=corners[j], q=corners[(j+1)%4];
      const x=j===0||j===3?-1:1, y=j<2?1:-1;
      text(c,'ABCD'[j],offset(p,x*(22+split*20),y*(22+split*20)),white,25);
      if (settle) {
        c.globalAlpha=settle;
        dot(c,p,4,teal,16);
        if(Math.floor((time%5.2)/1.3)===j) flow(c,p,q,time,white,1.3);
      }
    }
    c.globalAlpha=1;
    const rows=[
      [en?'Triangles':'三角形',N,blue],
      [en?'Interior edges':'公共边',count,gold],
      [en?'Pairs cancelled':'已抵消的边对',done,rose],
      [en?'Boundary edges':'外边界上的边',4*n,teal]
    ];
    rows.forEach(([s,val,col],j)=>{
      const y=104+j*76;
      text(c,s,[518,y],muted,21,'left',false);
      text(c,''+val,[753,y-2],col,35,'right',false);
      path(c,[[518,y+32],[753,y+32]],blue+'32');
    });
    text(c,'3 × '+N+' − 2 × '+count+' = '+4*n,[634,407],white,22,'center',false);
  }

  // Smooth graph over a square. Orthographic projection preserves the orientation
  // of the base. Larger u and v are farther away along every camera ray.
  const divisions=8, samples=5, M=divisions*samples;
  const sin=Array.from({length:M+1},(_,k)=>Math.sin(pi*k/M));
  const cos=Array.from({length:M+1},(_,k)=>Math.cos(pi*k/M));
  function drawGraph(c,a,proj,sa,ca,sb,cb) {
    // Exact heights and normals on a finer grid than the visible triangulation.
    const data=sin.map((x,i)=>sin.map((y,j)=>{
      const z=a*x*y, nx=-a*pi*cos[i]*y, ny=-a*pi*x*cos[j], len=Math.hypot(nx,ny,1);
      const light=(-.8*nx+.23*ny+.55)/len;
      const facing=(sb-nx*sa*cb-ny*ca*cb)/len;
      const bright=Math.max(0,light*.76+.08)+z*.2;
      const rim=Math.pow(1-Math.abs(facing),4)*.42+Math.pow(Math.max(0,light),14)*.43;
      return {p:proj(i/M,j/M,z),b:bright,r:rim};
    }));
    for(let j=M-1;j>=0;j--) for(let i=M-1;i>=0;i--){
      const A=data[i][j],B=data[i+1][j],C=data[i+1][j+1],D=data[i][j+1];
      const k=i%samples, m=j%samples, shade=k>m?.95:1;
      const f=(A.b+B.b+C.b+D.b)*.25*shade, rim=(A.r+B.r+C.r+D.r)*.25;
      const col='rgb('+Math.round(17+29*f+89*rim)+','+Math.round(34+123*f+106*rim)+','+Math.round(81+97*f+94*rim)+')';
      path(c,[A.p,B.p,C.p,D.p],col,1,col,true);
    }
    // Trace smooth mesh curves in a separate pass. Sample the ray towards the
    // camera to suppress hidden lines even on the nonconvex parts of the graph.
    const height=(u,v)=>a*Math.sin(pi*u)*Math.sin(pi*v);
    function visible(u,v,z) {
      if(cb<.001||!a) return true;
      const f=sb+pi*a*cb*(sa*Math.cos(pi*u)*Math.sin(pi*v)+ca*Math.cos(pi*v)*Math.sin(pi*u));
      if(f<0) return false;
      if(u<=.5&&v<=.5) return true;
      const dmax=Math.min(u/sa,v/ca,(a-z)*cb/sb);
      for(let d=.015;d<dmax;d+=.03) {
        if(height(u-sa*d,v-ca*d)>z+sb*d/cb) return false;
      }
      return true;
    }
    function curve(x,y,dx,dy,span,diagonal=false) {
      let pts=[];
      function flush() {
        if(pts.length>1) path(c,pts,diagonal?'#b1e7ffbb':'#b9fffbc7',diagonal?1.18:1.43);
        pts=[];
      }
      const steps=span*12;
      for(let k=0;k<=steps;k++) {
        const u=(x+dx*k/12)/divisions, v=(y+dy*k/12)/divisions, z=height(u,v);
        if(visible(u,v,z)) pts.push(proj(u,v,z));
        else if(pts.length) flush();
      }
      flush();
    }
    for(let i=1;i<divisions;i++){
      curve(i,0,0,1,divisions); curve(0,i,1,0,divisions);
      curve(i,0,1,1,divisions-i,true); curve(0,i,1,1,divisions-i,true);
    }
    curve(0,0,1,1,divisions,true);
  }
  let lastGraph='';
  let cache;
  function surface(c,a,opt,time) {
    const [theta,phi,L,cy]=[[.58,.59,326,316],[.4,.28,342,360],[0,pi/2,348,255]][opt];
    const ca=Math.cos(theta),sa=Math.sin(theta),cb=Math.cos(phi),sb=Math.sin(phi);
    const proj=(u,v,z=0)=>[400+L*((u-.5)*ca-(v-.5)*sa),cy-L*((u-.5)*sa*sb+(v-.5)*ca*sb+z*cb)];
    const O=proj(0,0),X=proj(1,0),Y=proj(0,1),Z=proj(1,1),corners=[O,X,Z,Y];
    grid(c,proj(-.18,-.18),proj(1.18,-.18),proj(-.18,1.18),12);
    for(const [p,q,name] of [[X,proj(1.18,0),'x'],[Y,proj(0,opt===2?1.13:1.18),'y']]) {
      path(c,[p,q],muted,1.6); head(c,p,q,1,muted,9);
      const l=Math.hypot(q[0]-p[0],q[1]-p[1]);
      text(c,name,opt===2&&name==='y'?offset(q,-22,-7):lerp(p,q,1+25/l),white,26);
    }
    text(c,'0',offset(O,-12,24),muted,22);
    // Reuse an idle frame when the lecturer stops at a fixed height.
    const dpr=Math.min(3,Math.max(1,c.getTransform().a)), key=[a,opt,dpr].join('/');
    if(lastGraph===key){
      if(cache?.key!==key){
        const el=cache?.el || document.createElement('canvas');
        el.width=Math.round(800*dpr); el.height=Math.round(520*dpr);
        const cc=el.getContext('2d');
        cc.scale(el.width/800,el.height/520);
        cc.lineJoin='round'; cc.lineCap='round';
        drawGraph(cc,a,proj,sa,ca,sb,cb);
        cache={key,el};
      }
      c.drawImage(cache.el,0,0,800,520);
    }else drawGraph(c,a,proj,sa,ca,sb,cb);
    lastGraph=key;
    // A transparent overlay keeps the complete boundary legible behind the dome.
    for(let k=0;k<4;k++){
      const p=corners[k], q=corners[(k+1)%4], col=k===1?gold:teal;
      path(c,[p,q],ink+'87',6.5);
      path(c,[p,q],col,3.2); head(c,p,q,.54,col,13);
      if(Math.floor((time%6)/1.5)===k) flow(c,p,q,time,col,1.5);
    }
    for(let k=0;k<4;k++) dot(c,corners[k],4.2,white,15);
    const apex=proj(.5,.5,a);
    if(opt!==2&&a>.08){
      const base=proj(.5,.5);
      c.setLineDash([3,6]); path(c,[apex,base],white+'bf',1.6); c.setLineDash([]);
      dot(c,base,3,white);
    }
    dot(c,apex,5,white,19);
    text(c,'a = '+a.toFixed(2),[54,56],white,31,'left');
    text(c,'x = 1',[715,120],gold,27);
    const m=lerp(X,Z,.29);
    c.setLineDash([4,5]); path(c,[m,[674,m[1]],[710,145]],gold+'9e',1.5); c.setLineDash([]);
    dot(c,m,4,gold,15);
  }
  window.drawStokes = function(ctx,scene,t,opt,time,en) {
    ctx.save();
    ctx.lineJoin='round'; ctx.lineCap='round';
    if(scene==='simplex') simplex(ctx,t,opt,time);
    else if(scene==='mesh') mesh(ctx,t,opt,time,en);
    else if(scene==='surface') surface(ctx,t,opt,time);
    ctx.restore();
  };
})();

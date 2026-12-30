// Draw in an 800 × 520 coordinate system. Only the presentation clock is external.
(() => {
  'use strict';
  const green='#356149', rose='#994b34', blue='#436473', gold='#966020',
        ink='#242d28', paper='#f5f4ee', muted='#647366', rule='#c2cbbf', pi=Math.PI;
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
  function text(c,s,p,color=ink,size=25,align='center',math=true) {
    c.font=(math ? 'italic '+size+'px "Cambria Math", "STIX Two Math", "Times New Roman", serif'
      : '500 '+size+'px Cambria, "Times New Roman", "Noto Serif SC", SimSun, serif');

    c.textAlign=align; c.textBaseline='middle'; c.fillStyle=color;
    c.fillText(s,...p);
  }
  function flow(c,a,b,time,color,period=3) {
    const f=(time/period)%1;
    const opacity=c.globalAlpha;
    c.globalAlpha*=Math.sin(pi*f);
    path(c,[lerp(a,b,Math.max(0,f-.11)),lerp(a,b,f)], color, 3.5);
    dot(c,lerp(a,b,f),3.2,paper,7);
    c.globalAlpha=opacity;
  }
  function grid(c,O,X,Y,N) {
    for (let k=0;k<=N;k++) {
      const u=lerp(O,X,k/N), v=lerp(O,Y,k/N);
      path(c,[u,offset(u,Y[0]-O[0],Y[1]-O[1])],blue+'23',1);
      path(c,[v,offset(v,X[0]-O[0],X[1]-O[1])],blue+'23',1);
    }
  }

  // AB(t)=(t,0), BC(t)=(1-t,t), CA(t)=(0,1-t). Each row uses a common
  // denominator for the three edge evaluations and the independent face value.
  const examples = [
    {form:'x²y dy', coefficient:'2xy', pull:['0','t(1 − t)² dt','0'], edges:[0,1,0], face:1, den:12},
    {form:'xy² dx', coefficient:'−2xy', pull:['0','−t²(1 − t) dt','0'], edges:[0,-1,0], face:-1, den:12},
    {form:'y dy', coefficient:'0', pull:['0','t dt','−(1 − t) dt'], edges:[0,1,-1], face:0, den:2},
    {form:'x dx', coefficient:'0', pull:['t dt','−(1 − t) dt','0'], edges:[1,-1,0], face:0, den:2}
  ];
  const signedColor=d=>d>0?green:d<0?rose:muted;
  function fraction(c,n,den,x,y,size=27) {
    if(!n){ text(c,'0',[x,y],ink,size+4,'center',false); return; }
    const col=signedColor(n), denominator=String(den);
    const w=(denominator.length===1 ? .42 : .68)*size;
    text(c,n>0?'+':'−',[x-w-5,y],col,size+6,'center',false);
    const mid=x+size*.48;
    path(c,[[mid-w,y],[mid+w,y]],col,1.8);
    text(c,String(Math.abs(n)),[mid,y-.59*size],col,size,'center',false);
    text(c,denominator,[mid,y+.65*size],col,size,'center',false);
  }
  function simplex(c,t,opt,en) {
    const {form,coefficient,pull,edges,face,den}=examples[opt];
    const boundary=edges[0]+edges[1]+edges[2];
    const A=[106,419],B=[449,419],C=[106,76];
    // The playhead only traverses the boundary. All evaluations are algebraic.
    const progress=3*ease(t,0,.91);
    const shade=c.createLinearGradient(...A,...lerp(B,C,.5));
    shade.addColorStop(0,'#cbdcc9'); shade.addColorStop(1,'#e9eee2');
    path(c,[A,B,C],null,0,shade,true);
    for(let k=1;k<25;k++){
      path(c,[lerp(A,B,k/25),lerp(A,C,k/25)],green+'14');
    }
    text(c,'ω = '+form,[625,56],ink,36);
    text(c,face?'dω = '+coefficient+' dx ∧ dy':'dω = 0',[625,110],green,29);
    path(c,[[465,144],[784,144]],'#a0b09e',1.4);
    text(c,en?'Edge':'有向边',[519,173],muted,23,'center',false);
    text(c,en?'Pullback':'拉回',[682,173],muted,23,'center',false);
    path(c,[[465,198],[784,198]],rule,1.3);
    const segments=[[A,B],[B,C],[C,A]];
    segments.forEach(([a,b],i)=>{
      const y=227+58*i;
      const col=signedColor(edges[i]);
      const travel=clamp(progress-i);
      const active=ease(travel,0,.09)*(1-ease(travel,.91,1));
      if(active){
        c.fillStyle=col+'19'; c.fillRect(465,y-28,319,56);
        c.fillStyle=col; c.fillRect(465,y-28,3,56);
        path(c,[a,b],col+'1a',15*active);
      }
      path(c,[a,b],col,edges[i]?4:2.4);
      head(c,a,b,.5,col,14);
      if(active){
        const q=lerp(a,b,travel);
        dot(c,q,10*active,paper);
        dot(c,q,6*active,col);
      }
      const [x,z]=[[278,470],[316,208],[54,247]][i];
      fraction(c,edges[i],den,x,z);
      text(c,['A → B','B → C','C → A'][i],[519,y],col,26);
      text(c,pull[i],[682,y],col,28);
      path(c,[[465,y+29],[784,y+29]],i===2?'#a0b09e':rule,1.25);
    });
    text(c,'A (0, 0)',[86,464],ink,26);
    text(c,'B (1, 0)',[431,464],ink,26);
    text(c,'C (0, 1)',[107,36],ink,26);
    for(const v of [A,B,C]){dot(c,v,6.5,paper); dot(c,v,4.6,ink)}
    text(c,'J₂('+coefficient+')',[205,289],ink,31);
    fraction(c,face,den,205,350,30);
    const footer=454;
    if(t>.91){
      c.globalAlpha=ease(t,.91,1);
      path(c,[[495,412],[755,412],[755,492],[495,492]],null,0,green+'0f',true);
      c.globalAlpha=1;
    }
    text(c,'⟨∂Δ, ω⟩ =',[649,footer],ink,32,'right',false);
    fraction(c,boundary,den,699,footer,29);
  }

  function mesh(c,t,opt,time,en) {
    const n=2**opt, N=2*n*n, count=3*n*n-2*n, side=360, center=[264,256], cell=side/n;
    const split=ease(t,.02,.22)*(1-ease(t,.47,.66));
    const settle=ease(t,.86,.97), O=offset(center,-side/2,side/2);
    const uv=(u,v)=>offset(O,cell*u,-cell*v);
    const corners=[O,uv(n,0),uv(n,n),uv(0,n)];
    const base=c.createLinearGradient(...corners[0],...corners[2]);
    base.addColorStop(0,blue+'0f'); base.addColorStop(1,green+'20');
    c.globalAlpha=1-split;
    path(c,corners,green+'38',1,base,true);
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
      grad.addColorStop(0,(k?green:blue)+'34'); grad.addColorStop(1,(k?blue:green)+'12');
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
        const col=k?blue:rose;
        c.globalAlpha=1-f;
        path(c,[p,q],col, n===4?1.9:2.6);
        head(c,p,q,.53,col,(n===4?9:13)*(1-f));
        if(n<4) flow(c,p,q,time,col,2.5);
      }
      if(f>0 && f<1) {
        c.globalAlpha=Math.sin(pi*f);
        dot(c,lerp(pair[0].a,pair[0].b,.5),4,paper,14);
      }
      c.globalAlpha=1;
    }
    for (const pair of edges.values()) {
      if(pair.length!==1) continue;
      const {a,b}=pair[0];
      path(c,[a,b],green+'24',10); path(c,[a,b],green,3.4);
      head(c,a,b,.52,green,n===4?10:14);
    }
    for(let j=0;j<4;j++) {
      const p=corners[j], q=corners[(j+1)%4];
      const x=j===0||j===3?-1:1, y=j<2?1:-1;
      text(c,'ABCD'[j],offset(p,x*(22+split*20),y*(22+split*20)),ink,25);
      if (settle) {
        c.globalAlpha=settle;
        dot(c,p,5.5,paper); dot(c,p,3.7,green);
        if(Math.floor((time%5.2)/1.3)===j) flow(c,p,q,time,ink,1.3);
      }
    }
    c.globalAlpha=1;
    const rows=[
      [en?'Triangles':'三角形',N,blue],
      [en?'Interior edges':'公共边',count,gold],
      [en?'Pairs cancelled':'已抵消的边对',done,rose],
      [en?'Boundary edges':'外边界上的边',4*n,green]
    ];
    rows.forEach(([s,val,col],j)=>{
      const y=104+j*76;
      text(c,s,[518,y],muted,24,'left',false);
      text(c,''+val,[753,y-2],col,37,'right',false);
      path(c,[[518,y+32],[753,y+32]],blue+'32');
    });
    text(c,'3 × '+N+' − 2 × '+count+' = '+4*n,[634,411],ink,24,'center',false);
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
      const col='rgb('+Math.round(47+124*f+75*rim)+','+Math.round(75+129*f+44*rim)+','+Math.round(62+108*f+50*rim)+')';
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
        if(pts.length>1) path(c,pts,diagonal?'#f2eedf98':'#feffefca',diagonal?1.18:1.43);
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
      text(c,name,opt===2&&name==='y'?offset(q,-22,-7):lerp(p,q,1+25/l),ink,26);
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
      const p=corners[k], q=corners[(k+1)%4], col=k===1?gold:green;
      path(c,[p,q],paper+'d6',6.5);
      path(c,[p,q],col,3.2); head(c,p,q,.54,col,13);
      if(Math.floor((time%6)/1.5)===k) flow(c,p,q,time,col,1.5);
    }
    for(let k=0;k<4;k++){dot(c,corners[k],5.8,paper); dot(c,corners[k],4.1,ink)}
    const apex=proj(.5,.5,a);
    if(opt!==2&&a>.08){
      const base=proj(.5,.5);
      c.setLineDash([3,6]); path(c,[apex,base],paper+'ea',1.6); c.setLineDash([]);
      dot(c,base,3,paper);
    }
    dot(c,apex,6,paper,14); dot(c,apex,3.8,ink);
    text(c,'a = '+a.toFixed(2),[54,56],ink,31,'left');
    text(c,'x = 1',[715,120],gold,27);
    const m=lerp(X,Z,.29);
    c.setLineDash([4,5]); path(c,[m,[674,m[1]],[710,145]],gold+'9e',1.5); c.setLineDash([]);
    dot(c,m,4,gold,15);
  }
  window.drawStokes = function(ctx,scene,t,opt,time,en) {
    ctx.save();
    ctx.lineJoin='round'; ctx.lineCap='round';
    if(scene==='simplex') simplex(ctx,t,opt,en);
    else if(scene==='mesh') mesh(ctx,t,opt,time,en);
    else if(scene==='surface') surface(ctx,t,opt,time);
    ctx.restore();
  };
})();

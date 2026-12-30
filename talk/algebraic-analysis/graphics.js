(() => {
'use strict';
const {sin,cos,PI,min,max,round}=Math;
const paper='#f5f4ef', ink='#242d28', leaf='#315e48', jade='#277360',
  ochre='#a75223', slate='#436582', muted='#52625a', rule='#cbd4c9';
const mix=(a,b,t)=>a+(b-a)*t, at=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
const clamp=t=>min(1,max(0,t)), smooth=t=>clamp(t)**2*(3-2*clamp(t));
const sample=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i));
const sub=x=>String(x).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const serif='Georgia,"Cambria Math","Songti SC",SimSun,"Noto Serif SC",serif';
const math='"Cambria Math",Georgia,"Times New Roman",serif';
window.drawAnalysis=(c,id,t=0,opt=0,time=0,en=false)=>{
  const L=(zh,eng)=>en?eng:zh;
  c.lineJoin='round'; c.lineCap='round';
  function path(points,stroke,width=1,fill,close=false) {
    c.beginPath(); c.moveTo(points[0][0],points[0][1]);
    for(let i=1;i<points.length;i++)c.lineTo(points[i][0],points[i][1]);
    if(close)c.closePath();
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
  }
  const poly=(points,fill,stroke,width)=>path(points,stroke,width,fill,true);
  const line=(a,b,color=rule,width=1)=>path([a,b],color,width);
  function dash(a,b,color=muted,width=1.5){
    c.setLineDash([6,7]);line(a,b,color,width);c.setLineDash([]);
  }
  function dot(p,r,color,stroke,width=1.5){
    c.beginPath();c.arc(p[0],p[1],r,0,2*PI);c.fillStyle=color;c.fill();
    if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
  }
  function text(s,x,y,color=ink,size=29,align='center',font=serif,halo=0){
    c.font=size+'px '+font;c.textAlign=align;c.textBaseline='middle';
    if(halo){c.strokeStyle=paper;c.lineWidth=halo;c.strokeText(s,x,y)}
    c.fillStyle=color;c.fillText(s,x,y);
  }
  function head(a,b,color,size=13){
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0]),x=cos(angle)*size,y=sin(angle)*size;
    poly([b,[b[0]-x-.49*y,b[1]-y+.49*x],[b[0]-.72*x,b[1]-.72*y],
               [b[0]-x+.49*y,b[1]-y-.49*x]],color,color,.9);
  }
  function arrow(a,b,col,width=2,size=13){
    const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(d<1)return;
    size=min(d*.8,size);
    line(a,at(a,b,1-.6*size/d),col,width);
    head(a,b,col,size);
  }
  function hatch(points,color,step=8){
    const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
    const x0=min(...xs),x1=max(...xs),y0=min(...ys),y1=max(...ys);
    c.save();path(points,null,0,null,true);c.clip();
    c.beginPath();
    for(let x=x0;x<x1+y1-y0;x+=step){ c.moveTo(x,y0);c.lineTo(x-(y1-y0),y1) }
    c.lineWidth=1.2;c.strokeStyle=color;c.stroke();c.restore();
  }

  function wedge(){
    const p=(x,y)=>[78+103*x,425-103*y], O=p(0,0),U=p(3,1),V=p(1,2),D=p(4,3);
    const [a,b]=opt?[V,U]:[U,V], accent=opt?ochre:jade;
    for(let k=1;k<=4;k++)line(p(k,0),p(k,3.45));
    for(let k=1;k<=3;k++)line(p(0,k),p(4.4,k));
    arrow([40,425],p(4.55,0),muted,1.8);
    arrow([78,469],p(0,3.8),muted,1.8);
    text('x',566,425,ink,29,'center',math);text('y',78,18,ink,29,'center',math);
    for(let i=1;i<5;i++)text(i,p(i,0)[0],449,muted,22);
    for(let i=1;i<4;i++)text(i,51,p(0,i)[1],muted,22);
    text('0',53,449,muted,22);
    const q=at(O,b,t),r=at(a,D,t);
    poly([O,a,D,b],'#e5eadf74');
    dash(U,D,muted);dash(V,D,muted);
    const swept=[O,a,r,q];
    poly(swept,opt?'#e7c9ae9a':'#9ccab09a');
    if(t>.005)hatch(swept,accent+'50',9);
    if(t>.01){line(q,r,accent,2.6);dot(r,5,accent,paper)}
    arrow(O,U,leaf,4.5,19);arrow(O,V,slate,4.5,19);dot(O,5,ink);
    text('u',399,347,leaf,34,'center','Georgia,serif',5);
    text('v',150,206,slate,34,'center','Georgia,serif',5);
    const aa=Math.atan2(a[1]-O[1],a[0]-O[0]),bb=Math.atan2(b[1]-O[1],b[0]-O[0]);
    const arc=sample(28,f=>[O[0]+91*cos(mix(aa,bb,f)),O[1]+91*sin(mix(aa,bb,f))]);
    path(arc,accent,3.2);head(arc[24],arc[28],accent,14);
    text('u = (3, 1)',655,102,leaf,32,'center',math);
    text('v = (1, 2)',655,154,slate,32,'center',math);
    line([551,197],[759,197],rule,1.6);
    text(opt?'det(v, u)':'det(u, v)',655,252,ink,36,'center',math);
    text(opt?'−5':'5',655,324,accent,61);
    text(L('有向面积','Signed area'),655,389,muted,26);
  }

  function boundary(){
    const vertices=[[83,426],[421,426],[83,88]];
    const names=['A','B','C'], color=[leaf,ochre,slate];
    const tags=[[250,466],[289,222],[43,260]], offset=[[50,454],[451,446],[68,56]];
    const progress=3*t;
    poly(vertices,'#dde6d994',rule,2);
    hatch(vertices,'#6786712c',11);
    text('Δ',184,324,leaf,55,'center',math);
    for(let j=0;j<3;j++){
      const a=vertices[j],b=vertices[(j+1)%3],h=clamp(progress-j),col=color[j];
      const chosen=h>0||j===0;
      const name=names[j]+names[(j+1)%3];
      line(a,b,chosen?col+'80':'#afbab2',2.4);
      if(h>0)line(a,at(a,b,h),col,5.1);
      head(a,at(a,b,.56),chosen?col:'#899c8e',19);
      text(name,...tags[j],chosen?col:muted,28,'center',math);
    }
    for(let j=0;j<3;j++){
      dot(vertices[j],6.5,ink,paper,2);
      text(names[j],...offset[j],ink,33,'center',math);
    }
    if(t>0&&t<1){
      const k=Math.floor(progress);
      dot(at(vertices[k],vertices[(k+1)%3],progress-k),7.3,color[k],paper,2);
    }
    const x=603;
    text(opt?'∂²[ABC]':'∂[ABC]',x,85,ink,40,'center',math);
    line([477,126],[731,126],rule,1.7);
    for(let j=0;j<3;j++){
      const y=181+71*j, active=progress>=j;
      const a=names[j],b=names[(j+1)%3], col=active?color[j]:'#96a198';
      if(opt){
        if(j)text('+',x-116,y,col,30,'center',math);
        text('(',x-85,y,col,34,'center',math);
        text(b,x-54,y,col,37,'center',math);text('−',x,y,col,36,'center',math);
        text(a,x+54,y,col,37,'center',math);
        text(')',x+85,y,col,34,'center',math);
        if(progress>2.36){
          const q=smooth((progress-2.36)/.62);
          for(const r of [-54,54])line([x+r-17,y+18],[x+r-17+34*q,y+18-37*q],ink,2.7);
        }
      }else{
        if(j)text('+',x-79,y,col,31,'center',math);
        text('['+a+b+']',x,y,col,37,'center',math);
      }
    }
    line([477,376],[731,376],rule,1.7);
    text(opt?'= 0':L('逆时针','Counterclockwise'),x,422,opt&&t<.92?muted:leaf,opt?43:27,'center',opt?math:serif);
  }

  function extension(){
    const n=round(8*t), bound=2**(-n-1);
    const f=x=>1/(1+x), error=x=>bound*(1-x)**(n+1)/(1+x);
    const p=x=>f(x)-error(x),X=x=>79+409*x, Y=y=>426-331*y;
    const curve=fn=>sample(130,x=>[X(x),Y(fn(x))]);
    for(let i=1;i<=4;i++){
      line([X(0),Y(i/4)],[X(1),Y(i/4)]);
      line([X(i/4),Y(0)],[X(i/4),Y(1)]);
    }
    arrow([55,Y(0)],[514,Y(0)],muted,1.9);
    arrow([X(0),446],[X(0),55],muted,1.9);
    text('t',527,426,ink,27,'center',math);
    text('0',56,451,muted,23);text('1',X(1),452,muted,23);
    text('½',X(.5),452,muted,26,'center',math);
    text(opt?'ε'+sub(n):'1',55,Y(1),opt?ochre:muted,24,'right',math);
    if(!opt)text('½',50,Y(.5),muted,26,'center',math);
    const top=curve(opt?x=>error(x)/bound:f);
    const bottom=opt?[[X(1),Y(0)],[X(0),Y(0)]]:curve(p).reverse();
    const strip=[...top,...bottom];
    poly(strip,'#d8a06042');hatch(strip,'#a7522366',9);
    path(top,opt?ochre:leaf,4.4);
    if(opt)dash([X(0),Y(1)],[X(1),Y(1)],ochre,1.8);
    else{
      c.setLineDash([11,8]);path(bottom,slate,3.7);c.setLineDash([]);
      dot([X(0),Y(p(0))],6,slate,paper);
    }
    dot(top[0],6.2,opt?ochre:leaf,paper);
    const x=659;
    text('n = '+n,x,98,ink,40,'center',math);
    if(opt){
      text('f − p'+sub(n),x,173,ochre,36,'center',math);
      text(L('纵轴随误差缩放','Rescaled axis'),x,219,muted,24);
    }else{
      line([553,169],[601,169],leaf,4.4);
      text('f(t)',630,169,leaf,32,'left',math);
      dash([553,221],[601,221],slate,3.7);
      text('p'+sub(n)+'(t)',630,221,slate,32,'left',math);
    }
    line([555,268],[765,268],rule,1.6);
    text(L('最大误差','Maximum error'),x,318,muted,26);
    text('ε'+sub(n)+' = 1/'+(2**(n+1)),x,383,ochre,35,'center',math);
  }

  ({wedge,boundary,extension})[id]();
};
})();

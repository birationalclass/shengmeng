/* An oriented affine simplex. Coordinates lie on a half-unit lattice, so
   its determinant and all moment numerators below are exact dyadics. */
(()=>{
'use strict';
const unit=()=>[[0,0],[1,0],[0,1]],example=()=>[[0,0],[4,1],[1,3]];
let vertices=example(),weight=2;
const colors=['#8c4c23','#1c675a','#355987'];
const lerp=([x,y],[u,v],r)=>[x+(u-x)*r,y+(v-y)*r];
function mesh(p){
 let lines='',arrows='';
 for(let i=0;i<3;i++){
   const a=p[i],b=p[(i+1)%3],c=p[(i+2)%3];
   for(const t of [.25,.5,.75])lines+='M'+lerp(a,b,t)+'L'+lerp(a,c,t);
   const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
   if(Math.hypot(a[0]-b[0],a[1]-b[1])>26)
     arrows+='<path d="M-6 -4.6L6 0L-6 4.6L-3 0Z" fill="currentColor" transform="translate('+lerp(a,b,.54)+') rotate('+angle+')"/>';
 }
 return '<polygon points="'+p.join(' ')+'" fill="currentColor" fill-opacity=".105" stroke="currentColor" stroke-width="2.25"/><path d="'+lines+'" stroke="currentColor" opacity=".32" stroke-width="1" fill="none"/>'+arrows
}
const xy=([x,y])=>[138+x*46,177-y*46];
const uv=([u,v])=>[62+u*164,210-v*164];
function plane(fixed){
 const W=fixed?296:440,pt=fixed?uv:xy,[ox,oy]=pt([0,0]),step=fixed?41:46;
 let g='';
 for(let x=ox%step;x<W-10;x+=step)g+='M'+x+' 12V248';
 for(let y=oy%step;y<248;y+=step)g+='M10 '+y+'H'+(W-10);
 const axes='<path d="'+g+'" stroke="#7b8f841e" fill="none"/>'+
  '<path d="M10 '+oy+'H'+(W-15)+'l-6 -3m6 3l-6 3M'+ox+' 248V10l-3 6m3 -6l3 6" stroke="#859187" stroke-width="1.2" fill="none"/>'+
  '<text x="'+(W-14)+'" y="'+(oy+20)+'" class="ax">'+(fixed?'u':'x')+'</text><text x="'+(ox-19)+'" y="22" class="ax">'+(fixed?'v':'y')+'</text>';
 let inside;
 if(fixed){
   inside=mesh(unit().map(uv))+unit().map((p,i)=>{
    const [x,y]=uv(p);
    return '<circle cx="'+x+'" cy="'+y+'" r="5.6" fill="'+colors[i]+'"/>'+
     '<text x="'+(x+(i===2?16:0))+'" y="'+(y+(i===2?-5:25))+'" text-anchor="'+(i===2?'start':'middle')+'">('+p.join(', ')+')</text>'
   }).join('')+'<text x="114" y="167" text-anchor="middle" class="ax name">Δ²</text>';
 }else{
   inside='<g class="tri-face"></g><g class="labels"></g>'+colors.map((color,i)=>
    '<g data-point="'+i+'" tabindex="0" role="button"><circle r="17" fill="transparent"/><circle class="halo" r="11" fill="'+color+'" fill-opacity=".17"/><circle r="6.3" fill="'+color+'" stroke="white" stroke-width="1.7"/></g>').join('');
 }
 return '<svg viewBox="0 0 '+W+' 260" class="plane '+(fixed?'source':'target')+'" '+(fixed?'aria-hidden="true"':'role="group"')+'>'+axes+inside+'</svg>'
}
function coordinate(c){
 const [a,b,d]=vertices.map(v=>v[c]),terms=[a,b-a,d-a],letters=['','u','v'];
 let s='';
 terms.forEach((n,i)=>{
   if(n)s+=(n<0?'-':s?'+':'')+(i&&Math.abs(n)===1?'':Math.abs(n))+letters[i]
 });
 return s||'0'
}
function frac(num,den){
 // Clear all powers of 2 before reducing as an integer fraction.
 while(!Number.isInteger(num)){num*=2;den*=2}
 let a=Math.abs(num),b=den;
 while(b)[a,b]=[b,a%b];
 return a===den?String(num/den):(num<0?'-':'')+'\\frac{'+Math.abs(num)/a+'}{'+den/a+'}'
}
function labels(points){
 const used=[];
 return points.map(([x,y],i)=>{
   const [a,b]=vertices[i],label='ABC'[i]+' ('+a+', '+b+')';
   const h=22,w=9*label.length;
   const options=[[0,-24],[0,25],[w/2+17,0],[-w/2-17,0],[w/2+12,-21],[-w/2-12,-21],[w/2+12,22],[-w/2-12,22],[0,-45],[0,46]];
   let best,score=Infinity;
   for(const [dx,dy] of options){
     const X=Math.max(w/2+2,Math.min(438-w/2,x+dx)),Y=Math.max(h/2+2,Math.min(258-h/2,y+dy));
     const overlap=used.some(([u,v,s])=>Math.abs(u-X)<(s+w)/2+4&&Math.abs(v-Y)<h);
     const hit=points.some(([u,v])=>Math.abs(X-u)<w/2+8&&Math.abs(Y-v)<h/2+7);
     const side=points.reduce((sum,[u,v])=>sum+(X-x)*(u-x)+(Y-y)*(v-y),0);
     const cost=2000*hit+1000*overlap+(side>0?60:0)+Math.hypot(X-x,Y-y);
     if(cost<score){score=cost;best=[X,Y,w]}
   }
   used.push(best);
   return '<text x="'+best[0]+'" y="'+(best[1]+6)+'" text-anchor="middle" fill="'+colors[i]+'">'+label+'</text>'
 }).join('');
}
window.mountAffine=(root,page,{l,rich,math,block,fit})=>{
 const action=(id,name)=>'<button data-demo="'+id+'">'+name+'</button>';
 const weights=['1','x','xy'];
 root.innerHTML='<div class="aff-title"><h1><span>'+page.ch+'.</span> '+page.title+'</h1><div class="aff-actions">'+
   action('unit',l('标准三角形','Unit triangle'))+action('reverse',l('交换 B、C','Swap B and C'))+action('reset',l('复位','Reset'))+'</div></div>'+
   '<div class="aff-law"><span>'+rich(page.lead)+'</span>'+block(page.eq[0])+'</div>'+
   '<div class="aff-scenes">'+plane(true)+'<div class="aff-transform">'+
   '<div class="aff-arrow">'+math('\\sigma')+'<i></i></div><div class="images"></div>'+
   '<div class="aff-arrow back"><i></i>'+math('\\sigma^*')+'</div></div>'+plane(false)+'</div>'+
   '<section class="aff-eq statement"><div class="aff-top"><span>'+math('\\omega=')+'</span><div class="weights">'+
   weights.map((w,i)=>'<button data-weight="'+i+'" aria-label="ω = '+w+' dx ∧ dy">'+math(w)+'</button>').join('')+'</div><span>'+math('dx\\wedge dy')+'</span><div class="aff-pair">'+math(page.eq[1])+'</div>'+
   '<div class="determinant"></div></div><div class="aff-out" aria-live="polite"></div></section>';
 const find=sel=>root.querySelector(sel),chart=find('.target'),handles=Array.from(root.querySelectorAll('[data-point]'));
 chart.setAttribute('aria-label',l('可拖动的有向三角形','Draggable oriented triangle'));
 const coeff=['','x\\,','xy\\,'],sub=['','X\\,','XY\\,'];
 function render(){
   const p=vertices.map(xy);
   const [[x,y],[a,b],[c,d]]=vertices;
   const D=(a-x)*(d-y)-(b-y)*(c-x);
   const sx=x+a+c,sy=y+b+d;
   const [n,q]=[[1,2],[sx,6],[sx*sy+x*y+a*b+c*d,24]][weight];
   root.dataset.det=D;root.dataset.value=D*n/q;root.dataset.points=JSON.stringify(vertices);
   root.dataset.orientation=Math.sign(D);
   find('.tri-face').innerHTML=mesh(p);
   find('.labels').innerHTML=labels(p);
   handles.forEach((el,i)=>{
     el.setAttribute('transform','translate('+p[i]+')');
     el.setAttribute('aria-label','ABC'[i]+' ('+vertices[i].join(', ')+') · '+page.end);
   });
   root.querySelectorAll('[data-weight]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===weight)));
   find('.images').innerHTML=block('X='+coordinate(0))+block('Y='+coordinate(1));
   find('.determinant').innerHTML=math('D=\\det(B-A,C-A)='+D)+
        '<span>'+(D>0?l('正向','Positive'):D<0?l('反向','Negative'):l('共线','Collinear'))+'</span>';
   const moment=frac(n,q);
   const factor=D===1?'':D===-1?'-':D+'\\,';
   const actual=(D!==0&&Math.abs(D)!==1&&n)?'='+D+'\\cdot '+(n<0?'\\left('+moment+'\\right)':moment):'';
   find('.aff-out').innerHTML=block('\\langle T,'+coeff[weight]+'dx\\wedge dy\\rangle_2='+factor+'\\langle\\Delta^2,'+sub[weight]+'du\\wedge dv\\rangle_2'+actual+'=\\boldsymbol{'+frac(D*n,q)+'}');
   fit()
 }
 function setPoint(i,x,y){
   const clip=(v,a,b)=>Math.max(a,Math.min(b,Math.round(2*v)/2));
   x=clip(x,-2,5);y=clip(y,-1,3);
   if(vertices.some(v=>v[0]===x&&v[1]===y))return;
   vertices[i]=[x,y];render()
 }
 let drag=null;
 const coords=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(chart.getScreenCTM().inverse());
 handles.forEach((handle,i)=>{
   handle.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0)return;
     handle.setPointerCapture(e.pointerId);
     const {x,y}=coords(e),[u,v]=xy(vertices[i]);
     drag={id:e.pointerId,dx:x-u,dy:y-v};e.preventDefault()
   };
   handle.onpointermove=e=>{
     if(!drag||e.pointerId!==drag.id)return;
     const {x,y}=coords(e);
     setPoint(i,(x-drag.dx-138)/46,(177-y+drag.dy)/46);
   };
   handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=()=>{drag=null};
   handle.onkeydown=e=>{
     const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
     if(!dir)return;
     e.preventDefault();e.stopPropagation();
     const [x,y]=vertices[i];setPoint(i,x+dir[0]/2,y+dir[1]/2);
   }
 });
 root.querySelectorAll('[data-weight]').forEach((btn,i)=>btn.onclick=()=>{weight=i;render()});
 find('[data-demo=unit]').onclick=()=>{vertices=unit();render()};
 find('[data-demo=reverse]').onclick=()=>{[vertices[1],vertices[2]]=[vertices[2],vertices[1]];render()};
 find('[data-demo=reset]').onclick=()=>{vertices=example();weight=2;render()};
 render()
};
})();

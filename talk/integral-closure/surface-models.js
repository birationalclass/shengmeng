// Real charts of the blow-ups.  point(theta,r) = [P, D], with P a
// point on the singular model. The renderer changes the projection of
// the graph from P to P+D. Angles are in radians and -1 <= r <= 1.
(() => {
'use strict';
const {cos,sin,sqrt,PI}=Math, tau=2*PI, T=String.raw;
const quotient=(variables,relation)=>T`\dfrac{\mathbb R[`+variables+']}{('+relation+')}';
const ring=relation=>['R='+quotient('x,y,z',relation)];
const xyz='(x,y,z)';
const chart=(key,target,image)=>[
 T`\pi_{`+key+T`}^*\colon R\to `+target,
 xyz+T`\,\longmapsto\,`+image
];
const plane=(relation,main,other,second='x')=>({
 ring:ring(relation),
 main:chart('z',quotient('r,u,v',main),'(ru,rv,r)'),
 other:chart(second,quotient('r,u,v',other),second==='x'?'(r,ru,rv)':'(ru,r,rv)')
});
function veronese(n){
 const term=n===2?'u^{2-i}v^i':'u^{3-i}v^i';
 return {
 ring:[n===2?T`R=\mathbb R[u^2,uv,v^2]`:T`R=\mathbb R[u^3,u^2v,uv^2,v^3]`],
 main:[T`\pi_0^*\colon R\hookrightarrow\mathbb R[x,t]`,term+T`\longmapsto xt^i`],
 other:[T`\pi_\infty^*\colon R\hookrightarrow\mathbb R[y,s]`,term+T`\longmapsto ys^{`+n+'-i}'],
 bound:T`0\le i\le `+n
 };
}
// The projective closures below are smooth on the Fermat section at
// infinity. In the affine chart a singular point has x²+y²=z². For d=4
// the nonzero squares on opposite sides have opposite signs. For d=5
// each nonzero square on the left has modulus (2/5)^(2/3), and two
// such numbers have phase difference 0 or ±120°. A nonzero square on
// the right has smaller modulus. Hence O is the only singularity.
// Adjunction and crepancy of A1 give K=(d-4)H on the minimal resolution.
function nodal(d){
 const k=d-2;
 return plane('x^2+y^2-z^2+x^'+d+'+y^'+d+'+2z^'+d,
 'u^2+v^2-1+r^'+k+'(u^'+d+'+v^'+d+'+2)',
 '1+u^2-v^2+r^'+k+'(1+u^'+d+'+2v^'+d+')');
}
const catalogue=[
 {name:'二次锥面',short:'二次锥',tag:'普通二重点',...veronese(2),
  note:'二次锥面的坐标环已经整闭，锥顶却仍是奇点。爆破把锥顶展开成一条射影直线。',
  point(t,r,R){return [-.88*r*sin(t),.88*r*cos(t),1.03*r,R*cos(t),R*sin(t),0]}},
 {name:'扭三次曲线锥',short:'扭三次锥',tag:'有理曲线锥',...veronese(3),
  note:'爆破锥顶后，每条母线的方向对应扭三次曲线上的一个点。',
  point(t,r,R){
   const a=.92*r*cos(t/2),b=.29*r*sin(t/2);
   return [a*cos(t)-b*sin(t),a*sin(t)+b*cos(t),1.15*r*sin(t/2),R*cos(t),R*sin(t),0];
  }},
 {name:'惠特尼伞',short:'惠特尼伞',tag:'非正规曲面对照',openLine:true,
  note:'作为对照，惠特尼伞不正规。沿奇异直线爆破得到它的正规化，伞面相交的两支分开。',
  ring:ring('x^2-y^2z'),
  main:[T`\pi^*\colon R\longrightarrow\mathbb R[u,v]`,T`(x,y,z)\longmapsto (uv,u,v^2)`],
  point(t,r){
   const v=t/PI-1;
   return [r*v,r,1.48*v*v-.66,v-r*v,0,0];
  }},
 {name:'费马四次曲线锥',short:'费马曲线锥',tag:'例外曲线亏格 3',
  note:'爆破锥顶后，锥顶的原像是整条费马四次曲线，亏格为 3。',
  ...plane('x^4+y^4-z^4','u^4+v^4-1','1+u^4-v^4'),
  point(t,r,R){
   const a=cos(t),b=sin(t),p=r/Math.pow(a**4+b**4,.25);
   return [p*a,p*b,.92*r,-R*b,R*a,0];
  }},
 {name:'椭圆曲线锥',short:'椭圆曲线锥',tag:'例外曲线亏格 1',
  note:'穿过锥顶的母线由椭圆曲线参数化。爆破后，这条椭圆曲线就是锥顶的原像。',
  ...plane('y^2z-x^3-xz^2','v^2-u^3-u','v-u^3-uv^2','y'),
  point(t,r,R){
   const a=cos(t/2),b=sin(t/2),x=b*b*a,y=b*sqrt(a**4+b**4),z=a**3;
   const q=r/Math.hypot(x,y,z);
   return [q*(z-x),1.8*q*x,q*y,R*cos(t),R*sin(t),0];
  }},
 {name:'K3 曲面',short:'K3 曲面',tag:'射影四次曲面的结点解消',...nodal(4),hasSection:true,
  note:'这个四次曲面只有一个结点。爆破后，结点展开成一条光滑二次曲线，所得曲面是 K3 曲面。',
  point(t,r,R){
   // z=w, x=w f cos(t), y=w f sin(t). Solve the quadratic in f²
   // without cancellation. Both real caps close up at w=±1/√2.
   const a=cos(t),b=sin(t),w=sin(PI*r/2)/Math.SQRT2,c=cos(PI*r/2);
   const f=c*sqrt(2/(1+sqrt(1+4*w*w*(a**4+b**4)*c*c)));
   return [2.7*w*f*a,2.7*w*f*b,1.70*w,-R*f*b,R*f*a,0];
  }},
 {name:'单椭圆奇点',short:'单椭圆奇点',tag:'Ẽ₇ 型 · 加权爆破',weighted:true,
  note:'此曲面正规，原点是唯一的奇点。按权重 (2, 1, 1) 爆破，原点的原像是一条光滑的椭圆曲线。',
  ring:ring('x^2+y^4-z^4'),
  main:chart('z',quotient('r,u,v','u^2+v^4-1'),'(r^2u,rv,r)'),
  other:chart('y',quotient('r,u,v','u^2+1-v^4'),'(r^2u,r,rv)'),
  point(t,r,R){
   // z chart: u^2=1-v^4. Project the graph (x,y,z,u,v) linearly
   // to (x-Rv,y+Ru,1.37z); r=0 retains the whole real exceptional oval.
   const v=sin(t),u=cos(t)*sqrt(1+v*v);
   return [r*r*u,r*v,1.37*r,-R*v,R*u,0];
  }},
 {name:'结点三次曲面',short:'有理三次面',tag:'有理曲面',
  note:'爆破这个三次曲面的结点，所有切方向组成一条光滑二次曲线。',
  ...plane('x^2+y^2-z^2-2xyz','u^2+v^2-1-2ruv','1+u^2-v^2-2ruv'),
  point(t,r,R){
   const z=.83*r,a=cos(t),b=sin(t),f=z/sqrt(1-2*z*a*b);
   return [f*a,f*b,z,-R*b,R*a,0];
  }},
 {name:'A₂ 曲面奇点',short:'A₂ 奇点',tag:'两条例外曲线相交',openLine:true,cross:true,
  note:'爆破原点后，原点的原像由两条射影直线组成。它们在一点横截相交。',
  ring:ring('xy-z^3'),
  main:chart('z',T`\mathbb R[u,v]`,'(u^2v,uv^2,uv)'),
  other:[T`\pi_x^*,\ \pi_y^*\colon R\longrightarrow\mathbb R[a,t]`,
   T`\pi_x^*\colon (x,y,z)\mapsto(a,a^2t^3,at)`,
   T`\pi_y^*\colon (x,y,z)\mapsto(a^2t^3,a,at)`],
  point(t,r){
   const u=t/PI-1,v=r,z=u*v;
   return [u*z,v*z,z,u-u*z,v-v*z,0];
  }},
 {name:'一般型曲面',short:'一般型曲面',tag:'射影五次曲面的结点解消',...nodal(5),
  note:'这个五次曲面的结点也展开成一条光滑二次曲线，但解消后得到一般型曲面。',
  point(t,r,R){
   // x=s cos(t), y=s sin(t), z=s q. The root connected to q=1
   // at s=0 is simple and bracketed by [0,1.4] on this patch.
   const s=r*(.69-.29*r),a=cos(t),b=sin(t),A=a**5+b**5;
   let l=0,h=1.4;
   for(let k=0;k<35;k++){
    const q=(l+h)/2;
    if(q*q-1-s**3*(A+2*q**5)<0)l=q;else h=q;
   }
   return [1.33*s*a,1.33*s*b,1.74*s*(l+h)/2,-R*b,R*a,0];
  }}
];
window.resolutionModels=catalogue;
})();

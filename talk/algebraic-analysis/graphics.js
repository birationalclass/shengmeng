(() => {
'use strict';
const {sin,cos,PI,abs,round,floor,sqrt,pow}=Math, tau=PI*2;
const w='#edf5ff', mint='#59e0cc', gold='#ffc978', pink='#ff8396', blue='#76acff', gray='#a2b9d1', rule='#789ec33a', ink='#08111e';
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const mix=(a,b,u)=>a+(b-a)*u,at=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)];
const pts=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i));
const sup=x=>String(x).replace(/\d/g,i=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[i]);
window.drawAnalysis=(c,id,t,opt,time,en,tilt)=>{
 const L=(a,b)=>en?b:a;
 c.lineJoin='round';c.lineCap='round';
 function line(ps,col=rule,size=1,fill,closed=false){
   c.beginPath();c.moveTo(...ps[0]);
   for(let i=1;i<ps.length;i++)c.lineTo(...ps[i]);
   if(closed)c.closePath();
   if(fill){c.fillStyle=fill;c.fill()}
   if(col){c.lineWidth=size;c.strokeStyle=col;c.stroke()}
 }
 const poly=(ps,col,fill,size=1.7)=>line(ps,col,size,fill,true);
 const seg=(a,b,col,size)=>line([a,b],col,size);
 function dash(a,b,col=gray,size=1.5){c.setLineDash([6,7]);seg(a,b,col,size);c.setLineDash([])}
 function dot(p,r,col,glow=0){
   if(glow){c.shadowBlur=glow;c.shadowColor=col}
   c.beginPath();c.arc(p[0],p[1],r,0,tau);c.fillStyle=col;c.fill();c.shadowBlur=0;
 }
 function txt(s,x,y,col=w,size=26,align='center',font='"Cambria Math",Georgia,"Noto Serif SC","Microsoft YaHei",serif'){
   c.font=size+'px '+font;c.textAlign=align;c.textBaseline='middle';
   c.lineWidth=5;c.strokeStyle='#08111ed9';c.strokeText(s,x,y);
   c.fillStyle=col;c.fillText(s,x,y);
 }
 function arrow(a,b,col,size=2,len=11){
   const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
   seg(a,b,col,size);
   const p=k=>[b[0]-len*cos(ang+k),b[1]-len*sin(ang+k)];
   poly([b,p(.46),p(-.46)],col,col,1);
 }
 function grid(X,Y,xmax,ymax,step){
   for(let i=0;i<=xmax+.0001;i+=step)seg([X(i),Y(0)],[X(i),Y(ymax)]);
   for(let i=0;i<=ymax+.0001;i+=step)seg([X(0),Y(i)],[X(xmax),Y(i)]);
   arrow([X(0)-18,Y(0)],[X(xmax)+27,Y(0)],gray,1.45);
   arrow([X(0),Y(0)+18],[X(0),Y(ymax)-23],gray,1.45);
   txt('0',X(0)-16,Y(0)+17,gray,22);
 }
 function fade(y1,y2,col=mint){let g=c.createLinearGradient(0,y1,0,y2);g.addColorStop(0,col+'51');g.addColorStop(1,col+'09');return g}
 function cover(){
   const angle=.24+.13*time+tilt, phase=.36*sin(.31*time);
   // Smoothly varying polar graph over a disc with a tracked oriented rim.
   function P(r,u){
     const v=u+angle, x=r*cos(v),y=r*sin(v);
     const z=r*r*(.94*sin(2*u+.72+phase)+.28*r*cos(3*u-1.2))+.17*sin(4*x-2*y+phase);
     const perspective=1/(1-.09*y);
     return [394+perspective*(314*x+20*y),238+perspective*(98*y-101*z-20*x)];
   }
   const light=c.createRadialGradient(410,260,14,410,260,345);
   light.addColorStop(0,'#298fa02d');light.addColorStop(1,'#128ac000');c.fillStyle=light;c.fillRect(0,0,800,540);
   c.globalCompositeOperation='lighter';
   for(let j=0;j<3;j++){
     const r=1.06+j*.04;
     c.setLineDash([2,9]);line(pts(196,f=>P(r,tau*f)),j===0?'#76acff44':'#76acff20',1);c.setLineDash([]);
   }
   for(let j=1;j<=66;j++){
     const r=j/66, g=c.createLinearGradient(85,200,716,250);
     g.addColorStop(0,'#38dbc5b0');g.addColorStop(.27,'#15a2ac85');g.addColorStop(.63,'#568ffc66');g.addColorStop(1,'#768cfd92');
     line(pts(172,f=>P(r,f*tau)),g,j%5?.72:1.28);
   }
   for(let k=0;k<126;k++){
     const u=tau*k/126, ps=pts(44,r=>P(r,u));
     const g=c.createLinearGradient(...ps[0],...ps.at(-1));
     g.addColorStop(0,'#15364a09');g.addColorStop(.62,'#51c2d76e');g.addColorStop(1,'#8dd7f99a');
     line(ps,g,k%7?.7:1.3);
     if(k%2===0)for(let i=4;i<12;i+=2)dot(P(i/12,u),1.35,'#b9eeff96');
   }
   const edge=pts(360,s=>P(1,s*tau));
   for(const [sz,col] of [[18,'#f4993107'],[9,'#ffc97817'],[4,'#ffc97835'],[2,'#ffc978ee']])line(edge,col,sz);
   for(let k=0;k<7;k++){
     const u=tau*k/7+.31*time;
     for(let j=0;j<24;j++){c.globalAlpha=(24-j)/30;dot(P(1,u-j*.008),2.2,'#ffad39')}
     c.globalAlpha=1;arrow(P(1,u-.035),P(1,u+.025),gold,2.4,13);
   }
   for(let i=0;i<340;i++){
     const r=(i*.723+.045*time)%1;
     const p=P(r,7.17*i);
     c.globalAlpha=.72*sin(PI*r);dot(p,i%9?1:2.1,i%3?mint:blue);
   }
   c.globalAlpha=1;c.globalCompositeOperation='source-over';
 }
 function root(){
   const n=1+round(5*t);
   for(let k=1;k<=6;k++){
     const y=61+(k-1)*77,a=floor(sqrt(2)*10**(k-1)),d=floor(sqrt(2)*10**k)%10;
     const X=j=>168+j*48, u=X(d),v=X(d+1);
     c.globalAlpha=k<=n?1:.26;
     if(k<6)poly([[u,y+8],[v,y+8],[X(10),y+68],[X(0),y+68]],null,k===n?'#ffc97825':'#59e0cc0f');
     txt('n = '+k,39,y,gray,21,'left');seg([X(0),y],[X(10),y],gray,1.4);
     for(let j=0;j<=10;j++)seg([X(j),y-7],[X(j),y+7],gray);
     const col=k===n?gold:mint;
     seg([u,y],[v,y],col,5);dot([u,y],5,col,12);dot([v,y],5,col);
     txt((a/10**(k-1)).toFixed(k-1),X(0)-8,y-21,gray,19);
     txt(((a+1)/10**(k-1)).toFixed(k-1),X(10)+10,y-21,gray,19);
     txt(d,(u+v)/2,y-20,col,23);
   }
   c.globalAlpha=1;
   txt('aₙ = '+(floor(sqrt(2)*10**n)/10**n).toFixed(n),400,492,gold,31);
 }
 function quotient(){
   const O=[370,362], p=(x,y)=>[O[0]+238*x+43*y,O[1]-54*x-104*y];
   const heights=[0,1,sqrt(2)], h=heights[opt];
   for(let i=-1;i<=1;i+=.1)seg(p(i,-.36),p(i,2.25),rule);
   for(let i=-.25;i<=2.26;i+=.25)seg(p(-1.12,i),p(1.12,i),rule);
   for(let i=0;i<3;i++){
     const y=heights[i],col=i===opt?gold:mint;
     seg(p(-1.12,y),p(1.12,y),col,i===opt?3.5:1.8);
     const [x1,y1]=p(1.12,y);
     txt(['N','1 + N','a + N'][i],x1+14,y1,col,24,'left');
   }
   const q=p(0,h),b=p(2*t-1,h);
   if(opt!==0)arrow(O,q,blue,2.8);
   dot(O,6,w);txt('0',O[0]-7,O[1]+28,w,24);
   dot(q,5,blue,14);dot(b,9,gold,20);
   txt('b',b[0],b[1]-24,gold,28);
   txt(L('陪集示意','Cosets')+'     [a] = √2',72,49,gray,22,'left');
   txt('b = '+['0','1','a'][opt]+' + u·z     ( z ∈ N )',400,486,w,29);
 }
 function lift(){
   const h=[-1,1,sqrt(2)][opt],u=2*t-1;
   const p=(x,r,z=h*r)=>[392+x*191+r*94,244-x*35+r*26-z*117];
   const plane=(r,col)=>seg(p(-1,r),p(1,r),col,3);
   poly([p(-1,-1),p(1,-1),p(1,1),p(-1,1)],'#57d8bd8f','#3bb8bf26');
   for(let j=-10;j<=10;j++){
     seg(p(j/10,-1),p(j/10,1),'#59e0cc47');seg(p(-1,j/10),p(1,j/10),'#59e0cc49');
   }
   arrow(p(0,-1.52,0),p(0,1.62,0),blue,1.8);
   txt('λ',570,295,blue,26);
   for(const y of [-1,1])dash(p(0,y,0),p(0,y),blue,1.8);
   plane(0,mint);plane(u,gold);dot(p(0,0),5,mint);dot(p(0,u),7,gold,19);
   txt('N',178,282,mint,28);txt('Hₐ',93,58,mint,38);
   const [x,y]=p(1,u);txt('λa + N',x+18,y,gold,24,'left');
   txt('Hₐ ∩ {λ = 1}   ↔   a + N',400,484,w,29);
 }
 function ivt(){
   const y=2+opt, X=x=>126+(x-1)*540,Y=z=>423-(z-1)*109;
   let a=1,b=2;const n=round(t*8);
   for(let i=0;i<n;i++){const m=(a+b)/2;if(m*m<y)a=m;else b=m}
   for(let j=1;j<=4;j++){seg([X(1),Y(j)],[X(2),Y(j)]);txt(j,93,Y(j),gray,23)}
   for(let i=0;i<=8;i++)seg([X(1+i/8),Y(1)],[X(1+i/8),Y(4)]);
   c.fillStyle='#59e0cc21';c.fillRect(X(a),Y(4),X(b)-X(a),327);
   line(pts(150,f=>[X(1+f),Y((1+f)**2)]),mint,3.8);
   seg([95,Y(y)],[724,Y(y)],gold,2);txt('y = '+y,725,Y(y)-24,gold,25);
   for(const j of [a,b]){
     seg([X(j),Y(j*j)],[X(j),Y(1)],blue,2.3);dot([X(j),Y(j*j)],6,blue,14);
   }
   dot([X(sqrt(y)),Y(y)],7,gold,18);
   txt('1',X(1),Y(1)+24);txt('2',X(2),Y(1)+24);
   txt('y = x²',469,101,mint,27);
   txt('['+Number(a.toFixed(8))+',   '+Number(b.toFixed(8))+']',390,488,gold,26);
   txt(L('区间长度','Width')+'   2⁻'+sup(n),134,48,gray,24,'left');
 }
 function secant(){
   const a=opt?1:.5,h=10**(-3*t),X=x=>105+x*270,Y=y=>436-88*y;
   grid(X,Y,2.25,4.25,.5);
   const p=x=>[X(x),Y(x*x)],A=p(a),B=p(a+h),end=2.14;
   line(pts(115,x=>p(x*2.08)),blue,3.4);
   for(const [m,col] of [[2*a+h,gold],[2*a,mint]]){
     const start=Math.max(0,a-(a*a+.32)/m);
     seg([X(start),Y(a*a+m*(start-a))],[X(end),Y(a*a+m*(end-a))],col,2.6);
   }
   dash(A,[A[0],Y(0)]);dash(B,[B[0],Y(0)]);
   dot(A,7,mint,15);dot(B,6,gold,16);
   txt('a',A[0],469,mint,24);
   if(h>.34)txt('a + h',B[0],469,gold,24);
   txt(L('割线','Secant')+'    '+(2*a+h).toFixed(3),153,73,gold,29,'left');
   txt(L('切线','Tangent')+'    '+(2*a).toFixed(3),153,119,mint,29,'left');
   txt('y = x²',710,82,blue,26);
 }
 function mean(){
   const k=opt+2,a=(1/k)**(1/(k-1)),v=smooth(Math.min(t,1-t)*3),h=smooth((t-.23)*4);
   const X=x=>131+509*x,Y=y=>337-258*y,f=x=>x**k-v*x,m=1-v;
   for(let i=-2;i<5;i++)seg([X(0),Y(i/4)],[X(1),Y(i/4)]);
   for(let j=0;j<=8;j++)seg([X(j/8),Y(1)],[X(j/8),Y(-.5)]);
   seg([X(0)-25,Y(0)],[X(1)+42,Y(0)],gray,1.6);
   const ps=pts(120,x=>[X(x),Y(f(x))]);
   poly(ps,null,'#76acff22');line(ps,blue,3.6);seg(ps[0],ps.at(-1),gold,3);
   dot(ps[0],6,gold,15);dot(ps.at(-1),6,gold,15);
   txt('0',X(0)-24,Y(0),w,25);txt('1',X(1)+18,Y(0)+16,w,25);
   const C=[X(a),Y(f(a))];dash(C,[C[0],Y(-.52)],mint);
   dot(C,7,mint,13);txt('c',C[0],Y(-.58),mint,26);
   seg([X(a-.47*h),Y(f(a)-.47*h*m)],[X(a+.47*h),Y(f(a)+.47*h*m)],mint,3);
   txt('x'+sup(k)+' − '+v.toFixed(2)+' x',159,70,blue,27,'left');
   txt(L('割线斜率','Chord slope')+'  '+m.toFixed(2),159,119,gold,25,'left');
   if(h>.8)txt(L('切线斜率','Tangent slope')+'  '+m.toFixed(2),159,160,mint,25,'left');
 }

 function digits(){
   const p=[2,3,5][opt],r=round(5*t);
   const X=i=>166+96*i,U=i=>142+48*i;
   txt(L('从个位起','Units first'),57,40,gray,22,'left');arrow([204,40],[294,40],gray);
   txt('p⁻'+sup(r)+'   ⟶   p⁻'+sup(2*r),685,40,gold,27,'right');
   for(const [s,y] of [['x',103],['y',156],['F(x)',332],['F(y)',385]])txt(s,85,y,w,27);
   for(let j=0;j<6;j++){
     const x=X(j),u=U(2*j),col=j===r?gold:mint;
     const a=[1,2,0,1,1,2][j]%p, b=j===r?(a+1)%p:a;
     const y0=201,y1=285;
     line(pts(26,q=>[mix(x,u,smooth(q)),mix(y0,y1,q)]),col+'80',2);
     arrow([u,276],[u,y1],col,2,8);
     const q=clamp((t*5+.5-r)*1.48-j*.075);
     if(q>0&&q<1){c.globalAlpha=sin(PI*q);dot([mix(x,u,smooth(q)),mix(y0,y1,q)],6,col,14);c.globalAlpha=1}
     for(const [z,y,m] of [[x,130,41],[u,359,21]]){
       c.fillStyle=col+(j===r?'24':'0c');c.fillRect(z-m,y-48,m*2,96);
       if(j===r)seg([z-m,y-50],[z-m,y+50],gold,2.8);
       txt(a,z,y-27,col,31);txt(b,z,y+26,col,31);
     }
     for(const y of [332,385])txt('0',U(2*j+1),y,blue,25);
   }
   txt('…',737,130,gray);txt('…',737,359,gray);
   txt('r = '+r+'       ⟶       2r = '+(2*r),400,471,gold,29);
 }
 function dual(){
   const x=123,y=408,W=396,H=226,d=(.6-.56*t)*220;
   const rect=(r,b,u,v,col,fill)=>poly([[r,b],[r+u,b],[r+u,b-v],[r,b-v]],col,fill,2);
   rect(x,y,W,H,blue,'#76acff14');rect(x,y-H,W,d,mint,'#59e0cc38');rect(x+W,y,d,H,mint,'#59e0cc38');
   rect(x+W,y-H,d,d,gold,'#ffc97854');
   for(let i=1;i<12;i++)seg([x+W*i/12,y],[x+W*i/12,y-H]);
   for(let j=1;j<7;j++)seg([x,y-H*j/7],[x+W,y-H*j/7]);
   txt('xy',x+W/2,y-H/2,w,37);txt('x',x+W/2,y+33,blue,32);txt('y',x-32,y-H/2,blue,32);
   txt('x Δy',x+W/2,y-H-d/2-(d<33?32:0),mint,26);
   txt('y Δx',x+W+d/2+(d<74?76:0),y-H/2,mint,26);
   line([[x+W+d/2,y-H-d/2],[683,96],[721,96]],gold,1.6);
   dot([x+W+d/2,y-H-d/2],4,gold);txt('Δx Δy',695,69,gold,26);
   txt('Δx = Δy = h',396,490,gray,24);
 }
 function integration(){
   const area=id==='area',n=round(2*32**t),X=x=>100+x*(area?320:557),Y=y=>437-y*(area?106:342);
   grid(X,Y,area?1.9:1.1,area?3.5:1.1,area?.5:.2);
   const point=x=>[X(x),Y(x*x)];
   if(!area){
     for(let j=0;j<n;j++){
       const a=j/n,b=(j+1)/n,y0=Y(a*a),y1=Y(b*b);
       const rect=(top,bot,col)=>poly([[X(a),bot],[X(b),bot],[X(b),top],[X(a),top]],col+'b9',col+'39',1.45);
       if(opt!==1)rect(y0,Y(0),mint);if(opt)rect(y1,opt===2?y0:Y(0),gold);
     }
     const R=(n+1)*(2*n+1)/(6*n*n);
     txt('Lₙ = '+(R-1/n).toFixed(4),148,81,mint,29,'left');
     txt('Rₙ = '+R.toFixed(4),148,126,gold,29,'left');
     txt('1',X(1),468,w);txt('1',68,Y(1),w);
   }else{
     const a=opt?1:.6,h=.8*40**(-t),b=a+h,m=a*a+a*h+h*h/3;
     poly([[X(0),Y(0)],...pts(72,f=>point(f*a)),[X(a),Y(0)]],mint,fade(Y(a*a),Y(0)));
     poly([[X(a),Y(0)],...pts(70,f=>point(a+h*f)),[X(b),Y(0)]],gold,'#ffc97850');
     dash([X(a)-41,Y(m)],[X(b)+40,Y(m)],gold,2.5);
     dot(point(a),6,mint,14);dot(point(b),6,gold,14);
     txt('x',X(a),469,mint);if(h>.22)txt('x + h',X(b),469,gold,24);
     txt(L('平均高度','Average')+'    '+m.toFixed(4),139,94,gold,28,'left');
     txt('𝑓(x)    '+(a*a).toFixed(4),139,141,mint,28,'left');
   }
   line(pts(130,f=>point(f*(area?1.85:1.063))),w,3);
 }
 function boundary(){
   const n=2*opt+2, X=i=>100+i*600/n,v=1-smooth((t-.34)*1.8),f=smooth((t-.57)*2.6);
   const h=32*v;txt('∂ [ xᵢ₋₁ , xᵢ ]  =  [ xᵢ ] − [ xᵢ₋₁ ]',400,55,w,28);
   for(let i=0;i<n;i++){
     const x=X(i)+(i?h:0),z=X(i+1)-(i<n-1?h:0),Y=234+(i%2?63:-63)*v;
     arrow([x,Y],[z,Y],blue,3,11);
     for(const [k,pos,col,sign] of [[i,x,pink,'−'],[i+1,z,mint,'+']]){
       const inside=k>0&&k<n;
       c.globalAlpha=inside?1-f:1;
       dot([pos,Y],6,col,16);
       const side=i%2===0?-1:1;
       txt(sign,pos,Y+side*33,col,34);c.globalAlpha=1;
     }
   }
   for(let j=1;j<n;j++){
     const x=X(j);
     c.globalAlpha=(1-f)*.85;dash([x,153],[x,321],gray);txt('x'+'₀₁₂₃₄₅₆'[j],x,368,w,24);c.globalAlpha=1;
     if(f>0&&f<1){c.globalAlpha=sin(f*PI);dot([x,234],4+18*f,gold,32);c.globalAlpha=1}
   }
   txt('a',100,368,pink,28);txt('b',700,368,mint,28);
   txt('− F(a)',237,460,pink,32);txt('+ F(b)',558,460,mint,32);
   c.globalAlpha=1-f;txt(' +   ⋯   ',400,460,gray,29);c.globalAlpha=1;
 }
 function wedge(){
   const a=PI*(.15+.7*t),D=3.3*sin(a)*(opt?-1:1),x=272-94*cos(a),y=376, O=[x,y], U=[x+275,y],V=[x+187.5*cos(a),y-187.5*sin(a)],Z=[V[0]+275,V[1]];
   for(let i=0;i<=14;i++)seg([51+i*50,102],[51+i*50,438]);
   for(let i=0;i<=7;i++)seg([51,135+i*50],[751,135+i*50]);
   const col=opt?pink:mint;
   poly([O,U,Z,V],col,fade(V[1],y,col));
   for(let i=1;i<9;i++){seg(at(O,U,i/9),at(V,Z,i/9),col+'55');seg(at(O,V,i/9),at(U,Z,i/9),col+'55')}
   arrow(O,U,gold,3.5,14);arrow(O,V,blue,3.5,14);
   const around=opt?[O,V,Z,U,O]:[O,U,Z,V,O];
   const ring=around.map(p=>at(p,at(O,Z,.5),.13));
   for(let j=0;j<4;j++)arrow(ring[j],at(ring[j],ring[j+1],.62),col,2.1,11);
   line(ring,col,1.5);
   dot(at(ring[floor(4*t)%4],ring[floor(4*t)%4+1],4*t%1),5,col,18);
   dot(O,5,w);txt('u',U[0]+22,U[1]+8,gold,30);txt('v',V[0]-10,V[1]-26,blue,30);
   txt((opt?'det(v, u)':'det(u, v)')+'  =  '+D.toFixed(3),400,54,col,32);
   txt('‖u‖ = 2.2      ‖v‖ = 1.5',400,476,gray,25);
 }
 function moments(){
   const X=x=>125+362*x,Y=y=>438-362*y;
   const val=(x,y)=>[1,x,x*y][opt];
   const n=42;
   for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
     const x=i/n,y=j/n,z=val(x,y)*(opt===2?4:1), col='rgba(89,224,204,'+(.055+z*(x<t?.83:.25))+')';
     const ps=[[X(x),Y(y)],[X(x+1/n),Y(y)]];
     if(i+j+1<n)ps.push([X(x+1/n),Y(y+1/n)]);
     ps.push([X(x),Y(y+1/n)]);poly(ps,col,col,.8);
   }
   for(let j=1;j<12;j++){const s=j/12;seg([X(s),Y(0)],[X(s),Y(1-s)],'#b9eeff57');seg([X(0),Y(s)],[X(1-s),Y(s)],'#b9eeff57')}
   poly([[X(0),Y(0)],[X(1),Y(0)],[X(0),Y(1)]],mint,null,2.7);
   seg([X(t),Y(0)],[X(t),Y(1-t)],gold,4);dot([X(t),Y(1-t)],6,gold,15);
   txt('0',101,460,gray);txt('1',487,464,gray);txt('1',92,76,gray);
   txt('x',532,438,w);txt('y',125,40,w);
   txt(['1','x','xy'][opt],594,135,mint,38);
   txt('J₂ = '+['1/2','1/6','1/24'][opt],594,208,w,32);
   const q=[t-t*t/2,t*t/2-t**3/3,t*t/4-t**3/3+t**4/8][opt];
   txt(L('已扫过的积分','Partial integral'),594,291,gray,22);
   txt(q.toFixed(5),594,333,gold,30);
 }
 const draw={start:cover,root,quotient,lift,ivt,secant,mean,digits,dual,sum:integration,area:integration,boundary,wedge,moments};
 draw[id]();
};
})();

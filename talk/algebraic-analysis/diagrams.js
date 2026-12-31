/* Interactive exact computations. Integers remain small enough to keep every entry exact. */
window.algebraDiagram=(id,opt,en,math,block,rich)=>{
 const l=(a,b)=>en?b:a;
 const cap=s=>'<div class="caption">'+s+'</div>';
 const f=n=>n<2?1:n*f(n-1);
 const rat=(n,d)=>n===d?'1':'\\frac{1}{'+(d/n)+'}';
 const val=(a,b,m)=>rat(f(a)*f(b),f(a+b+m));
 const pow=(x,a)=>a?x+(a>1?'^'+a:''):'';
 const stand=s=>'<div class="stand">'+s+'</div>';
 const stage=(a,b)=>'<div class="action"><span>'+a+'</span>'+b+'</div>';
 if(id==='module'){
   const [p,x,y]=[['x^2y','2xy','x^2'],['xy^2','y^2','2xy'],['x+y','1','1']][opt];
   return stand(cap(l('多项式','Polynomial'))+block('f='+p)+
     '<div class="fork"><div>'+stage(l('对 x 形式求导','Differentiate in x'),block('f_x='+x))+'</div><div>'+stage(l('对 y 形式求导','Differentiate in y'),block('f_y='+y))+'</div></div>'+
     cap(l('按基向量合并','Combine the basis components'))+block('df='+(x==='1'?'':x+'\\,')+'dx+'+(y==='1'?'':y+'\\,')+'dy'));
 }
 if(id==='moments'||id==='beta'){
   const m=id==='moments'?2:1,A=Math.floor(opt/4),B=opt%4;
   let grid='<div class="lattice" role="group" aria-label="'+l('单项式指数','Monomial exponents')+'"><span>'+math('a\\,\\backslash\\, b')+'</span>';
   for(let b=0;b<4;b++)grid+='<span>'+b+'</span>';
   for(let a=0;a<4;a++){
     grid+='<span>'+a+'</span>';
     for(let b=0;b<4;b++){
       const active=a===A&&b===B;
       const parent=m===1&&a===A-1&&(b===B||b===B+1);
       grid+='<button data-cell="'+(a*4+b)+'" class="'+(active?'selected':parent?'parent':'')+'" aria-pressed="'+active+'" aria-label="a = '+a+', b = '+b+', 1 / '+(f(a+b+m)/f(a)/f(b))+'">'+math(val(a,b,m))+'</button>';
     }
   }
   const p=m===2?pow('x',A)+pow('y',B):pow('(1-t)',A)+pow('t',B);
   const evalLine=(m===2?'\\int_{\\Delta^2}':'\\int_{[0,1]}')+(p||'')+(m===2?'\\,dx\\wedge dy=':'\\,dt=');
   const v=m===2?'\\frac{'+A+'!\\,'+B+'!}{'+(A+B+2)+'!}':A===0?'\\frac1{'+B+'+1}':val(A-1,B,1)+'-'+val(A-1,B+1,1);
   return cap(m===2?l('单项式的积分值','Monomial values'):l('斜边上的递推','Hypotenuse recurrence'))+grid+'</div>'+block(evalLine+v+'='+val(A,B,m));
 }
 if(id==='pairing'){
   const [face,pt,w,v]=[
    ['AB','(t,0)','x\\,dy\\mapsto t\\,d0=0','\\int_{[0,1]}0\\,dt=0'],
    ['BC','(1-t,t)','x\\,dy\\mapsto (1-t)\\,dt','\\int_{[0,1]}(1-t)\\,dt=1-\\tfrac12=\\tfrac12'],
    ['CA','(0,1-t)','x\\,dy\\mapsto 0\\,d(1-t)=0','\\int_{[0,1]}0\\,dt=0'],
    ['\\Delta','(x,y)','dx\\wedge dy\\mapsto dx\\wedge dy','\\int_{\\Delta^2}dx\\wedge dy=\\tfrac12']
   ][opt];
   return stand(stage(l('仿射参数化','Affine parametrization'),block('\\sigma_{'+face+'}('+(opt===3?'x,y':'t')+')='+pt))+
    stage(l('拉回微分形式','Pull the form back'),block(w))+stage(l('与定向单形配对','Pair with the oriented simplex'),block(v)));
 }
 if(id==='dual'){
   const row=(top)=>['\\Omega^0','\\Omega^1','\\Omega^2'].map((s,i)=>{
     const hit=i===opt||i===opt+1;
     return '<div class="'+(hit?'lit':'')+'">'+math(top?s:'C_'+i+'^\\vee')+'</div>'+(i<2?'<span class="'+(opt===i?'lit':'')+'">'+math(top?'\\xrightarrow{\\,d\\,}':'\\xrightarrow{\\partial^\\vee}')+'</span>':'');
   }).join('');
   const mid=[0,1,2].map(i=>'<div class="'+(i===opt||i===opt+1?'lit':'')+'">'+math('\\downarrow\\!{\\scriptstyle I_'+i+'}')+'</div>').join('<span></span>');
   return cap(l('积分映射与两个复形','Integration and the two complexes'))+'<div class="squares">'+row(true)+mid+row(false)+'</div>'+
     block(opt?'\\langle\\Delta,d\\omega\\rangle=\\langle\\partial\\Delta,\\omega\\rangle':'\\int_{[0,1]}dg=g(1)-g(0)');
 }
 if(id==='smooth'){
   const [r,c,F,sub,dq,delta]=opt?
    ['y','p','P','y','P_y','P(t,1-t)-P(t,0)']:
    ['x','q','Q','x','Q_x','Q(1-t,t)-Q(0,t)'];
   return stand(stage(l('沿线段取端点差','Endpoint difference'),block('\\delta_'+r+F+'(t)='+delta))+
    stage(l('多项式逼近，再取形式原函数','Approximate and take a polynomial primitive'),block(c+'_m\\longrightarrow '+dq+',\\quad \\partial_'+sub+' F_m='+c+'_m'))+
    stage(l('中值定理','Mean value theorem'),block('\\|\\delta_'+r+'(F_m-'+F+')\\|_\\infty\\le\\|'+c+'_m-'+dq+'\\|_\\infty'))+
    stage(l('两边取极限','Pass to the limit'),block('\\int_{\\Delta^2}'+dq+'\\,dx\\wedge dy=\\int_{[0,1]}\\delta_'+r+F+'\\,dt')));
 }
 return '';
};

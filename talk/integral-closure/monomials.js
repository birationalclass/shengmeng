/* Finite spans, exponent bounds and the missing linear term. */
(() => {
  'use strict';
  const NS='http://www.w3.org/2000/svg';
  const blue='#102a47', green='#21665c', rust='#a4502b', gold='#ae8443';
  const grey='#536779', shade='#718292', paper='#fbf8f1';
  const song='"Noto Serif SC","Songti SC",STSong,"Noto Serif CJK SC",SimSun,serif';
  const math='KaTeX_Main,Georgia,"Cambria Math","Times New Roman",serif';
  const cap=x=>Math.max(0,Math.min(1,x));
  const ease=x=>(x=cap(x), x*x*(3-2*x));
  const lerp=(a,b,t)=>a+(b-a)*t;
  const fraction=(t,a,b)=>cap((t-a)/(b-a));
  const ramp=(t,a,b)=>ease(fraction(t,a,b));
  // Time is linear here. Ease individual motions only once, so the middle
  // of a long transfer is not accelerated by nesting multiple easing curves.
  // Milliseconds: opening, first transition, second transition, point selection.
  const pace={
    powers: [1460,1910,2210,1650],
    grid:   [4520,2070,1920,680],
    stack:  [1490,2250,2220,1440],
    parity: [1540,2150,2190,320]
  };
  const pow=(a,n)=>!n?'':n===1?a:a+'^{'+n+'}';
  const product=(...parts)=>parts.join('')||'1';

  function tag(p,name,attrs={}) {
    const el=document.createElementNS(NS,name);
    for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
    p.appendChild(el);
    return el;
  }
  const group=(p,x=0,y=0)=>tag(p,'g',{transform:'translate('+x+' '+y+')'});
  function alpha(el,a) {
    el.setAttribute('opacity',cap(a));
    el.style.visibility=a<.001?'hidden':'visible';
  }
  function shift(el,x,y,scale=1) {
    el.setAttribute('transform','translate('+x+' '+y+') scale('+scale+')');
  }
  function path(p,d,c,w=1,a=1,dash='') {
    return tag(p,'path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round',
      'stroke-linejoin':'round',opacity:a,'stroke-dasharray':dash||'none'});
  }
  const line=(p,x,y,b,t,c,w,a,dash)=>path(p,'M'+x+' '+y+'L'+b+' '+t,c,w,a,dash);
  function dot(p,x,y,r,c,a=1,stroke='none',width=1) {
    return tag(p,'circle',{cx:x,cy:y,r,fill:c,'fill-opacity':a,stroke,'stroke-width':width});
  }
  function rect(p,x,y,w,h,c,a,stroke='none',sw=1) {
    return tag(p,'rect',{x,y,width:w,height:h,fill:c,'fill-opacity':a,stroke,'stroke-width':sw});
  }
  function label(p,x,y,s,color=blue,size=19,anchor='middle',italic=false) {
    const el=tag(p,'text',{x,y:y+size*.34,fill:color,'text-anchor':anchor,
      'font-family':/[\u3400-\u9fff]/.test(s)?song:math,
      'font-style':italic?'italic':'normal','font-size':size});
    el.textContent=s;
    return el;
  }
  function formula(p,x,y,s,color=blue,size=23,w=560,h=64,align='center') {
    const el=tag(p,'foreignObject',{x:x-w/2,y:y-h/2,width:w,height:h,'pointer-events':'none'});
    const d=document.createElement('div');
    d.style.cssText='width:100%;height:100%;display:flex;align-items:center;justify-content:'+align+
      ';white-space:nowrap;padding:0;margin:0;line-height:normal;letter-spacing:normal;color:'+color+
      ';font-size:'+size/1.21+'px;text-align:center';
    el.appendChild(d);
    d.innerHTML=window.katex.renderToString(s,{output:'html',throwOnError:true,strict:'ignore'});
    return el;
  }
  function arrow(p,x,y,angle,c=grey,r=7) {
    return tag(p,'path',{d:'M0 0L-'+r+' -'+r*.45+'L-'+r*.74+' 0L-'+r+' '+r*.45+'Z',
      fill:c,transform:'translate('+x+' '+y+') rotate('+angle+')'});
  }
  function axis(p,x,y,x2,y2,c=grey) {
    line(p,x,y,x2,y2,c,1.1,.83);
    arrow(p,x2,y2,Math.atan2(y2-y,x2-x)*180/Math.PI,c);
  }
  function brace(p,x1,x2,y,c) {
    const m=(x1+x2)/2;
    path(p,'M'+x1+' '+y+'q0 7 8 7H'+(m-8)+'q8 0 8 7q0 -7 8 -7H'+(x2-8)+'q8 0 8 -7',c,1.45);
  }
  function footer(p,s,hint,c=green) {
    const g=group(p);
    line(g,10,346,590,346,gold,1,.48);
    tag(g,'path',{d:'M10 346l3.25 -3.25l3.25 3.25l-3.25 3.25Z',fill:gold});
    formula(g,218,371,s,c,21,416,45,'flex-start');
    label(g,589,370,hint,grey,16,'end');
    return g;
  }
  function trace(p,d,c,weight=1.65) {
    const el=path(p,d,c,weight);
    el.setAttribute('pathLength','1');
    el.setAttribute('stroke-dasharray','1 1');
    const update=t=>el.setAttribute('stroke-dashoffset',1-cap(t));
    update.curve=el;
    return update;
  }
  function hit(p,x,y,w,h,name,activate) {
    const el=rect(p,x,y,w,h,gold,0);
    el.setAttribute('rx',h>46&&w<61?h/2:2);
    el.setAttribute('role','button'); el.setAttribute('aria-label',name);
    el.style.cursor='pointer'; el.style.outline='none';
    function border(on) {
      el.setAttribute('fill-opacity',on?.095:0);
      el.setAttribute('stroke',on?gold:'none');
      el.setAttribute('stroke-opacity',.56);
    }
    el.addEventListener('pointerenter',()=>border(true));
    el.addEventListener('pointerleave',()=>border(false));
    el.addEventListener('focus',()=>border(true));
    el.addEventListener('blur',()=>border(false));
    el.addEventListener('click',e=>{
      e.preventDefault();e.stopPropagation();activate();
      // A click should leave the deck's ←/→ controls available.
      if(e.detail && document.activeElement===el) el.blur();
    });
    el.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' ') {e.stopPropagation();e.preventDefault();activate();}
    });
    return el;
  }
  function enable(el,on) {
    const tab=on?'0':'-1';
    if(el.getAttribute('tabindex')!==tab) {
      el.setAttribute('tabindex',tab);
      el.setAttribute('aria-hidden',String(!on));
      el.style.pointerEvents=on?'all':'none';
      if(!on) {el.setAttribute('stroke','none');el.setAttribute('fill-opacity',0);}
    }
  }

  // These three illustrations use the same light direction as the nuclei.
  // Paint the rims and reflections below the type; the formula stays sharp.
  let lensId=0;
  function lenses(root) {
    const defs=tag(root,'defs'), prefix='mono-lens-'+(++lensId)+'-';
    function paint(name,stops,attrs={},linear=false) {
      const id=prefix+name;
      const material=tag(defs,linear?'linearGradient':'radialGradient',{id,...attrs});
      for(const [offset,color,opacity=1] of stops)
        tag(material,'stop',{offset:offset+'%','stop-color':color,'stop-opacity':opacity});
      return 'url(#'+id+')';
    }
    const reflection=paint('glint',[[0,'#fff',.86],[43,'#fff',.39],[100,'#fff',0]]);
    const shadow=paint('shadow',[[0,'#153449',.27],[48,'#203e54',.12],[100,'#203e54',0]]);
    const metal=paint('rim',[[0,'#ffedc1'],[26,'#aa762f'],[46,'#e9c17c'],
      [63,'#fbeac2'],[83,'#90632c'],[100,'#f8cf85']],{x1:'.1',y1:'.1',x2:'.8',y2:'.95'},true);
    const surfaces={
      navy:['#719ab6','#365f83','#163f62','#0d273f','#5486a3','#102c49'],
      jade:['#85bbb6','#357973','#155652','#103e41','#649e94','#124845'],
      amber:['#fffde1','#ffe9b1','#f1bf66','#ac712b','#fddd94','#96601f'],
      mint:['#fffffc','#f3faf6','#dcebe6','#bad6d0','#eff8f3','#709f95'],
      honey:['#fffef9','#fff8ea','#f4e5d1','#e3c5a4','#fdf4e7','#be9168']
    };
    const finishes={};
    return function lens(p,x,y,r,kind) {
      const colors=surfaces[kind];
      const fill=finishes[kind]??=paint(kind,
        [[0,colors[0]],[26,colors[1]],[63,colors[2]],[88,colors[3]],[100,colors[4]]],
        {cx:'.35',cy:'.24',r:'.79'});
      const dark=kind==='navy'||kind==='jade', soft=kind==='mint'||kind==='honey';
      const g=group(p,x,y);
      g.setAttribute('pointer-events','none');
      tag(g,'ellipse',{cx:.04*r,cy:r*.88,rx:1.13*r,ry:.27*r,fill:shadow,opacity:soft ? .51 : .91});
      if(dark)dot(g,0,0,r+.9,metal,1,'#916932',.36);
      dot(g,0,0,dark?r-.46:r,fill,1,colors[5],soft ? .7 : .62);
      if(r>=10) {
        const spec=group(g);
        spec.setAttribute('transform','scale('+(r/20)+')');
        tag(spec,'ellipse',{cx:-5.3,cy:-13.7,rx:9.9,ry:3.35,fill:reflection,
          transform:'rotate(-23 -5.3 -13.7)',opacity:dark ? .86 : .75});
        path(spec,'M-16.9 -5.3 Q-13 -17.6 1 -17.7','#f7fffe',.8,dark ? .69 : .88);
        path(spec,'M6 17.2 Q15.8 14 17.6 4',dark?'#9bcbdb':'#fff6d8',.72,soft ? .9 : .58);
      }
      return g;
    };
  }

  // For u³ = u+1, compute coefficients of 1, u, u² by P_n = P_{n−2}+P_{n−3}.
  function powers(root,choose) {
    const lens=lenses(root);
    const co=[[1,0,0],[0,1,0],[0,0,1]];
    for(let n=3;n<=7;n++) co[n]=co[n-2].map((a,j)=>a+co[n-3][j]);
    const term=(c,i)=>!c?'': (i && c===1?'':c)+pow('u',i);
    const reduced=n=>co[n].map(term).reverse().filter(Boolean).join('+');
    const X=i=>45+i*67,Y=175;
    formula(root,300,36,'1\\cdot u^3-u-1=0',blue,30);
    line(root,23,Y+27,572,Y+27,shade,1.1,.55); arrow(root,576,Y+27,0,grey);
    const cursor=group(root);
    const diamond=tag(cursor,'path',{d:'M-5 0L0 -5L5 0L0 5Z',fill:rust});
    const cursorRing=lens(cursor,0,-27,22.6,'navy');
    line(root,212,133,212,238,gold,1.15,.74,'3 5');
    const stems=group(root), routes=group(root), dots=[], buttons=[];
    for(let i=0;i<=7;i++) {
      const g=group(root,X(i),Y);
      const disk=dot(g,0,27,i<3?3.6:2.65,i<3?green:shade);
      const tick=line(g,0,17,0,23,i<3?green:grey,1,.56);
      const word=formula(g,0,0,pow('u',i)||'1',i<3?green:blue,27,62,50);
      dots.push({g,disk,word,tick});
      if(i>=3) buttons.push(hit(root,X(i)-29,Y-28,58,56,'演示 u 的 '+i+' 次幂降次',()=>choose(i)));
    }
    label(root,549,Y-4,'…',grey,21);
    brace(root,22,201,215,green); brace(root,223,566,215,shade);
    label(root,110,250,'次数小于 3',green,17);
    label(root,391,250,'次数至少为 3',grey,17);
    const layer0=group(root);
    formula(layer0,300,302,'a_2=0,\\qquad a_1=a_0=-1',blue,23);
    footer(layer0,'d=3','首项系数为 1');
    line(stems,X(3),91,X(3),140,rust,1.25,.75);
    arrow(stems,X(3),143,90,rust);
    label(stems,X(3),75,'首项',rust,17);
    const read=group(root);
    const foot1=footer(root,'u^3\\in R+Ru','移项即可降次');
    const foot2=footer(root,'u^n\\in R+Ru+Ru^2','点选高次幂');
    let previous=-1,paths=[],cursorX=X(3),startX=cursorX;
    function branch(n) {
      routes.replaceChildren(); read.replaceChildren(); paths=[];
      let s=pow('u',n)+'=';
      if(n===4) s+='u(u+1)=';
      if(n>=5) s+=pow('u',n-2)+'+'+pow('u',n-3)+'=';
      formula(read,300,302,s+reduced(n),rust,26);
      co[n].forEach((c,i)=>{
        if(!c) return;
        const a=X(n)+6-i*6,b=X(i), y=Y-28, top=64+i*24;
        const order=paths.length;
        const draw=trace(routes,'M'+a+' '+y+' C'+a+' '+top+' '+b+' '+top+' '+b+' '+(y-2),rust);
        const tip=arrow(routes,b,y+1,90,rust,8);
        const token=lens(routes,a,y,4.2,'amber');
        const length=draw.curve.getTotalLength();
        const coeff=c>1?group(routes,b+7,0):null;
        if(coeff){
          const loc=draw.curve.getPointAtLength(length*.67);
          shift(coeff,loc.x,loc.y);
          dot(coeff,0,0,10.5,paper);
          label(coeff,0,0,String(c),rust,17);
        }
        paths.push(t=>{
          const v=ramp(t,.108*order,.78+.108*order);
          draw(v);
          if(coeff)alpha(coeff,ramp(v,.65,.89));
          alpha(tip,ramp(v,.94,1)); alpha(token,Math.sin(v*Math.PI));
          const point=draw.curve.getPointAtLength(length*v);
          shift(token,point.x,point.y);
        });
      });
    }
    return (p,intro,key,pulse,step)=>{
      const active=p>=1.24?(key??4):3;
      if(previous!==active) {
        branch(active);startX=cursorX;previous=active;
      }
      if(pulse===0) startX=cursorX;
      const dest=key??4;
      cursorX=step===2&&key!=null ?
        lerp(startX,X(active),ramp(pulse,0,.285)) : lerp(X(3),X(dest),ramp(p,1.075,1.39));
      shift(cursor,cursorX,Y+27);
      alpha(diamond,ramp(intro,0,.62));
      const dock=ramp(Math.abs(cursorX-X(active)),12,1)*ramp(intro,.26,.6);
      alpha(cursorRing,dock);
      shift(cursorRing,X(active)-cursorX,-27,.94+.06*dock+.038*Math.sin(Math.PI*pulse));
      const t=p<1?fraction(p,.055,.98):p<1.24?fraction(p,1.24,1):fraction(p,1.245,2);
      const flow=t*fraction(pulse,.10,1);
      for(const [i,{g,disk,word,tick}] of dots.entries()) {
        const f=ramp(intro,.091*i,.35+.091*i);
        shift(g,X(i),Y+(1-f)*10); alpha(g,f);
        const on=i===active, to=i<3 && co[active][i];
        disk.setAttribute('r',i<3?3.6+(to?flow*1.8:0):2.8);
        alpha(disk,on?0:1);alpha(tick,on?0:.63);
        word.firstChild.style.color=on?(dock>.54?'#fffdf2':rust):i<3?green:blue;
      }
      paths.forEach(f=>f(flow));
      alpha(routes,ramp(flow,0,.18));
      alpha(stems,ramp(p,.37,0)*intro);
      alpha(layer0,ramp(p,.44,.10));
      alpha(read,p<1.24?ramp(p,.48,.90)*ramp(p,1.24,1.045):ramp(p,1.25,1.73)*(.6+.4*pulse));
      alpha(foot1,ramp(p,.54,.88)*ramp(p,1.24,1.02));alpha(foot2,ramp(p,1.29,1.62));
      buttons.forEach(el=>enable(el,step===2));
    };
  }

  // The generator is the nucleus. Its scalar follows a tilted orbit and
  // settles over the corresponding term. Each orbit can be replayed.
  function atoms(span,choose) {
    const defs=tag(span,'defs');
    function material(id,colors,attrs={},linear=false) {
      const g=tag(defs,linear?'linearGradient':'radialGradient',{id,...attrs});
      for(const [offset,color,a=1] of colors)tag(g,'stop',{offset:offset+'%','stop-color':color,'stop-opacity':a});
      return 'url(#'+id+')';
    }
    const glass=material('atomSpec',[[0,'#ffffff',.84],[33,'#ffffff',.4],[100,'#fff',0]]);
    const shade=material('atomShadow',[[0,'#314958',.21],[56,'#354b56',.075],[100,'#526a7d',0]]);
    const brass=material('atomBrass',[[0,'#fffce3'],[28,'#ffedbd'],[58,'#f2c672'],[85,'#c18b39'],[96,'#a16a23'],[100,'#ffdf8b']],{cx:'.35',cy:'.27',r:'.75'});
    const tracks=material('atomWire',[[0,'#326780'],[24,'#c1dce1'],[43,'#467082'],[69,'#7cabc1'],[93,'#426e83'],[100,'#95c1c6']],{},true);
    const palettes=[
      ['#94c8c3','#367d7d','#1b595b','#103e44','#759f9f'],
      ['#94b7d0','#426e94','#1f4366','#112f4b','#6889a3'],
      ['#aabab1','#497e71','#24574e','#153d3c','#89a59b']
    ];
    const focus=group(span);
    formula(focus,300,26,'S=Re_1+Re_2+Re_3',blue,27);
    const join=group(span), items=[];
    [205,395].forEach(x=>formula(join,x,256,'+',blue,26,45,40));
    brace(join,63,537,279,green);
    formula(join,300,313,'\\in R[e_1,e_2,e_3]',green,23);
    const done=footer(span,'S=R[e_1,e_2,e_3]','模生成元也生成代数');
    for(let i=0;i<3;i++) {
      const idx=i+1, x=110+i*190, y=139, p=palettes[i], angle=[-28,22,-28][i];
      const shell=group(span,x,y);
      tag(shell,'ellipse',{cx:0,cy:67,rx:62,ry:9,fill:shade});
      const back=group(shell), nucleus=group(shell), front=group(shell);
      // Split at the nodes so the rear half passes behind the sphere.
      for(const [a,rad,rise,width] of [[angle,84,31,1.55],[angle+78,77,32,1.12],[angle-50,75,30,.97]]){
        for(const [layer,arc] of [[back,1],[front,0]]){
          const rail=path(layer,'M-'+rad+' 0 A'+rad+' '+rise+' 0 0 '+arc+' '+rad+' 0',tracks,width,arc?.53:.92);
          rail.setAttribute('transform','rotate('+a+')');
        }
      }
      const fill=material('atomCore'+idx,[[0,p[0]],[26,p[1]],[64,p[2]],[88,p[3]],[100,p[4]]],{cx:'.36',cy:'.29',r:'.72'});
      dot(nucleus,0,0,32,fill,1,p[2],.55);
      tag(nucleus,'ellipse',{cx:-8,cy:-22,rx:15,ry:6,fill:glass,transform:'rotate(-26 -8 -22)',opacity:.7});
      path(nucleus,'M-27 -9 Q-20 -30 3 -29','#e7ffff',.95,.48);
      formula(nucleus,0,-1,'e_'+idx,'#fffdf1',26,58,54);
      const moon=group(front);
      dot(moon,0,0,17.8,brass,1,'#aa772f',.65);
      tag(moon,'ellipse',{cx:-5,cy:-11,rx:8,ry:3.5,fill:glass,transform:'rotate(-32 -5 -11)'});
      formula(moon,0,0,'r_'+idx,'#412807',19,42,38);
      const term=group(span);
      formula(term,x,256,'{\\color{#95601b}r_'+idx+'}\\,{\\color{'+p[2]+'}e_'+idx+'}',p[2],27,125,50);
      const button=hit(span,x-84,y-79,168,158,'重演系数 r'+idx+' 与生成元 e'+idx+' 的乘积',()=>choose(i));
      button.setAttribute('rx',76);
      const theta=angle*Math.PI/180;
      items.push((intro,key,pulse,open)=>{
        const enter=ramp(intro,i*.075,i*.075+.30);
        const replay=key===i&&pulse<1;
        const t=replay?pulse:fraction(intro,.11+i*.09,.68+i*.09);
        const finish=angle<0?.62:.69;
        const phase=finish-(replay?2:1.72)*Math.PI*(1-ease(t));
        const u=84*Math.cos(phase),v=31*Math.sin(phase);
        const side=Math.sin(phase)<0?back:front;
        if(moon.parentNode!==side)side.append(moon);
        shift(moon,u*Math.cos(theta)-v*Math.sin(theta),u*Math.sin(theta)+v*Math.cos(theta),.94+.12*Math.sin(phase));
        alpha(shell,enter);shift(shell,x,y,.84+.16*enter);
        const weight=ramp(intro,.57+i*.075,.78+i*.075);
        alpha(term,weight);shift(term,0,10*(1-weight));
        if(replay)shift(term,0,-4*Math.sin(t*Math.PI));
        enable(button,open&&enter>.9);
      });
    }
    return (intro,key,pulse,open)=>{
      items.forEach(fn=>fn(intro,key,pulse,open));
      alpha(join,ramp(intro,.72,.96));alpha(done,ramp(intro,.84,1));
    };
  }
  function grid(root,choose) {
    const span=group(root), atomScene=atoms(span,choose), board=group(root), cells=[];

    const ox=75,oy=295,w=77,h=52;
    const bound=rect(board,ox,oy-2*h,3*w,2*h,green,.072);
    const band=rect(board,ox,oy-h,3*w,h,green,.055);
    for(let i=0;i<=6;i++) {
      line(board,ox+i*w,oy,ox+i*w,oy-h*4,grey,.93,.29);
      if(i<6) label(board,ox+(i+.5)*w,317,String(i),grey,18);
    }
    for(let j=0;j<=4;j++) {
      line(board,ox,oy-h*j,ox+w*6,oy-h*j,grey,.9,.33);
      if(j<4) label(board,53,oy-(j+.5)*h,String(j),grey,18);
    }
    axis(board,ox,oy,568,oy);
    axis(board,ox,oy,ox,60);
    label(board,581,294,'i',blue,23,'middle',true);
    label(board,74,39,'j',blue,23,'middle',true);
    const stroke=rect(board,ox,oy-2*h,3*w,2*h,'none',0,green,1.7);
    const border=group(board), note=group(board), extras=group(board);
    for(let j=0;j<4;j++) for(let i=0;i<6;i++) {
      const x=ox+i*w,y=oy-(j+1)*h;
      const s=product(pow('u',i),pow('v',j));
      const word=formula(board,x+w/2,y+h/2,s,green,23,w,h);
      const el=hit(board,x+2,y+2,w-4,h-4,'取次数上界 m = '+(i+1)+'，n = '+(j+1),()=>choose(i+6*j));
      cells.push({i,j,word,el});
    }
    let prev='',m0=3,n0=2,mm=3,nn=2,firstArrow,secondArrow;
    function setSize(m,n,last) {
      border.replaceChildren();note.replaceChildren();extras.replaceChildren();
      const x=ox+m*w,y=oy-n*h;
      line(border,x,y,x,oy-4*h-9,gold,1.4,.85,'4 4');
      line(border,x,y,ox+w*6+9,y,gold,1.4,.85,'4 4');
      formula(note,300,35,'m='+m+',\\quad n='+n+',\\quad S=R[u,v]',blue,25,413);
      if(!last) {
        firstArrow=group(extras);secondArrow=group(extras);
        axis(firstArrow,ox+5.5*w,oy-h,x+10,oy-h,rust);
        axis(secondArrow,ox+w,oy-3.75*h,ox+w,y-10,rust);
        firstArrow.setAttribute('transform','translate(0 -.5)');
        footer(note,'0\\le i<3,\\quad 0\\le j<2','沿两个方向降次');
      } else {
        dot(extras,x,y,4.4,rust);
        footer(note,'m\\cdot n='+m+'\\times '+n+'='+m*n,'点选格子调整指数上界');
      }
    }
    return (p,intro,key,pulse,step)=>{
      const t=fraction(p,.14,.91), last=p>=1.18, idx=key??15;
      const m=last?1+idx%6:3,n=last?1+Math.floor(idx/6):2;
      const id=m+':'+n+':'+last;
      if(id!==prev) {m0=mm;n0=nn;setSize(m,n,last);prev=id;}
      if(pulse===0) {m0=mm;n0=nn;}
      const f=last?fraction(p,1.18,1.98)*pulse:1;
      const a=lerp(m0,m,ramp(f,0,.72)),b=lerp(n0,n,ramp(f,.28,1));
      mm=a;nn=b;
      band.setAttribute('width',a*w);
      band.setAttribute('y',oy-b*h);
      if(!last){
        const dx=ramp(p,.4,.77),dy=ramp(p,.625,1);
        shift(firstArrow,(1-dx)*27,0);alpha(firstArrow,dx);
        shift(secondArrow,0,-(1-dy)*17);alpha(secondArrow,dy);
      }
      alpha(span,ramp(p,.38,.05)); shift(span,0,-7*ease(p));
      atomScene(intro,key,pulse,step===0);alpha(board,ease(t));
      shift(board,0,13*(1-ease(t)));
      for(const el of [bound,stroke]) {
        el.setAttribute('width',a*w);
        el.setAttribute('y',oy-b*h);
        el.setAttribute('height',b*h);
      }
      alpha(stroke,1-.88*Math.sin(f*Math.PI));
      alpha(border,ramp(f,.65,1));alpha(note,last?ramp(f,.39,.91):ramp(p,1.18,1));
      alpha(extras,last?ramp(f,.7,1):ramp(p,.36,.64)*ramp(p,1.18,1));
      for(const {i,j,word,el} of cells) {
        const inside=i+.5<a && j+.5<b;
        const show=ramp(t,.052*(i+j),.47+.052*(i+j));
        word.firstChild.style.color=inside?green:shade;
        const fade=ramp(p,.59,.91);
        alpha(word,show*(inside?1:last?.58:lerp(.84,.47,fade)));
        enable(el,step===2 && last);
      }
    };
  }

  function stack(root,choose) {
    const lens=lenses(root);
    const head0=group(root),head1=group(root),head2=group(root);
    formula(head0,300,38,'n=2,\\qquad d_0=3,\\quad d_1=2',blue,25);
    formula(head1,300,38,'z^2+c_1z+c_0=0',blue,27);
    formula(head2,300,38,'C[z]=C+Cz',blue,27);
    const bases=[],pairs=[],levels=[];
    const w=83,h=60,W=3*w;
    const term=(i,k)=>pow('c_0',i)+pow('c_1',k);
    for(let j=0;j<2;j++) {
      const g=group(root),c=j?rust:green;
      const title=group(g),indices=group(g);
      formula(title,W/2,-29,j?'j=1\\quad Cz':'j=0\\quad C',c,22,206,45);
      if(!j) {
        for(let i=0;i<3;i++) formula(indices,w*(i+.5),-16,'i='+i,grey,14,w,29);
        for(let k=0;k<2;k++) formula(indices,-27,h*(1.5-k),'k='+k,grey,14,50,39);
      }
      rect(g,0,0,W,h*2,c,.026,c,1.35);
      line(g,0,h,W,h,c,1,.45);
      for(const i of [1,2]) line(g,i*w,0,i*w,h*2,c,1,.45);
      for(let k=0;k<2;k++) for(let i=0;i<3;i++) {
        const x=i*w,y=(1-k)*h;
        const tile=rect(g,x+1,y+1,w-2,h-2,c,.125);
        const edge=line(g,x+12,y+h-7,x+w-12,y+h-7,c,1.5,.82);
        const txt=product(term(i,k),j?'z':'');
        formula(g,x+w/2,y+h/2,txt,c,22,w,h);
        const el=hit(g,x+2,y+2,w-4,h-4,'显示指数 i = '+i+'，k = '+k+'，j = '+j,()=>choose(i+3*k));
        pairs.push({tile,el,j,i,k,edge});
      }
      bases.push({g,title,indices});
    }
    const captions=group(root),link=group(root);
    formula(captions,300,296,'0\\le i<3,\\quad 0\\le k<2',green,23);
    footer(captions,'C=R[c_0,c_1]','至多 6 个模生成元');
    axis(link,273,182,327,182,gold);
    for(let i=0;i<6;i++) {
      const x=142+(i%3-1)*w, y=i<3?213:153;
      const token=group(root);
      lens(token,0,0,14.3,'amber');
      formula(token,0,-.6,'z','#3e280e',21,35,34);
      levels.push({token,x,y,i});
    }
    formula(link,300,161,'\\times z',rust,19,57);
    const inspect=group(link);
    footer(link,'c_0^i c_1^k z^j','点选单项式查看对应项');
    const result=group(root),conclusion=group(root);
    const t0=trace(result,'M286 286 Q142 285 142 244',green);
    const t1=trace(result,'M314 286 C353 286 286 153 347 153',rust);
    const leftTip=arrow(result,142,244,-90,green);
    const rightTip=arrow(result,347,153,0,rust);
    formula(result,300,285,'z^2',blue,23,39);
    formula(conclusion,300,322,'z^2=-c_0-c_1z',rust,22);
    footer(conclusion,'z\\in C[z],\\quad C[z]\\text{ 是 }R\\text{ 的有限扩张}','至多 12 个模生成元');
    let prev=-1;
    return (p,intro,key,pulse,step)=>{
      const spread=ramp(p,.02,.615), z=ramp(p,1.08,1.55);
      const active=key??5;
      if(prev!==active) {
        prev=active; inspect.replaceChildren();
        const i=active%3,k=Math.floor(active/3);
        const a=term(i,k);
        formula(inspect,300,298,'(i,k)=('+i+','+k+'),\\qquad '+(a||'1')+'\\ \\longmapsto\\ '+a+'z',blue,24);
      }
      alpha(head0,ramp(p,.37,.12));alpha(head1,ramp(p,.34,.66)*ramp(p,1.44,1.13));
      alpha(head2,ramp(p,1.42,1.76));alpha(captions,ramp(p,.46,.18));
      for(const [j,{g,title,indices}] of bases.entries()) {
        const scale=lerp(1.225,1,spread);
        const cx=lerp(300,j?458:142,spread);
        shift(g,cx-W*scale/2,183-h*scale,scale);
        alpha(g,j?ramp(p,.495,.84):ramp(intro,0,.72));
        alpha(title,ramp(p,.57,.89));alpha(indices,ramp(p,.31,.05));
      }
      for(const {token,x,y,i} of levels) {
        // Travel along the gap between the two rows. A new selection
        // replays the multiplication while the two arrays stay in place.
        const q=fraction(p,.318,.977)*pulse;
        const enter=ramp(q,0,.22),exit=ramp(q,.78,1);
        const startX=lerp(300,142,spread)+(x-142)*lerp(1.225,1,spread);
        const startY=183+(y-183)*lerp(1.225,1,spread);
        shift(token,lerp(startX,x+316,ramp(q,.075,.925)),lerp(startY,183,enter-exit),.89);
        alpha(token,i===active?Math.sin(q*Math.PI):0);
      }
      for(const {tile,el,j,i,k,edge} of pairs) {
        const match=active===i+3*k;
        const target=(j===0 && i===1 && k===0)||(j===1 && i===0 && k===1);
        const source=j?ramp(p,.75,.98)*ramp(pulse,.65,.95):ramp(p,.24,.52);
        const arrival=j?ramp(p,1.59,1.92):ramp(p,1.39,1.70);
        const highlight=(match?source*(1-z):0)+(target?arrival:0);
        alpha(tile,highlight);alpha(edge,highlight);
        edge.setAttribute('stroke-dasharray',(highlight*(w-24))+' '+w);
        enable(el,step===1 && spread>.92 && z<.1);
      }
      alpha(link,ramp(p,.57,.83)*ramp(p,1.22,1.02));alpha(inspect,ramp(p,.76,.99));
      alpha(result,ramp(p,1.19,1.41));
      t0(ramp(p,1.245,1.70));t1(ramp(p,1.405,1.90));
      alpha(leftTip,ramp(p,1.665,1.715));alpha(rightTip,ramp(p,1.875,1.92));
      alpha(conclusion,ramp(p,1.65,2));
    };
  }

  function parity(root,choose) {
    const lens=lenses(root);
    const start=group(root), middle=group(root), finish=group(root), tracks=group(root);
    const x=n=>37+47*n;
    formula(start,300,30,'A(X)+YB(X)',blue,27);
    formula(start,300,74,'X\\mapsto t^2,\\qquad Y\\mapsto t^3',grey,22);
    label(start,32,146,'A',green,24,'middle',true);
    label(start,32,249,'YB',rust,22,'middle',true);
    line(start,62,112,62,278,shade,1,.38);
    label(start,573,145,'⋯',green,22);
    label(start,527,249,'⋯',rust,22);
    footer(start,'A(t^2)+t^3 B(t^2)','按 Y 降次，保留两项');
    formula(middle,300,34,'A(t^2)+t^3 B(t^2)',blue,26);
    label(middle,31,70,'偶次幂',green,18,'start');
    label(middle,564,311,'奇次幂',rust,18,'end');
    footer(middle,'A(t^2)+t^3B(t^2)=0\\ \\Longrightarrow\\ A=B=0','次数没有交集');
    formula(finish,300,36,'R=\\mathbb R+t^2\\mathbb R[t]',blue,27);
    brace(finish,x(2)-21,x(11)+21,209,green);
    label(finish,347,248,'所有次数至少为 2 的幂',green,18);
    const note=group(finish);
    footer(finish,'F\\in R\\ \\Longleftrightarrow\\ F^\\prime(0)=0','点选各次幂');
    const lanes=group(tracks);
    line(lanes,79,172,573,172,green,1,.28);
    line(lanes,79,274,573,274,rust,1,.28);
    const numberLine=group(tracks);
    axis(numberLine,12,190,588,190);
    const items=[];
    for(let n=0;n<=11;n++) {
      const even=n%2===0,missing=n===1;
      const c=even?green:rust;
      const i=even?n/2:(n-3)/2;
      const x0=96+86*i,y0=even?146:249,y1=even?106:274;
      const pos=x(n);
      const guide=group(tracks);
      if(!missing) line(guide,pos,y1+(even?22:-22),pos,even?190:228,c,1.35,.63,'3 4');
      dot(numberLine,pos,190,4,missing?paper:c,1,missing?gold:c,1.2);
      label(numberLine,pos,214,''+n,missing?gold:grey,16);
      const old=missing?null:group(root);
      if(old) {
        formula(old,0,0,product(pow('X',i),even?'':'Y'),c,24,78,58);
        dot(lanes,x0,y0+26,3.4,c);
      }
      const g=group(root);
      const ring=missing?dot(g,0,0,20.5,'none',0,gold,1.1):
        lens(g,0,0,19.85,even?'mint':'honey');
      const chosen=missing?null:lens(g,0,0,20.3,even?'jade':'navy');
      const mark=dot(g,0,24,2.7,c);
      const tick=line(g,-13,23,13,23,c,1.1);
      if(missing) ring.setAttribute('stroke-dasharray','4 4');
      const substituted=formula(g,0,0,pow('t',n)||'1',missing?'#906126':c,n>=10?19:22,46,54);
      const el=hit(root,pos-22,148,44,48,'查看 '+n+' 次幂是否在 R 中',()=>choose(n));
      items.push({g,ring,chosen,old,guide,el,pos,y0,y1,x0,n,missing,mark,tick,substituted});
    }
    const missingLine=group(finish);
    label(missingLine,x(1),94,'缺少一次项',rust,18);
    axis(missingLine,x(1),114,x(1),140,rust);
    let prev=-1;
    return (p,intro,key,pulse,step)=>{
      const fold=ramp(p,1.15,1.92),active=key??1;
      if(prev!==active) {
        prev=active;note.replaceChildren();
        let s=pow('t',active)||'1';
        if(active===1) s+='\\notin R';
        else {
          if(active>=4) s+='='+(active%2?'t^3':'')+pow('(t^2)',active%2?(active-3)/2:active/2);
          s+='\\in R';
        }
        formula(note,300,300,s,active===1?rust:green,26);
      }
      alpha(start,ramp(p,.46,.24));alpha(middle,ramp(p,.44,.66)*ramp(p,1.48,1.2));
      alpha(lanes,ramp(p,.35,.03)*ramp(intro,.02,.83));
      alpha(finish,ramp(p,1.48,1.89));alpha(note,pulse*ramp(p,1.62,1.96));
      alpha(numberLine,ramp(p,.45,.86)*ramp(p,1.41,1));
      for(const {g,ring,chosen,old,guide,el,pos,y0,y1,x0,n,missing,mark,tick,substituted} of items) {
        const stagger=.016*Math.floor(n/2)+(n%2?.093:0);
        const change=ramp(p,.03+stagger,.825+stagger);
        const drop=ramp(p,1.078+stagger,1.823+stagger);
        const qx=missing?pos:lerp(x0,pos,change);
        const qy=missing?172:lerp(lerp(y0,y1,change),172,drop);
        if(old) {
          const shrink=ramp(change,.245,.465);
          shift(old,qx,qy,1-.13*shrink);
          alpha(old,(1-shrink)*ramp(intro,stagger*3,.465+stagger*3));
        }
        // The circle carries continuity while the old and new glyphs
        // appear in succession, never superimposed on the same baseline.
        const appear=missing?ramp(p,1.63,1.95):ramp(change,.26,.46);
        alpha(substituted,missing?1:ramp(change,.465,.69));
        alpha(g,appear);shift(g,qx,qy,.90+.10*appear);
        alpha(guide,ramp(p,.74,.98)*ramp(p,1.35,1));
        const selected=active===n&&p>1.6;
        if(missing)ring.setAttribute('stroke-width',selected?1.95:1.4);
        else{
          alpha(ring,selected?0:1);
          alpha(chosen,selected?1:0);
          if(selected)shift(chosen,0,0,1+.037*Math.sin(pulse*Math.PI));
          substituted.firstChild.style.color=selected?'#fffdf2':n%2?'#82441f':'#174f4b';
        }
        alpha(mark,missing||selected?0:fold);
        alpha(tick,selected&&!missing?fold:0);
        enable(el,step===2 && fold>.9);
      }
    };
  }

  const scenes={powers,grid,stack,parity};
  const titles={
    powers:'用三次首一方程把高次幂降到二次以下',
    grid:'系数围绕对应的模生成元运动，随后展示两个指数的范围',
    stack:'系数单项式与乘 z 后的单项式',
    parity:'偶次幂与从三次开始的奇次幂'
  };
  window.mountMonomials=function mountMonomials(host,kind,initial=0) {
    const svg=tag(host,'svg',{viewBox:'0 0 600 395',width:'100%',height:'100%',
      role:'group','aria-label':titles[kind],preserveAspectRatio:'xMidYMid meet'});
    host.replaceChildren(svg);
    svg.style.cssText='display:block;width:100%;height:100%;user-select:none;overflow:visible;';
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const stage=n=>Math.max(0,Math.min(2,Math.round(n)||0));
    // Enter a linked proof step from its immediate predecessor. This
    // matches the lattice scenes without replaying earlier constructions.
    let step=stage(initial),from=Math.max(0,step-1),p=from,selected=null,raf=0,dead=false;
    const birth=performance.now();
    const [opening,first,second,onPick]=pace[kind];
    let start=step?birth:birth-3000,press=birth-3000,duration=step===2?second:first;
    const draw=scenes[kind](svg,key=>{
      selected=key;press=performance.now();render(press);
    });
    function render(now) {
      cancelAnimationFrame(raf);
      if(dead)return;
      const r=motion.matches;
      const intro=r || initial ? 1 : cap((now-birth)/opening);
      const t=r?1:cap((now-start)/duration);
      const pulse=r?1:cap((now-press)/(kind==='grid'&&step===0?2360:onPick));
      p=lerp(from,step,t);
      draw(p,intro,selected,pulse,step);
      if(t<1||intro<1||pulse<1) raf=requestAnimationFrame(render);
    }
    render(birth);
    return {
      update(next) {
        next=stage(next);
        if(dead||step===next)return;
        from=p;
        step=next;
        // Keep a selected term intact on reversal. Reset only on a new pass.
        if((next===2 && kind!=='stack' && from<=1) ||
            (next===1 && kind==='stack' && from<1)) selected=null;
        // Redirection starts at the last painted frame. A two-step jump
        // never queues two complete animations.
        const distance=Math.abs(from-step);
        const base=Math.max(from,step)>1?second:first;
        duration=Math.max(90,Math.min(2250,distance*base));
        start=performance.now();press=start-3000;
        render(start);
      },
      destroy() {dead=true;cancelAnimationFrame(raf);svg.remove();}
    };
  };
})();

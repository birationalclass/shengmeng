(() => {
  'use strict';
  const tau = Math.PI * 2;
  const teal = '#59e0cc', gold = '#ffc978', blue = '#76acff';
  const white = '#edf5ff', ink = '#08111e', quiet = '#9db6cd', rose = '#ff8396';
  const colors = [gold, teal, blue];
  const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
  const sub = n => '₀₁₂₃₄₅₆₇₈₉'[n];
  const math = '"Cambria Math","STIX Two Math","Times New Roman",serif';
  const sans = '"Segoe UI","Microsoft YaHei","PingFang SC",sans-serif';

  // The three directions encode consecutive base-3 digits, least significant first.
  // The drawing is a schematic of containment. Radii in the metric are 3^(-n).
  const ratio = .432, offset = .536;
  const digit = [[0, -1], [-Math.sqrt(3)/2, .5], [Math.sqrt(3)/2, .5]];
  const child = (x,y,r,d) => [x+offset*r*digit[d][0], y+offset*r*digit[d][1], ratio*r];
  const tail = (x,y,r,d) => [x+offset*r*digit[d][0]/(1-ratio), y+offset*r*digit[d][1]/(1-ratio)];

  window.drawPadic = function(c, scene, t, opt, time, en) {
    function text(s,x,y,size,col=white,font=math,align='center',alpha=1,halo=false) {
      c.font = size + 'px ' + font;
      c.textBaseline = 'middle';
      c.textAlign = align;
      c.globalAlpha = alpha;
      if (halo) {
        c.strokeStyle = ink;
        c.lineWidth = 7;
        c.strokeText(s,x,y);
      }
      c.fillStyle = col;
      c.fillText(s,x,y);
    }
    function stroke(col,width,alpha) {
      c.strokeStyle = col;
      c.lineWidth = width;
      c.globalAlpha = alpha;
      c.stroke();
    }
    function path(arr,col,width=1,alpha=1) {
      c.beginPath();
      for (let i=0; i<arr.length; i+=2) c.lineTo(arr[i],arr[i+1]);
      stroke(col,width,alpha);
    }
    function disk(x,y,r,col,alpha=1,width=0) {
      c.beginPath();
      c.arc(x,y,r,0,tau);
      if (width) stroke(col,width,alpha);
      else {
        c.fillStyle = col;
        c.globalAlpha = alpha;
        c.fill();
      }
    }
    function glow(x,y,r,col,alpha) {
      const g = c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,col);
      g.addColorStop(1,col+'00');
      disk(x,y,r,g,alpha);
    }
    function beacon(x,y,r,col,alpha=1) {
      glow(x,y,r*5,col,alpha*(.28 + .06*Math.sin(time*3)));
      disk(x,y,r+1.6,ink,alpha);
      disk(x,y,r,col,alpha);
      disk(x,y,r*.5,white,alpha);
    }
    c.lineCap = c.lineJoin = 'round';

    function powers() {
      const p = [2,3,5][opt], n = Math.round(6*t), value = p**n;
      const X = j => 107+j*102, Y = j => 260-j*28.5;
      const selected = X(n);
      // Both ordinates are actual norms on one logarithmic scale.
      for (let j=-6; j<=6; j++) {
        const major = j%3===0;
        path([X(0),Y(j),X(6)+10,Y(j)],quiet,major?1.3:1,major?.26:.09);
        if (major) {
          const label = j===0 ? '1' : p+(j<0?'⁻':'')+sup(Math.abs(j));
          text(label,X(0)-16,Y(j),24,quiet,math,'right');
        }
      }
      for (let j=0; j<=6; j++) {
        const x = X(j);
        path([x,Y(6),x,Y(-6)],quiet,1,.17);
        if (j===n) {
          c.setLineDash([4,6]);
          path([x,Y(6)-8,x,Y(-6)+8],white,1.5,.48);
          c.setLineDash([]);
        }
      }
      for (const sign of [1,-1]) {
        const col = sign===1 ? gold : teal;
        const y = Y(sign*n);
        const g = c.createLinearGradient(0,Y(sign*6),0,Y(0));
        g.addColorStop(0,col+'4c');
        g.addColorStop(1,col+'00');
        c.beginPath();
        c.moveTo(X(0),Y(0));
        c.lineTo(selected,y);
        c.lineTo(selected,Y(0));
        c.fillStyle = g;
        c.globalAlpha = 1;
        c.fill();
        c.setLineDash([6,7]);
        path([X(0),Y(0),X(6),Y(6*sign)],col,2,.54);
        c.setLineDash([]);
        path([X(0),Y(0),selected,y],col,10,.06);
        path([X(0),Y(0),selected,y],col,3.2);
        for (let j=1; j<=6; j++) {
          disk(X(j),Y(sign*j),5,ink);
          disk(X(j),Y(sign*j),5,col,j<=n?1:.65,j<=n?0:1.8);
        }
        if (n>0) {
          const f = n*((time*.28)%1);
          glow(X(f),Y(sign*f),14,col,.55);
          disk(X(f),Y(sign*f),2.8,white);
          beacon(selected,y,7,col);
        }
        const yLabel = sign===1 ? 39 : 481;
        const name = sign===1 ? (en?'Usual absolute value':'通常绝对值') :
                                (en?p+'-adic absolute value':p+' 进绝对值');
        const result = sign===1||n===0 ? value : '1/'+value;
        const term = '|'+p+sup(n)+'|';
        text(term,55,yLabel,34,col,math,'left');
        text(sign===1 ? '∞' : p,55+c.measureText(term).width,yLabel+10,21,col,math,'left');
        text('=  '+result,148,yLabel,34,col,math,'left');
        text(name,731,yLabel,23,col,sans,'right');
      }
      path([X(0),Y(0),750,Y(0)],quiet,1.4,.72);
      text(en?'Log scale':'对数刻度',X(0)+17,112,20,quiet,sans,'left');
      path([742,255,750,260,742,265],quiet,1.4);
      text('𝑛',769,260,26,white);
      for (let j=0; j<=6; j++) {
        const x = X(j);
        if (j===0) {
          beacon(x,Y(0),n===0?7:4,white);
          text('0',x,288,23,n===0?white:quiet);
        } else {
          disk(x,260,17,j===n?white:ink);
          text(j,x,260,23,j===n?ink:quiet);
        }
      }
    }

    // Prune at pixel resolution and outside the magnifier, including at high zoom.
    function packing(x,y,r,col,intensity,mx,my,limit) {
      if (r<1.7 || Math.hypot(x-mx,y-my)>r+limit) return;
      if (r<=limit*2) {
        const k = Math.min(1,r/37);
        disk(x,y,r,col,(.27+k*.32)*intensity,.65+k*.8);
        disk(x,y,r,col,(.10-k*.06)*intensity);
      }
      for (let j=0; j<3; j++) {
        const q = child(x,y,r,j);
        packing(...q,col,intensity,mx,my,limit);
      }
    }
    function discs() {
      const n = 1+Math.round(4*t), sn = (3**n-1)/2;
      const cx = 241, cy = 253, R = 213;
      // Magnify about the fixed point …111₃.  At depth n the n initial 1s
      // specify s_n + 3^n Z_3.  The remaining digits are zeros for s_n itself.
      const [fx,fy] = tail(cx,cy,R,1);
      const z = 4*t;
      const zoom = ratio**-z;
      let ball = [fx+(cx-fx)*zoom,fy+(cy-fy)*zoom,R*zoom];
      glow(cx,cy,R+30,teal,.08);
      c.save();
      c.beginPath();
      c.arc(cx,cy,R+1,0,tau);
      c.clip();
      for (let i=0; i<=n; i++) {
        const [x,y,r] = ball;
        if (r<=2*R) {
          const current = i===n;
          disk(x,y,r,teal,current?.095:.03);
          disk(x,y,r,teal,current?1:.55,current?2.7:1.6);
        }
        for (let j=0; j<3; j++) {
          if (j===1 && i<n) continue;
          const col = i===n ? (j===2?blue:colors[j]) : blue;
          packing(...child(x,y,r,j),col,i===n?1:.70,cx,cy,R);
        }
        if (i<n) ball = child(x,y,r,1);
      }
      c.restore();
      disk(cx,cy,R,quiet,.58,1.4);
      disk(cx,cy,R+6,quiet,.17,1);
      const [sx,sy] = tail(...ball,0);
      beacon(sx,sy,6,gold);
      path([sx+10,sy-4,sx+27,sy-19,sx+41,sy-19],gold,1.5,.95);
      text('𝑠'+sub(n),sx+48,sy-19,28,gold,math,'left',1,true);
      beacon(fx,fy,6,teal);
      path([fx-4,fy+9,fx-20,fy+42,fx-20,fy+65],teal,1.6);
      text('−1/2',fx-20,fy+89,28,teal,math,'center',1,true);
      text(en?'Nested balls in ℤ₃':'ℤ₃ 中的嵌套球',495,60,24,white,sans,'left');
      const row = k => 124+49*(k-1);
      path([509,row(1),509,row(5)],quiet,1.5,.34);
      path([509,row(1),509,row(n)],teal,2.3);
      for (let k=1;k<=5;k++) {
        const y=row(k);
        disk(509,y,6,ink);
        if (k===n) beacon(509,y,6,teal);
        else disk(509,y,4,k<n?teal:quiet,k<n?.86:.55);
        const m = (3**k-1)/2;
        text(m+'  +  '+3**k+' ℤ₃',537,y,27,k===n?teal:quiet,math,'left',k<=n?1:.65);
      }
      path([495,362,760,362],quiet,1,.35);
      text('𝑠'+sub(n)+' = '+sn,495,405,32,gold,math,'left');
      text('|𝑠'+sub(n)+' + 1/2|₃ = 1/'+3**n,495,462,27,white,math,'left');
    }

    function clopen() {
      const k = 1+Math.round(4*t);
      const cx=232, cy=237, R=194;
      const outX=668, hi=114, lo=329;
      disk(cx,cy,R,quiet,.52,1.45);
      disk(cx,cy,R,blue,.025);
      text('ℤ₃',48,53,30);
      text('𝑓',503,52,34);
      text('ℤ₃',734,53,30);
      for (let d=0; d<3; d++) {
        const active = d===opt;
        const col = colors[d], alpha = active?1:.65;
        const [x,y,r] = child(cx,cy,R,d);
        packing(x,y,r,col,active?1:.53,cx,cy,R);
        if (active) {
          glow(x,y,r*1.3,col,.23);
          disk(x,y,r,col,1,2.6);
        }
        const curve = [
          [x+r+4,y,450,133,530,hi,outX-24,hi],
          [x+43,y+r*.92,267,463,512,439,outX-22,lo+12],
          [x+r+4,y,491,289,559,lo-9,outX-25,lo-2]
        ][d];
        c.beginPath();
        c.moveTo(curve[0],curve[1]);
        c.bezierCurveTo(...curve.slice(2));
        if (active) stroke(col,10,.075);
        stroke(col,active?2.7:1.6,alpha);
        const [x1,y1,x2,y2,x3,y3,x4,y4] = curve;
        const a = Math.atan2(y4-y3,x4-x3);
        c.save();
        c.translate(x4,y4);
        c.rotate(a);
        path([-12,-6,0,0,-12,6],col,2.4,alpha);
        c.restore();
        const s = (time*.34+.3*d)%1, h = 1-s;
        const bezier = (a,b,m,n) => a*h**3 +3*b*s*h*h +3*m*s*s*h +n*s**3;
        beacon(bezier(x1,x2,x3,x4),bezier(y1,y2,y3,y4),active?4:2.5,col,alpha);
        // Two distinct sample points, d and d+3^k, always have the same first digit.
        const [u,v] = tail(x,y,r,0);
        let stem = [x,y,r];
        for (let j=1;j<k;j++) stem = child(...stem,0);
        const [w,z] = tail(...child(...stem,1),0);
        const radius = Math.min(5, r*ratio**k*.83);
        if (active) disk(...stem,col,.88,1.9);
        if (active && k>=3) glow(u,v,18,col,.46);
        beacon(u,v,radius,col,alpha);
        beacon(w,z,radius,white,alpha);
        text(d?d+' + 3ℤ₃':'3ℤ₃',x,y+10,24,col,math,'center',active?1:.89,true);
      }
      for (const val of [0,1]) {
        const y = val ? hi:lo;
        const active = val===Number(opt===0);
        const col = active ? colors[opt] : (val?gold:blue);
        disk(outX,y,16,col,active?.65:.35,1.4);
        beacon(outX,y,7,col,active?1:.65);
        text(val,outX+42,y,36,col);
      }
      text('1/2  ∉  𝑓(ℤ₃)',outX-18,222,27,rose);
      text('𝑓('+opt+')  =  𝑓('+opt+' + 3'+sup(k)+')  =  '+Number(opt===0),
           400,478,32,colors[opt]);
    }
    if (scene==='powers') powers();
    if (scene==='discs') discs();
    if (scene==='clopen') clopen();
  };
})();

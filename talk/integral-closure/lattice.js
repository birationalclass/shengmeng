/* Euclidean coordinates are drawn at a single scale on both axes.
 * In the oblique basis (1, ω), (x,y) ↦ (x + y/2, √3 y/2).
 * R = ℤ + ℤs consists exactly of the rows with even y. */
(() => {
  'use strict';
  const h = Math.sqrt(3) / 2;
  const navy = '#102a47', teal = '#21665c', clay = '#a4502b', gold = '#ae8443';
  const muted = '#526474', paper = '#fbf8f1', tau = Math.PI * 2;
  const serif = 'KaTeX_Main, Georgia, "Cambria Math", "Times New Roman", "Songti SC", SimSun, serif';
  const han = '"Noto Serif SC", "Songti SC", STSong, "Noto Serif CJK SC", SimSun, serif';
  const fontFace = (s, italic) => /[\u4e00-\u9fff]/.test(s) ? han :
    italic ? '"KaTeX_Math", Georgia, serif' : serif;
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const ease = v => (v = clamp(v), v * v * (3 - 2 * v));
  const ramp = (t,a,b) => ease((t-a)/(b-a));
  const pair = (a, b) => [a + b / 2, b * h];
  const even = y => y % 2 === 0;
  const rounded = n => Math.round(n * 100) / 100;
  const signed = (n, digits = 2) => (n < 0 ? '−' : '') + Math.abs(n).toFixed(digits);
  const form = (x, y, letter = 'ω') => {
    if (!y) return signed(x, 0);
    const b = (Math.abs(y) === 1 ? '' : Math.abs(y)) + letter;
    return x ? signed(x, 0) + (y < 0 ? ' − ' : ' + ') + b : (y < 0 ? '−' : '') + b;
  };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  window.mountLattice = function mountLattice(host, kind, initial = 0) {
    const norm = kind === 'norm';
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop = new AbortController();
    const listen = (node, event, handler, options = {}) =>
      node.addEventListener(event, handler, { ...options, signal: stop.signal });
    canvas.className = 'quadratic-stage';
    canvas.tabIndex = 0;
    canvas.style.cssText = 'display:block;width:100%;height:100%;max-width:100%;touch-action:' +
      (norm ? 'none;cursor:grab' : 'pan-y;cursor:default');
    canvas.setAttribute('role', 'application');
    const help = norm
      ? '拖动复数 z，或用左右键改变 x、上下键改变 y。按 R 复位。'
      : '点击格点或用方向键选择格点，查看坐标。按 R 复位。';
    canvas.setAttribute('aria-label', help);
    const stage=document.createElement('div');
    stage.style.cssText='position:relative;width:100%;height:100%';
    const value=document.createElement('div');
    value.style.cssText='position:absolute;left:1.8%;width:78%;display:flex;align-items:center;white-space:nowrap;pointer-events:none';
    stage.append(canvas,value);
    host.replaceChildren(stage);

    let step = clamp(Number(initial) || 0, 0, 2);
    let start = performance.now(), from = Math.max(0, step - 1), progress = from;
    let born = step === 0 ? start : start - 10000;
    // Separate the time for mathematical construction from the short
    // camera adjustment after a pointer release. Never queue transitions.
    const pace = norm ? [1610,2240,2170] : [1570,1930,2240];
    function duration() {
      const edge = Math.max(from,step) > 1 ? 2 : 1;
      return clamp(Math.abs(step-from)*pace[edge],80,2250);
    }
    let W, H, ph, font, unit, origin, pts = [], taken = [];
    let raf = 0, disposed = false, visible = true, selected = null;
    let x = 1.32, y = 0.34, drag = null, hover = null, radiusSide = -1;
    let camera = [0.65, 0.13], panFrom = camera, panTo = camera, panTime = -500;

    function opacity(a) { ctx.globalAlpha = clamp(a); }
    function line(points, color, width = 1, alpha = 1, dash = [], fill = false) {
      if (!points.length || alpha < .001) return;
      opacity(alpha);
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
      if (fill) {
        ctx.fillStyle = color;
        ctx.fill();
      } else {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.setLineDash(dash);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    function disk(p, r, color, a = 1, border = false, width = 1, fraction = 1, dash = []) {
      if (a < .001 || r < .05 || fraction <= 0) return;
      opacity(a);
      ctx.beginPath();
      ctx.arc(...p, r, -Math.PI / 2, -Math.PI / 2 + tau * clamp(fraction));
      if (border) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.setLineDash(dash);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
    function arrow(a, b, color, alpha = 1, width = 1.6, size = 9) {
      const d = distance(a, b);
      if (d < 3 || alpha < .001) return;
      const v = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
      const l = Math.min(size, d * .4);
      const p = mix(a, b, 1 - l / d), k = l * .39;
      line([a, mix(a, b, 1 - .72 * l / d)], color, width, alpha);
      line([b, [p[0] + k*v[1], p[1] - k*v[0]], mix(a,b,1 - .78*l/d),
        [p[0] - k*v[1], p[1] + k*v[0]]], color, 0, alpha, [], true);
    }
    function vector(a, b, color, alpha = 1, width = 1.8) {
      const d = distance(a,b);
      if (d > 16) arrow(a, mix(a,b,1 - 6/d), color, alpha, width, font * .64);
    }
    function ink(s, pos, color, size, align = 'center', a = 1, italic = false, halo = false) {
      if (a < .01) return;
      opacity(a);
      ctx.font = (italic ? 'italic ' : '') + size + 'px ' + fontFace(s,italic);
      ctx.textBaseline = 'middle';
      ctx.textAlign = align;
      if (halo) {
        ctx.lineWidth = 3.75;
        ctx.strokeStyle = paper;
        ctx.strokeText(s, ...pos);
      }
      ctx.fillStyle = color;
      ctx.fillText(s, ...pos);
      // Canvas draws a naked radical glyph without the vinculum.
      if(s==='√3/2') {
        const x=pos[0]-ctx.measureText(s).width/2+ctx.measureText('√').width;
        const y=pos[1]-.39*size;
        line([[x-.8,y],[x+ctx.measureText('3').width,y]],color,.95,a);
      }
    }
    function reserve(p, r) { taken.push([p[0]-r,p[1]-r,p[0]+r,p[1]+r]); }
    function textAt(s, p, color, dirs = [[1,-1],[-1,-1],[1,1],[-1,1]], opts = {}) {
      const { a = 1, offset = 8, italic = true, size = font } = opts;
      if (a < .01) return;
      ctx.font = (italic ? 'italic ' : '') + size + 'px ' + fontFace(s,italic);
      const w = ctx.measureText(s).width / 2 + 2, d = size * .55;
      for (const [dx,dy] of dirs) {
        const cx = p[0] + dx * (offset + w), cy = p[1] + dy * (offset + d);
        const box = [cx-w,cy-d,cx+w,cy+d];
        if (box[0] < 3 || box[2] > W-3 || box[1] < 2 || box[3] > ph-2) continue;
        if (taken.some(([l,t,r,b]) => box[2] > l && box[0] < r && box[3] > t && box[1] < b)) continue;
        taken.push(box);
        ink(s, [cx,cy],color,size,'center',a,italic,true);
        break;
      }
    }
    // Use a single light direction throughout. Tiny markers are rendered
    // once at high resolution so translating a whole row stays inexpensive.
    function tint(gradient, stops) {
      for(const [at,c] of stops) gradient.addColorStop(at,c);
      return gradient;
    }
    const gems=new Map();
    function bead(color) {
      if(gems.has(color)) return gems.get(color);
      const icon=document.createElement('canvas');
      icon.width=icon.height=80;
      const g=icon.getContext('2d');
      g.translate(40,40);
      const [light,mid,dark]=color===teal ? ['#70b9a8','#287e70','#123e3c'] :
        color===gold ? ['#ffe4a2','#cb9444','#7d521b'] : ['#f2a070','#bc5d33','#6e311e'];
      const fill=(cx,cy,r,c)=>{
        g.beginPath();g.arc(cx,cy,r,0,tau);g.fillStyle=c;g.fill();
      };
      fill(2,5,34,tint(g.createRadialGradient(2,5,13,2,5,34),
        [[0,'#0a293e52'],[.47,'#0a293e2a'],[1,'#0a293e00']]));
      fill(0,0,25,'#fffef7');
      fill(0,0,20,tint(g.createRadialGradient(-7,-10,1,-2,-2,24),
        [[0,light],[.33,mid],[.72,color],[1,dark]]));
      fill(-6,-8,8,tint(g.createRadialGradient(-6,-8,0,-6,-8,8),
        [[0,'#ffffffc0'],[.34,'#fffeff72'],[1,'#ffffff00']]));
      gems.set(color,icon);
      return icon;
    }
    function point(p, color, r, a = 1) {
      if(a<.001) return;
      opacity(a);
      ctx.drawImage(bead(color),p[0]-2*r,p[1]-2*r,4*r,4*r);
    }
    function mark(p, color, a = 1, r = 5) {
      if(a<.001) return;
      const [cx,cy]=p, outer=r+4;
      const rim=tint(ctx.createLinearGradient(cx-r,cy-r,cx+r,cy+r),
        [[0,'#ffffff'],[.56,'#faf8ee'],[1,color+'61']]);
      disk(p,outer,rim,a);
      disk(p,outer,color,.93*a,true,1.15);
      point(p,color,r,a);
    }
    // The static varnish has no geometric meaning. Keep it in a separate
    // transparent image; both actual radii and all points stay vector-exact.
    let lens;
    function glass(center,radius,alpha) {
      if(alpha<.001) return;
      const [cx,cy]=center;
      if(!lens) {
        lens=document.createElement('canvas');
        lens.width=lens.height=640;
        const g=lens.getContext('2d');
        g.setTransform(256,0,0,256,320,320);
        g.save();
        g.beginPath();g.rect(-1.25,-1.25,2.5,2.5);g.moveTo(1,0);
        g.arc(0,0,1,0,tau);
        g.clip('evenodd');
        g.fillStyle=tint(g.createRadialGradient(.026,.064,.88,.026,.064,1.16),
          [[0,'#062d3434'],[.32,'#062d3426'],[.55,'#062d3411'],[1,'#062d3400']]);
        g.fillRect(-1.25,-1.25,2.5,2.5);
        g.restore();
        g.beginPath();g.arc(0,0,1,0,tau);g.clip();
        const wash=(gradient,stops)=>{
          g.fillStyle=tint(gradient,stops);g.fillRect(-1,-1,2,2);
        };
        wash(g.createLinearGradient(-.6,-.8,.6,.8),[
          [0,'#82ccbb77'],[.18,'#b9e6dc6c'],[.43,'#eaf6ee48'],
          [.70,'#aedccc54'],[1,'#4e998d72']
        ]);
        wash(g.createRadialGradient(0,0,.61,0,0,1),[
          [0,'#348c8200'],[.60,'#348c8210'],[.87,'#21665c2a'],
          [.95,'#bcfff061'],[1,'#163d433c']
        ]);
        // Broad diffuse reflection, then the narrow polished lip.
        wash(g.createLinearGradient(-.47,-.88,.47,.88),[
          [0,'#ffffff15'],[.11,'#ffffff7c'],[.25,'#ffffff35'],
          [.31,'#ffffff54'],[.345,'#ffffff04'],[.8,'#ffffff00'],[1,'#fbffe765']
        ]);
        g.lineWidth=.017;
        g.strokeStyle=tint(g.createLinearGradient(-.56,-.83,.56,.83),[
          [0,'#fffffffc'],[.35,'#ffffff13'],[.63,'#ffffff05'],[1,'#ebffffd2']
        ]);
        g.beginPath();g.arc(0,0,.977,0,tau);g.stroke();
      }
      opacity(alpha);
      ctx.drawImage(lens,cx-1.25*radius,cy-1.25*radius,2.5*radius,2.5*radius);
    }
    function cart(X,Y) { return [origin[0] + X*unit, origin[1] - Y*unit]; }
    const at = (i,j) => cart(...pair(i,j));

    function axes(alpha) {
      const [cx, cy] = origin;
      const right = [W-9, cy], top = [cx, 8];
      if (cy >= 6 && cy < ph-5) {
        arrow([8,cy], right, muted, alpha, 1, 7);
        textAt('Re',right,muted,[[-1,-1],[-1,1]],{ a:alpha+.2, size:font*.8, italic:false, offset:5 });
      }
      if (cx > 5 && cx < W-5) {
        arrow([cx,ph-6],top,muted,alpha,1,7);
        textAt('Im',top,muted,[[1,1],[-1,1]], { a:alpha+.2, size:font*.8, italic:false,offset:5 });
      }
    }
    let previousValue='', renderWidth=0, lastMeasure='';
    function readout(s, hint, color, alt) {
      const baseline = (ph + H) / 2 + 3;
      const side = 10, hSize = font * .80;
      ctx.font = hSize + 'px ' + han;
      const hintW = ctx.measureText(hint).width;
      ctx.font = font + 'px ' + serif;
      const size = Math.min(font,(W - 2*side - hintW - 14) / ctx.measureText(s).width * font);
      const y0=ph+3;
      line([[side,y0],[W-side,y0]],gold,1,.48);
      line([[side,y0],[side+3.3,y0+3.3],[side+6.6,y0],[side+3.3,y0-3.3]],gold,0,1,[],true);
      if (window.katex) {
        if (previousValue!==s || renderWidth!==W) {
          const tex=s.replace(/−/g,'-').replace(/²/g,'^2').replace(/ω/g,'\\omega ')
            .replace(/ℤ/g,'\\mathbb Z ').replace(/√\(-3\)/g,'\\sqrt{-3}').replace(/⊔/g,'\\sqcup ')
            .replace(/∉/g,'\\notin ').replace(/∈/g,'\\in ').replace(/≤/g,'\\le ')
            .replace(/\s{4,}/g,'\\qquad ');
          value.innerHTML=window.katex.renderToString(tex,{throwOnError:false,output:'html'});
          value.style.color=color;
          previousValue=s;
          // All decimal figures in KaTeX_Main have equal width. During a
          // drag, reuse the fitted size until the shape of the readout changes.
          const measure=s.replace(/[0-9]/g,'0');
          if(renderWidth!==W||measure!==lastMeasure) {
            value.style.fontSize=(font/1.16*canvas.clientWidth/W)+'px';
            const textW=value.firstElementChild.getBoundingClientRect().width;
            const room=value.getBoundingClientRect().width;
            if (textW>room && room>0) value.style.fontSize=(font/1.16*canvas.clientWidth/W*room/textW)+'px';
            lastMeasure=measure;
            renderWidth=W;
          }
        }
      } else ink(s,[side,baseline],color,size,'left');
      ink(hint,[W-side,baseline],muted,hSize,'right');
      const description = help + (alt || s);
      if (canvas.getAttribute('aria-label') !== description) canvas.setAttribute('aria-label', description);
    }

    // Only straight segments parallel to 1, ω or ω−1 are drawn.
    function softenGrid() {
      ctx.save();
      ctx.globalCompositeOperation='destination-in';opacity(1);
      for(const [x,y,fade] of [[W,0,.085],[0,ph,.09]]) {
        const wash=ctx.createLinearGradient(0,0,x,y);
        wash.addColorStop(0,'rgba(0,0,0,0)');
        wash.addColorStop(fade,'black');
        wash.addColorStop(1-fade,'black');
        wash.addColorStop(1,'rgba(0,0,0,0)');
        ctx.fillStyle=wash;ctx.fillRect(0,0,W,ph);
      }
      ctx.restore();
    }
    function triangularGrid(alpha) {
      if (alpha < .005) return;
      const n = Math.ceil(Math.max(W,ph) / unit) + 3;
      for (let k = -n; k <= n; ++k) {
        const X = k + Math.round((W/2-origin[0])/unit);
        const Y = k + Math.round((origin[1]-ph/2)/(unit*h));
        line([[6,at(0,Y)[1]],[W-6,at(0,Y)[1]]],teal,1,.22*alpha);
        for (const dir of [-1,1]) {
          const offset = X - dir * Math.round((origin[1]-ph/2)/(2*unit*h));
          const b = (origin[1]-ph)/unit, t = origin[1]/unit;
          line([cart(offset+dir*b/(2*h),b),cart(offset+dir*t/(2*h),t)],teal,1,.21*alpha);
        }
      }
    }

    function tile(corners, fill, edge, alpha, dash = []) {
      if (alpha < .001) return;
      const wash=ctx.createLinearGradient(...corners[0],...corners[2]);
      wash.addColorStop(0,fill+'a0');wash.addColorStop(1,fill+'27');
      line(corners,wash,1,.26*alpha,[],true);
      line([...corners,corners[0]],edge,1.55,alpha,dash);
    }

    function lattice(intro) {
      const u = ease(progress), v = clamp(progress-1);
      const reveal = ramp(v,.37,.99);
      origin = [W/2,ph/2+3];
      unit = Math.min((W-38)/4.84, (ph-56)/(4*h));
      const O = at(0,0), one = at(1,0), s = at(-1,2), om = at(0,1);
      const b = at(0,2), c = at(1,1);
      const count = Math.ceil(W/(2*unit)) + 1;
      for (let i = -count; i <= count; i++) {
        const cx = cart(i,0)[0];
        line([[cx,s[1]-unit*.22],[cx,at(1,-2)[1]+unit*.22]],teal,1,.21*(1-reveal));
      }
      for (const j of [-2,2]) {
        const py = at(0,j)[1];
        line([[6,py],[W-6,py]],teal,1,.21*(1-reveal));
      }
      triangularGrid(reveal);
      softenGrid();
      tile([O,one,b,s],teal,teal,(.72+.16*u)*(1-reveal),[4,4]);
      const diag = ramp(progress,0,.42)*(1-reveal);
      if (diag > 0) {
        const t = ramp(progress,0,.62);
        for (const p of [O,one,b,s]) line([p,mix(p,om,t)],gold,1.35,.85*diag,[5,4]);
      }
      // The unit rectangle of the old grid shears into the half-area rhombus.
      const cell = ramp(v,.13,.91);
      if (cell > 0) tile([O,one,mix(b,c,cell),mix(s,om,cell)],gold,clay,cell);
      const r = clamp(unit*.052,3.25,5.4);
      axes(.64);
      const t = ramp(intro,.02,.64);
      vector(O,mix(O,one,t),teal,1,2);
      vector(O,mix(O,s,ramp(intro,.23,.96)),teal,1-cell*.79,2);
      vector(O,mix(O,om,ramp(progress,.18,.89)),clay,u,2.1);

      for (let j = -2; j <= 2; j++) {
        for (let i = -count - 2; i <= count + 2; ++i) {
          const p = at(i,j);
          if (p[0] < 8 || p[0] > W-8 || p[1] < 7 || p[1] > ph-7) continue;
          const old = even(j);
          const anchor = i === 0 && j === 1;
          if (old) {
            const time = ease((intro - Math.min(.62, distance(p,O)/unit*.126))/.35);
            point(p,teal,r, .3 + .7*time);
          } else if (anchor) {
            const t = ramp(progress,.62,.93);
            mark(p,clay,t,r*1.15);
            if (t <= .75) continue;
          } else {
            // Each new point has a parent directly one ω step below it.
            const src = at(i,j-1);
            // Start near the exemplar, then continue into the second row.
            const delay=.028+Math.min(.138,Math.abs(i)*.044)+(j<0?.125:0);
            const phase=ramp(v,delay,delay+.70);
            const q = mix(src,p,phase);
            const a = Math.sin(phase*Math.PI);
            if(a>0) disk(src,r+2,clay,.46*a,true,.95);
            line([src,q],clay,1.45,.63*a);
            point(q,clay,r,clamp(phase*3));
            if (phase < .95) continue;
          }
          pts.push({i,j,p});
          reserve(p, r + 1.5);
        }
      }
      const pick = hover || selected;
      const picked = pick && pts.find(n => pick.i === n.i && pick.j === n.j);
      if (picked) {
        const {p,i,j} = picked;
        const color = even(j) ? teal : clay;
        if (i || j) {
          if (p[0]!==O[0] && p[1]!==O[1]) {
            const foot=[p[0],O[1]], side=[O[0],p[1]];
            line([foot,p,side],gold,1.25,.94,[3,4]);
            for(const q of [side,foot]) disk(q,2.8,gold);
          }
          line([O,p],color,1.6,.85,[4,3]);
          mark(p,color,1,r+1);
        } else mark(O,color,1,r+1);
      }
      textAt('0',O,navy,[[-1,1],[-1,-1],[1,1]],{italic:false,offset:7});
      textAt('1',one,teal,[[1,1],[-1,1],[1,-1]],{italic:false,offset:7});
      textAt('s',s,teal,[[-1,0],[-1,-1],[1,0]],{offset:7,size:font*1.12});
      textAt('ω',om,clay,[[1,-1],[0,-1],[-1,-1],[1,0]],{a:ramp(progress,.68,.995),offset:9,size:font*1.16});
      if (reveal > .03) textAt('1 + ω',c,clay,[[1,-1],[1,0],[0,-1]],{a:ramp(v,.72,.965),offset:7,size:font*.9});

      if (picked) {
        const {i,j} = picked;
        const coords = form(i,j);
        const a = Math.floor(j/2);
        const inR = form(i+a,a,'s');
        const suffix = even(j) ? ' ∈ R' : step === 1 ? ' ∉ R' : ' ∈ ω + R';
        const text = even(j) ? inR + (j && step > 0 ? ' = ' + coords : '') :
          (i || j !== 1 ? coords + ' = ω + (' + inR + ')' : 'ω = (1 + s)/2');
        return [text + suffix,'点选格点',even(j) ? teal : clay];
      }
      if (progress < .74) return ['R = ℤ + ℤs      s = √(−3)', '点选格点',teal];
      if (progress < 1.82) return ['ω = (1 + s)/2  ∉  R','点选格点',clay];
      return ['ℤ[ω] = R ⊔ (ω + R)','点选格点',navy];
    }

    function division(intro) {
      const choose = ease(progress), bound = ease(progress - 1);
      unit = Math.min((W-60)/4.12,(ph-46)/2.87);
      origin = [W/2 - camera[0]*unit, ph/2 + camera[1]*unit];
      const O = at(0,0), a = at(1,0), b = at(0,1);
      const m = Math.round(x), n = Math.round(y);
      const u = rounded(x - m), v = rounded(y - n);
      const q = at(m,n), z = at(x,y);
      const d = u*u + u*v + v*v;
      const corners = [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([i,j]) => at(m+i,n+j));
      triangularGrid(.84);
      softenGrid();
      const unitSweep = ramp(progress,1.01,1.755);
      if (bound > 0) {
        const sweep=unitSweep*tau-Math.PI/2;
        const pen=[q[0]+unit*Math.cos(sweep),q[1]+unit*Math.sin(sweep)];
        const tracing=Math.sin(Math.PI*unitSweep);
        glass(q,unit,ramp(progress,1.06,1.85));
        line([q,pen],teal,1.2,.66*tracing);
        const edge=tint(ctx.createLinearGradient(q[0]-.6*unit,q[1]-.8*unit,q[0]+.6*unit,q[1]+.8*unit),
          [[0,'#38847c'],[.5,teal],[1,'#123f43']]);
        disk(q,unit,edge,1,true,1.65,unitSweep);
        point(pen,teal,3.9,tracing);
        // Choose a whole number of dash periods on the inner circumference.
        const arc=ramp(progress,1.29,1.98);
        const period=tau*h*unit/Math.max(12,Math.round(tau*h*unit/8.7));
        const dashes=[period*.49,period*.51];
        disk(q,h*unit,paper,.84*bound,true,2.8,arc,dashes);
        disk(q,h*unit,'#996c2d',.98*bound,true,1.38,arc,dashes);
      }
      if (choose) {
        const t = ramp(progress,.54,.98);
        tile(corners.map(p => mix(q,p,.72+.28*t)),gold,clay,t);
        if (choose > .5) for (const p of corners) reserve(p,5);
        for (const i of [0,2]) {
          line([q,corners[i]],gold,1.25,.8*bound,[4,3]);
          point(corners[i],gold,3.9,bound);
        }
      }
      axes(.60);
      // Carry the two oblique coordinates to the rounded pair before
      // drawing the error vector and its cell. The original point stays put.
      const roundX=ramp(progress,.013,.622),roundY=ramp(progress,.113,.725);
      const projection = (1-ramp(progress,.67,1))*ramp(intro,.23,.94);
      const footX = at(x-u*roundX,0), footY = at(0,y-v*roundY);
      const crossing=at(x-u*roundX,y-v*roundY);
      if(projection>.002) {
        line([O,footX,crossing,footY,O],clay,1.4,.72*projection,[4,4]);
        if (progress>0) {
          line([z,crossing],clay,1.5,projection);
          point(crossing,teal,4.8,projection);
        }
      }
      const basis = 1-choose;
      vector(O,mix(O,a,ramp(intro,.03,.65)),teal,basis);
      vector(O,mix(O,b,ramp(intro,.18,.87)),teal,basis);

      const left = -origin[0]/unit;
      const ymin = (origin[1]-ph)/unit/h;
      for (let j = Math.ceil(ymin); j <= origin[1]/unit/h; ++j) {
        for (let i = Math.ceil(left-j/2); i <= left + W/unit - j/2; ++i) {
          const p = at(i,j);
          if (p[0] < 5 || p[0] > W-5 || p[1] < 5 || p[1] > ph-5) continue;
          const near = distance(p,q)/unit;
          const weight=1-ease((near-1)/2);
          const alpha = (.38+.45*weight)*(.25+.75*ease((intro-.075*Math.min(near,4))/.63));
          const edge=ease(Math.min(p[0],W-p[0],p[1],ph-p[1])/23);
          point(p,teal,font*.218,alpha*edge);
          reserve(p,4);
        }
      }
      if (projection > .002) {
        for (const p of [footX,footY]) {
          point(p,clay,3.6,projection);
          reserve(p,4);
        }
      }
      const error=ramp(progress,.62,.996);
      if (error > 0) {
        const [uEnd,vEnd] = [at(m+u,n),at(m,n+v)];
        const p = z;
        line([q,uEnd,p,vEnd,q],navy,1.12,error*(.57-.20*bound),[3,3]);
        vector(q,mix(q,z,error),clay,error,2);
        mark(q,teal,ramp(progress,.615,.826),font*.29);
      }
      mark(z,clay,1,font*.32);
      disk(z,font*.32 + (drag ? 12 : 9),clay,drag ? .34 : .25,true,1.15);
      reserve(z,font*.35+7);
      if (error > .05) reserve(q,font*.36+3);
      // Place captions on the side opposite the residual vector.
      const right = z[0] >= q[0] ? 1 : -1;
      const up = z[1] <= q[1] ? -1 : 1;
      textAt(d < 1e-8 && error > .25 ? 'z = q' : 'z',z,clay,
        [[right,up],[right,0],[0,up],[-right,up],[right,-up],[-right,-up],[0,-up],[-right,0]],
        {size:font*1.1, offset:font*.35+8});
      if (d > 1e-8) textAt('q',q,teal,
        [[-right,-up],[-right,0],[0,-up],[right,-up],[-right,up],[right,up]],
        {size:font*1.08,offset:font*.36+(d*unit*unit < 100 ? 9 : 5),a:error});
      if (choose < .99) {
        textAt('1',a,teal,[[0,1],[1,1],[-1,1]], {a:1-choose,italic:false});
        textAt('ω',b,teal,[[0,-1],[-1,-1],[1,-1]],{a:1-choose});
      }
      textAt('0',O,navy,[[-1,1],[1,1],[-1,-1],[1,-1]],{offset:5,italic:false,a:m===0&&n===0 ? 1-choose : 1});
      if(projection>.01) {
        if(distance(footX,O)>26 && distance(footX,a)>24)
          textAt('x',footX,clay,[[0,1],[1,1],[-1,1]],{a:projection*(1-roundX),offset:8});
        if(distance(footY,O)>24 && distance(footY,b)>24)
          textAt('yω',footY,clay,[[-1,0],[-1,-1],[-1,1]],{a:projection*(1-roundY),offset:8});
      }
      if (bound > .01) {
        textAt('半径 1',[q[0],q[1]-unit],teal,
          [[0,-1],[1,-1],[-1,-1],[0,1]],{a:ramp(progress,1.44,1.76),size:font*.87,offset:5,italic:false});
        if(Math.abs(u+v)>.10) radiusSide=u+v>0?-1:1;
        const sign=radiusSide;
        const corner = corners[sign === 1 ? 2 : 0];
        const lead = mix(q,corner,1.33);
        line([corner,lead],gold,1.15,ramp(progress,1.52,1.90));
        textAt('√3/2',lead,clay,[[sign,0],[0,-sign],[sign,-sign],[sign,sign],[-sign,-sign]],
          {a:ramp(progress,1.66,2),size:font*.88,offset:4,italic:false});
      }
      const xy = 'x = ' + signed(x) + '      y = ' + signed(y);
      const qText = 'q = ' + form(m,n);
      const uv = 'u = ' + signed(u) + '     v = ' + signed(v);
      const result = '|z − q|² = ' + d.toFixed(4) + (d === .75 ? '  =  ' : '  ≤  ') + '3/4  <  1';
      if (progress < .72) return [xy,'拖动 z',navy];
      if (progress < 1.79) return [qText + '       ' + uv,'拖动 z',navy,xy+'，'+qText+'，'+uv];
      return [(W >= 490 ? qText + '     ' : '') + result,'拖动 z',teal,xy+'，'+qText+'，'+result];
    }

    function frame(time) {
      raf = 0;
      if (disposed || !visible) return;
      if (!W || !H) return;
      // A change back from reduced motion must not rewind a finished sweep.
      if (motion.matches) start=born=panTime=-Infinity;
      const t = motion.matches ? 1 : clamp((time-start)/duration());
      progress = from + (step-from) * t;
      const intro = motion.matches ? 1 : clamp((time-born)/pace[0]);
      const pan = motion.matches ? 1 : ease((time-panTime)/360);
      camera = mix(panFrom,panTo,pan);
      ctx.clearRect(0,0,W,H);
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.rect(1,0,W-2,ph);
      ctx.clip();
      pts = [];
      taken = [];
      const info = norm ? division(intro) : lattice(intro);
      ctx.restore();
      readout(...info);
      if (intro < 1 || t < 1 || pan < 1) requestPaint();
    }
    function requestPaint() {
      if (!disposed && visible && !raf) raf = requestAnimationFrame(frame);
    }
    function sizeCanvas() {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (width < 2 || height < 2) return;
      const density = clamp(window.devicePixelRatio || 1,2,3);
      // Some slides start out collapsed. Never derive the lattice spacing
      // from a plot smaller than its labels during that transition.
      const scale = Math.min(width/400,height/220,clamp(Math.min(width/560,height/360),.65,1.6));
      W = width / scale;
      H = height / scale;
      font = clamp(Math.min(W/26,H/16.5),15,19.5);
      ph = H - font * 2.16 - 8;
      renderWidth=0;
      value.style.top=((ph+4)*100/H)+'%';
      value.style.bottom='0';
      const cw = Math.round(width*density), ch = Math.round(height*density);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      ctx.setTransform(cw/W,0,0,ch/H,0,0);
      if (norm && !drag) {
        unit = Math.min((W-60)/4.12,(ph-46)/2.87);
        follow();
      }
      requestPaint();
    }
    function eventPos(e) {
      const r = canvas.getBoundingClientRect();
      return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];
    }
    function pickPoint(p) {
      return pts.filter(o => distance(p,o.p) < Math.min(22,unit*.42))
        .sort((a,b) => distance(p,a.p)-distance(p,b.p))[0] || null;
    }
    function moveTo(i,j) {
      x = rounded(i);
      y = rounded(j);
      requestPaint();
    }
    function follow() {
      if (!unit) return;
      const q = pair(Math.round(x),Math.round(y));
      const z = pair(x,y);
      // Preserve the original camera until a unit circle would be clipped.
      const padX = Math.max(.025, W/(2*unit) - 1.28);
      const padY = Math.max(.025, ph/(2*unit) - 1.32);
      const next = step > 0 ? [clamp(camera[0],q[0]-padX,q[0]+padX),clamp(camera[1],q[1]-padY,q[1]+padY)] :
        [clamp(camera[0], z[0]-padX-.62, z[0]+padX+.62),clamp(camera[1],z[1]-padY-.35,z[1]+padY+.35)];
      panFrom = camera;
      panTo = next;
      panTime = performance.now();
      requestPaint();
    }
    function reposition(e) {
      const p = eventPos(e);
      const v = (origin[1] - clamp(p[1]+drag.dy,20,ph-20)) / (unit*h);
      moveTo((clamp(p[0]+drag.dx,20,W-20)-origin[0])/unit - v/2, v);
    }
    listen(canvas,'pointerdown',e => {
      if (e.button !== 0 || !origin || drag) return;
      const p = eventPos(e);
      if (p[1] > ph) return;
      if (!norm) {
        const hit = pickPoint(p);
        if (!hit) { selected = hover = null; requestPaint(); return; }
        selected = hit;
        requestPaint();
      } else {
        panFrom = panTo = camera;
        const z = at(x,y);
        const hit = distance(z,p) < 27;
        drag = { id:e.pointerId, dx:hit ? z[0]-p[0] : 0, dy:hit ? z[1]-p[1] : 0 };
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = 'grabbing';
        reposition(e);
      }
      canvas.focus({preventScroll:true});
      e.stopPropagation();
    });
    listen(canvas,'pointermove',e => {
      if (norm) {
        if (drag && drag.id === e.pointerId) reposition(e);
      } else if (e.pointerType !== 'touch' && origin) {
        const next = pickPoint(eventPos(e));
        if (next?.i !== hover?.i || next?.j !== hover?.j) {
          hover = next;
          canvas.style.cursor = hover ? 'pointer' : 'default';
          requestPaint();
        }
      }
    });
    listen(canvas,'pointerleave',() => {
      if (hover) { hover = null; requestPaint(); }
    });
    function stopDragging(e) {
      if (!drag || drag.id !== e.pointerId) return;
      drag = null;
      canvas.style.cursor = 'grab';
      // Make both equality cases easy to demonstrate: z = q, and
      // |z − q|² = 3/4 at the two farthest tips of the rounding cell.
      const a = Math.round(2*x)/2, b = Math.round(2*y)/2;
      if (e.type === 'pointerup' && distance(at(x,y),at(a,b)) < 4) moveTo(a,b);
      follow();
    }
    for (const name of ['lostpointercapture','pointercancel','pointerup']) listen(canvas,name,stopDragging);
    for (const name of ['click','touchstart','touchend']) listen(canvas,name,e => e.stopPropagation(),{passive:true});
    listen(canvas,'keydown',e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const dx = Number(e.key==='ArrowRight') - Number(e.key==='ArrowLeft');
      const dy = Number(e.key==='ArrowUp') - Number(e.key==='ArrowDown');
      if (e.key.toLowerCase()==='r') {
        selected = hover = null;
        panFrom = camera; panTo = [.65,.13]; panTime = performance.now();
        moveTo(1.32,.34);
      } else if (!dx && !dy) return;
      else if (norm) {
        const dist = e.shiftKey ? .25 : .05;
        moveTo(x+dx*dist, y+dy*dist);
        follow();
      } else {
        hover = null;
        const here = selected || {i:0,j:0};
        const row = here.j + (step === 2 ? dy : 2*dy);
        const col = here.i + dx - Math.floor((row-here.j)/2);
        selected = pts.find(p => p.i === col && p.j === row) || selected;
        requestPaint();
      }
      e.stopPropagation();
      e.preventDefault();
    });
    listen(motion,'change',requestPaint);
    listen(window,'resize',sizeCanvas);
    const resize = new ResizeObserver(sizeCanvas);
    resize.observe(canvas);
    const watcher = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) { sizeCanvas(); requestPaint(); }
    });
    watcher.observe(canvas);
    sizeCanvas();
    document.fonts?.ready.then(()=>{ if(!disposed){renderWidth=0;requestPaint();} });
    return {
      update(next) {
        next = clamp(Number(next)||0,0,2);
        if (disposed || next === step) return;
        from = progress;
        step = next;
        selected = hover = null;
        start = performance.now();
        if (norm) follow();
        requestPaint();
      },
      destroy() {
        disposed = true;
        stop.abort();
        resize.disconnect();
        watcher.disconnect();
        cancelAnimationFrame(raf);
        stage.remove();
      }
    };
  };
})();

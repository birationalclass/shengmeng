/* Skyway overture. Eight-bar phrases, stereo sample orchestra, no external audio. */
(() => {
  'use strict';

  // Eighth notes, lower case at middle C. b = B flat, x = C sharp.
  // '-' carries a note forward and '.' leaves space for the accompaniment.
  const pitch = {c:60,x:61,d:62,e:64,f:65,g:67,a:69,b:70,s:71};
  for (const n of Object.keys(pitch)) pitch[n.toUpperCase()] = pitch[n] + 12;

  // Bass, then four upper voices. Keep inversions close across chord changes.
  const chords = {
    d:[38,57,62,65,69], B:[34,58,62,65,70], F:[41,57,60,65,69],
    C:[36,55,60,64,67], g:[43,58,62,67,70], A:[33,57,61,64,67],
    a:[33,57,60,64,69], e:[40,55,58,62,67], S:[36,58,60,65,67],
    D:[45,57,62,65,69], G:[43,59,62,67,71], E:[40,55,60,64,67]
  };
  const phrases = {
    lift: ['dBFCgdBA',
      'd-fa--gf f--d.fg- a-c-f-ga g-e-c--f g-bD--Cb a-f-d--a b-ag-fd- e--x-ea-'],
    sails: ['daBCFegA',
      'D--a-fga C--g-e-- f-gab-D- C--g..ga F--E-DCa b--g-ed- d-g-b-a- X---.abX'],
    dawn: ['FECdBgSF',
      'a---C-ag g--e-c-- e-gCD-E- D-a-f--a b--D-F-D b---.aga g-f-c-fg a----.ga'],
    wind: ['BFgCadBA',
      'b-fD---C a-gf-.ca b-a-g-dg e--c-e-g a-C-E--C D---a-f- g-b-a-fd e-.ea-X-'],
    forge: ['dDgAdBGA',
      'd-.da-da f-.fa-Ca b-gd-.gb a-ex-a-- d-ad-aD- b-fb-fD- s-gs-gD- X---a-g-'],
    arches: ['gCdBgDeA',
      'g--d-gab C-.e-g-- a-fa-f-D b---fd-- g-bD-F-- E-DC-a-f g-ed-b-g a---.efg'],
    clouds: ['BagdBCEF',
      'f---.d-f e--c--e- d--gb--- a-.fd--- f--a-b-D C---g--e g-e-c-eg f----.c-'],
    return: ['dBFCgDAd',
      'a-.f-dfa b--a-gfd c-f-a-DC g-e-.ceg D--b-g-D F-ED-a-f g-e-a-X- D----.fa']
  };
  for (const song of Object.values(phrases)) song[1] = song[1].split(' ');

  // Each phrase changes orchestration as well as register, pulse or harmony.
  // Rows are [phrase, soloist, march intensity, accompaniment pattern, dynamics].
  const scores = {
    menu: {bpm:84, key:0, form:[
      ['lift','pluck',0,0,.89], ['clouds','bow',0,1,.81],
      ['dawn','pluck',1,2,.87], ['wind','horn',1,0,.81],
      ['clouds','pluck',0,1,.78], ['return','bow',0,2,.84]
    ]},
    run: {bpm:120, key:0, form:[
      ['lift','horn',2,1,.95], ['sails','bow',3,2,1],
      ['lift','pluck',2,3,.95], ['wind','horn',3,1,1],
      ['dawn','bow',2,0,.94], ['clouds','pluck',1,2,.87],
      ['arches','horn',2,3,1], ['forge','bow',3,1,1.02],
      ['wind','pluck',1,0,.9], ['sails','horn',2,3,.98],
      ['dawn','pluck',2,1,.94], ['arches','bow',3,2,1],
      ['clouds','horn',1,0,.9], ['forge','pluck',3,2,1.01],
      ['lift','bow',3,3,1.04], ['return','horn',3,1,1]
    ]},
    boss: {bpm:144, key:-5, form:[
      ['forge','horn',4,3,1.03], ['arches','bow',4,1,1.03],
      ['lift','horn',3,2,.99], ['sails','bow',4,3,1.05],
      ['wind','horn',3,0,.97], ['forge','bow',4,2,1.04],
      ['sails','horn',4,1,1.04], ['return','bow',4,3,1.06]
    ]}
  };

  // Print one short sample per instrument. The crossfade closes the loop on
  // sustaining voices even when pitch shifting brings the loop point forward.
  function orchestra(ctx) {
    const bank = {}, hz = 24000, tau = 2 * Math.PI;
    const {sin, exp} = Math;
    let seed = 617;
    function build(name, root, seconds, voice, sustain = false) {
      const buf = ctx.createBuffer(1, Math.ceil(seconds * hz), hz);
      const data = buf.getChannelData(0), omega = tau * 440 * 2 ** ((root - 69) / 12);
      let low = 0, mid = 0;
      for (let i = 0; i < data.length; i++) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const n = seed / 2147483648 - 1, t = i / hz;
        low += .075 * (n - low);
        mid += .49 * (n - mid);
        data[i] = voice(t, t * omega, mid - low, n - mid) *
          Math.min(1, t * 800, sustain ? 1 : (seconds - t) * 32);
      }
      if (sustain) {
        const overlap = 1440;
        for (let i = 0; i < overlap; i++) {
          const j = data.length - overlap + i, k = i / overlap;
          data[j] += (data[hz / 2 - overlap + i] - data[j]) * k;
        }
      }
      bank[name] = {buf, root, sustain};
    }
    build('pluck', 65, 1.32, (t,p,n) => {
      const u = p + .13 * (1 - exp(-65*t));
      return exp(-4.5*t) * (.53*sin(u) + .12*sin(.994*u) + .27*sin(2.004*u) + .12*sin(3.012*u) +
        exp(-14*t) * (.15*sin(4.01*u) + .12*sin(6.04*u) + .085*sin(7.04*u))) + .23*n*exp(-90*t);
    });
    build('bass', 38, 1.26, (t,p,n) => {
      const u = p - .14*exp(-50*t);
      return Math.min(1, t*90) * exp(-1.7*t) * (.7*sin(u) + .36*sin(2*u) +
        .1*sin(3*u) + exp(-9*t)*(.12*sin(4*u)+.045*n));
    });
    build('horn', 65, 1.52, (t,p,n) => {
      const v = Math.min(1,t*25), u = p + .57*exp(-46*t) + .14*sin(31*t)*Math.min(1,t*3);
      const bloom = (.68 + .32*exp(-5*t))*v;
      return v * (.77 + .23*exp(-3*t)) * (.59*sin(u) + bloom*(.38*sin(2*u)
        + .26*sin(3*u) + .137*sin(4*u) + .073*sin(5*u) + .041*sin(6*u)) + .023*n);
    }, true);
    build('bow', 64, 1.66, (t,p,n) => {
      const u = p + .135*sin(32*t), v = .995*p + .11*sin(29*t), w = 1.004*p + .12*sin(36*t);
      return Math.min(1,t*15) * (.31*sin(u) + .18*sin(v) + .15*sin(w) +
        .185*sin(2*u) + .15*sin(2*w) + .155*sin(3*v) + .099*sin(4*u) + .081*sin(5*w)
        + .062*sin(6*v) + .041*sin(7*u) + .036*n);
    }, true);
    build('bell', 81, 2.1, (t,p) => .69*exp(-2.45*t)*sin(p) + .18*exp(-4*t)*sin(2.01*p)
      + .15*exp(-7*t)*sin(2.73*p) + .11*exp(-16*t)*sin(5.37*p));
    build('drum', 60, .53, (t,p,n) => exp(-8.5*t)*(.91*sin(tau*54*t + 6.1*(1-exp(-41*t))) +
      .18*sin(tau*109*t + 3*(1-exp(-36*t)))) + .38*n*exp(-100*t));
    build('side', 60, .29, (t,p,n,h) => (.9*n + .34*h)*exp(-17*t) +
      (.44*sin(tau*172*t) + .14*sin(tau*252*t))*exp(-27*t));
    build('cog', 60, .13, (t,p,n,h) => (.81*h + .45*n)*exp(-55*t)
      + exp(-47*t)*(.29*sin(tau*1443*t) + .21*sin(tau*2721*t) + .12*sin(tau*4209*t)));
    build('vent', 60, 1.34, (t,p,n,h) => Math.min(1,t*31)*exp(-3.8*t)*(.73*n + .49*h));
    return bank;
  }

  // The room is shared across voices. The two short reflections go to opposite
  // sides, and the longer one answers the melody a dotted eighth later.
  function stage(ctx, output, beat) {
    const mix = ctx.createGain(), room = ctx.createGain();
    mix.connect(output);
    function lane(pan, target) {
      const node = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
      if (node.pan) node.pan.value = pan;
      node.connect(target);
      return node;
    }
    room.connect(mix);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 3200;
    room.connect(filter);
    for (const [time, level, pan] of [[.054,.185,-.61],[.098,.137,.64],[beat*.75,.148,.19]]) {
      const delay = ctx.createDelay(1), gain = ctx.createGain();
      delay.delayTime.value = time;
      gain.gain.value = level;
      filter.connect(delay).connect(gain).connect(lane(pan, mix));
    }
    return {mix, dry:lane(0,mix), snare:lane(.18,mix), left:lane(-.38,room),
      right:lane(.41,room), lead:lane(-.06,room), clock:lane(-.25,mix)};
  }

  const figures = [
    [1,0,3,2,0,3,4,0], [1,3,2,3,1,3,4,2],
    [0,2,3,0,4,3,0,2], [1,0,2,3,0,2,3,4]
  ];

  window.createSkyScore = (ctx, output) => {
    const bank = orchestra(ctx);
    let playing = null;

    function playStep(scene, step, at) {
      const {song, bus, tick} = scene;
      const [title, solo, march, figure, energy] = song.form[step >> 6];
      const [harmony, tune] = phrases[title];
      const bar = (step >> 3) & 7, i = step & 7;
      const chordName = harmony[bar], chord = chords[chordName], line = tune[bar], shift = song.key;
      const accent = energy * [1,.96,.98,1.02,1.04,1,.98,.93][bar];
      const last = bar === 7, quiet = march < 2, full = march >= 3;
      function note(type, key, strength, duration, target, offset = 0) {
        const {buf, root, sustain} = bank[type];
        const src = ctx.createBufferSource(), amp = ctx.createGain();
        const start = at + offset, volume = strength * accent;
        src.buffer = buf;
        src.playbackRate.value = 2 ** ((key - root) / 12);
        if (sustain) {
          src.loop = true;
          src.loopStart = .5;
          src.loopEnd = buf.duration;
        }
        src.connect(amp).connect(target);
        amp.gain.value = volume;
        src.start(start);
        if (duration) {
          const gate = start + duration*tick;
          const release = sustain ? .127 : .07;
          amp.gain.setValueAtTime(volume,gate);
          amp.gain.linearRampToValueAtTime(0,gate+release);
          src.stop(gate + release + .004);
        }
      }

      // Keep the central theme clear of the spread, lightly delayed arpeggios.
      const melody = pitch[line[i]];
      if (melody) {
        let length = 1;
        while (line[i+length] === '-') length++;
        const key = melody + shift;
        const strength = solo === 'pluck' ? .197 : solo === 'horn' ? .167 : .178;
        note(solo,key,strength*(i%2 ? .87 : 1),length-.13,bus.lead);
        if ((!i && !(bar%2)) || (length >= 3 && i) || (last && i===6) || (!march && length>=2))
          note('bell',key+12,quiet ? .058 : .046,0,bus.right,.013);
        if (full && length >= 2 && !(i%2)) {
          const octave = march===4 && key<65 ? 12 : -12;
          note(solo === 'horn' ? 'bow' : 'horn',key+octave,.064,length-.23,bus.left,.021);
        }
      }
      if ((i===3 || i===7) && line[i]==='.' && (quiet || !last))
        note('bell',chord[i===3 ? 3 : 2]+shift+12,.038,0,bus.right,tick*.44);
      if (!i) {
        note('bow',chord[2]+shift,.051,7.86,bus.left,.005);
        note('bow',chord[3]+shift,.052,7.84,bus.right,.016);
        if (full || quiet) note('bow',chord[1]+shift,.043,7.8,bus.left,.029);
      }
      const voice = figures[figure][i];
      if (voice && !(quiet && !i)) {
        const key = chord[voice] + shift - (solo === 'pluck' && voice > 2 ? 12 : 0);
        note('pluck',key,(i%2 ? .069 : .092)*(quiet ? .82 : 1),1.85,i%3 ? bus.left : bus.right,.012);
      }
      if (!i || i===4 || (full && (i===3 || i===6)) || (last && i===7)) {
        const fifth = chordName==='E' ? 3 : chordName==='D' ? 5 : chordName==='e' ? 6 : 7;
        const pos = !i ? 0 : i===4 && bar%2 ? fifth : 12;
        note('bass',chord[0]+shift+pos,i%4 ? .11 : .211,full ? 1.73 : 3.7,bus.dry);
      }
      if (march === 4 && (i===1 || i===5)) {
        note('horn',chord[1]+shift,.085,.58,bus.left);
        note('horn',chord[3]+shift,.077,.58,bus.right,.007);
      }

      // Escapement, marching drum with grace strokes, and a steam release.
      if (march || i%4===2)
        note('cog',i%2 ? 62 : 57,(i%2 ? .076 : .046)*(quiet ? .68 : 1),0,bus.clock,.009);
      if (!march) return;
      if (full && (i===5 && bar%2 || i===1 && march===4))
        note('cog',65,.045,0,bus.clock,.5*tick);
      if (!i || (i===4 && march>1) || (i===3 && full && bar%2) || (i===7 && march===4))
        note('drum',!i ? 59 : 61,i%4 ? .128 : .213,0,bus.dry);
      if (i%4===2 || (i===7 && (last || (full && bar===3)))) {
        note('side',i===6 ? 60 : 61,quiet ? .059 : i%2 ? .105 : .156,0,bus.snare,.008);
        if (full && (i===6 || i===7))
          note('side',59,.067,0,bus.snare,i===7 ? tick*.5 : .038);
      }
      if ((!bar && !i) || (bar===4 && !i && full))
        note('vent',bar ? 64 : 58,quiet ? .044 : .106,0,bus.right);
    }

    function stop() {
      if (!playing) return;
      const {bus, begin} = playing, now = ctx.currentTime;
      const gain = bus.mix.gain;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(Math.max(0,Math.min(1,(now-begin)/.045)), now);
      gain.linearRampToValueAtTime(0, now+.24);
      playing = null;
    }
    function update() {
      if (!playing || ctx.state === 'closed') return;
      const now = ctx.currentTime, s = playing;
      if (s.next > now + .42) return;
      // A throttled tab can miss beats. Drop expired notes without a burst.
      if (s.next < now-.025) {
        const missed = Math.ceil((now+.01-s.next)/s.tick);
        s.next += missed*s.tick;
        s.step = (s.step + missed) % s.count;
      }
      while (s.next <= now+.42) {
        playStep(s,s.step,Math.max(s.next,now+.003));
        s.next += s.tick;
        s.step = (s.step+1) % s.count;
      }
    }
    function setScene(name) {
      if (playing?.name === name) return;
      stop();
      const song = scores[name];
      if (!song || ctx.state === 'closed') return;
      const tick = 30/song.bpm, bus = stage(ctx,output,2*tick);
      const begin = ctx.currentTime;
      bus.mix.gain.setValueAtTime(0,begin);
      bus.mix.gain.linearRampToValueAtTime(1,begin+.045);
      playing = {name,song,bus,tick,begin,next:begin+.032,step:0,count:64*song.form.length};
      update();
    }
    return {setScene, stop, update};
  };
})();

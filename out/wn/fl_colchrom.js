/* Flagship - Column chromatography for purification (Science, ages 17-18).
   Scenes: pack & load a wet silica column; polarity & elution order; solvent polarity tuning;
   collecting numbered fractions; TLC verification & pooling pure fractions; 5-question challenge.
   Every canvas tap target has a button twin and live aria-label. Data: colchrom_art.js. */
(() => {
  const { TONE, FONT, PACK_STEPS, MIXES, SOLVENTS, TUBES, SAY, DONE, QS } = COLCHROMKIT;
  VIS.reg('flagcolchrom', c => {
    let A, ctl, quiz, qn = -1, ticket = 0, hot = [];
    const S = {};
    const ink = k => TONE[k][A.col.dark ? 1 : 0];
    const G = () => A.ctx;
    const hit = (p, b) => p && p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;

    function slip(tag) {
      let m='';
      if (tag === 'dry_crack') m='If the column runs dry, air cracks the silica bed. Eluent channels through cracks and bands blur together.';
      else if (tag === 'polar_first') m='Polar silica (Si-OH) holds polar molecules tightly by hydrogen bonding and dipole forces, so the LESS polar compound elutes first.';
      else if (tag === 'too_polar') m='A very polar eluent competes with both compounds for silica sites, washing both bands down together (co-elution). Lower polarity slows and separates them.';
      else if (tag === 'one_flask') m='Collecting in one flask remixes everything you just separated. Small numbered tubes isolate pure bands from the mixed overlap.';
      else if (tag === 'pool_mix') m='Two spots on TLC mean that tube holds both compounds. Pooling it ruins the purity of your isolated product.';
      else if (tag === 'tlc_rf') m='TLC checks purity of each fraction, while a column isolates gram-scale samples. Higher Rf means less polar (elutes first).';
      else m='Check how polarity, silica adsorption, and TLC spots link together.';
      return m;
    }

    function done() {
      const s = A.step;
      if (s === 0) return S.packed >= PACK_STEPS.length;
      if (s === 1) return S.mixIdx >= MIXES.length;
      if (s === 2) return S.tested.size >= SOLVENTS.length;
      if (s === 3) return S.collected >= TUBES.length;
      if (s === 4) return S.pooled.has(2) && S.pooled.has(3) && S.pooled.size === 2;
      return false;
    }

    function say(t, miss) {
      S.msg = t;
      S.miss = !!miss;
      (miss ? A.sound.miss : A.sound.pop)();
      c.say(t);
      A.cv.setAttribute('aria-label', t);
      twins();
      A.redraw();
      S.check();
    }

    /* ---------- actions ---------- */
    function doPack(idx) {
      if (S.packed >= PACK_STEPS.length) return;
      if (idx === S.packed) {
        S.packed++;
        say(`Added ${PACK_STEPS[idx].label}. ${S.packed < PACK_STEPS.length ? 'What goes next?' : 'Column ready to run!'}`, false);
      } else if (idx < S.packed) {
        say(`${PACK_STEPS[idx].label} is already in place.`, true);
      } else {
        say(`Not yet! ${PACK_STEPS[S.packed].hint}`, true);
      }
    }

    function pickFirst(choice) {
      if (S.mixIdx >= MIXES.length) return;
      const mx = MIXES[S.mixIdx];
      if (choice === mx.first) {
        S.mixIdx++;
        say(`Right: ${mx.a.name} is less polar, so it sticks less to polar silica and elutes first!`, false);
      } else {
        say(`${mx.b.name} is more polar, so it adsorbs tightly to polar silica and moves slower. Try the less polar one.`, true);
      }
    }

    function trySolvent(i) {
      S.solv = i;
      S.tested.add(i);
      const sv = SOLVENTS[i];
      say(`${sv.label}: ${sv.verdict}`, !sv.good);
    }

    function collectNext() {
      if (S.collected >= TUBES.length) return;
      const tb = TUBES[S.collected];
      S.collected++;
      say(`Tube ${tb.n} collected: ${tb.label}.${tb.kind === 'mix' ? ' Mixed overlap isolated in its own tube!' : ''}`, false);
    }

    function togglePool(n) {
      const tb = TUBES[n - 1];
      if (tb.kind === 'A') {
        S.pooled.add(n);
        say(`Tube ${n} added to pure A flask (single spot at Rf 0.74).`, false);
      } else if (tb.kind === 'solv') {
        say(`Tube ${n} has no TLC spots: it is just pure solvent before any compound eluted.`, true);
      } else if (tb.kind === 'mix') {
        say(`Do not pool Tube ${n}! Two TLC spots mean it has both A and B.`, true);
      } else {
        say(`Tube ${n} has only the lower-Rf spot: that is polar by-product B, not A.`, true);
      }
    }

    /* ---------- drawing ---------- */
    function rr(g, x, y, w, h, r) {
      g.beginPath();
      g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h);
    }

    function drawCol(g, x, y, w, h, opts) {
      g.fillStyle = ink('glass');
      rr(g, x, y, w, h, 8);
      g.fill();
      g.strokeStyle = ink('line');
      g.lineWidth = 2;
      g.stroke();
      // silica bed
      if (opts.silica) {
        g.fillStyle = ink('silica');
        g.fillRect(x + 4, y + h * 0.24, w - 8, h * 0.64);
      }
      // eluent above silica
      if (opts.eluent) {
        g.fillStyle = ink('solvbg');
        g.fillRect(x + 4, y + 8, w - 8, h * 0.16);
      }
      // cotton + sand at bottom
      if (opts.plug) {
        g.fillStyle = ink('sand');
        g.fillRect(x + 4, y + h * 0.88, w - 8, h * 0.08);
      }
      // bands
      if (opts.bandA != null) {
        const by = y + h * (0.25 + opts.bandA * 0.56);
        g.fillStyle = ink('bandA');
        g.fillRect(x + 5, by, w - 10, 12);
      }
      if (opts.bandB != null) {
        const by = y + h * (0.25 + opts.bandB * 0.56);
        g.fillStyle = ink('bandB');
        g.fillRect(x + 5, by, w - 10, 12);
      }
      if (opts.crude) {
        g.fillStyle = ink('mix');
        g.fillRect(x + 5, y + h * 0.24, w - 10, 10);
      }
      // stopcock nozzle
      g.fillStyle = ink('line');
      g.fillRect(x + w / 2 - 4, y + h, 8, 16);
      g.fillStyle = ink('ink');
      g.fillRect(x + w / 2 - 12, y + h + 5, 24, 5);
    }

    function paint() {
      const g = G(), W = A.W, H = A.H, s = A.step;
      hot = [];
      g.fillStyle = ink('bg');
      g.fillRect(0, 0, W, H);

      const pad = 14;
      g.fillStyle = ink('ink');
      g.font = 'bold 15' + FONT;
      g.textAlign = 'left';
      g.textBaseline = 'top';

      if (s === 0) {
        g.fillText('Tap the next layer to pack the column:', pad, 10);
        drawCol(g, 24, 38, 76, H - 96, {
          plug: S.packed >= 1,
          silica: S.packed >= 2,
          crude: S.packed >= 3,
          eluent: S.packed >= 4,
        });
        const bx = 118, bw = W - bx - pad, bh = 40;
        PACK_STEPS.forEach((st, i) => {
          const by = 40 + i * (bh + 8);
          const isDone = i < S.packed;
          g.fillStyle = isDone ? ink('okbg') : ink('card');
          rr(g, bx, by, bw, bh, 8);
          g.fill();
          g.strokeStyle = isDone ? ink('ok') : ink('line');
          g.lineWidth = isDone ? 2 : 1.5;
          g.stroke();
          g.fillStyle = isDone ? ink('ok') : ink('ink');
          g.font = 'bold 13' + FONT;
          g.fillText((isDone ? '✓ ' : (i + 1) + '. ') + st.label, bx + 10, by + 12);
          if (!isDone) hot.push({ x: bx, y: by, w: bw, h: bh, fn: () => doPack(i) });
        });
      } else if (s === 1) {
        const mx = MIXES[Math.min(S.mixIdx, MIXES.length - 1)];
        g.fillText(`Mixture ${Math.min(S.mixIdx + 1, MIXES.length)}/${MIXES.length}: ${mx.name} — tap which elutes FIRST`, pad, 10);
        drawCol(g, 24, 38, 76, H - 96, {
          plug: true, silica: true, eluent: true,
          bandA: S.mixIdx > 0 ? 0.78 : 0.65,
          bandB: 0.22,
        });
        const bx = 118, bw = W - bx - pad;
        [mx.a, mx.b].forEach((cmp, i) => {
          const by = 52 + i * 74;
          g.fillStyle = i === 0 ? ink('bandAbg') : ink('bandBbg');
          rr(g, bx, by, bw, 60, 10);
          g.fill();
          g.strokeStyle = i === 0 ? ink('bandA') : ink('bandB');
          g.lineWidth = 2;
          g.stroke();
          g.fillStyle = ink('ink');
          g.font = 'bold 14' + FONT;
          g.fillText(cmp.name, bx + 12, by + 10);
          g.fillStyle = ink('mute');
          g.font = '12' + FONT;
          g.fillText(cmp.pol, bx + 12, by + 32);
          hot.push({ x: bx, y: by, w: bw, h: 60, fn: () => pickFirst(i) });
        });
      } else if (s === 2) {
        g.fillText('Tap each eluent to compare band separation:', pad, 10);
        const sv = SOLVENTS[S.solv];
        drawCol(g, 24, 38, 76, H - 96, {
          plug: true, silica: true, eluent: true,
          bandA: sv.posA, bandB: sv.posB,
        });
        const bx = 118, bw = W - bx - pad;
        SOLVENTS.forEach((v, i) => {
          const by = 42 + i * 56;
          const active = i === S.solv;
          g.fillStyle = active ? (v.good ? ink('okbg') : ink('solvbg')) : ink('card');
          rr(g, bx, by, bw, 48, 8);
          g.fill();
          g.strokeStyle = active ? (v.good ? ink('ok') : ink('solv')) : ink('line');
          g.lineWidth = active ? 2.5 : 1.5;
          g.stroke();
          g.fillStyle = ink('ink');
          g.font = 'bold 13' + FONT;
          g.fillText((S.tested.has(i) ? '✓ ' : '') + v.label, bx + 10, by + 8);
          g.fillStyle = ink('mute');
          g.font = '12' + FONT;
          g.fillText(v.sub, bx + 10, by + 26);
          hot.push({ x: bx, y: by, w: bw, h: 48, fn: () => trySolvent(i) });
        });
      } else if (s === 3) {
        g.fillText(`Tap the tap or next tube to collect (${S.collected}/6 collected):`, pad, 10);
        const prog = S.collected / 6;
        drawCol(g, 20, 38, 64, H - 104, {
          plug: true, silica: true, eluent: true,
          bandA: Math.min(0.95, 0.35 + prog * 0.7),
          bandB: Math.min(0.95, 0.05 + prog * 0.75),
        });
        const rx = 100, rw = (W - rx - pad - 20) / 6;
        TUBES.forEach((tb, i) => {
          const tx = rx + i * (rw + 4), ty = 64, th = H - 140;
          const filled = i < S.collected;
          g.fillStyle = ink('card');
          rr(g, tx, ty, rw, th, 8);
          g.fill();
          g.strokeStyle = i === S.collected ? ink('solv') : ink('line');
          g.lineWidth = i === S.collected ? 2.5 : 1.5;
          g.stroke();
          if (filled) {
            const col = tb.kind === 'A' ? ink('bandA') : tb.kind === 'B' ? ink('bandB') : tb.kind === 'mix' ? ink('mix') : ink('solvbg');
            g.fillStyle = col;
            rr(g, tx + 3, ty + th * 0.45, rw - 6, th * 0.52, 5);
            g.fill();
          }
          g.fillStyle = ink('ink');
          g.font = 'bold 12' + FONT;
          g.textAlign = 'center';
          g.fillText('T' + tb.n, tx + rw / 2, ty + 8);
          g.font = '10' + FONT;
          g.fillStyle = ink('mute');
          g.fillText(filled ? tb.label.split(' ')[0] : 'empty', tx + rw / 2, ty + 26);
          if (i === S.collected) hot.push({ x: tx, y: ty, w: rw, h: th, fn: collectNext });
        });
        g.textAlign = 'left';
        if (S.collected < TUBES.length) {
          hot.push({ x: 16, y: 38, w: 74, h: H - 80, fn: collectNext });
        }
      } else if (s === 4) {
        g.fillText('TLC plate — tap ONLY pure A tubes to pool into the flask:', pad, 10);
        const px = 18, py = 36, pw = W - 36, ph = H - 96;
        g.fillStyle = ink('card');
        rr(g, px, py, pw, ph, 8);
        g.fill();
        g.strokeStyle = ink('line');
        g.lineWidth = 1.5;
        g.stroke();
        const topY = py + 20, botY = py + ph - 28;
        g.strokeStyle = ink('mute');
        g.setLineDash([4, 4]);
        g.beginPath(); g.moveTo(px + 8, topY); g.lineTo(px + pw - 8, topY); g.stroke();
        g.setLineDash([]);
        g.beginPath(); g.moveTo(px + 8, botY); g.lineTo(px + pw - 8, botY); g.stroke();
        const cols = [
          { lbl: 'Ref A', spots: [0.74], n: 0 },
          { lbl: 'Ref B', spots: [0.28], n: 0 },
          ...TUBES.map(tb => ({ lbl: 'T' + tb.n, spots: tb.spots, n: tb.n })),
        ];
        const cw = (pw - 16) / cols.length;
        cols.forEach((col, i) => {
          const cx = px + 8 + i * cw + cw / 2;
          const pooled = col.n && S.pooled.has(col.n);
          if (pooled) {
            g.fillStyle = ink('okbg');
            g.fillRect(px + 8 + i * cw + 2, py + 4, cw - 4, ph - 8);
          }
          col.spots.forEach(rf => {
            const sy = botY - rf * (botY - topY);
            g.fillStyle = rf > 0.5 ? ink('bandA') : ink('bandB');
            g.beginPath(); g.arc(cx, sy, 6, 0, Math.PI * 2); g.fill();
          });
          g.fillStyle = pooled ? ink('ok') : ink('ink');
          g.font = 'bold 11' + FONT;
          g.textAlign = 'center';
          g.fillText((pooled ? '✓' : '') + col.lbl, cx, botY + 8);
          if (col.n) hot.push({ x: px + 8 + i * cw, y: py, w: cw, h: ph, fn: () => togglePool(col.n) });
        });
        g.textAlign = 'left';
      } else {
        g.fillText('Column chromatography challenge — pick the best answer below:', pad, 12);
        drawCol(g, W / 2 - 42, 42, 84, H - 104, { plug: true, silica: true, eluent: true, bandA: 0.76, bandB: 0.28 });
      }

      // footer message banner
      if (S.msg) {
        g.fillStyle = S.miss ? ink('badbg') : ink('okbg');
        rr(g, pad, H - 40, W - pad * 2, 30, 6);
        g.fill();
        g.fillStyle = S.miss ? ink('bad') : ink('ok');
        g.font = 'bold 12' + FONT;
        g.fillText(S.msg.slice(0, 74), pad + 10, H - 31);
      }
    }

    function down(p) {
      for (const h of hot) if (hit(p, h)) { h.fn(); return; }
    }

    function twins() {
      if (!ctl) return;
      ctl.innerHTML = '';
      const add = (t, fn) => { c.el('button', { type: 'button', class: 'lbtn' }, ctl, t).onclick = fn; };
      const s = A.step;
      if (s === 0 && S.packed < PACK_STEPS.length) {
        PACK_STEPS.forEach((st, i) => { if (i >= S.packed) add(`Add ${st.label}`, () => doPack(i)); });
      } else if (s === 1 && S.mixIdx < MIXES.length) {
        const mx = MIXES[S.mixIdx];
        add(`${mx.a.name} elutes first`, () => pickFirst(0));
        add(`${mx.b.name} elutes first`, () => pickFirst(1));
      } else if (s === 2) {
        SOLVENTS.forEach((v, i) => add(`Try ${v.label}`, () => trySolvent(i)));
      } else if (s === 3 && S.collected < TUBES.length) {
        add(`Collect Tube ${S.collected + 1}`, collectNext);
      } else if (s === 4) {
        TUBES.forEach(tb => add(`Pool T${tb.n}`, () => togglePool(tb.n)));
      }
      add('Reset step', () => STEPS[s].go(A));
    }

    /* ---------- challenge ---------- */
    function nextQ() {
      qn++;
      const Q = QS[qn % QS.length], r = qn % 3;
      const all = [[Q.a, 'ok'], ...Q.o], opts = [...all.slice(r), ...all.slice(0, r)];
      quiz.innerHTML = `<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
      const row = quiz.querySelector('.fl-pick');
      opts.forEach(([t, tag]) => { c.el('button', { type: 'button', class: 'lbtn' }, row, t).onclick = () => mark(tag, Q); });
      c.say('Challenge: ' + Q.q);
      A.cv.setAttribute('aria-label', 'Challenge: ' + Q.q);
      A.redraw();
    }

    function mark(tag, Q) {
      quiz.querySelectorAll('.fl-pick button').forEach(b => { b.disabled = true; });
      const fb = quiz.querySelector('.fl-fb'), ok = tag === 'ok', t = ok ? `Yes: ${Q.a}.` : slip(tag);
      ok ? A.win() : A.sound.miss();
      fb.innerHTML = (ok ? '✓ ' : '✗ ') + t + ' <button type="button" class="linkish">Next question →</button>';
      fb.querySelector('button').onclick = nextQ;
      c.say(t);
    }

    /* ---------- steps ---------- */
    function clear() {
      ticket++;
      for (const k in S) delete S[k];
      Object.assign(S, {
        packed: 0, mixIdx: 0, solv: 0, tested: new Set(),
        collected: 0, pooled: new Set(), msg: null, miss: false, check: () => {},
      });
    }

    function begin(i) {
      clear();
      c.say(SAY[i]);
      A.cv.setAttribute('aria-label', SAY[i]);
      S.check = () => {
        if (A.step === i && !A.isDone && done() && (!STEPS[i].predict || A.pred[i] != null)) {
          A.done(DONE[i] + A.reveal(i));
        }
      };
      twins();
      A.redraw();
    }

    function showMe(i) {
      STEPS[i].go();
      const t = ticket, moves = [];
      if (i === 0) [0, 1, 2, 3].forEach(k => moves.push(() => doPack(k)));
      if (i === 1) moves.push(() => pickFirst(0), () => pickFirst(0));
      if (i === 2) [0, 2, 1].forEach(k => moves.push(() => trySolvent(k)));
      if (i === 3) for (let k = 0; k < 6; k++) moves.push(() => collectNext());
      if (i === 4) moves.push(() => togglePool(2), () => togglePool(3));
      moves.forEach((f, k) => setTimeout(() => { if (t === ticket) f(); }, (k + 1) * 240));
    }

    const STEPS = [
      {h:'Pack and load the column',
        p:'Pack a vertical glass column with wet silica gel, add a thin band of crude mixture, and keep eluent above the silica.',
        predict:{q:'Should you let the eluent drop below the top of the silica bed during a run?',opts:['Yes, dry silica holds the mixture better','No: letting it run dry cracks the bed and ruins separation'],ans:1},
        task:'Pack all 4 layers of the column in order',
        show:()=>showMe(0),
        go:()=>begin(0),
      },
      {h:'Which band comes out first?',
        p:'Silica gel has polar Si-OH groups. Polar compounds stick tightly and move slowly; less polar compounds travel faster.',
        predict:{q:'On a polar silica column, which compound elutes first?',opts:['The more polar compound','The less polar compound, which sticks less to silica'],ans:1},
        task:'Identify which compound elutes first for both mixtures',
        show:()=>showMe(1),
        go:()=>begin(1),
      },
      {h:'Pick the right eluent',
        p:'Eluent polarity sets the speed. Too non-polar stalls the bands; too polar washes them out together.',
        predict:{q:'What happens if your eluent is far too polar from the start?',opts:['The bands separate cleanly and quickly','Both bands co-elute together with poor separation'],ans:1},
        task:'Test all 3 solvents to see how polarity separates bands',
        show:()=>showMe(2),
        go:()=>begin(2),
      },
      {h:'Collect numbered fractions',
        p:'Open the stopcock and collect small numbered test tubes so pure bands stay separate from any mixed overlap.',
        predict:{q:'Should you collect the whole column output into one large flask?',opts:['Yes, it saves glassware','No: use small numbered tubes so pure bands stay unmixed'],ans:1},
        task:'Collect all 6 numbered fractions',
        show:()=>showMe(3),
        go:()=>begin(3),
      },
      {h:'Check with TLC and pool',
        p:'Spot each fraction on a TLC plate. Pool only tubes showing one single spot for your product, then evaporate the solvent.',
        predict:{q:'Tube 4 shows two TLC spots (A and B). Should you pool it with pure A?',opts:['Yes, for a higher yield','No: pooling a mixed fraction contaminates your product'],ans:1},
        task:'Pool only the pure A tubes (T2 and T3)',
        show:()=>showMe(4),
        go:()=>begin(4),
      },
      {h:'Challenge',
        p:'',
        go:()=>{ clear(); nextQ(); },
      },
    ];
    STEPS.forEach(s => { if (s.task) s.onPredict = () => S.check(); });

    FK.shell(c, {
      steps: STEPS,
      ratio: 0.72,
      tall: 1.5,
      draw: () => paint(),
      onStep: Z => { quiz.hidden = Z.step !== 5; ctl.hidden = Z.step === 5; twins(); },
      init: Z => {
        A = Z;
        const w = c.el('div', { class: 'fl-below' }, A.below);
        ctl = c.el('div', { class: 'fl-ctl', role: 'group', 'aria-label': 'Column chromatography controls' }, w);
        quiz = c.el('div', { class: 'fl-chal' }, A.below);
        clear();
        A.gest({ down });
        twins();
      },
    }).start();
  });
})();

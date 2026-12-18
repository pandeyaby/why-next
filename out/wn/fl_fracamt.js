/* Flagship - Fractions of amounts (harder) (Mathematics, ages 8-9).
   Scenes: split bar by denominator to find unit fraction; shade numerator parts to multiply;
   word problems with bars; find the unshaded remainder; work backwards from part to whole;
   5-question challenge. Every canvas target has a button twin and live aria-label. Data: fracamt_art.js. */
(() => {
  const { PAL, FONT, UNIT_JOBS, SHADE_JOBS, WORD_JOBS, REST_JOBS, REV_JOBS, SAY, DONE, QS } = FRACAMTKIT;
  VIS.reg('flagfracamt', c => {
    let A, ctl, quiz, qn = -1, ticket = 0, hot = [];
    const M = {};
    const ink = k => PAL[k][A.col.dark ? 1 : 0];
    const G = () => A.ctx;
    const hit = (p, b) => p && p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;

    function slip(tag) {
      let m='';
      if (tag === 'div_num') m='Always divide by the DENOMINATOR (bottom number) to split the whole into equal parts, not the numerator.';
      else if (tag === 'stop_unit') m='That is only 1 part (the unit fraction). Remember step 2: multiply by the numerator to take all the parts asked for.';
      else if (tag === 'mul_den') m='A fraction of a whole is smaller than the whole, so divide by the denominator first instead of multiplying by it.';
      else if (tag === 'wrong_part') m='Check which part the question asks for: the shaded fraction or the unshaded remainder left over.';
      else if (tag === 'rev_div') m='When going backwards from a part to the whole, that part equals the NUMERATOR boxes, so divide by the numerator first.';
      else m='Draw the equal-part bar: divide for one box, then multiply for the boxes you need.';
      return m;
    }

    function done() {
      const s = A.step;
      if (s === 0) return M.idx >= UNIT_JOBS.length;
      if (s === 1) return M.idx >= SHADE_JOBS.length;
      if (s === 2) return M.idx >= WORD_JOBS.length;
      if (s === 3) return M.idx >= REST_JOBS.length;
      if (s === 4) return M.idx >= REV_JOBS.length;
      return false;
    }

    function say(t, miss) {
      M.msg = t;
      M.miss = !!miss;
      (miss ? A.sound.miss : A.sound.pop)();
      c.say(t);
      A.cv.setAttribute('aria-label', t);
      twins();
      A.redraw();
      M.check();
    }

    /* ---------- actions ---------- */
    function pickSplit(d) {
      if (M.idx >= UNIT_JOBS.length) return;
      const job = UNIT_JOBS[M.idx];
      if (d === job.den) {
        M.idx++;
        say(`Yes! ${job.total} ÷ ${job.den} = ${job.unit}, so 1/${job.den} of ${job.total} is ${job.unit}.`, false);
      } else if (d === job.num) {
        say(`${d} is the numerator (top). Split by the denominator ${job.den} (bottom) first.`, true);
      } else {
        say(`Look at the bottom number of ${job.num}/${job.den}: we need ${job.den} equal parts.`, true);
      }
    }

    function toggleBox(i) {
      if (M.idx >= SHADE_JOBS.length) return;
      const job = SHADE_JOBS[M.idx];
      if (M.shaded.has(i)) M.shaded.delete(i);
      else M.shaded.add(i);
      const cnt = M.shaded.size;
      if (cnt === job.num) {
        M.idx++;
        M.shaded = new Set();
        say(`Spot on! ${job.num} parts of ${job.unit} = ${job.ans}, so ${job.num}/${job.den} of ${job.total} = ${job.ans}.`, false);
      } else {
        say(`${cnt} of ${job.den} shaded (= ${cnt * job.unit}). We need ${job.num} shaded parts.`, false);
      }
    }

    function pickChoice(val, list, kind) {
      if (M.idx >= list.length) return;
      const job = list[M.idx];
      const target = kind === 'rev' ? job.whole : job.ans;
      if (val === target) {
        M.idx++;
        if (kind === 'word') say(`Yes! ${job.total} ÷ ${job.den} = ${job.unit}, then ${job.unit} × ${job.num} = ${job.ans}.`, false);
        else if (kind === 'rest') say(`Right! ${job.num}/${job.den} is ${job.num * job.unit}, so ${job.den - job.num}/${job.den} left over is ${job.ans}.`, false);
        else say(`Correct! ${job.part} ÷ ${job.num} = ${job.unit} per box, so all ${job.den} boxes = ${job.whole}.`, false);
      } else if (kind === 'rest' && val === job.num * job.unit) {
        say(`${val} is the shaded part (${job.num}/${job.den}). Subtract from ${job.total} to find what is NOT shaded.`, true);
      } else if (kind === 'word' && val === job.unit) {
        say(`${val} is only 1/${job.den}. Now multiply by ${job.num} to find ${job.num}/${job.den}!`, true);
      } else {
        say(`Not ${val}. Check the value of 1 equal box in the bar first.`, true);
      }
    }

    /* ---------- drawing ---------- */
    function rr(g, x, y, w, h, r) {
      g.beginPath();
      g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h);
    }

    function drawBar(g, x, y, w, h, parts, shadedSet, boxText, clickFn, restStyle) {
      const pw = w / parts;
      for (let i = 0; i < parts; i++) {
        const bx = x + i * pw;
        const sh = shadedSet.has(i);
        g.fillStyle = sh ? ink('shadebg') : (restStyle ? ink('restbg') : ink('card'));
        g.fillRect(bx + 1, y, pw - 2, h);
        g.strokeStyle = sh ? ink('shade') : (restStyle ? ink('rest') : ink('line'));
        g.lineWidth = sh ? 2.5 : 1.5;
        g.strokeRect(bx + 1, y, pw - 2, h);
        g.fillStyle = sh ? ink('shade') : ink('ink');
        g.font = 'bold 14' + FONT;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(boxText(i, sh), bx + pw / 2, y + h / 2);
        if (clickFn) hot.push({ x: bx, y, w: pw, h, fn: () => clickFn(i) });
      }
      g.textAlign = 'left';
      g.textBaseline = 'top';
    }

    function drawChoices(g, y, choices, fn) {
      const pad = 14, gap = 8;
      const bw = (A.W - pad * 2 - gap * (choices.length - 1)) / choices.length;
      choices.forEach((v, i) => {
        const bx = pad + i * (bw + gap);
        g.fillStyle = ink('card');
        rr(g, bx, y, bw, 42, 8);
        g.fill();
        g.strokeStyle = ink('shade');
        g.lineWidth = 2;
        g.stroke();
        g.fillStyle = ink('ink');
        g.font = 'bold 15' + FONT;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(String(v), bx + bw / 2, y + 21);
        hot.push({ x: bx, y, w: bw, h: 42, fn: () => fn(v) });
      });
      g.textAlign = 'left';
      g.textBaseline = 'top';
    }

    function paint() {
      const g = G(), W = A.W, H = A.H, s = A.step, pad = 14;
      hot = [];
      g.fillStyle = ink('bg');
      g.fillRect(0, 0, W, H);
      g.fillStyle = ink('ink');
      g.font = 'bold 15' + FONT;
      g.textAlign = 'left';
      g.textBaseline = 'top';

      if (s === 0) {
        const job = UNIT_JOBS[Math.min(M.idx, UNIT_JOBS.length - 1)];
        g.fillText(`Find ${job.num}/${job.den} of ${job.total}: tap how many equal parts to split into`, pad, 10);
        g.fillStyle = ink('goldbg');
        rr(g, pad, 46, W - pad * 2, 54, 8);
        g.fill();
        g.strokeStyle = ink('gold');
        g.lineWidth = 2;
        g.stroke();
        g.fillStyle = ink('ink');
        g.font = 'bold 18' + FONT;
        g.textAlign = 'center';
        g.fillText(`Whole bar = ${job.total}`, W / 2, 62);
        g.textAlign = 'left';
        drawChoices(g, 118, job.opts, d => pickSplit(d));
      } else if (s === 1) {
        const job = SHADE_JOBS[Math.min(M.idx, SHADE_JOBS.length - 1)];
        g.fillText(`Tap boxes to shade ${job.num}/${job.den} of ${job.total} (each box = ${job.unit}):`, pad, 10);
        drawBar(g, pad, 54, W - pad * 2, 64, job.den, M.shaded, () => String(job.unit), toggleBox, false);
        g.fillStyle = ink('mute');
        g.font = 'bold 14' + FONT;
        g.fillText(`Shaded: ${M.shaded.size} boxes × ${job.unit} = ${M.shaded.size * job.unit}`, pad, 134);
      } else if (s === 2) {
        const job = WORD_JOBS[Math.min(M.idx, WORD_JOBS.length - 1)];
        g.fillText(job.story, pad, 10);
        const sh = new Set(Array.from({ length: job.num }, (_, k) => k));
        drawBar(g, pad, 48, W - pad * 2, 56, job.den, sh, () => String(job.unit), null, false);
        g.fillStyle = ink('mute');
        g.font = '13' + FONT;
        g.fillText(`Total = ${job.total} split into ${job.den} boxes of ${job.unit}. Tap the answer:`, pad, 112);
        drawChoices(g, 136, job.choices, v => pickChoice(v, WORD_JOBS, 'word'));
      } else if (s === 3) {
        const job = REST_JOBS[Math.min(M.idx, REST_JOBS.length - 1)];
        g.fillText(job.story, pad, 10);
        const sh = new Set(Array.from({ length: job.num }, (_, k) => k));
        drawBar(g, pad, 48, W - pad * 2, 56, job.den, sh, (i, isSh) => isSh ? String(job.unit) : String(job.unit) + '?', null, true);
        g.fillStyle = ink('mute');
        g.font = '13' + FONT;
        g.fillText(`Blue = ${job.num}/${job.den}. Teal = the ${job.den - job.num}/${job.den} left over. Tap how many left:`, pad, 112);
        drawChoices(g, 136, job.choices, v => pickChoice(v, REST_JOBS, 'rest'));
      } else if (s === 4) {
        const job = REV_JOBS[Math.min(M.idx, REV_JOBS.length - 1)];
        g.fillText(job.story, pad, 10);
        const sh = new Set(Array.from({ length: job.num }, (_, k) => k));
        drawBar(g, pad, 48, W - pad * 2, 56, job.den, sh, (i, isSh) => isSh ? '?' : '?', null, false);
        g.fillStyle = ink('mute');
        g.font = '13' + FONT;
        g.fillText(`${job.num} blue boxes = ${job.part}, so 1 box = ${job.part} ÷ ${job.num}. Tap the WHOLE:`, pad, 112);
        drawChoices(g, 136, job.choices, v => pickChoice(v, REV_JOBS, 'rev'));
      } else {
        g.fillText('Fractions of amounts challenge — pick the best answer below:', pad, 12);
        drawBar(g, pad, 56, W - pad * 2, 62, 5, new Set([0, 1, 2]), () => '1/5', null, true);
      }

      if (M.msg) {
        g.fillStyle = M.miss ? ink('badbg') : ink('okbg');
        rr(g, pad, H - 40, W - pad * 2, 30, 6);
        g.fill();
        g.fillStyle = M.miss ? ink('bad') : ink('ok');
        g.font = 'bold 12' + FONT;
        g.fillText(M.msg.slice(0, 74), pad + 10, H - 31);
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
      if (s === 0 && M.idx < UNIT_JOBS.length) {
        UNIT_JOBS[M.idx].opts.forEach(d => add(`Split into ${d} parts`, () => pickSplit(d)));
      } else if (s === 1 && M.idx < SHADE_JOBS.length) {
        const job = SHADE_JOBS[M.idx];
        add('Shade next box', () => {
          for (let i = 0; i < job.den; i++) if (!M.shaded.has(i)) { toggleBox(i); return; }
        });
      } else if (s === 2 && M.idx < WORD_JOBS.length) {
        WORD_JOBS[M.idx].choices.forEach(v => add(`Answer ${v}`, () => pickChoice(v, WORD_JOBS, 'word')));
      } else if (s === 3 && M.idx < REST_JOBS.length) {
        REST_JOBS[M.idx].choices.forEach(v => add(`Left over: ${v}`, () => pickChoice(v, REST_JOBS, 'rest')));
      } else if (s === 4 && M.idx < REV_JOBS.length) {
        REV_JOBS[M.idx].choices.forEach(v => add(`Whole is ${v}`, () => pickChoice(v, REV_JOBS, 'rev')));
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
      for (const k in M) delete M[k];
      Object.assign(M, { idx: 0, shaded: new Set(), msg: null, miss: false, check: () => {} });
    }

    function begin(i) {
      clear();
      c.say(SAY[i]);
      A.cv.setAttribute('aria-label', SAY[i]);
      M.check = () => {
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
      if (i === 0) UNIT_JOBS.forEach(j => moves.push(() => pickSplit(j.den)));
      if (i === 1) SHADE_JOBS.forEach(j => { for (let k = 0; k < j.num; k++) moves.push(() => toggleBox(k)); });
      if (i === 2) WORD_JOBS.forEach(j => moves.push(() => pickChoice(j.ans, WORD_JOBS, 'word')));
      if (i === 3) REST_JOBS.forEach(j => moves.push(() => pickChoice(j.ans, REST_JOBS, 'rest')));
      if (i === 4) REV_JOBS.forEach(j => moves.push(() => pickChoice(j.whole, REV_JOBS, 'rev')));
      moves.forEach((f, k) => setTimeout(() => { if (t === ticket) f(); }, (k + 1) * 240));
    }

    const STEPS = [
      {h:'Split the bar into equal parts',
        p:'Step 1 of any fraction of an amount: divide the whole by the denominator (bottom number) to find 1 equal part.',
        predict:{q:'To find 3/5 of 20, what do you divide 20 by first?',opts:['Divide by 3 (the top number)','Divide by 5 (the bottom number) to find 1/5'],ans:1},
        task:'Split the bar into equal parts for both problems',
        show:()=>showMe(0),
        go:()=>begin(0),
      },
      {h:'Shade parts to multiply',
        p:'Step 2: once you know 1 equal part (the unit fraction), multiply by the numerator (top number) to take that many parts.',
        predict:{q:'20 split into 5 equal parts gives 4 in each part. What is 3/5 of 20?',opts:['4 (just one part)','12 (three parts of 4)'],ans:1},
        task:'Shade the right number of boxes for all 3 fractions',
        show:()=>showMe(1),
        go:()=>begin(1),
      },
      {h:'Solve word problems with bars',
        p:'Draw a bar with denominator boxes, write the unit value in each box, then multiply by the numerator.',
        predict:{q:'A bag has 24 sweets and 3/8 are red. How many sweets are in 1/8 of the bag?',opts:['8 sweets','3 sweets (24 ÷ 8)'],ans:1},
        task:'Solve both sweet and homework word problems',
        show:()=>showMe(2),
        go:()=>begin(2),
      },
      {h:'Find the part left over',
        p:'Sometimes a story asks for what is NOT shaded. Find the shaded amount and subtract from the whole, or count the unshaded boxes.',
        predict:{q:'24 sweets in a bag, 3/8 are red. How many sweets are NOT red?',opts:['9 sweets (that is 3/8)','15 sweets (the other 5/8, or 24 − 9)'],ans:1},
        task:'Find the unshaded remainder for both problems',
        show:()=>showMe(3),
        go:()=>begin(3),
      },
      {h:'Find the whole from a part',
        p:'Working backwards: if 3/5 of a ribbon is 12 cm, those 3 boxes equal 12. Divide by 3 to find 1 box (4), then multiply by 5 (20).',
        predict:{q:'3/5 of a ribbon is 12 cm. To find 1/5 first, what do you divide 12 by?',opts:['Divide 12 by 5','Divide 12 by 3 (since 3 equal boxes make 12)'],ans:1},
        task:'Find the whole amount for both reverse puzzles',
        show:()=>showMe(4),
        go:()=>begin(4),
      },
      {h:'Challenge',
        p:'',
        go:()=>{ clear(); nextQ(); },
      },
    ];
    STEPS.forEach(s => { if (s.task) s.onPredict = () => M.check(); });

    FK.shell(c, {
      steps: STEPS,
      ratio: 0.68,
      tall: 1.45,
      draw: () => paint(),
      onStep: Z => { quiz.hidden = Z.step !== 5; ctl.hidden = Z.step === 5; twins(); },
      init: Z => {
        A = Z;
        const w = c.el('div', { class: 'fl-below' }, A.below);
        ctl = c.el('div', { class: 'fl-ctl', role: 'group', 'aria-label': 'Fractions of amounts controls' }, w);
        quiz = c.el('div', { class: 'fl-chal' }, A.below);
        clear();
        A.gest({ down });
        twins();
      },
    }).start();
  });
})();

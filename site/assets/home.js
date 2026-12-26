/* Home page: age picker (tabs), the two "have a go" cards, "continue" and the day/night switch.
   Reads two keys the lesson viewer writes on this device (same site): wn_last and whynext.look. Writes only whynext.look. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var read = function (key) { try { return localStorage.getItem(key); } catch (x) { return null; } };

  /* ---------- day / night: the same setting as the viewer, so the look carries over ---------- */
  (function () {
    var root = document.documentElement, buttons = document.querySelectorAll('.look-btn');
    function sync() {
      var night = root.getAttribute('data-theme') === '2052';
      buttons.forEach(function (b) { b.textContent = night ? 'Day mode' : 'Night mode'; b.setAttribute('aria-pressed', String(night)); });
    }
    buttons.forEach(function (b) {
      b.hidden = false;
      b.addEventListener('click', function () {
        var look = root.getAttribute('data-theme') === '2052' ? 'classic' : '2052';
        root.setAttribute('data-theme', look);
        try { localStorage.setItem('whynext.look', look); } catch (x) { /* storage blocked: the look lasts for this visit */ }
        sync();
      });
    });
    sync();
  })();

  /* ---------- "continue": only when the viewer has saved a real last lesson ({id, t}) ---------- */
  function lastLesson() {
    var saved;
    try { saved = JSON.parse(read('wn_last')); } catch (x) { return null; }
    var ok = saved && typeof saved.id === 'string' && /^mt_[\w-]{4,40}$/.test(saved.id) && Number.isFinite(saved.t);
    return ok ? saved.id : null;
  }
  (function () {
    var box = $('resume'), id = lastLesson();
    if (!box || !id) return;
    var link = box.querySelector('a');
    link.href = link.getAttribute('href') + '#t=' + encodeURIComponent(id);
    box.hidden = false;
  })();

  /* ---------- have a go: count the dots, or catch the wrong answer ---------- */
  var play = $('play'), modes = { count: $('play-count'), claim: $('play-claim') };
  function setMode(mode) {
    Object.keys(modes).forEach(function (k) { modes[k].hidden = k !== mode; });
    play.querySelectorAll('[data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === mode)); });
  }
  function makeButton(label, attrs) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    Object.keys(attrs || {}).forEach(function (k) { b.setAttribute(k, attrs[k]); });
    return b;
  }
  function modeSwitch() {
    var row = document.createElement('div');
    row.className = 'play-sw'; row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Choose a quick go');
    [['count', 'For little ones'], ['claim', 'For older kids']].forEach(function (m) {
      var b = makeButton(m[1], { 'data-mode': m[0], 'aria-pressed': 'false' });
      b.addEventListener('click', function () { setMode(m[0]); });
      row.appendChild(b);
    });
    $('play-h').after(row);
  }
  function countDots() {
    var box = $('dots'), fb = $('dots-fb'), total = box.children.length, counted = 0;
    box.textContent = '';
    function tap(b) {
      if (b.classList.contains('f')) { fb.textContent = 'You’ve counted that one. Each dot gets one number.'; return; }
      counted += 1;
      b.classList.add('f'); b.textContent = counted; b.setAttribute('aria-label', 'Dot counted as ' + counted);
      fb.textContent = counted < total ? counted + '…' : counted + '! The last number you say tells you how many there are.';
      if (counted === total) again.hidden = false;
    }
    for (var i = 0; i < total; i++) {
      var dot = makeButton('', { 'aria-label': 'Dot, not counted yet' });
      dot.addEventListener('click', function () { tap(this); });
      box.appendChild(dot);
    }
    var again = makeButton('Count again', { 'class': 'linkbtn' });
    again.hidden = true;
    again.addEventListener('click', function () { again.remove(); fb.textContent = ''; countDots(); $('dots').firstElementChild.focus(); });
    fb.after(again);
  }
  var CLAIM = [
    { label: 'Yes, that makes sense', right: false, say: 'It sounds right, and that’s the trap. Try money: £0.25 is 25p and £0.50 is 50p. Which would you rather have?' },
    { label: 'No, something’s off', right: true, say: 'Good catch. £0.50 is more than £0.25, so 0.5 is bigger. After the point, more digits doesn’t mean a bigger number.' }
  ];
  function spotTheClaim() {
    var box = $('claim-bs'), fb = $('claim-fb');
    CLAIM.forEach(function (c) {
      var b = makeButton(c.label, { 'aria-pressed': 'false' });
      b.addEventListener('click', function () {
        box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        fb.textContent = c.say; fb.className = 'play-fb ' + (c.right ? 'good' : 'try');
      });
      box.appendChild(b);
    });
  }
  if (play) { modeSwitch(); countDots(); spotTheClaim(); setMode('count'); }

  /* ---------- age picker: links that jump to each age become tabs (arrow keys, Home and End work) ---------- */
  (function () {
    var list = $('age-bs'), panels = $('age-panels');
    if (!list || !panels) return;
    var tabs = [].slice.call(list.children), YOUNG = ['2-4', '5-7'];
    var panelOf = function (tab) { return $(tab.getAttribute('href').slice(1)); };
    function choose(tab, byLearner) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; panelOf(t).hidden = !on;
      });
      if (play) setMode(YOUNG.indexOf(tab.id.slice(4)) >= 0 ? 'count' : 'claim');
      if (byLearner) bringIntoView(panelOf(tab));
    }
    /* On small screens the labs can sit below the fold: show that something changed. */
    function bringIntoView(panel) {
      var r = panel.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.75) panel.scrollIntoView({ block: 'start' });
    }
    function onKey(ev) {
      var i = tabs.indexOf(document.activeElement), n = tabs.length;
      var to = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[ev.key];
      if (i < 0 || (to === undefined && ev.key !== ' ')) return;
      ev.preventDefault();
      if (to === undefined) { choose(tabs[i], true); return; }
      choose(tabs[to], false); tabs[to].focus({ preventScroll: true });
    }
    list.setAttribute('role', 'tablist'); list.setAttribute('aria-labelledby', 'age-q');
    tabs.forEach(function (t) {
      t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', panelOf(t).id); panelOf(t).setAttribute('role', 'tabpanel');
      t.addEventListener('click', function (ev) { ev.preventDefault(); choose(t, true); });
    });
    list.addEventListener('keydown', onKey);
    /* A shared link such as #ages-7-11 opens on that age; otherwise start in the middle of the early years. */
    choose(tabs.filter(function (t) { return t.getAttribute('href') === location.hash; })[0] || tabs[1], false);
  })();
})();

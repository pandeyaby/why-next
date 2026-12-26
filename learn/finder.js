/* Lab finder: pick an age and a subject, see why each lab matters (what it leads to), and open it in one tap.
   Links from the home page can preset it: viewer.html#age=5-7 or #subject=science (or both, joined with &).
   Nothing is stored. Uses globals: LEARN, LEARN_DATA, N, POST, DATA, select, showHome, UX. */
const FINDER = (() => {
  const PAGE = 6;
  const AGES = LEARN_DATA.goals.ageGroups;
  const SUBJECTS = [
    { id: 'maths', label: 'Maths', s: 'Mathematics' },
    { id: 'science', label: 'Science', s: 'Science' },
    { id: 'english', label: 'English', s: 'English' },
    { id: 'people', label: 'People', s: 'Personal & Social Development' },
    { id: 'learning', label: 'Learning to learn', s: 'Learning to Learn' },
  ];
  const pick = { age: '', subject: '', shown: PAGE };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const byId = (list, id) => list.find(x => x.id === id);
  const ageText = a => a[0] === a[1] ? `age ${a[0]}` : `ages ${a[0]}–${a[1]}`;
  const lessonTitle = id => (LEARN.L[id] && LEARN.L[id].title) || N.get(id).n;

  /* A topic belongs to exactly one age group: the one that holds its starting age. */
  const inGroup = (n, group) => !group || (n.a[0] >= group.from && n.a[0] <= group.to);
  /* "nl" marks the few lessons with no lab before their body has loaded (ext/make_viewer.py). */
  const hasLab = id => { const les = LEARN.L[id]; return !!les && (!!les.lab || (!!les._lz && !les.nl)) };

  /* What a topic leads to: required links first, then topics with a lesson, then the nearest in age, then the best-connected. */
  function unlocks(id) {
    return (POST.get(id) || []).slice().sort((x, y) => {
      const a = N.get(x.t), b = N.get(y.t);
      return (y.h - x.h) || (LEARN.has(b.id) - LEARN.has(a.id)) || (a.a[0] - b.a[0]) || (b.c - a.c) || a.n.localeCompare(b.n);
    });
  }
  function leadsTo(id) {
    const next = unlocks(id), more = next.length - 1;
    if (!next.length) return '';
    return `Leads to <b>${esc(lessonTitle(next[0].t))}</b>${more > 0 ? ` and ${more} more` : ''}`;
  }

  /* The welcome card's answer or the profile's age band, as one of the finder's groups (adult bands have no group). */
  function profileAge() {
    const sel = document.getElementById('pAge'), m = /^(\d+)-(\d+)$/.exec(UX.band() || (sel ? sel.value : ''));
    if (!m) return '';
    const mid = Math.floor((+m[1] + +m[2]) / 2), group = AGES.find(g => mid >= g.from && mid <= g.to);
    return group ? group.id : '';
  }
  const currentAge = () => pick.age || profileAge();

  /* Labs still to do come first, then the ones that open the most doors. */
  function labs() {
    const group = byId(AGES, currentAge()), subject = byId(SUBJECTS, pick.subject);
    return DATA.nodes
      .filter(n => hasLab(n.id) && inGroup(n, group) && (!subject || n.s === subject.s))
      .sort((a, b) => (LEARN.done(a.id) - LEARN.done(b.id)) || ((POST.get(b.id) || []).length - (POST.get(a.id) || []).length) || a.a[0] - b.a[0] || a.n.localeCompare(b.n));
  }
  /* Deal the list out one per bucket, so the first cards show a mix instead of six from one subject or age. */
  function mixed(list, bucketOf) {
    const buckets = new Map();
    for (const n of list) { const k = bucketOf(n); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(n) }
    const out = [], queues = [...buckets.values()];
    for (let i = 0; out.length < list.length; i++) for (const q of queues) if (q[i]) out.push(q[i]);
    return out;
  }
  function ordered() {
    const list = labs();
    if (!currentAge()) return mixed(list.sort((a, b) => a.a[0] - b.a[0]), n => AGES.findIndex(g => inGroup(n, g)));
    return pick.subject ? list : mixed(list, n => n.s);
  }

  function card(n) {
    const subject = SUBJECTS.find(x => x.s === n.s), why = leadsTo(n.id);
    return `<li><button type="button" class="fd-card" data-lab="${esc(n.id)}" data-subj="${subject ? subject.id : 'other'}">
      <span class="fd-meta"><i aria-hidden="true"></i>${esc(subject ? subject.label : n.s)} · ${ageText(n.a)}${LEARN.mastered(n.id) ? ' · ✓ mastered' : ''}</span>
      <span class="fd-title">${esc(lessonTitle(n.id))}</span>${why ? `<span class="fd-why">${why}</span>` : ''}
      <span class="fd-go" aria-hidden="true">Open the lab →</span></button></li>`;
  }
  function chips(kind, list, current, allLabel) {
    const chip = (id, label) => `<button type="button" class="lbtn sm" data-${kind}="${id}" aria-pressed="${id === current}">${esc(label)}</button>`;
    return chip('', allLabel) + list.map(x => chip(x.id, x.label)).join('');
  }
  function resultsHtml() {
    const all = ordered(), group = byId(AGES, currentAge()), subject = byId(SUBJECTS, pick.subject);
    const what = `${all.length.toLocaleString('en')} ${subject ? subject.label.toLowerCase().replace('english', 'English') + ' ' : ''}lab${all.length === 1 ? '' : 's'}`;
    return `<p class="muted fd-count" role="status">${what} for ${group ? 'ages ' + group.label : 'ages 2–18'}. These open the most doors.</p>
      <ul class="fd-cards">${all.slice(0, pick.shown).map(card).join('')}</ul>
      ${all.length > pick.shown ? '<button type="button" class="lbtn ghost" data-more="1">Show more labs</button>' : ''}`;
  }
  /* While the welcome card is asking for an age, the finder follows that answer instead of asking twice. */
  function render() {
    const el = document.getElementById('finder');
    if (!el) return;
    const asking = !pick.age && !!document.querySelector('#uxTop .ux-welcome');
    el.innerHTML = `<section class="card" aria-labelledby="fdH"><h2 id="fdH" class="lh" tabindex="-1">${asking ? 'Or jump straight into a lab' : 'Find a hands-on lab'}</h2>
      ${asking ? '' : `<div class="fd-row" role="group" aria-label="Age">${chips('age', AGES, currentAge(), 'All ages')}</div>`}
      <div class="fd-row" role="group" aria-label="Subject">${chips('subject', SUBJECTS, pick.subject, 'All subjects')}</div>
      <div id="fdOut">${resultsHtml()}</div></section>`;
  }
  function choose(kind, id, button) {
    pick[kind] = id; pick.shown = PAGE;
    button.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    document.getElementById('fdOut').innerHTML = resultsHtml();
  }
  function showMore() {
    const from = pick.shown; pick.shown += PAGE;
    document.getElementById('fdOut').innerHTML = resultsHtml();
    const first = document.querySelectorAll('.fd-card')[from];
    if (first) first.focus();
  }
  function onClick(e) {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.lab) { select(b.dataset.lab, true); UX.landOnLab(b.dataset.lab) }
    else if (b.dataset.more) showMore();
    else if ('age' in b.dataset) choose('age', b.dataset.age, b);
    else if ('subject' in b.dataset) choose('subject', b.dataset.subject, b);
  }
  /* Back to the start page of the map, with the finder in view. */
  function open() {
    document.documentElement.classList.remove('wn-sheet');
    showHome();
    try { history.replaceState(null, '', location.pathname + location.search) } catch (e) {}
    render();
    const head = document.getElementById('fdH');
    head.scrollIntoView({ block: 'start' }); head.focus({ preventScroll: true });
  }
  /* Unknown ages or subjects in the link are ignored. */
  function fromHash(hash) {
    const get = k => (new RegExp('[#&]' + k + '=([a-z0-9-]+)').exec(hash) || [])[1];
    if (byId(AGES, get('age'))) pick.age = get('age');
    if (byId(SUBJECTS, get('subject'))) pick.subject = get('subject');
    if (pick.age || pick.subject) document.getElementById('main').prepend(document.getElementById('finder'));
  }
  function start() {
    const el = document.getElementById('finder');
    if (!el) return;
    fromHash(location.hash); el.addEventListener('click', onClick); render();
  }
  const preset = () => !!(pick.age || pick.subject);
  return { start, render, open, preset, unlocks, leadsTo, lessonTitle, inGroup, hasLab, AGES };
})();

const N=new Map(DATA.nodes.map(n=>[n.id,n]));const PRE=new Map();const POST=new Map();
for(const e of DATA.edges){(PRE.get(e.t)||PRE.set(e.t,[]).get(e.t)).push(e);(POST.get(e.p)||POST.set(e.p,[]).get(e.p)).push(e)}
const isBridge=e=>N.get(e.t).new&&!N.get(e.p).new;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let sel=null;
/* Search matches every word in any order, ignoring case, accents, punctuation and a plural "s"; it looks across all topics. */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ');
const hayOf=new Map();const hay=n=>{let h=hayOf.get(n.id);if(h==null||(n.desc&&!h.d)){h={t:' '+norm(n.n+' '+(n.desc||'')+' '+n.s+' '+n.d)+' ',d:!!n.desc};hayOf.set(n.id,h)}return h.t};
const matches=(n,ws)=>{const h=hay(n);return ws.every(w=>h.includes(w)||(w.length>3&&w.endsWith('s')&&h.includes(w.slice(0,-1))))};
function renderList(){const qRaw=document.getElementById('q').value.trim(),ws=norm(qRaw).split(' ').filter(Boolean),q=ws.length>0,old=document.getElementById('showOld').checked,only=document.getElementById('onlyLes').checked,ageSel=document.getElementById('ageSel'),group=FINDER.AGES.find(g=>g.id===ageSel.value);LEARN.refreshNext();
 let h='',dom='',cnt=0;for(const n of DATA.nodes){if(only&&!LEARN.has(n.id))continue;if(!q&&!n.new&&!old&&!LEARN.has(n.id)&&!LEARN.isNext(n.id))continue;if(q&&!matches(n,ws))continue;if(!FINDER.inGroup(n,group))continue;cnt++;
 const d=n.s+' / '+n.d;if(d!==dom){h+=`${dom?'</div>':''}<div class="grp"><div class="dom">${esc(d)}</div>`;dom=d}
 h+=`<div class="item${sel===n.id?' sel':''}" role="button" tabindex="0" data-id="${n.id}"${sel===n.id?' aria-current="true"':''}><span class="nm ${n.new?'new':'old'}">${esc(n.n)}</span><span class="lbs"><span class="age">${n.a[0]}–${n.a[1]}</span>${LEARN.badge(n.id)}</span></div>`}
 document.getElementById('list').innerHTML=h?h+'</div>':`<div class="empty" style="padding:12px"><p><b>No topics match${q?` “${esc(qRaw)}”`:''}${group?` for ages ${group.label}`:''}.</b></p><p class="muted">Try ${q?'one shorter word':'another age'}${only?', or include topics without lessons':''}.</p>${q?'<button type="button" class="lbtn sm" data-clear="1">Clear search</button>':''}${group?'<button type="button" class="lbtn sm" data-allages="1">Show all ages</button>':''}${only?'<button type="button" class="lbtn sm" data-alltopics="1">Show all topics</button>':''}</div>`;
 const qc=document.getElementById('qcount');if(qc)qc.textContent=q?(cnt?`${cnt} topic${cnt>1?'s':''} found`:'No topics found'):''}
document.getElementById('list').onclick=e=>{const it=e.target.closest('.item');if(it){select(it.dataset.id,true);return}
 const qi=document.getElementById('q');if(e.target.closest('[data-clear]')){qi.value='';renderList();qi.focus()}else if(e.target.closest('[data-allages]')){document.getElementById('ageSel').value='';renderList();qi.focus()}else if(e.target.closest('[data-alltopics]')){document.getElementById('onlyLes').checked=false;renderList();qi.focus()}};
document.getElementById('list').onkeydown=e=>{const it=e.target.closest('.item');if(it&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(it.dataset.id,true);const l=document.getElementById('learn');if(l)l.focus()}};
document.getElementById('q').oninput=()=>{renderList();if(!WN.all)WN.loadAll().then(renderList)};document.getElementById('showOld').onchange=renderList;document.getElementById('onlyLes').onchange=renderList;
{const a=document.getElementById('ageSel');a.innerHTML='<option value="">All ages</option>'+FINDER.AGES.map(g=>`<option value="${g.id}">Ages ${g.label}</option>`).join('');a.onchange=renderList}
function ancestors(id,hardOnly){const s=new Set([id]),st=[id];while(st.length){const u=st.pop();for(const e of PRE.get(u)||[]){if(hardOnly&&!e.h)continue;if(!s.has(e.p)){s.add(e.p);st.push(e.p)}}}return s}
function tree(id,seen,depth){const es=(PRE.get(id)||[]).slice().sort((a,b)=>b.h-a.h);if(!es.length)return'';let h='<ul class="tree">';
 for(const e of es){const p=N.get(e.p),br=isBridge(e),rep=seen.has(e.p);seen.add(e.p);
  const kids=rep?'':tree(e.p,seen,depth+1),open=depth<2;
  h+=`<li class="node"><span class="tog">${kids?(open?'▾':'▸'):(rep?'↺':'·')}</span><span class="st ${e.h?'h':'s'}">${e.h?'hard':'soft'}</span>${br?'<span class="st b">bridge</span>':''}<span class="nm ${p.new?'new':'old'}" data-id="${p.id}">${esc(p.n)}</span> <span class="age">${p.a[0]}–${p.a[1]} · ${esc(p.d)}</span>${rep?' <span class="muted">(shown above)</span>':''}<div class="why${br?' bridge':''}">↳ ${esc(e.r)}</div>${kids?`<div style="display:${open?'block':'none'}">${kids}</div>`:''}</li>`}
 return h+'</ul>'}
/* split a topic name into lines of about 18 characters (whole words) for the map */
const wrapLab=t=>{const out=[];let cur='';for(const w of t.split(' ')){if(cur&&(cur+' '+w).length>18){out.push(cur);cur=w}else cur=cur?cur+' '+w:w}out.push(cur);return out};
const gloss=LEARN_PANEL.gloss;
function graph(id){const anc=ancestors(id,true);if(anc.size>220)return`<p class="muted">Hard-prerequisite graph has ${anc.size} topics, too many to draw. Use the chain below.</p>`;
 const depth=new Map();const dfs=u=>{if(depth.has(u))return depth.get(u);let d=0;for(const e of PRE.get(u)||[])if(e.h&&anc.has(e.p))d=Math.max(d,dfs(e.p)+1);depth.set(u,d);return d};anc.forEach(dfs);
 const L=[];anc.forEach(u=>{const d=depth.get(u);(L[d]=L[d]||[]).push(u)});L.forEach(l=>l.sort((a,b)=>N.get(a).d.localeCompare(N.get(b).d)));
 const W=Math.max(700,Math.max(...L.map(l=>l.length))*150),RH=92,H=L.length*RH+30,pos=new Map();
 L.forEach((l,d)=>l.forEach((u,i)=>pos.set(u,[(i+.5)*W/l.length,H-20-d*RH-10])));
 let s=`<div class="mapbar" role="group" aria-label="Map size"><button type="button" class="lbtn sm" data-z="1" aria-pressed="true">Readable labels</button><button type="button" class="lbtn sm" data-z="0" aria-pressed="false">Fit to width</button></div><div class="mapwrap" tabindex="0" role="region" aria-label="Prerequisite map (scroll to pan)"><svg class="wn-map" viewBox="0 0 ${W} ${H}" data-w="${W}" data-h="${H}" style="width:${W}px;height:${H}px;max-width:none">`;
 anc.forEach(u=>{for(const e of PRE.get(u)||[]){if(!e.h||!anc.has(e.p))continue;const[a,b]=pos.get(u),[c,d]=pos.get(e.p);
  s+=`<line class="ge${isBridge(e)?' br':''}" x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${isBridge(e)?'#d97706':'#cbd5e1'}" stroke-width="${isBridge(e)?2:1}"><title>${esc(e.r)}</title></line>`}});
 anc.forEach(u=>{const[x,y]=pos.get(u),n=N.get(u),ln=wrapLab(n.n),lab=ln.map((t,i)=>`<tspan x="${x}" dy="${i?13:0}">${esc(t)}</tspan>`).join('');
  s+=`<g class="gn${n.new?' nw':''}${u===id?' cur':''}" data-id="${u}" style="cursor:pointer"><circle class="${LEARN.cls(u)}" cx="${x}" cy="${y}" r="${u===id?8:5}" fill="${n.new?'#2563eb':'#9ca3af'}"/><text x="${x}" font-size="12" text-anchor="middle" fill="#111" y="${y-9-(ln.length-1)*13}">${lab}<title>${esc(n.n)} (${n.a[0]}–${n.a[1]})</title></text></g>`});
 return s+'</svg></div><p class="muted" style="font-size:12px">Hard prerequisites only; the earliest foundations are at the bottom. Orange lines are bridge edges. Hover a line to see its reason; click a node to open it.</p>'}
/* Detail text (descriptions, evidence, standards, link reasons, cluster notes) arrives in small per-domain
   chunks (wn/d*.js); the map and lessons render without it, and fill() completes the page once they load. */
const needFor=id=>[...new Set([...ancestors(id,false)].map(u=>N.get(u).k))];
/* #t=<topic id> deep-links a topic; on phones a picked topic scrolls into view (the list sits above it). */
/* subject art slot (assets/art/subject-*.webp); removed quietly if the file is missing (e.g. the offline file) */
function subjIcon(s){if(window.WN_OFFLINE)return'';s=String(s||'');const k=/math/i.test(s)?'maths':/scien|chem|phys|bio/i.test(s)?'science':/english|read|writ|phon/i.test(s)?'english':/comput/i.test(s)?'computing':/learn/i.test(s)?'learning-to-learn':/personal|social|health|pshe/i.test(s)?'personal-social':'';return k?`<img class="subj-ic" src="../assets/art/subject-${k}.webp" alt="" width="44" height="44" onerror="this.remove()">`:''}
/* The page has two states. Start page (html.wn-home): welcome, lab finder, profile, then a suggested lesson.
   Lesson (a topic was picked or linked to): the lesson moves to the top of <main>, everything else follows it. */
const onHome=()=>document.documentElement.classList.contains('wn-home');
function showHome(){document.documentElement.classList.add('wn-home');document.getElementById('howto').before(document.getElementById('detail'))}
function showLesson(){document.documentElement.classList.remove('wn-home');const m=document.getElementById('main'),d=document.getElementById('detail');if(m.firstElementChild!==d)m.prepend(d)}
/* user: true = the learner tapped it; 'again' = redraw the same topic; 'suggested' = the start page's own pick. */
function select(id,user){const picked=user!=='again'&&user!=='suggested',moved=picked&&(sel!==id||onHome())&&(sel!=null||user===true);if(picked)showLesson();sel=id;try{const H=document.documentElement;H.classList.add('wn-lesson');if(H.classList.contains('wn-sheet')){H.classList.remove('wn-sheet');if(user===true)scrollTo(0,0)}}catch(e){}try{const bn=N.get(id),a0=bn&&bn.a?+bn.a[0]:99,band=a0<=4?'early':a0<=10?'primary':a0<=13?'middle':'senior',dt=document.getElementById('detail');if(dt)dt.dataset.band=band}catch(e){}renderList();if(!onHome())try{history.replaceState(null,'','#t='+encodeURIComponent(id))}catch(e){}
 if(moved&&window.matchMedia&&matchMedia('(max-width: 800px)').matches)setTimeout(()=>{const d=document.getElementById('detail');if(d)d.scrollIntoView({block:'start'})},0);const lz=LEARN.L[id]&&LEARN.L[id]._lz;if(lz)WN.lbload(N.get(id).k).then(()=>{if(sel===id&&!LEARN.L[id]._lz)select(id,'again')},()=>{const b=document.getElementById('lzwait');if(b)b.textContent='This lesson could not load. Check your connection and pick it again.'});
 document.getElementById('detail').innerHTML=`<div class="card" id="dcard"></div>${lz?'<section class="learn card"><p class="muted" id="lzwait" role="status">Loading the lesson…</p></section>':LEARN_PANEL.panel(id)}<div id="dclu"></div><div class="card cv"><b>Hard-prerequisite graph</b><div id="dgraph"></div></div>
 <div class="card"><b>Prerequisite chain</b> <span class="muted">(click ▸ to expand)</span><div id="dtree"></div></div>`;
 if(!lz)LEARN_PANEL.mount(id);if(!onHome()&&user!=='again')document.getElementById('main').scrollTop=0;fill(id,true);
 if(!LEARN.L[id]&&WN.flag(id))WN.lload(N.get(id).k).then(()=>{if(sel===id&&LEARN.L[id])select(id,'again')});
 const need=needFor(id);(WN.has(need)?Promise.resolve():WN.load(need).then(()=>{if(sel===id)fill(id)})).then(()=>loadReasons(id),()=>{})}
/* The reason a topic is needed is stored with the topic it opens, so those chunks load after the lesson (not for a mere suggestion). */
function loadReasons(id){if(onHome())return;const ks=[...new Set(FINDER.unlocks(id).slice(0,2).map(e=>N.get(e.t).k))];if(!WN.has(ks))WN.load(ks).then(()=>{const b=document.getElementById('dopens');if(sel===id&&b)b.outerHTML=opens(id)},()=>{})}
/* "Why this matters": the two main topics this one opens up, each with its reason, and the rest folded away. */
function opens(id){const all=FINDER.unlocks(id);if(!all.length)return'';const link=e=>`<button type="button" class="linkish" data-id="${e.t}">${esc(FINDER.lessonTitle(e.t))}</button>`,rest=all.slice(2);
 return `<section id="dopens" aria-labelledby="dopH"><h3 id="dopH">Why this matters: it opens the door to</h3><ul>${all.slice(0,2).map(e=>`<li>${link(e)}${e.r?`<span class="why">${esc(e.r)}</span>`:''}</li>`).join('')}</ul>${rest.length?`<details><summary>${rest.length} more topic${rest.length>1?'s':''} it leads to</summary><p>${rest.map(link).join(' ')}</p></details>`:''}</section>`}
function fill(id,quick){const n=N.get(id),anc=ancestors(id,false),ok=WN.has(needFor(id)),wait='<p class="muted">Loading details…</p>';
 const clu=(DATA.clusters||{})[n.s+'|'+n.d+'|'+n.a[0]];const prim=[...anc].filter(u=>!N.get(u).new&&N.get(u).a[0]<=10).length;
 /* The title, and the button to the lab that a phone shows under it, are drawn once per topic. Only the part below is drawn
    again when the details arrive, so a tap or keyboard focus on the button is not lost. */
 const card=document.getElementById('dcard');if(!card.firstChild)card.innerHTML=`<h2 style="margin:0 0 4px" class="dtitle">${subjIcon(n.s)}${esc(n.n)}</h2><div id="dbody"></div>`;
 document.getElementById('dbody').innerHTML=`<span class="tag">${esc(n.s)}</span><span class="tag">ages ${n.a[0]}–${n.a[1]}</span>${LEARN.badge(id)}
 ${n.desc==null?wait:`<p>${gloss(n.desc)}</p>`}
 ${opens(id)}
 <details class="teach"><summary>For teachers and parents: evidence, standards and map data</summary>${(n.ev||[]).length?'<b>Evidence</b><ul>'+n.ev.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':''}
 <b>Standards:</b> ${(n.st||[]).length?n.st.map(esc).join(', '):'<span class="muted">none</span>'}<br><span class="muted">Area: ${esc(n.s)} / ${esc(n.d)} · type: ${n.ty.toLowerCase()} · source: ${n.new?'Why Next?':'Marble Skill Taxonomy v1 (upstream)'} · centrality ${n.c} (how connected it is in the map)</span><br>
 <span class="muted">${anc.size-1} earlier topics lead here (${prim} of them for ages 10 and under).</span></details>`;if(quick&&typeof UX!=='undefined')UX.placeJump();
 document.getElementById('dclu').innerHTML=clu?`<div class="card"><b>Cluster: ${esc(n.s)} / ${esc(n.d)}, from age ${n.a[0]}</b><p style="margin:6px 0 0">${esc(clu)}</p></div>`:'';
 const below=()=>{if(sel!==id)return;document.getElementById('dgraph').innerHTML=graph(id);mapZoom();document.getElementById('dtree').innerHTML=ok?tree(id,new Set([id]),0)||'<p class="muted">No prerequisites in this view.</p>':wait};
 quick?setTimeout(below,0):below()}
document.getElementById('detail').onclick=e=>{if(e.target.closest('.learn'))return;const t=e.target.closest('.tog');if(t){const li=t.parentElement,box=li.querySelector(':scope>div[style]');if(box){const o=box.style.display!=='none';box.style.display=o?'none':'block';t.textContent=o?'▸':'▾'}return}
 const g=e.target.closest('[data-id]');if(g)select(g.dataset.id,true)};
/* Boot: #t=<id> opens that lesson (add &go=lab to land on its lab); anything else is the start page with a suggested lesson. */
function linkedTopic(){const m=/[#&]t=([^&]+)/.exec(location.hash);if(!m)return null;try{return N.get(decodeURIComponent(m[1]))||null}catch(e){return null}}
function boot(){const linked=linkedTopic(),toLab=/[#&]go=lab(&|$)/.test(location.hash);
 linked?showLesson():showHome();FINDER.start();LEARN.home();renderList();
 const first=linked||LEARN.nextList(0).find(n=>LEARN.has(n.id))||DATA.nodes.find(n=>n.new);
 const open=()=>{if(sel!=null)return;select(first.id,linked?undefined:'suggested');if(linked&&toLab)UX.landOnLab(first.id)};WN.load(needFor(first.id)).then(open,open)}
const wantReels=location.hash==='#reels';boot();
document.getElementById('homeBtn').onclick=()=>FINDER.open();
/* The home page is a sibling of out/, so its link only works when the site is served over http(s). */
if(/^https?:$/.test(location.protocol))document.getElementById('siteLink').hidden=false;
/* #reels (linked from the homepage): bring the home reel strip into view once it has filled. */
if(wantReels){const t0=Date.now(),seek=()=>{const h=document.getElementById('homeReels');if(h&&!h.hidden&&h.children.length){(h.previousElementSibling||h).scrollIntoView({block:'start'});return}if(Date.now()-t0<8000)setTimeout(seek,200)};seek()}

/* theme switch (paper look by default, plain night mode) and gentle pointer parallax for the background and map */
(()=>{const R=document.documentElement,b=document.getElementById('themeBtn');if(!b)return;
 const sync=()=>{const n=R.dataset.theme==='2052';b.setAttribute('aria-pressed',n);b.textContent=n?'Day mode':'Night mode';b.title=n?'Switch to the light paper look':'Switch to the dark night look'};
 b.onclick=()=>{R.dataset.theme=R.dataset.theme==='classic'?'2052':'classic';try{localStorage.setItem('whynext.look',R.dataset.theme)}catch(e){}sync();document.dispatchEvent(new Event('wntheme'))};sync();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer:fine)').matches)return;let raf=0,X=0,Y=0;
 addEventListener('pointermove',e=>{X=e.clientX/innerWidth*2-1;Y=e.clientY/innerHeight*2-1;if(!raf)raf=requestAnimationFrame(()=>{raf=0;R.style.setProperty('--px',X.toFixed(3));R.style.setProperty('--py',Y.toFixed(3))})},{passive:true})})();

/* map zoom: "Readable labels" shows the map at full size (labels 12px) in a scrollable box, centred on the current topic; "Fit to width" shrinks it to fit */
function mapZoom(){const g=document.getElementById('dgraph'),sv=g&&g.querySelector('.wn-map'),wr=g&&g.querySelector('.mapwrap');if(!sv)return;
 const set=z=>{const W=+sv.dataset.w,H=+sv.dataset.h,f=z?1:Math.min(1,wr.clientWidth/W);sv.style.width=W*f+'px';sv.style.height=H*f+'px';
  g.querySelectorAll('[data-z]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.z===z)));
  if(z){const c=sv.querySelector('.gn.cur circle');if(c)wr.scrollLeft=Math.max(0,+c.getAttribute('cx')-wr.clientWidth/2);wr.scrollTop=0}};
 g.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>set(+b.dataset.z));set(1)}
// After first paint, quietly fetch lesson bodies and the visuals bundle so opening a lesson is instant.
{const w=()=>WN.warm().then(()=>{window.WN_WARM=1},()=>{});const iw=()=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(w,{timeout:2000}),window.WN_OFFLINE?0:3500);if(document.readyState==='complete')iw();else addEventListener('load',iw)}

;(function(){const H=document.documentElement,side=document.getElementById('side');if(!side)return;const b=document.createElement('button');b.type='button';b.id='sheetBtn';b.className='sheetbtn';b.setAttribute('aria-expanded','false');b.textContent='All topics';(side.querySelector('header')||side).insertBefore(b,(side.querySelector('header')||side).firstChild);const label=()=>{const o=H.classList.contains('wn-sheet');b.setAttribute('aria-expanded',String(o));b.textContent=o?'Close topics':'All topics'},set=o=>{H.classList.toggle('wn-sheet',o);label()};b.addEventListener('click',()=>set(!H.classList.contains('wn-sheet')));const q=document.getElementById('q');if(q)q.addEventListener('focus',()=>set(true));new MutationObserver(label).observe(H,{attributes:true,attributeFilter:['class']})})();

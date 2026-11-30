/* Data and drawing helpers for flagtstruct (Analysing text structure; English, Reading, ages 11-14). Sources: DfE (2013)
   National Curriculum KS3 English, Reading ('knowing how ... text structure and organisational features present meaning');
   CCSS ELA RL.6.5, RL.7.5 and RL.8.5 (how a sentence, chapter, scene or stanza fits the overall structure; comparing
   structures); AQA GCSE English Language (8700) Paper 1 Q3 mark scheme and examiner reports (structure means the order and
   organisation of the whole text, and answers that analyse language instead earn little). Terms: chronological,
   non-chronological, in medias res, flashback (analepsis), shift in focus, pace, one-line paragraph, cyclical structure,
   frame narrative. The lighthouse extract is written for this lab. */
const DTST=(()=>{
/* telling order (as printed) with each paragraph's place in story time (1 = earliest) */
const PARA=[{n:1,t:'Mara gripped the rail and climbed. Above her, the lamp was dark.',at:4},
 {n:2,t:'Eight years earlier, her grandfather pressed a brass key into her hand.',at:1},
 {n:3,t:'Every night after that, he taught her to trim the wick and wind the clock.',at:2},
 {n:4,t:'On the night of the storm, the clock stopped and the flame died.',at:3},
 {n:5,t:'At the top she struck a match. Out at sea, a ship turned from the rocks.',at:5}];
/* shift in focus: widest to closest */
const ZOOM=[{t:'Along the whole coast, the storm flattened the grass and hurled the sea at the cliffs.',lvl:0,tag:'The coast'},
 {t:'On the headland, the lighthouse stood dark against the clouds.',lvl:1,tag:'The lighthouse'},
 {t:'Inside the lamp room, the glass rattled in its frames.',lvl:2,tag:'The lamp room'},
 {t:'Mara\'s hand shook so hard that the match would not strike.',lvl:3,tag:'Her hand'}];
const ZORDER=[2,0,3,1];
/* pace: which sentence earns a line of its own? */
const PACE=[{t:'The lamp room was warm and bright.',k:0,why:'This only sets the scene. A line of its own makes a small detail feel more important than it is.'},
 {t:'Mara wound the clock and trimmed the wick.',k:0,why:'This is a routine job, not the moment things change. Isolating it slows the reader for nothing.'},
 {t:'Outside, the storm grew louder.',k:0,why:'This builds tension, but nothing has changed yet. Keep it in the paragraph.'},
 {t:'Then the light went out.',k:1,why:'This is the turning point. On its own line, the reader stops on it, and the white space feels like the sudden dark.'},
 {t:'She could not see her own hands.',k:0,why:'This is a result of the turning point, so it reads best straight after it.'}];
/* structure or language? */
const FEAT=[{t:'Opening in the middle of the action',s:1},{t:'A flashback to her childhood',s:1},{t:'Zooming in from the coast to her hand',s:1},{t:'A one-line paragraph at the turning point',s:1},
 {t:'The simile "like a dying star"',s:0,why:'A simile is a word-level choice: that is language.'},{t:'The verb "clawed" for the waves',s:0,why:'One word choice is language, not the shape of the text.'},
 {t:'Alliteration in "black, broken rocks"',s:0,why:'Repeated sounds in a phrase are language.'},{t:'The sea "hurled" itself: personification',s:0,why:'Giving the sea human action is figurative language.'}];
/* endings */
const OPEN='Above her, the lamp was dark.';
const ENDS=[{k:'cyc',t:'Above her, the lamp burned bright, and the sea let the ship go.',why:'It echoes the first line, but dark has become bright. A cyclical ending makes the reader measure the change.'},
 {k:'lin',t:'The ship reached the harbour the next morning.',why:'This carries the story forward in time. It is a linear ending: it does not return to the opening.'},
 {k:'dream',t:'Then Mara woke up. It had all been a dream.',why:'A dream twist cancels the events. It does not echo the opening image, so it is not cyclical.'}];
const EFF=[{k:'ok',t:'It shows how much has changed since the start'},{k:'none',t:'It shows that nothing happened'},{k:'rep',t:'It repeats words so the reader learns them'}];
const QS=[{q:'A novel opens with a car crash, then the next chapter goes back ten years. What structural choice is that?',a:'In medias res, then a flashback',o:[['Foreshadowing','fore'],['A chronological structure','chron']]},
 {q:'Which of these is a structural feature?',a:'A shift in focus from a crowd to one face',o:[['The metaphor "a sea of people"','lang'],['The adjective "grim"','lang']]},
 {q:'Why might a writer put one short sentence on a line of its own?',a:'To make the reader pause on a key moment',o:[['To show a new person is speaking','speaker'],['Because the paragraph got too long','long']]},
 {q:'A story begins and ends with a girl watching the same empty road. What is this called?',a:'A cyclical structure',o:[['A flashback','back'],['A frame narrative','frame']]},
 {q:'Which comment on structure is strongest?',a:'Opening in the middle makes us ask why she climbs, so we read on for the answer',o:[['The writer uses a flashback','list'],['The writer uses good structure to make it interesting','vague']]},
 {q:'In Frankenstein, Walton\'s letters hold Victor\'s story inside them. What is that structure?',a:'A frame narrative',o:[['A cyclical structure','cyc'],['In medias res','imr']]}];
const TXT=['Here is a short story, told in this order. When did each paragraph happen in the story? Put each one on the timeline.',
 'A writer can move the reader\'s eye like a camera. Put the four paragraphs in order, from the widest view to the closest.',
 'Short paragraphs change the pace. Tap the one sentence that deserves a line of its own.',
 'Structure is the order and shape of the whole text. Language is the choice of words. Sort each feature.',
 'The story opened with: "Above her, the lamp was dark." Pick the ending that makes it cyclical, then say what it does.'];
const DESC=['Five paragraph cards in the order they are told, and a timeline with five slots from earliest to latest. Drag a card to a slot, or use the buttons.',
 'Four paragraphs from a storm scene and four nested camera frames, from the whole coast to one hand. Drag or tap the paragraphs into frame order.',
 'A paragraph of five sentences and a tension meter. Tap a sentence to give it a line of its own.',
 'Two boxes, structure and language, and eight features of the lighthouse story to sort.',
 'The opening line at the top and three possible endings below. Pick an ending, then pick its effect.'];
const DONE=['Told 4, 1, 2, 3, 5: it starts in the middle, then flashes back.','Wide to close: the focus narrows to her fear.','The turning point stands alone, so the reader stops on it.','All 8 sorted: 4 structure, 4 language.','The ending echoes the opening and shows the change.'];
/* challenge replies by slip tag (the lab keeps the commonest three inline) and paragraph time clues */
const SLIP={def:'Structure is the order and shape of the whole text: where it starts, where it jumps, where the focus goes.',
 chron:'Chronological means told in time order. Jumping back ten years breaks time order.',
 speaker:'A new line for a new speaker is a rule for dialogue. A one-line paragraph of narration is a choice about pace.',
 long:'Length alone is not the reason. The writer isolates the line so the reader stops on that moment.',
 back:'A flashback jumps back in time. Ending on the same image as the opening is cyclical.',
 frame:'A frame narrative is a story told inside another story. Returning to the opening image is cyclical.',
 vague:'"Interesting" says nothing exact. Name the feature and its effect on this reader.',
 cyc:'Cyclical means the ending returns to the opening. Here one story sits inside another: a frame.',
 imr:'In medias res means starting in the middle of action. Letters wrapped round a story are a frame.'};
const CLUE={1:'Climbing towards a dark lamp comes after the flame died.',2:'"Eight years earlier" is a time clue: this is the earliest event.',3:'"Every night after that" follows the gift of the key.',4:'"On the night of the storm" comes before the climb.',5:'"At the top" can only come after the climb.'};
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',GOLD='#b45309',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
/* a small lighthouse for the camera frames */
function tower(g,x,y,h,lit,dk){const w=h*.28;g.fillStyle=dk?'#e2e8f0':'#ffffff';g.strokeStyle=dk?LIGHT:INK;g.lineWidth=1.5;g.beginPath();g.moveTo(x-w*.6,y);g.lineTo(x-w*.4,y-h*.75);g.lineTo(x+w*.4,y-h*.75);g.lineTo(x+w*.6,y);g.closePath();g.fill();g.stroke();
 g.fillStyle='#dc2626';g.fillRect(x-w*.5,y-h*.4,w,h*.1);g.fillStyle=lit?'#fde047':'#334155';g.fillRect(x-w*.35,y-h*.92,w*.7,h*.17);g.strokeRect(x-w*.35,y-h*.92,w*.7,h*.17);g.fillStyle=dk?'#94a3b8':'#475569';g.beginPath();g.moveTo(x-w*.45,y-h*.92);g.lineTo(x,y-h);g.lineTo(x+w*.45,y-h*.92);g.closePath();g.fill()}
return{PARA,ZOOM,ZORDER,PACE,FEAT,OPEN,ENDS,EFF,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,GOLD,F,rr,wrap,tower,SLIP,CLUE}})();

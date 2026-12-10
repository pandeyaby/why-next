/* Data for flagptg (Growth Through Adversity; Personal & Social, Self-Regulation & Resilience, ages 13-14): palette,
   the three wellbeing trajectories after a setback (resilience, recovery, chronic; Bonanno 2004), what people say months
   later, growth statements in the three broad areas (Tedeschi and Calhoun 1996), the working-through order (Tedeschi and
   Calhoun 2004), friends' messages with supportive and minimising replies, scene text and challenge questions. */
const PTGKIT=(()=>{const TYPE='600 ',FACE='px system-ui,-apple-system,Segoe UI,sans-serif',
 PAL={ink:['#111827','#f3f4f6'],soft:['#4b5563','#cbd5e1'],edge:['#9ca3af','#64748b'],card:['#ffffff','#1f2937'],ground:['#f8fafc','#0b1220'],
  good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#991b1b','#fca5a5'],warnbg:['#fee2e2','#450a0a'],focus:['#1d4ed8','#93c5fd'],
  la:['#1d4ed8','#93c5fd'],lb:['#b45309','#fcd34d'],lc:['#7e22ce','#d8b4fe']};
/* scene 0: wellbeing lines over time (t 0-1, level 0-1); the setback is at t = .2 */
const LINES=[{k:'A',col:'la',dash:[],pts:[[0,.8],[.2,.8],[.27,.32],[.45,.42],[.7,.62],[1,.77]]},
 {k:'B',col:'lb',dash:[9,6],pts:[[0,.78],[.2,.78],[.27,.34],[.45,.28],[.7,.26],[1,.24]]},
 {k:'C',col:'lc',dash:[2,5],pts:[[0,.82],[.2,.82],[.25,.64],[.32,.76],[.45,.81],[1,.82]]}];
const STORIES=[['Jaz sleeps badly and feels flat for a couple of weeks after her dad loses his job. Then she is mostly back to her usual self.',2,'resilience: a short dip, then back','Jaz'],
 ['Kai struggles for months after moving away from his friends. Bit by bit he gets back to how he was.',0,'recovery: a long, deep dip that slowly climbs','Kai'],
 ['A year after his parents split up, Remi still feels low most days and has stopped seeing people.',1,'stuck low: this is when to get help','Remi']];
/* scene 1: [what someone says months later, 0 growth / 1 not growth, why] */
const SAYS=[['I found out who I can really lean on.',0,'Closer, more honest relationships are one kind of growth.'],
 ['It was all for the best, so I am not allowed to be sad.',1,'That is toxic positivity: it pushes the hurt away instead of working through it.'],
 ['I am still sad sometimes, and I care more about my friends now.',0,'Sadness and growth can both be true at the same time.'],
 ['I just act like it never happened.',1,'That is denial. Nothing can grow from something you will not look at.'],
 ['I know I can get through hard things now.',0,'A stronger sense that you can cope is growth.'],
 ['Everything happens for a reason.',1,'That is a slogan, not a change in you. It can also make others feel brushed off.']];
const SAYBINS=['Growth','Not growth'];
/* scene 2: [growth statement, area] */
const AREAS=['How I see myself','My relationships','How I see life'];
const GROW=[['I am stronger than I thought.',0],['I can tell my family how I feel now.',1],['I make time for what really matters to me.',2],
 ['I feel more for other people who are struggling.',1],['I enjoy small things more, like a walk with my dog.',2],['I trust myself to cope next time.',0]];
const AREAWHY=['That is about how you see yourself: your own strength.','That is about your relationships with other people.','That is about how you see life: what matters and what you value.'];
/* scene 3: cards in the order they were drawn on screen; RIGHT is the working-through order; the trap is never in it */
const FLOW=['Over time, you notice what has changed in you.','It hurts, and it keeps coming back into your head.','Tell yourself it was for the best and move on.',
 'You work through it: talk to someone you trust, and think about what it means for you.'];
const RIGHT=[1,3,0],TRAP=2;
/* scene 4: friend message, replies [text, tag]; the supportive reply is listed first */
const FRIENDS=[['My parents are splitting up.',[['That sounds really hard. Do you want to talk, or just hang out?','ok'],['At least you will get two birthdays!','atleast'],['Everything happens for a reason.','reason']]],
 ['I did not make the team. I trained all year.',[['That is gutting after all that work. I am here.','ok'],['Others have it way worse than you.','worse'],['Look on the bright side: more free time!','bright']]],
 ['Gran died last week. I cannot stop crying.',[['I am so sorry. Crying makes sense. Do you want me to sit with you?','ok'],['You need to be strong and stop crying.','strong'],['At least she had a long life.','atleast']]]];
const REPLYWHY={atleast:'"At least" skips over how they feel and jumps to a silver lining they did not ask for.',reason:'"Everything happens for a reason" tells them the pain is meant to be. It shuts the talk down.',
 worse:'Comparing pain makes them feel they are not allowed to hurt.',bright:'A bright side offered too soon says their feelings are a problem to fix.',strong:'Crying is a normal part of grief. "Be strong" asks them to hide it.'};
const GOAL=['Match each story to its line. Drag the story onto a line, or tap a letter.','What do people say months later? Is it growth? Drag the card to a box, or tap a box.',
 'Which area of growth is it? Drag the card to a box, or tap a box.','How does growth happen? Tap the steps in order. One card is a trap.','Your friend messages you. Drag the reply that supports them into the chat, or tap it.'];
const TELL=['A chart of wellbeing over time with three lines, A, B and C, that all start level and drop at a setback. A story card sits below.',
 'One card at a time shows what someone says months after a hard time. Two boxes below: Growth and Not growth.',
 'One card at a time shows a growth statement. Three boxes below: How I see myself, My relationships, How I see life.',
 'Four cards about what happens after a hard time. Tap them in the order growth happens. One card is a trap.',
 'A chat. Your friend sends a message, and three replies sit below.'];
const DONE=['All three lines dip at the setback. Resilience is a short dip and a quick return, not a flat line. A line that stays low means get help.',
 'Growth is a real change in you, and it can sit next to sadness. Slogans and pretending are not growth.',
 'Growth shows up in three areas: how you see yourself, your relationships and how you see life.',
 'Growth comes from working through the struggle, not from the bad event itself.',
 'Supporting someone means staying with how they feel, not hurrying them to a bright side.'];
const QS=[{q:'What does resilience mean?',a:'Being upset by a setback, then recovering and carrying on',o:[['Not being upset by setbacks at all','flat'],['Never needing help from anyone','alone']]},
 {q:'Maya says, "I am still sad, but I have learned who my real friends are." Is this growth?',a:'Yes: growth and sadness can both be true',o:[['No: if she is still sad, it is not growth','sad'],['No: it only counts if she is glad it happened','glad']]},
 {q:'Your friend\'s dog has died. Which reply supports them?',a:'I am so sorry. You loved him. Do you want to talk about him?',o:[['At least you can get a new puppy.','atleast'],['Everything happens for a reason.','reason']]},
 {q:'Where does growth after a hard time come from?',a:'Working through it: talking it over and making sense of it',o:[['The bad event itself','event'],['Acting like it never happened','deny']]},
 {q:'"I make time for what really matters now." Which area of growth is this?',a:'How I see life',o:[['My relationships','area'],['It is not growth','notg']]},
 {q:'For weeks your friend has been low most days, stopped seeing anyone and cannot sleep. What do you do?',a:'Help them talk to a trusted adult, their GP or Childline',o:[['Tell them to look on the bright side','bright'],['Wait: hard times always make people grow','wait']]},
 {q:'Does something good always come out of something bad?',a:'No: growth is common but not certain, and the event is still bad',o:[['Yes, if you think positively enough','always'],['Yes, so you should be grateful for it','glad']]}];
return{TYPE,FACE,PAL,LINES,STORIES,SAYS,SAYBINS,AREAS,GROW,AREAWHY,FLOW,RIGHT,TRAP,FRIENDS,REPLYWHY,GOAL,TELL,DONE,QS}})();

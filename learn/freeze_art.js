/* Data for flagfreeze (Red light, green light: stop when it says stop; Personal & Social, ages 3-4).
   Stop-and-go games: on the go signal (green light, music playing) move, jump or dance; the moment the signal says stop
   (red light, music stops) freeze and hold still like a statue until it says go again. Listen for the signal yourself,
   do not just copy the others. Stopping your body when you want to keep going is something you practise.
   DfE (2021) Development Matters, PSED 3 and 4 year olds: self-regulation. */
const FREEZEKIT=(()=>{
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],warnbg:['#FBE5DE','#4A241C'],pick:['#2F55B8','#8FAAF0'],pickbg:['#E3EAFB','#1F2C4D'],
 red:['#C8374A','#EE7A88'],green:['#2E7D32','#8FD18A'],lampoff:['#D9D2C3','#4A443B'],post:['#3A3F4F','#CFC6B6'],
 floor:['#E9C98F','#6B5232'],floorEdge:['#7A5520','#D9B77A'],me:['#2F55B8','#8FAAF0'],pal:['#C8641A','#F2A15E'],
 ice:['#BFE3F2','#3D6B80'],iceEdge:['#2F6D8A','#9FD3E8'],white:['#FFFFFF','#E8E2D6'],
 ted:['#9A6234','#C08A55'],tedin:['#E8C9A0','#E8C9A0']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
/* step 0: meet the signals. Each signal: kind, and what to do */
const MEET=[{sig:'green',n:2},{sig:'red',n:2}];
/* step 1: red light, green light. Signals in order; the figure starts at the left and hops right on go */
const GAME1=['green','green','red','green','red','red','green'];
/* step 2: hold still like a statue: after a stop, the signal stays stop for a while; tap Hold still, not Move */
const HOLD=[{seq:['green','red','red','green']},{seq:['green','red','red','red']},{seq:['red','red','green','red']}];
/* step 3: musical statues: music playing = dance, music stopped = freeze */
const MUSIC=['on','off','on','on','off','off'];
/* step 4: listen, do not copy: friends sometimes get it wrong. sig = the signal, pals = what the friends do */
const COPY=[{sig:'red',pals:'move'},{sig:'green',pals:'move'},{sig:'red',pals:'freeze'},{sig:'green',pals:'freeze'},{sig:'red',pals:'move'}];
/* step 5: Ted the teddy */
const TED=[{s:'The light is red, so I freeze and hold still.',ok:true,why:'Yes! Red means stop. Freeze and hold still, like a statue.'},
 {s:'The light is red, but I want to keep dancing, so I keep going.',ok:false,why:'No. On red you stop, even if you want to keep going. That is the part you practise.'},
 {s:'My friends kept moving on red, so I kept moving too.',ok:false,why:'No. Listen for the signal yourself. Your friends can get it wrong.'},
 {s:'The music stopped, so I froze like a statue.',ok:true,why:'Yes! In musical statues, when the music stops you freeze and hold still.'},
 {s:'I froze on red. Now the light is green, so I can move again.',ok:true,why:'Yes! Stay frozen until the signal says go. Then move again.'}];
const HEAD=['Meet the signals','Red light, green light','Hold still like a statue','Musical statues','Listen, do not copy','Is Ted right?'];
const DONE=['You know the signals: green means go, red means stop.','You moved on green and froze on red.',
 'You held still until the light said go.','You danced to the music and froze when it stopped.',
 'You listened to the signal, not your friends.','Stop when it says stop, and go when it says go.'];
const SAY=['Tap the green light and the red light to see what each one says.',
 'Look at the light. On green, drag your figure forward or tap Move. On red, tap Freeze.',
 'On red, hold still. Tap Hold still while the light stays red. Move only when it is green.',
 'Listen to the music. While it plays, tap Dance. When it stops, tap Freeze.',
 'Look at the light, not your friends. Tap Move or Freeze for what the light says.',
 'Ted the teddy says something about stop and go. Is Ted right?'];
const QS=[{q:'The light turns red. What do you do?',a:'Freeze and hold still',o:[['Keep moving','keep'],['Move faster','keep']]},
 {q:'The music stops in musical statues. What do you do?',a:'Freeze like a statue',o:[['Keep dancing','keep'],['Sit down and chat','keep']]},
 {q:'The light is red, but your friends keep moving. What do you do?',a:'Freeze, because the light says stop',o:[['Keep moving, like my friends','copy'],['Copy the fastest friend','copy']]},
 {q:'You froze on red. When can you move again?',a:'When the light turns green',o:[['Whenever I want','early'],['After one second','early']]},
 {q:'Ted froze on red, then moved when it turned green. Is Ted right?',a:'Yes, move only on go',o:[['No, stay frozen for ever','early'],['No, red means go','swap']]},
 {q:'The light is green. What do you do?',a:'Move, jump or dance',o:[['Freeze and hold still','swap'],['Stop and wait','swap']]}];
return{TONE,FONT,MEET,GAME1,HOLD,MUSIC,COPY,TED,HEAD,DONE,SAY,QS}})();

/* Data and pictures for flagbgwords (Music while you study: songs with words get in the way; Learning to Learn, ages
   9-10). Background words (song lyrics, the TV, chatter) reach the inner voice used for reading and remembering words,
   even when you try to ignore them; steady sounds and music without words get in the way much less; quiet is best for
   word jobs; liking a song does not help. Salame and Baddeley 1982 and 1989; Jones and Macken 1993; Perham and Currie
   2014; Klatte, Bergstrom and Lachmann 2013. The lab's "words kept" counts are a picture of the idea, not measured scores. */
const BWKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the six spelling words held in the thinking space */
const HELD=['because','friend','people','could','would','said'];
/* scene 1 sounds: [name, words in it?, how many held words it knocks out, words it sends in, icon] */
const SOUNDS=[['Quiet',0,0,[],'quiet'],['Fan humming',0,0,[],'fan'],['Piano music',0,1,[],'notes'],['Song with words',1,3,['baby','dance','tonight'],'song'],['TV talking',1,3,['news','weather','goal'],'tv']];
/* scene 3 sort: [label, 1 = has words] */
const SORTS=[['Rain on the window',0],['A song you love',1],['A cartoon on TV',1],['Piano music',0],['Gran on the phone',1],['The washing machine',0]];
const SBINS=['Has words: gets in the way','No words: much less'];
/* scene 4 jobs: [label, 1 = songs with words are fine] */
const JOBS=[['Reading a book',0],['Tidying my room',1],['Learning spellings',0],['Colouring in',1],['Times tables facts',0],['Going for a run',1]];
const JBINS=['Quiet or no words','Songs are fine'];
/* scene 5: [scene, sound, options [text, tag]]; option 0 is right */
const DESKS=[{job:'Reading a book',snd:'tv',say:'The TV is on in the same room.',opts:[['Turn it off or go to a quiet room','ok'],['Turn it up so the words are clear','louder'],['Try harder to ignore it','ignore']]},
 {job:'Learning spellings',snd:'song',say:'Your favourite song is playing.',opts:[['Switch to quiet or music with no singing','ok'],['Keep it on: I like it, so it helps','like'],['Sing along to keep going','words']]},
 {job:'Colouring in a poster',snd:'song',say:'Your favourite song is playing.',opts:[['Keep it on: colouring uses no words','ok'],['Turn it off: work must be silent','strict'],['Turn it off: music never helps','strict']]}];
const ASKS=[{q:'Which gets in the way of reading more?',a:'A quiet song with words',o:[['A loud fan humming','loud'],['They are the same','loud']]},
 {q:'You love this song. Will its words still get in the way of your spellings?',a:'Yes, liking it does not help',o:[['No, liking it helps me focus','like'],['Only if it is a new song','like']]},
 {q:'You try very hard to ignore the TV while you read. What happens?',a:'Its words still get in',o:[['Ignoring it stops the words','ignore'],['It helps you read faster','ignore']]},
 {q:'Which sound is best for learning times tables facts?',a:'Quiet',o:[['A song with words','words'],['A chat show on TV','words']]},
 {q:'You are tidying your room. Is a song with words OK?',a:'Yes, tidying uses no words',o:[['No, never have music on','strict'],['Only if it has no words','strict']]},
 {q:'Gran is chatting on the phone near you while you read. What helps most?',a:'Move to a quiet room',o:[['Turn up the TV to cover it','louder'],['Read the page out loud over her','louder']]},
 {q:'Why do words in the background get in the way?',a:'They reach the inner voice you read with',o:[['Because the sound is too loud','loud'],['Because you do not like them','like']]}];
const INTRO=['When you read or learn words, you say them in your head with your inner voice. Words in a background sound get into that same space, even quiet ones. Try each sound.',
 'Can you stop the words getting in by trying hard not to listen? Try it, then turn the words off.',
 'What matters is whether the sound has words in it. Sort the sounds.',
 'Some jobs use words and some do not. Songs are fine when the job has no words. Sort the jobs.',
 'Use the two questions: does my job use words? Does the sound have words? If both are yes, turn the words off.'];
const ALT=['A child holds six spelling words in a thinking bubble. Pick a background sound to see how many words are kept. Buttons pick each sound.',
 'The song with words is on and knocks words out of the thinking bubble. Buttons try ignoring it or turn the words off.',
 'Six sound cards to sort into has words or no words. Drag a card to a box, or use the buttons.',
 'Six job cards to sort into quiet or no words, and songs are fine. Drag a card to a box, or use the buttons.',
 'Three desks, each with a job and a sound. Choose the best fix with the buttons below the picture.'];
const DONE=['Quiet, the fan and piano kept almost every word. The song and the TV knocked words out.','Ignoring did not stop the words. Turning the words off brought them all back.',
 'Words in a sound get in the way, so rain, piano and the washing machine are the easy ones.','Word jobs want quiet or no words. Songs are fine for jobs with no words.','Two yeses means turn the words off. A job with no words can have songs.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,f){g.font=f;const out=[];let line='';String(t).split(' ').forEach(s=>{const n=line?line+' '+s:s;if(g.measureText(n).width>w&&line){out.push(line);line=s}else line=n});if(line)out.push(line);return out}
/* a child at a desk, seen from the side; returns the point above the head */
function child(g,x,y,s,mood){g.save();g.lineCap='round';g.fillStyle='#fbbf24';g.beginPath();g.arc(x,y-s*.62,s*.2,0,7);g.fill();g.fillStyle='#7c2d12';g.beginPath();g.arc(x,y-s*.68,s*.2,Math.PI,0);g.fill();
 g.fillStyle='#0f766e';rr(g,x-s*.2,y-s*.42,s*.4,s*.42,s*.08);g.fill();g.fillStyle=INK;g.beginPath();g.arc(x+s*.07,y-s*.63,s*.025,0,7);g.fill();
 g.strokeStyle=INK;g.lineWidth=Math.max(1.5,s*.02);g.beginPath();if(mood<0){g.moveTo(x+s*.02,y-s*.53);g.quadraticCurveTo(x+s*.08,y-s*.57,x+s*.14,y-s*.53)}else{g.moveTo(x+s*.02,y-s*.55);g.quadraticCurveTo(x+s*.08,y-s*.5,x+s*.14,y-s*.55)}g.stroke();
 g.fillStyle='#a16207';g.fillRect(x+s*.12,y-s*.18,s*.5,s*.05);g.fillStyle='#ffffff';g.fillRect(x+s*.2,y-s*.25,s*.26,s*.07);g.strokeStyle=RULE;g.strokeRect(x+s*.2,y-s*.25,s*.26,s*.07);g.restore();return{x,y:y-s*.85}}
/* the sound source: a speaker with an icon of the kind of sound */
function source(g,x,y,s,kind,dark){g.save();g.fillStyle=dark?'#334155':'#e2e8f0';rr(g,x-s/2,y-s/2,s,s,s*.18);g.fill();g.strokeStyle=dark?'#94a3b8':'#475569';g.lineWidth=2;g.stroke();
 const c=dark?PALE:INK;g.strokeStyle=c;g.fillStyle=c;g.lineWidth=2.4;
 if(kind==='quiet'){g.beginPath();g.moveTo(x-s*.22,y-s*.22);g.lineTo(x+s*.22,y+s*.22);g.stroke();g.beginPath();g.arc(x,y,s*.28,0,7);g.stroke()}
 if(kind==='fan'){for(let i=0;i<3;i++){const a=i*2.09;g.beginPath();g.ellipse(x+Math.cos(a)*s*.14,y+Math.sin(a)*s*.14,s*.14,s*.06,a,0,7);g.fill()}}
 if(kind==='notes'||kind==='song'){g.beginPath();g.arc(x-s*.12,y+s*.16,s*.08,0,7);g.arc(x+s*.14,y+s*.1,s*.08,0,7);g.fill();g.beginPath();g.moveTo(x-s*.05,y+s*.16);g.lineTo(x-s*.05,y-s*.2);g.lineTo(x+s*.21,y-s*.26);g.lineTo(x+s*.21,y+s*.1);g.stroke();
  if(kind==='song'){g.font=`900 ${Math.round(s*.2)}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('ABC',x,y-s*.38)}}
 if(kind==='tv'){g.strokeRect(x-s*.3,y-s*.22,s*.6,s*.4);g.beginPath();g.moveTo(x-s*.1,y-s*.32);g.lineTo(x,y-s*.22);g.lineTo(x+s*.1,y-s*.32);g.stroke();g.font=`900 ${Math.round(s*.17)}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('blah',x,y-s*.02)}
 g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,HELD,SOUNDS,SORTS,SBINS,JOBS,JBINS,DESKS,ASKS,INTRO,ALT,DONE,rr,lines,child,source}})();

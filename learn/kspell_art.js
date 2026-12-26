/* Data for flagkspell (c or k? Spelling the k sound: cat, kit and duck; English, Phonics & Word Reading, ages 4-6).
   Rules follow DfE (2013) National Curriculum in England, English Appendix 1: Year 1 'The /k/ sound spelt as k rather
   than as c before e, i and y' (Kent, sketch, kit, skin, frisky) and '/k/ spelt ck' straight after a single vowel letter
   in short words; Year 2 'The /s/ sound spelt c before e, i and y' (city, cent), which is why cit would say sit.
   c is the usual spelling before a, o, u and before a consonant (cat, cot, cup, clap, crab). After a consonant or two
   vowel letters the end sound is k (milk, park, book). Borrowed words such as kangaroo, koala and kayak break the rule
   and are left out of the tasks. Pictures are emoji with the word always written underneath. */
const KSKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#475569','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 cc:['#1d4ed8','#93c5fd'],kk:['#9a3412','#fdba74'],ccbg:['#dbeafe','#172554'],kkbg:['#ffedd5','#431407'],mark:['#7c3aed','#c4b5fd'],
 ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: whole words to tap and hear; [word, picture] */
const HEAR=[['cat','\u{1F431}'],['cow','\u{1F404}'],['cup','\u2615'],['key','\u{1F511}'],['king','\u{1F451}'],['kite','\u{1FA81}']];
/* gap scenes: [before gap, after gap, right tile, picture, why (said when the wrong tile goes in)] */
const START=[['','ake','c','\u{1F382}','The letter after the gap is a. Before a, o and u we write c: cake.'],
 ['','ar','c','\u{1F697}','Next comes a, so it is c: car.'],
 ['','orn','c','\u{1F33D}','Next comes o, so it is c: corn.'],
 ['','id','k','\u{1F9D2}','Next comes i. Before e and i we write k: kid.'],
 ['','itten','k','\u{1F408}','Next comes i, so it is k: kitten.'],
 ['','ennel','k','\u{1F3E0}','Next comes e, so it is k: kennel.']];
const MID=[['','lap','c','\u{1F44F}','Next comes l, a consonant. Before a consonant we write c: clap.'],
 ['','rab','c','\u{1F980}','Next comes r, a consonant, so it is c: crab.'],
 ['','lock','c','\u{1F570}','Next comes l, so it is c: clock.'],
 ['s','y','k','\u{1F324}','Next comes y. Before e, i and y we write k: sky.'],
 ['s','ip','k','\u{1F938}','Next comes i, so it is k: skip.'],
 ['s','in','k','\u270B','Next comes i, so it is k: skin.']];
const END=[['du','','ck','\u{1F986}','du has one short vowel, u, just before the end sound, so it is ck: duck.'],
 ['so','','ck','\u{1F9E6}','One short vowel, o, comes just before, so it is ck: sock.'],
 ['ro','','ck','\u{1FAA8}','One short vowel, o, comes just before, so it is ck: rock.'],
 ['mil','','k','\u{1F95B}','l is a consonant. After a consonant we write k: milk.'],
 ['par','','k','\u{1F333}','r is a consonant, so it is just k: park.'],
 ['boo','','k','\u{1F4D6}','Two vowel letters, oo, come before, so it is just k: book.']];
/* scene 2: c or k in front of each stem; [stem, what c makes it say, the k word] */
const SOFT=[['it','sit','kit'],['ing','sing','king'],['eep','seep','keep']];
const RULES={c0:'c before a, o or u',k0:'k before e or i',c:'c before a, o, u or a consonant',k:'k before e, i or y',ck:'ck after one short vowel at the end',kend:'k after a consonant or two vowels'};
const HEAD=['Tap each picture. Listen to the first sound.','Drag c or k into each gap. Or tap a word, then a letter.',
 'Put c, then k, in front of each part. What does the robot read?','Drag c or k into each gap. Look at the letter after the gap.',
 'The k sound at the end: drag ck or k into each gap.'];
const TELL=['Six pictures: cat, cow, cup, key, king and kite.','Six words with a gap at the start: _ake, _ar, _orn, _id, _itten, _ennel, and a c tile and a k tile.',
 'A reading robot and three word parts: it, ing and eep, with a c tile and a k tile.','Six words with a gap: _lap, _rab, _lock, s_y, s_ip, s_in, and a c tile and a k tile.',
 'Six words with a gap at the end: du_, so_, ro_, mil_, par_, boo_, and a ck tile and a k tile.'];
const WON=['c and k make the same sound: k. cat, cow, cup use c; key, king, kite use k.','c goes before a, o and u. k goes before e and i.',
 'c before i or e says s, so cit says sit. That is why we write kit with a k.','c goes before a consonant: clap. k goes before i and y: skip, sky.',
 'ck comes after one short vowel: duck. Just k after a consonant or two vowels: milk, book.'];
const QS=[{q:'Which spelling is right?',a:'cat',o:[['kat','before'],['catt','double']]},
 {q:'Which spelling is right?',a:'kit',o:[['cit','soft'],['kitt','double']]},
 {q:'Which spelling is right?',a:'duck',o:[['duk','endck'],['duc','endc']]},
 {q:'Which spelling is right?',a:'milk',o:[['milck','endk'],['milc','endc']]},
 {q:'Why do we write king, not cing?',a:'c before i says s, so cing would say sing',o:[['k always comes first in a word','always'],['c and k never make the same sound','same']]},
 {q:'Which spelling is right?',a:'clap',o:[['klap','before'],['cklap','endck']]},
 {q:'Which spelling is right?',a:'book',o:[['bouck','endk'],['booc','endc']]}];
function slipFor(tag){let m='Look at the letter after the k sound: c before a, o, u or a consonant; k before e, i or y.';
 if(tag==='before')m='Next comes a, o, u or a consonant, so we write c, as in cat, cup and clap.';
 if(tag==='soft')m='c before i or e says s, as in city. cit would say sit, so kit needs a k.';
 if(tag==='double')m='We do not double the t here. Only ck doubles up the k sound, at the end after one short vowel.';
 if(tag==='endck')m='One short vowel comes just before the end sound, so we write ck: duck, sock.';
 if(tag==='endk')m='A consonant or two vowels come before the end sound, so it is just k: milk, book.';
 if(tag==='endc')m='At the end of a word the k sound is spelt ck or k, not just c.';
 if(tag==='always')m='Most k-sound words start with c (cat, cup, car). k is used before e, i and y.';
 if(tag==='same')m='c and k can make the same sound: cat and kit both start with k.';
 return m}
return{HUE,FONT,HEAR,START,MID,END,SOFT,RULES,HEAD,TELL,WON,QS,slipFor}})();

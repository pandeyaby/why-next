/* Data for flagpoemcmp (Comparing two poems: same theme, different views; English, Reading Comprehension, ages 14-16).
   Poems (both public domain): Alfred, Lord Tennyson, 'The Charge of the Light Brigade' (The Examiner, 9 December 1854),
   written as Poet Laureate after reading The Times report of the charge at Balaclava (25 October 1854) in the Crimean
   War (1853-1856); Wilfred Owen, 'Dulce et Decorum Est', drafted at Craiglockhart War Hospital in 1917 after service on
   the Western Front, revised 1918, published after his death in Poems (1920); its Latin is from Horace, Odes III.2,
   'it is sweet and fitting to die for your country'. Owen was born in Oswestry in 1893. Quotations are checked
   against the first printed texts. Skills: AQA GCSE English Literature 8702 Paper 2 (compare poems; AO2 language,
   form and structure; AO3 context); DfE GCSE English literature subject content (2013): compare texts. */
const PCKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],
 ten:['#1d4ed8','#93c5fd'],tenbg:['#dbeafe','#172554'],owe:['#9f1239','#fda4af'],owebg:['#ffe4e6','#4c0519'],both:['#6d28d9','#c4b5fd'],bothbg:['#ede9fe','#2e1065'],
 hot:['#b45309','#fcd34d'],ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0, Venn sort: [statement, 'ten' | 'both' | 'owe', why] */
const VENN=[['Soldiers die in battle','both','Both poems show soldiers dying in war: this is the shared theme.'],
 ['Calls the soldiers "Noble six hundred"','ten','Tennyson praises the soldiers as noble.'],
 ['Calls dying for your country "The old Lie"','owe','Owen says the old saying that dying for your country is glorious is a lie.'],
 ['Was written about a real war','both','Tennyson wrote about the Crimean War, Owen about the First World War.'],
 ['Commands us to "Honour the charge they made!"','ten','Tennyson tells the reader to honour the charge.'],
 ['Shows one man dying of gas, up close','owe','Owen describes one soldier choking in a gas attack.']];
/* scene 1, quotation to method: [quotation, poet, method key, why] */
const METHODS=[['rep','Repetition'],['sim','Simile'],['imp','Command'],['addr','Direct address'],['ing','List of -ing verbs']];
const QUOTES=[['"Cannon to right of them, / Cannon to left of them"','Tennyson','rep','"Cannon" again and again surrounds the soldiers with guns.'],
 ['"Bent double, like old beggars under sacks"','Owen','sim','"like" compares the young soldiers to old beggars: they look broken.'],
 ['"Honour the Light Brigade"','Tennyson','imp','The command tells the reader what to feel: honour.'],
 ['"guttering, choking, drowning"','Owen','ing','Three -ing verbs make the dying feel like it is still going on.'],
 ['"My friend, you would not tell with such high zest"','Owen','addr','Owen speaks straight to the reader as "My friend".']];
/* scene 2, connectives: [sentence with ___, 'sim' | 'dif', why] */
const LINKS=[['Tennyson writes about a whole brigade of six hundred, ___ Owen focuses on one dying man.','dif','A whole brigade against one man is a difference.'],
 ['Tennyson repeats "Death" to show the danger, and ___ Owen repeats "drowning" to show the horror.','sim','Both poets use repetition to stress death: a similarity.'],
 ['Tennyson wrote from a newspaper report, ___ Owen fought in the war himself.','dif','Far away against being there is a difference.'],
 ['Tennyson includes the shouted order "Forward, the Light Brigade!", and ___ Owen includes the shouted warning "Gas! GAS! Quick, boys!".','sim','Both poets use a shout in direct speech to put us in the moment: a similarity.']];
const LINKW={sim:'similarly',dif:'whereas'};
/* scene 3, paragraph strips in the right order: [label, text] */
const PARA=[['Point','Both poets write about soldiers dying, but Tennyson presents death in battle as glorious, whereas Owen presents it as horrific.'],
 ['Tennyson','Tennyson\'s command "Honour the charge they made!" tells the reader that the deaths deserve praise.'],
 ['Owen','In contrast, Owen\'s simile "like old beggars under sacks" strips the soldiers of glory and shows them broken.'],
 ['Context','The difference may come from experience: Tennyson wrote from a report, whereas Owen had fought on the Western Front.'],
 ['Judgement','So Tennyson asks us to admire the charge, while Owen warns us not to believe "The old Lie".']];
const SHUF=[2,4,0,3,1];
/* scene 4, context: [sentence, helps the comparison?, why] */
const CTX=[['Owen saw a gas attack on the Western Front, so "I saw him drowning" is an eyewitness account.',1,'It explains why Owen writes in the first person, as a witness.'],
 ['Owen was born in Oswestry in 1893.',0,'True, but it explains nothing about how either poem is written.'],
 ['Tennyson was Poet Laureate, writing for the nation weeks after the charge, which helps explain his public, praising tone.',1,'It links his job to the poem\'s praising, public voice.'],
 ['The Crimean War lasted from 1853 to 1856.',0,'True, but on its own it says nothing about either poem.']];
const HEAD=['Drag each card to Tennyson, Both or Owen, or tap a part of the circles.','Drag each quotation to the method it uses, or tap a method.',
 'Drag each sentence to the word that fills its gap, or tap the word.','Tap the sentences in the order they should go in the paragraph.','Tap the two pieces of context that help the comparison.'];
const TELL=['Two overlapping circles: Tennyson on the left, Owen on the right, Both in the middle. Six cards to sort, one at a time.',
 'Five quotations, one at a time, and five methods.','Four comparison sentences with a gap, one at a time, and two words: similarly and whereas.',
 'Five sentences from a comparison paragraph, in a muddled order.','Four facts about the poems and poets.'];
const WON=['Same theme, different attitude: both poems are about soldiers dying, but Tennyson honours it and Owen calls it a lie.',
 'Comparing poems means comparing methods, not just what happens: repetition, simile, command, address and -ing verbs.',
 'Use similarly for a likeness and whereas or in contrast for a difference. The connective must match the idea.',
 'An integrated paragraph: a point about both poems, evidence from each, context that explains, then a judgement.',
 'Good context explains a choice in the poem. A fact that explains nothing earns nothing.'];
const QS=[{q:'Which sentence compares methods, not just content?',a:'Tennyson\'s repeated "Cannon" traps the soldiers, whereas Owen\'s simile "like old beggars" shows them broken',o:[['Tennyson\'s soldiers ride into a valley and Owen\'s soldiers march through sludge','content'],['Both poems are about war','vague']]},
 {q:'What is the best way to organise a comparison essay?',a:'Compare both poems in every paragraph',o:[['All about Tennyson, then all about Owen','bolt'],['Write mostly about the poem you like best','onesided']]},
 {q:'"Tennyson calls the soldiers noble. Similarly, Owen calls their deaths a lie." What is wrong?',a:'It is a difference, so it needs whereas or in contrast',o:[['Nothing, it is correct','similar'],['It should start with Also','also']]},
 {q:'Which use of context is strongest?',a:'Owen saw a gas attack, which is why "I saw him drowning" reads as an eyewitness account',o:[['Owen was born in Oswestry in 1893','bio'],['The First World War lasted four years','fact']]},
 {q:'Which quotation is best to embed in a comparison?',a:'A short phrase such as "The old Lie"',o:[['The whole last stanza of Owen\'s poem','long'],['No quotation, just your own summary','none']]},
 {q:'A student writes: "Tennyson uses repetition." What is missing?',a:'The effect: what the repetition makes the reader think or feel',o:[['The line number','line'],['The name of a second technique','spot']]},
 {q:'Two poems share a theme. What should you look for first?',a:'How their attitudes to it agree or differ',o:[['Which poem is longer','length'],['Whether both poems rhyme','surface']]}];
return{HUE,FONT,VENN,METHODS,QUOTES,LINKS,LINKW,PARA,SHUF,CTX,HEAD,TELL,WON,QS}})();

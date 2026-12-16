/* Data, maths and pictures for flagpftree (Prime factors: factor trees, HCF and LCM; Maths, ages 11-12).
   Split a number into factor pairs until every branch ends in a prime; any tree gives the same primes (the unique
   factorisation property, the fundamental theorem of arithmetic); write the product in index form; put the primes of
   two numbers in a Venn diagram, where the shared primes multiply to the HCF and all the primes to the LCM; and tell
   HCF stories (biggest equal pieces) from LCM stories (next time together). Sources: DfE (2013) National Curriculum
   in England, Mathematics KS3 Number ('use the concepts and vocabulary of prime numbers, factors, multiples, common
   factors, common multiples, highest common factor, lowest common multiple, prime factorisation, including using
   product notation and the unique factorisation property'); CCSS 6.NS.B.4; NCETM KS3 secondary materials;
   Zazkis and Campbell (1996) JRME 27(5): 540-563 on prime decomposition. */
const PFKIT=(()=>{
const HUE={ink:['#111827','#f8fafc'],mute:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],line:['#6b7280','#94a3b8'],
 a:['#1d4ed8','#93c5fd'],abg:['#dbeafe','#1e3a8a'],b:['#be123c','#fda4af'],bbg:['#ffe4e6','#4c0519'],mid:['#6d28d9','#c4b5fd'],midbg:['#ede9fe','#2e1065'],
 prime:['#166534','#86efac'],primebg:['#dcfce7','#14532d'],yes:['#166534','#86efac'],yesbg:['#dcfce7','#14532d'],oops:['#b91c1c','#fca5a5'],pick:['#b45309','#fcd34d'],pickbg:['#fef3c7','#422006']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const isPrime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
/* every prime factor, smallest first: 60 -> [2,2,3,5] */
const primes=n=>{const out=[];for(let d=2;n>1;)if(n%d===0){out.push(d);n/=d}else d++;return out};
/* factor pairs a × b with 1 < a <= b (the two smallest and the most balanced), plus the 1 × n trap first */
const pairs=n=>{const all=[];for(let a=2;a*a<=n;a++)if(n%a===0)all.push([a,n/a]);const pick=all.length>3?[all[0],all[1],all[all.length-1]]:all;return [[1,n],...pick]};
const gcd=(a,b)=>b?gcd(b,a%b):a,count=(l,p)=>l.filter(q=>q===p).length;
/* trees: a node is {v, kids}; leaves are the numbers not split yet; full() splits by the smallest prime each time */
const leaves=n=>n.kids?n.kids.flatMap(leaves):[n],depth=n=>n.kids?1+Math.max(...n.kids.map(depth)):0;
const full=v=>{if(isPrime(v))return{v};const p=primes(v)[0];return{v,kids:[{v:p},full(v/p)]}};
const SUP=['⁰','¹','²','³','⁴','⁵','⁶','⁷','⁸','⁹'];
/* index form: [2,2,2,3,3,5] -> '2³ × 3² × 5' */
const indexForm=ps=>[...new Set(ps)].map(p=>{const k=ps.filter(q=>q===p).length;return k>1?p+SUP[k]:String(p)}).join(' × ');
const TREE=[60,84],SAME=72,FIRSTS=[[2,36],[3,24],[4,18],[6,12],[8,9]],INDEX=[360,200,196],PAIRS=[[12,18],[24,60]];
/* step 4: stories; [story, 0 HCF or 1 LCM, numbers, answer, why] */
const STORY=[['Buses leave every 12 min and every 18 min. They both leave at 9:00. When do they next leave together?',1,[12,18],36,'The next time together is the lowest common multiple: 36 minutes, so 9:36.'],
 ['Cut a 24 cm and a 36 cm ribbon into equal pieces, as long as possible, with none left over.',0,[24,36],12,'The longest equal piece is the highest common factor: 12 cm.'],
 ['Bread rolls come in packs of 6 and paper cases in packs of 8. What is the smallest number of each you can buy to match?',1,[6,8],24,'The smallest number in both counts is the LCM: 24 rolls and 24 cases.'],
 ['Share 30 apples and 45 pears into identical bags, with the most bags possible.',0,[30,45],15,'The most bags is the HCF: 15 bags, each with 2 apples and 3 pears.'],
 ['Two lights flash together, then every 4 s and every 10 s. When do they next flash together?',1,[4,10],20,'The next time together is the LCM: 20 seconds.'],
 ['Cover a 12 m by 20 m floor with the biggest equal square tiles, without cutting any.',0,[12,20],4,'The biggest square side that fits both lengths is the HCF: 4 m.']];
const HEAD=['Tap a number that is not prime, then tap a factor pair to split it. Stop when every branch ends in a prime.',
 'Pick a first split for 72. The lab finishes the tree. Try 3 different first splits.','Write the primes in index form: tap ▲ or ▼ to set each power, then tap Check.',
 'Tap where each prime of the first number goes: only in it, or in both. Then pick the HCF and the LCM.','HCF or LCM? Drag the story to a box, or tap a box.'];
const SAY=['A factor tree: the number at the top, with branches down to primes. Factor pairs to choose appear below.','First splits for 72 at the top, the finished tree below, and the primes each tree gave.',
 'A number as a product of primes, with a power to set for each prime and a Check button.','A Venn diagram: primes only in the first number, in both, and only in the second.','A story card, and two boxes: HCF and LCM.'];
const DONE=['Every branch ends in a prime: that list of primes is the prime factorisation.','Every tree for 72 ends in the same primes: 2 × 2 × 2 × 3 × 3. A number has only one prime factorisation.',
 'Index form counts repeats: three 2s is 2³, which is 2 × 2 × 2 = 8, not 2 × 3.','HCF: multiply the primes in the middle. LCM: multiply every prime in the diagram.',
 'Biggest equal pieces or groups: HCF. Next time together, or smallest number in both: LCM.'];
/* a story put in the wrong box: [put in HCF, put in LCM] */
const WRONG=['This story asks when two repeating things happen together again, or for the smallest number in both. That is the LCM.','This story wants the biggest equal pieces or groups that fit both numbers exactly. That is the HCF.'];
/* challenge slip messages, by tag (more are in flag_pftree.js) */
const SLIP={notprime:'Some of those factors are not prime. Keep splitting until every factor is prime: 60 = 2 × 2 × 3 × 5.',
 unique:'Every factor tree for a number ends in the same primes. Only the order of the splits changes.',
 lowpow:'2 × 3 = 6 is a common factor, but not the highest. Both numbers have at least two 2s, so the HCF is 2² × 3 = 12.',
 swap:'That is the other one. The HCF is the biggest number that divides both; the LCM is the smallest number both divide into.'};
const QS=[{q:'Which is 60 written as a product of prime factors?',a:'2² × 3 × 5',o:[['2 × 3 × 10','notprime'],['4 × 15','notprime']],n:60},
 {q:'Is 1 one of the prime factors of 12?',a:'No: 1 is not a prime number',o:[['Yes: 1 goes into every number','one'],['Yes: 12 = 1 × 2 × 2 × 3','one']],n:12},
 {q:'What is 2³?',a:'8',o:[['6','index'],['5','index']],n:8},
 {q:'What is the HCF of 12 and 18?',a:'6',o:[['2','smallest'],['36','swap']],pair:[12,18]},
 {q:'What is the LCM of 12 and 18?',a:'36',o:[['216','times'],['6','swap']],pair:[12,18]},
 {q:'Two people draw different factor trees for 90. What do they find?',a:'The same primes: 2 × 3² × 5',o:[['Different primes','unique'],['Different primes if one starts with 9 × 10','unique']],n:90},
 {q:'Two lights flash every 4 s and every 6 s. They flash together now. When do they next flash together?',a:'After 12 s',o:[['After 24 s','times'],['After 2 s','swap']],pair:[4,6]},
 {q:'24 = 2³ × 3 and 60 = 2² × 3 × 5. What is their HCF?',a:'2² × 3 = 12',o:[['2³ × 3 × 5 = 120','swap'],['2 × 3 = 6','lowpow']],pair:[24,60]}];
/* a tree node: a box for a number that splits, a double ring for a prime */
function node(k,x,y,r,v,prime,sel,H,px){k.save();k.lineWidth=prime?3:2.5;if(prime){k.fillStyle=H.primebg;k.strokeStyle=H.prime;k.beginPath();k.arc(x,y,r,0,7);k.fill();k.stroke();k.beginPath();k.arc(x,y,r-5,0,7);k.stroke()}
 else{k.fillStyle=sel?H.pickbg:H.card;k.strokeStyle=sel?H.pick:H.line;k.lineWidth=sel?4:2.5;k.beginPath();k.rect(x-r*1.15,y-r*.8,r*2.3,r*1.6);k.fill();k.stroke()}
 k.fillStyle=prime?H.prime:H.ink;k.font=`800 ${px}${FONT}`;k.textAlign='center';k.textBaseline='middle';k.fillText(String(v),x,y+1);k.restore()}
return {gcd,count,leaves,depth,full,WRONG,SLIP,HUE,FONT,isPrime,primes,pairs,indexForm,SUP,TREE,SAME,FIRSTS,INDEX,PAIRS,STORY,HEAD,SAY,DONE,QS,node}})();

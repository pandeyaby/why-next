/* Data, bar-model puzzles and palette for flagfracamt (Fractions of amounts (harder); Mathematics, ages 8-9).
   Two-step method for non-unit fractions of quantities (divide by denominator for the unit fraction, multiply by
   numerator), bar-model word problems, finding the complement/remainder, and working backwards from a known part to
   the whole. Sources: DfE (2013) National Curriculum in England, Mathematics Year 3 & Year 4 Fractions ('solve
   problems involving increasingly harder fractions to calculate quantities, and fractions to divide quantities,
   including non-unit fractions where the answer is a whole number'); NCETM Primary Mastery PD Materials Spine 3.4;
   White Rose Maths Year 4 Fractions block. */
const FRACAMTKIT = (() => {
  const PAL = {
    ink: ['#111827', '#f8fafc'],
    mute: ['#374151', '#cbd5e1'],
    bg: ['#f8fafc', '#0f172a'],
    card: ['#ffffff', '#1e293b'],
    line: ['#475569', '#94a3b8'],
    bar: ['#e2e8f0', '#334155'],
    shade: ['#1d4ed8', '#60a5fa'],
    shadebg: ['#dbeafe', '#1e3a8a'],
    rest: ['#0f766e', '#5eead4'],
    restbg: ['#ccfbf1', '#134e4a'],
    gold: ['#b45309', '#fbbf24'],
    goldbg: ['#fef3c7', '#451a03'],
    ok: ['#166534', '#86efac'],
    okbg: ['#dcfce7', '#14532d'],
    bad: ['#b91c1c', '#fca5a5'],
    badbg: ['#fee2e2', '#450a0a'],
  };
  const FONT = 'px system-ui,-apple-system,Segoe UI,sans-serif';

  const UNIT_JOBS = [
    { total: 20, den: 5, num: 3, opts: [3, 5, 4], unit: 4 },
    { total: 24, den: 6, num: 5, opts: [5, 6, 4], unit: 4 },
  ];

  const SHADE_JOBS = [
    { total: 20, den: 5, num: 3, unit: 4, ans: 12 },
    { total: 18, den: 3, num: 2, unit: 6, ans: 12 },
    { total: 30, den: 6, num: 5, unit: 5, ans: 25 },
  ];

  const WORD_JOBS = [
    { story: 'A bag has 24 sweets. 3/8 are red. How many are red?', total: 24, den: 8, num: 3, unit: 3, ans: 9, choices: [3, 9, 15, 8] },
    { story: '28 pupils are in class. 3/4 brought homework. How many?', total: 28, den: 4, num: 3, unit: 7, ans: 21, choices: [7, 21, 12, 24] },
  ];

  const REST_JOBS = [
    { story: '24 sweets in a bag. 3/8 are red. How many are NOT red?', total: 24, den: 8, num: 3, unit: 3, ans: 15, choices: [9, 15, 16, 21] },
    { story: '35 stickers in a pack. 2/5 are gold. How many are NOT gold?', total: 35, den: 5, num: 2, unit: 7, ans: 21, choices: [14, 21, 7, 28] },
  ];

  const REV_JOBS = [
    { story: '3/5 of a ribbon is 12 cm. How long is the WHOLE ribbon?', den: 5, num: 3, part: 12, unit: 4, whole: 20, choices: [15, 20, 36, 12] },
    { story: '2/3 of a box of apples is 14. How many in the WHOLE box?', den: 3, num: 2, part: 14, unit: 7, whole: 21, choices: [21, 28, 18, 42] },
  ];

  const SAY = [
    'Step 1: Choose how many equal parts to split the bar into, to find the unit fraction first.',
    'Step 2: Tap the bar boxes to shade the numerator parts and multiply to find the total.',
    'Step 3: Use the bar model to solve two word problems with non-unit fractions.',
    'Step 4: Find the unshaded part left over in two bar-model problems.',
    'Step 5: Work backwards from a known part to find the whole amount.',
    'Challenge: Solve 5 fraction-of-amounts problems and watch out for classic traps.',
  ];

  const DONE = [
    'Great: always divide by the denominator first to find one equal part! ',
    'Two-step method mastered: divide by the denominator, then multiply by the numerator! ',
    'Both word problems solved cleanly with equal-part bars! ',
    'Brilliant: you found the unshaded fraction left over both times! ',
    'Reverse bar models cracked: divide the given part by the numerator, then multiply by the denominator! ',
  ];

  const QS = [
    {
      q: 'What is 3/5 of 35?',
      a: '21 (35 ÷ 5 = 7, then 7 × 3 = 21)',
      o: [
        ['7 (stopping after finding 1/5)', 'stop_unit'],
        ['15 (multiplying 3 × 5)', 'mul_den'],
      ],
    },
    {
      q: 'A class has 32 pupils. 5/8 walk to school. How many walk?',
      a: '20 pupils (32 ÷ 8 = 4, then 4 × 5 = 20)',
      o: [
        ['4 pupils (only 1/8 of the class)', 'stop_unit'],
        ['12 pupils (the 3/8 who do not walk)', 'wrong_part'],
      ],
    },
    {
      q: 'There are 36 biscuits in a tin. 2/9 are chocolate. How many are NOT chocolate?',
      a: '28 biscuits (2/9 is 8, so the other 7/9 is 36 − 8 = 28)',
      o: [
        ['8 biscuits (that is the chocolate part)', 'wrong_part'],
        ['18 biscuits (dividing 36 by 2)', 'div_num'],
      ],
    },
    {
      q: '3/4 of a jar of marbles is 18. How many marbles are in the WHOLE jar?',
      a: '24 marbles (18 ÷ 3 = 6 for 1/4, then 6 × 4 = 24)',
      o: [
        ['13 or 14 marbles (trying to divide 18 by 4)', 'rev_div'],
        ['72 marbles (multiplying 18 × 4 without dividing by 3)', 'mul_den'],
      ],
    },
    {
      q: 'To find 4/7 of 42, which first step is right?',
      a: 'Divide 42 by 7 to find 1/7 (= 6), then multiply by 4 (= 24)',
      o: [
        ['Divide 42 by 4 first, then multiply by 7', 'div_num'],
        ['Multiply 42 by 7 first, then divide by 4', 'mul_den'],
      ],
    },
  ];

  return { PAL, FONT, UNIT_JOBS, SHADE_JOBS, WORD_JOBS, REST_JOBS, REV_JOBS, SAY, DONE, QS };
})();

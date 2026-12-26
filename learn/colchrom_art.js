/* Data, chemistry model and visuals for flagcolchrom (Column chromatography for purification; Science, ages 17-18).
   Packing a wet silica gel column without drying/cracking, polar stationary phase (Si-OH) vs mobile phase polarity,
   choosing an eluent so bands neither stall nor co-elute, collecting numbered fractions, and checking fractions by TLC
   before pooling pure product. Sources: OCR A-Level Chemistry A (H432) Module 6.3.1 Chromatography; AQA A-Level
   Chemistry (7405) 3.3.16 Chromatography; Clayden, Greeves & Warren, Organic Chemistry (2nd ed.) Ch. 3; Zubrick,
   The Organic Chem Lab Survival Manual (10th ed.) Ch. 29 Column Chromatography. */
const COLCHROMKIT = (() => {
  const TONE = {
    ink: ['#111827', '#f8fafc'],
    mute: ['#374151', '#cbd5e1'],
    bg: ['#f8fafc', '#0f172a'],
    card: ['#ffffff', '#1e293b'],
    line: ['#475569', '#94a3b8'],
    glass: ['#e2e8f0', '#334155'],
    silica: ['#f1f5f9', '#475569'],
    sand: ['#d97706', '#fbbf24'],
    bandA: ['#b45309', '#fbbf24'],
    bandAbg: ['#fef3c7', '#451a03'],
    bandB: ['#0f766e', '#5eead4'],
    bandBbg: ['#ccfbf1', '#134e4a'],
    mix: ['#6d28d9', '#c4b5fd'],
    mixbg: ['#ede9fe', '#2e1065'],
    solv: ['#1d4ed8', '#93c5fd'],
    solvbg: ['#dbeafe', '#1e3a8a'],
    ok: ['#166534', '#86efac'],
    okbg: ['#dcfce7', '#14532d'],
    bad: ['#b91c1c', '#fca5a5'],
    badbg: ['#fee2e2', '#450a0a'],
  };
  const FONT = 'px system-ui,-apple-system,Segoe UI,sans-serif';

  const PACK_STEPS = [
    { id: 'plug', label: 'Cotton plug + sand', hint: 'First stop silica from leaking through the tap.' },
    { id: 'slurry', label: 'Wet silica slurry', hint: 'Pack wet silica with eluent so no air cracks form.' },
    { id: 'load', label: 'Thin sample band', hint: 'Load a thin, concentrated layer of crude mixture on top.' },
    { id: 'eluent', label: 'Sand + top eluent', hint: 'Add a sand cap and eluent so the silica never runs dry.' },
  ];

  const MIXES = [
    {
      name: 'Leaf pigments',
      a: { name: 'Beta-carotene', pol: 'Less polar (hydrocarbon)', rf: 0.78 },
      b: { name: 'Chlorophyll', pol: 'More polar (O & N groups)', rf: 0.24 },
      first: 0,
    },
    {
      name: 'Oxidation reaction',
      a: { name: 'Fluorene', pol: 'Less polar (no C=O)', rf: 0.72 },
      b: { name: 'Fluorenone', pol: 'More polar (polar C=O)', rf: 0.30 },
      first: 0,
    },
  ];

  const SOLVENTS = [
    {
      id: 'hex',
      label: '100% Hexane',
      sub: 'Very non-polar',
      posA: 0.22,
      posB: 0.08,
      verdict: 'Too non-polar: both bands barely move, wasting time and solvent.',
      good: false,
    },
    {
      id: 'mix20',
      label: '20% EtOAc / Hexane',
      sub: 'Medium polarity',
      posA: 0.80,
      posB: 0.34,
      verdict: 'Clean separation! Less polar A is far ahead of polar B.',
      good: true,
    },
    {
      id: 'etoac',
      label: '100% Ethyl acetate',
      sub: 'Very polar',
      posA: 0.88,
      posB: 0.82,
      verdict: 'Too polar: eluent displaces both bands at once, so they co-elute.',
      good: false,
    },
  ];

  const TUBES = [
    { n: 1, kind: 'solv', label: 'Solvent', spots: [] },
    { n: 2, kind: 'A', label: 'Pure A', spots: [0.74] },
    { n: 3, kind: 'A', label: 'Pure A', spots: [0.74] },
    { n: 4, kind: 'mix', label: 'Mixed A+B', spots: [0.74, 0.28] },
    { n: 5, kind: 'B', label: 'Pure B', spots: [0.28] },
    { n: 6, kind: 'B', label: 'Pure B', spots: [0.28] },
  ];

  const SAY = [
    'Step 1: Pack and load the glass column in the right order without letting the silica dry out.',
    'Step 2: Choose which compound elutes first from a polar silica column.',
    'Step 3: Test all three solvents to see how eluent polarity controls band separation.',
    'Step 4: Open the tap and collect 6 numbered test-tube fractions as bands exit the column.',
    'Step 5: Read the TLC plate and pool only the pure product A tubes into the flask.',
    'Challenge: Test your column chromatography judgement on 5 lab problems.',
  ];

  const DONE = [
    'Column packed cleanly with a thin sample band and wet silica bed! ',
    'Spot on: the less polar compound interacts less with polar silica and elutes first! ',
    'All three solvents tested: medium polarity separates bands without stalling or co-elution! ',
    'Six numbered fractions collected so the mixed overlap stays isolated in tube 4! ',
    'Only tubes 2 and 3 pooled: pure product A with no contamination from B! ',
  ];

  const QS = [
    {
      q: 'What happens if the eluent level drops below the top of the silica gel during a run?',
      a: 'Air enters and cracks the silica bed, causing channelling and blurred bands',
      o: [
        ['The silica gets drier and separates the bands even more sharply', 'dry_crack'],
        ['Only the solvent evaporates; the bands stay perfectly level', 'dry_crack'],
      ],
    },
    {
      q: 'A reaction mixture has non-polar product X and polar by-product Y on a polar silica column. Which elutes first?',
      a: 'Non-polar X, because it adsorbs less strongly to the polar Si-OH surface',
      o: [
        ['Polar Y, because polar silica pushes polar molecules down faster', 'polar_first'],
        ['Both exit at the exact same time regardless of polarity', 'polar_first'],
      ],
    },
    {
      q: 'Both bands race down the column together as one overlapping stripe. How should you change the eluent?',
      a: 'Use a less polar eluent so the bands move more slowly and separate',
      o: [
        ['Use an even more polar eluent to push the faster band further ahead', 'too_polar'],
        ['Collect everything in one large beaker instead of test tubes', 'one_flask'],
      ],
    },
    {
      q: 'TLC of your fractions shows: Tube 2 has one spot (Rf 0.7), Tube 3 has two spots (Rf 0.7 and 0.3), Tube 4 has one spot (Rf 0.3). Which tube(s) give pure high-Rf product?',
      a: 'Only Tube 2; Tube 3 is a mixed overlap and would contaminate the product',
      o: [
        ['Tubes 2 and 3 together, to keep as much yield as possible', 'pool_mix'],
        ['Tube 4, because lower Rf means higher purity', 'tlc_rf'],
      ],
    },
    {
      q: 'Why is column chromatography used instead of analytical TLC when you need 2 g of pure product?',
      a: 'Column chromatography is preparative: you collect separated fractions and evaporate the solvent',
      o: [
        ['TLC cannot separate mixtures of two compounds at all', 'tlc_rf'],
        ['Column chromatography collects all components in one single flask automatically', 'one_flask'],
      ],
    },
  ];

  return { TONE, FONT, PACK_STEPS, MIXES, SOLVENTS, TUBES, SAY, DONE, QS };
})();

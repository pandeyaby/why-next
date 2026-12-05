"""Parent-facing cluster summaries for the secondary extension.

One paragraph per (domain, ageRangeStart) group occupied by new topics, written
from the topics actually in each group, in the style of data/clusters.json.
"""
CLUSTERS = {
# ---------------- Algebra
("Algebra", 11): "Your child is starting formal algebra — using letters to stand for unknown numbers, turning word descriptions into expressions, spotting when two expressions are equivalent, and thinking of an equation as a balance.",
("Algebra", 12): "Your child is getting more fluent with algebra — expanding brackets that involve negative numbers, substituting negative values into expressions, rewriting expressions to show what they mean, and solving word problems with linear equations.",
("Algebra", 13): "Your child is extending their number sense into algebra — using the laws of exponents, including zero and negative powers, working with square and cube roots and scientific notation, and seeing why a straight line has a constant slope.",
("Algebra", 14): "Your child is building core algebra skills — solving and rearranging equations, writing equations of lines, solving pairs of simultaneous equations, multiplying and factorising polynomials, and solving simple quadratics.",
("Algebra", 15): "Your child is deepening their algebra — completing the square and using the quadratic formula, simplifying surds and algebraic fractions, graphing inequalities, and working with fractional exponents and exponential graphs.",
("Algebra", 16): "Your child is tackling advanced algebra — dividing polynomials, solving quadratic inequalities and rational equations, splitting fractions into partial fractions, summing arithmetic and geometric series, and expanding brackets with the binomial theorem.",
("Algebra", 17): "Your child is learning to prove results about series — using proof by induction, summing series by the method of differences, seeing why the harmonic series grows without limit, and expanding brackets raised to fractional or negative powers.",
# ---------------- Calculus
("Calculus", 16): "Your child is beginning calculus — understanding the derivative as an instantaneous rate of change, differentiating to find gradients, tangents and turning points, solving optimisation problems, and integrating to find areas and accumulated change.",
("Calculus", 17): "Your child is mastering calculus techniques — the chain, product and quotient rules, integration by substitution and by parts, differential equations, Maclaurin series, and calculus with parametric, polar and hyperbolic functions.",
# ---------------- Data & Statistics
("Data & Statistics", 11): "Your child is learning what statistics is for — asking questions that have variable answers, sorting data into types, drawing dot plots and histograms, and measuring spread with the mean absolute deviation.",
("Data & Statistics", 12): "Your child is learning to summarise data — finding averages from frequency tables, choosing the most suitable average when there are outliers, and understanding the difference between a population and a sample.",
("Data & Statistics", 13): "Your child is learning to collect and summarise data well — using quartiles, box plots and two-way tables, choosing random samples and spotting bias, and recognising misleading graphs and statistics.",
("Data & Statistics", 14): "Your child is learning to compare sets of data — using box plots and cumulative frequency graphs, describing the shape of a distribution, and understanding why results vary from one sample to another.",
("Data & Statistics", 15): "Your child is learning to measure and question data — calculating standard deviation, spotting outliers, reading histograms with unequal bars, interpreting correlation, and telling surveys, experiments and observational studies apart.",
("Data & Statistics", 16): "Your child is learning how statisticians draw conclusions — fitting regression lines, using the normal distribution, and following the logic of a hypothesis test with hypotheses, significance levels, p-values and critical regions.",
("Data & Statistics", 17): "Your child is learning advanced statistical testing — t-tests and confidence intervals, chi-squared tests, tests for correlation and for Poisson rates, the risk of wrong conclusions, and how to choose the right test for the data.",
# ---------------- Functions & Modeling
("Functions & Modeling", 13): "Your child is meeting the idea of a function — a rule giving exactly one output for each input — comparing functions shown as tables, graphs and equations, and telling linear from nonlinear relationships.",
("Functions & Modeling", 14): "Your child is learning to describe and use functions — writing function notation, finding domain and range, reading key features of graphs, calculating average rates of change, and building linear models from real situations.",
("Functions & Modeling", 15): "Your child is learning to model the world with functions — comparing linear and exponential growth, modelling growth and decay, finding inverse and composite functions, transforming graphs, and following the full modelling cycle.",
("Functions & Modeling", 16): "Your child is learning to test models against data — using logarithms to undo exponentials, straightening curved data to test a relationship, judging fits with residuals, and modelling with quadratic functions.",
("Functions & Modeling", 17): "Your child is exploring new families of functions — describing curves and motion with parametric equations, and learning the hyperbolic functions sinh, cosh and tanh, their identities and inverses, and the hanging-chain curve.",
# ---------------- Geometry
("Geometry", 12): "Your child is learning to explain their geometry — solving angle problems and giving a clear reason, such as angles on a straight line or in a triangle, for every step.",
("Geometry", 13): "Your child is learning more geometry vocabulary and measurement — using bearings to describe direction, naming the parts of a circle such as chords, arcs and tangents, and finding the surface area of prisms and cylinders.",
("Geometry", 14): "Your child is learning to reason and prove in geometry — using precise definitions, proving facts about angles and Pythagoras' theorem, combining transformations, working with similar shapes, and starting trigonometry.",
("Geometry", 15): "Your child is building a full toolkit for shapes and triangles — proving congruence and similarity, using the sine and cosine rules and exact trig values, applying circle theorems, and writing the equation of a circle.",
("Geometry", 16): "Your child is extending geometry into new systems — measuring angles in radians, solving trigonometric equations, proving circle theorems, using vectors in three dimensions, and meeting polar coordinates and conic sections.",
("Geometry", 17): "Your child is studying advanced geometry — equations of lines and planes in 3-D with dot and cross products, double-angle formulae, sketching curves in polar coordinates, and the properties of ellipses, parabolas and hyperbolas.",
# ---------------- Matrices & Complex Numbers
("Matrices & Complex Numbers", 16): "Your child is meeting two new kinds of mathematical object — matrices, used to transform shapes and solve systems of equations, and complex numbers, which extend the number line so that every quadratic has solutions.",
("Matrices & Complex Numbers", 17): "Your child is exploring matrices and complex numbers in depth — eigenvalues and eigenvectors, diagonalisation, Markov chains, de Moivre's theorem, roots of complex numbers, and loci drawn in the Argand diagram.",
# ---------------- Probability
("Probability", 12): "Your child is using probability to make predictions — working out how often an outcome is expected in many trials and designing simulations to estimate probabilities.",
("Probability", 13): "Your child is learning rules for combining probabilities — adding probabilities of events that cannot happen together, and counting outcomes by multiplying the number of choices at each step.",
("Probability", 14): "Your child is learning how events combine — multiplying probabilities for independent events and describing events as sets of outcomes within a sample space.",
("Probability", 15): "Your child is working with linked events — using the general addition rule, tree diagrams for events that affect each other, and conditional probability from tables and Venn diagrams.",
("Probability", 16): "Your child is learning about probability models — conditional probability, permutations and combinations, expected value, and the binomial and Poisson distributions for counting successes and random events.",
("Probability", 17): "Your child is learning to combine and choose probability models — adding random variables, approximating one distribution with another, using the geometric distribution, and judging which model fits a situation.",
# ---------------- Electricity & Circuits
("Electricity & Circuits", 12): "Your child is beginning to study electricity in more depth — explaining static charge as electrons moving between objects, and measuring current and voltage with ammeters and voltmeters.",
("Electricity & Circuits", 13): "Your child is learning the conventions of circuits and magnets — the difference between conventional current and electron flow, standard symbols for circuit components, and how permanent and induced magnets differ.",
("Electricity & Circuits", 14): "Your child is learning how circuits work quantitatively — current as flow of charge, voltage as energy per charge, how components such as diodes and thermistors behave, and how homes are wired safely.",
("Electricity & Circuits", 15): "Your child is learning how electricity and magnetism work together — solving multi-step circuit problems and explaining how motors, loudspeakers, generators, transformers and the National Grid work.",
("Electricity & Circuits", 16): "Your child is studying advanced electricity — resistivity, Kirchhoff's laws, potential dividers, internal resistance, capacitors, the laws of electromagnetic induction, and how the grid keeps supply matched to demand.",
# ---------------- Energy
("Energy", 12): "Your child is learning how energy is stored and moves — tracing energy transfer pathways, seeing how kinetic energy depends on mass and speed and how stored energy grows with height, and telling temperature apart from thermal energy.",
("Energy", 13): "Your child is learning how heat moves — defining a system, explaining conduction, convection and infrared radiation, measuring specific heat capacity, and understanding why dissipated energy is less useful.",
("Energy", 14): "Your child is learning to calculate with energy — working out kinetic and gravitational potential energy, reducing wasted energy, reading energy bills in kilowatt-hours, and understanding thermal equilibrium.",
("Energy", 15): "Your child is learning to apply energy conservation — calculating elastic, electrical and stored energy, explaining how power stations generate electricity, and comparing energy resources using data.",
("Energy", 16): "Your child is linking energy to work and heat flow — using the work–energy principle, calculating temperatures when substances mix, explaining why heat flows from hot to cold, and building energy-accounting models.",
# ---------------- Forces & Motion
("Forces & Motion", 13): "Your child is learning to analyse forces — telling scalars from vectors, drawing free-body diagrams, finding the overall force on an object, and understanding inertia.",
("Forces & Motion", 14): "Your child is learning to describe and predict motion — using velocity, acceleration and velocity–time graphs, applying F = ma, and working with momentum, springs, liquid pressure and stopping distances.",
("Forces & Motion", 15): "Your child is learning the laws of motion in depth — using the equations of motion, explaining terminal velocity and friction, conserving momentum in collisions, resolving vectors, and describing fields.",
("Forces & Motion", 16): "Your child is studying advanced mechanics — collisions, forces on slopes, projectile and circular motion, and the inverse-square laws for gravitational and electric forces.",
# ---------------- Matter & Materials
("Matter & Materials", 11): "Your child is using the particle model to explain diffusion — how particles move and spread out from where they are concentrated.",
("Matter & Materials", 12): "Your child is using the particle model to explain everyday observations — temperature, gas pressure, melting and evaporation — and learning about atoms, density, and how chemical reactions rearrange atoms.",
("Matter & Materials", 13): "Your child is learning the structure of atoms and how reactions are written — atomic and mass numbers, how the atomic model developed, balancing chemical equations, and what happens to mass in a reaction.",
("Matter & Materials", 14): "Your child is learning how electrons explain chemistry — the periodic table, ionic and covalent bonding, chemical formulae, collision theory, and the hydrocarbons in crude oil and how they are separated and used.",
("Matter & Materials", 15): "Your child is learning quantitative and organic chemistry — the mole and reacting masses, bonding and structure, rates and energy changes, radioactivity, and families of organic compounds such as alcohols, acids and polymers.",
("Matter & Materials", 16): "Your child is studying advanced chemistry — equilibrium, redox and nuclear reactions, organic reaction mechanisms, orbitals and bonding, the structure of benzene, and identifying compounds with mass spectrometry and infrared.",
("Matter & Materials", 17): "Your child is studying advanced organic chemistry — reactions of benzene and carbonyl compounds, NMR spectroscopy, planning multi-step syntheses, optical isomers, and the chemistry of amino acids, proteins and chromatography.",
# ---------------- Waves, Light & Sound
("Waves, Light & Sound", 12): "Your child is learning what waves are — understanding that waves carry energy without carrying matter, linking amplitude to energy, and reading wave diagrams and graphs.",
("Waves, Light & Sound", 13): "Your child is learning to describe waves with numbers — frequency, period and wave speed — and exploring sound waves, hearing range and ultrasound, reflection, and analog and digital signals.",
("Waves, Light & Sound", 14): "Your child is learning how waves behave — measuring the speed of sound, using echoes, explaining refraction and lenses, and exploring the properties and uses of the electromagnetic spectrum.",
("Waves, Light & Sound", 15): "Your child is learning about wave effects and technologies — interference, diffraction, resonance, optical fibres, the eye and cameras, ultrasound imaging, radiation risks, and storing and sending information digitally.",
("Waves, Light & Sound", 16): "Your child is studying advanced wave physics — standing waves, Snell's law and the lens equation, polarisation, photons and the wave–particle nature of light, the Doppler effect, and red-shift in an expanding universe.",
}

from clusters_ext6 import CLUSTERS6  # noqa: E402
CLUSTERS.update(CLUSTERS6)
# wave 38 (clusters_ext6.py is at the 20 KB limit, so later extensions to its summaries go here)
CLUSTERS[("Ecosystems & Habitats", 5)] = CLUSTERS[("Ecosystems & Habitats", 5)][:-1] + ", and that some animals, like hedgehogs, hibernate: they store fat in autumn, sleep all winter in a nest of dry leaves, and must be left alone."
# wave 39
CLUSTERS[("Writing Composition", 4)] = CLUSTERS[("Writing Composition", 4)][:-1] + ", and to write a list for a job, with a heading at the top and one thing on each line, ticking things off as they are found."
# wave 40
CLUSTERS[("Scientific Inquiry", 6)] = "Your child is learning that people solve problems by copying nature: finding the tiny hooks on a burr that gave us hook-and-loop straps, matching a problem to the plant or animal part that already solves it, copying the part that does the job, and testing the copy."
CLUSTERS[("Learning to Learn", 7)] = CLUSTERS[("Learning to Learn", 7)][:-1] + ", and to say key words out loud to remember them, because a word you say stands out more than one you only read."
# wave 41
CLUSTERS[("Responsible Decision-Making", 6)] = CLUSTERS[("Responsible Decision-Making", 6)][:-1] + ", and how to be seen near roads: bright colours by day and reflective strips in the dark."
# wave 42
CLUSTERS[("Counting & Cardinality", 4)] = CLUSTERS[("Counting & Cardinality", 4)][:-1] + ", and seeing 4 and 5 at a glance in dice and five-frame patterns, such as 'two and two'."
CLUSTERS[("Phonics & Word Reading", 4)] = "Your child is learning to hear the separate sounds in spoken words: picking out the last sound in a short word, such as /t/ at the end of cat, by listening to the sound, not looking at the last letter."
# wave 43
CLUSTERS[("Responsible Decision-Making", 4)] = CLUSTERS[("Responsible Decision-Making", 4)][:-1] + ", and never to eat berries, leaves or mushrooms they find outside unless a trusted grown-up says they are safe food."
# wave 44
CLUSTERS[("Learning to Learn", 8)] = CLUSTERS[("Learning to Learn", 8)][:-1] + ", and to notice when their attention has drifted and take a short moving break before going straight back to the work."
# wave 45
CLUSTERS[("Counting & Cardinality", 4)] = CLUSTERS[("Counting & Cardinality", 4)][:-1] + ", and telling numbers that count, like 3 ducks, from numbers that are only names, like the number 7 bus."
CLUSTERS[("Ecosystems & Habitats", 5)] = CLUSTERS[("Ecosystems & Habitats", 5)][:-1] + ", and that almost all our food comes from plants or animals: bread from wheat, cheese from milk and milk from a cow that eats grass."
# wave 46
CLUSTERS[("Reading Comprehension", 4)] = "Your child is learning to read the bubbles in picture books and comics: a speech bubble's tail points to the character who is talking, and a cloud-shaped thought bubble shows what a character is thinking, which the others cannot hear."
CLUSTERS[("Responsible Decision-Making", 6)] = CLUSTERS[("Responsible Decision-Making", 6)][:-1] + ", and how to stay safe around fireworks and sparklers: stand back, never go back to a lit firework, and put a used sparkler in a bucket of water."
# wave 47
CLUSTERS[("Learning to Learn", 9)] = CLUSTERS[("Learning to Learn", 9)][:-1] + ", and to choose quiet or music without words for reading and learning words, because songs with words get in the way even when you like them."
# wave 48
CLUSTERS[("Vocabulary", 4)] = CLUSTERS[("Vocabulary", 4)][:-1] + ", and sound words such as buzz, splash and pop, which copy the sound they name."
# wave 49
CLUSTERS[("Responsible Decision-Making", 4)] = CLUSTERS[("Responsible Decision-Making", 4)][:-1] + ", and to walk wide around moving swings, wait until the slide is clear and take off a helmet or scarf before climbing."
# wave 50
CLUSTERS[("Geometry", 4)] = CLUSTERS[("Geometry", 4)][:-1] + ", and to know their left hand from their right, and that a person facing them has their left hand on the other side."
CLUSTERS[("Phonics & Word Reading", 4)] = CLUSTERS[("Phonics & Word Reading", 4)][:-1] + ", and then the middle sound, such as /a/ in cat, hearing that changing it makes a new word: pin, pan, pen."
# wave 51
CLUSTERS[("Organisms & Life Processes", 4)] = CLUSTERS[("Organisms & Life Processes", 4)][:-1] + ", and planting bulbs tip up, knowing that a bulb's thick leaves are a store of food."
CLUSTERS[("Learning to Learn", 4)] = CLUSTERS[("Learning to Learn", 4)][:-1] + ", and talking themselves through a job, saying the next step quietly to themselves."

import { TimelineEvent } from '../types/cosmic';

export const COSMIC_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'big-bang-inflation',
    order: 1,
    shortTitle: 'Big Bang & Inflation',
    title: 'Big Bang and Cosmic Inflation',
    cosmicTime: 'T = 0 to 10⁻³² seconds',
    timeAgoLabel: '13.8 Billion Years Ago',
    temperature: '> 10²⁷ K',
    expansionNote: 'Exponential metric expansion (a(t) ∝ e^{Ht})',
    markerColor: '#5DEBFF',
    beginnerExplanation:
      'The Big Bang was not an explosion in an empty room—space itself was extremely hot and dense everywhere, and it began stretching rapidly. During Cosmic Inflation, a tiny patch of space expanded faster than light can travel across empty space, smoothing out the universe.',
    scientificExplanation:
      'In the standard ΛCDM cosmological model, the observable universe emerged from a hot, dense initial state ~13.8 billion years ago. Cosmic inflation—driven by a scalar inflaton field—exponentially expanded spatial distances by at least a factor of e⁶⁰ within ~10⁻³² s, resolving the horizon and flatness problems while stretching quantum vacuum fluctuations into macroscopic density perturbations.',
    physicalProcesses: [
      'Exponential stretching of the spacetime metric',
      'Quantum fluctuations amplified to cosmic seeds',
      'Reheating of the universe as inflaton energy decays into radiation',
    ],
    concepts: ['Spacetime Metric Expansion', 'Inflaton Field', 'Horizon Problem', 'Flatness Problem'],
    evidence: [
      'Isotropy and near-flat spatial geometry (Ω_total ≈ 1.000 ± 0.002) measured by ESA Planck',
      'Scale-invariant spectrum of primordial density fluctuations (n_s ≈ 0.965)',
      'Hubble-Lemaître expansion law observed in distant galaxy redshifts',
    ],
    equations: [
      {
        label: 'Friedmann Equation',
        formula: 'H² = (ȧ/a)² = (8πG/3)ρ - kc²/a² + Λc²/3',
        note: 'Relates cosmic expansion rate H to energy density ρ, curvature k, and cosmological constant Λ.',
      },
    ],
    discoveries: [
      'Alan Guth & Andrei Linde (1980s) formulated inflationary cosmology',
      'COBE, WMAP, and Planck satellites mapped primordial temperature anisotropies',
    ],
    unansweredQuestions: [
      'What is the exact physical nature of the inflaton field?',
      'Are primordial B-mode gravitational wave polarizations detectable in the CMB?',
      'What physics governs the t → 0 quantum gravity regime?',
    ],
    keyTakeaways: [
      'The Big Bang describes the evolution of space itself, not an explosion into pre-existing space.',
      'Cosmic inflation seeded the tiny density variations that later grew into galaxies.',
      'Expansion of space does not violate special relativity because no signal travels locally faster than c.',
    ],
    relatedSimulation: 'big-bang',
    visualType: 'big-bang',
    knowledgeCheck: {
      question: 'Which statement accurately describes Cosmic Expansion in the Big Bang model?',
      options: [
        'Galaxies were blasted outward from a single central point into pre-existing empty space.',
        'Space itself stretches over time, increasing distances between unbound cosmic structures.',
        'Matter travels through static space faster than the speed of light.',
        'Stars formed instantaneously before atoms existed.',
      ],
      correctIndex: 1,
      explanation:
        'Cosmic expansion is the stretching of the spacetime metric itself—there is no central explosion point in space.',
    },
  },
  {
    id: 'particle-formation',
    order: 2,
    shortTitle: 'Particle Formation',
    title: 'Quark-Gluon Plasma & Particle Formation',
    cosmicTime: 'T = 10⁻¹² to 1 second',
    timeAgoLabel: '13.8 Billion Years Ago',
    temperature: '10¹⁵ K → 10¹⁰ K',
    expansionNote: 'Radiation-dominated expansion',
    markerColor: '#438DFF',
    beginnerExplanation:
      'In the first fraction of a second, the universe was too hot for atoms or even protons to stay together. As space expanded and cooled, tiny building blocks called quarks locked together to form protons and neutrons.',
    scientificExplanation:
      'Following electroweak symmetry breaking (~10⁻¹² s), quarks and gluons existed as a deconfined quark-gluon plasma. Around T ~ 10⁻⁵ s (kT ≈ 150 MeV), Quantum Chromodynamics confinement bound quarks into hadrons (protons and neutrons). Matter slightly outnumbered antimatter by roughly 1 part in 10⁹ (baryogenesis), leaving residual matter after annihilation.',
    physicalProcesses: [
      'Electroweak symmetry breaking and Higgs mass generation',
      'QCD hadronization of quarks into protons and neutrons',
      'Matter–antimatter annihilation leaving baryon asymmetry',
      'Neutrino decoupling at T ≈ 10¹⁰ K (~1 s)',
    ],
    concepts: ['Quark-Gluon Plasma', 'Hadronization', 'Baryon Asymmetry', 'Pair Production'],
    evidence: [
      'Relativistic heavy-ion collisions at CERN LHC & RHIC reproducing quark-gluon plasma',
      'Observed baryon-to-photon ratio η ≈ 6.1 × 10⁻¹⁰ from Planck CMB observations',
    ],
    equations: [
      {
        label: 'Thermal Energy Scale',
        formula: 'E ≈ k_B · T',
        note: 'Particle-antiparticle pairs form spontaneously when thermal photon energy exceeds 2mc².',
      },
    ],
    discoveries: [
      'CERN ALICE and BNL RHIC confirmed QGP behaves like a nearly frictionless relativistic fluid',
    ],
    unansweredQuestions: [
      'What mechanism caused the slight matter-antimatter asymmetry (CP violation beyond the Standard Model)?',
      'When and how were dark matter particles produced in the early universe?',
    ],
    keyTakeaways: [
      'As cosmic temperature dropped, energy condensed into fundamental particles and hadrons.',
      'Almost all matter and antimatter annihilated into photons; a tiny 1-in-a-billion excess survived.',
    ],
    relatedSimulation: 'big-bang',
    visualType: 'particles',
    knowledgeCheck: {
      question: 'Why could protons and neutrons only form after the universe cooled below ~10¹² K?',
      options: [
        'Gravity did not exist before 1 second.',
        'Collisions were previously too energetic, immediately breaking bound quarks apart.',
        'Electrons blocked quarks from combining.',
        'Photons absorbed all neutrons.',
      ],
      correctIndex: 1,
      explanation:
        'At extreme temperatures, thermal energies exceed the strong nuclear binding scale (~150 MeV), keeping quarks and gluons deconfined.',
    },
  },
  {
    id: 'primordial-nucleosynthesis',
    order: 3,
    shortTitle: 'Nucleosynthesis',
    title: 'Primordial Nucleosynthesis (BBN)',
    cosmicTime: 'T = 3 to 20 minutes',
    timeAgoLabel: '13.8 Billion Years Ago',
    temperature: '10⁹ K → 10⁸ K',
    expansionNote: 'Rapid cooling halts fusion at Helium/Lithium',
    markerColor: '#9A68FF',
    beginnerExplanation:
      'Between three and twenty minutes after the Big Bang, the whole universe acted briefly like the core of a star, fusing protons and neutrons into the first light atomic nuclei—mostly hydrogen and helium.',
    scientificExplanation:
      'Big Bang Nucleosynthesis (BBN) occurred once temperatures dropped below the deuterium bottleneck (~0.1 MeV, T ≈ 10⁹ K) without falling too low to overcome the Coulomb barrier. Protons and neutrons fused into deuterium (²H), helium-4 (⁴He, ~25% by mass), helium-3 (³He), and trace lithium-7 (⁷Li). Rapid expansion froze out reactions before heavier elements like carbon could form.',
    physicalProcesses: [
      'Neutron-proton ratio freeze-out (~1:7 due to weak interactions and neutron decay)',
      'Deuterium formation (p + n → d + γ)',
      'Rapid fusion into ⁴He (~75% H, ~25% He by mass)',
    ],
    concepts: ['Big Bang Nucleosynthesis', 'Deuterium Bottleneck', 'Primordial Abundances'],
    evidence: [
      'Spectroscopic measurements of pristine low-metallicity gas clouds match ~24.7% ⁴He and D/H ≈ 2.5 × 10⁻⁵',
      'Strong constraint on the total density of ordinary (baryonic) matter',
    ],
    equations: [
      {
        label: 'Helium Mass Fraction',
        formula: 'Y_p ≈ 2(n/p) / (1 + n/p) ≈ 0.247',
        note: 'A neutron-to-proton ratio of ~1/7 yields ~25% helium-4 by mass.',
      },
    ],
    discoveries: [
      'Alpher, Bethe, and Gamow (1948) proposed primordial element synthesis',
      'Keck & VLT spectroscopy measured primordial deuterium in distant quasar absorption lines',
    ],
    unansweredQuestions: [
      'Why is observed primordial Lithium-7 about 3× lower than standard BBN predictions (the Cosmological Lithium Problem)?',
    ],
    keyTakeaways: [
      'Nearly all helium in the universe today was forged in the first 20 minutes.',
      'Carbon, oxygen, and iron could not form during BBN—they required stars millions of years later.',
    ],
    relatedSimulation: 'big-bang',
    visualType: 'nucleosynthesis',
    knowledgeCheck: {
      question: 'Why did Big Bang Nucleosynthesis stop after producing mostly hydrogen and helium?',
      options: [
        'All protons ran out.',
        'Cosmic expansion cooled and thinned the universe too quickly for heavier element fusion.',
        'Supernovae blew the nuclei apart.',
        'Magnetic fields stopped nuclear reactions.',
      ],
      correctIndex: 1,
      explanation:
        'Rapid cosmic expansion dropped the density and temperature below nuclear fusion thresholds within ~20 minutes.',
    },
  },
  {
    id: 'recombination-cmb',
    order: 4,
    shortTitle: 'Recombination & CMB',
    title: 'Recombination & Cosmic Microwave Background',
    cosmicTime: 'T ≈ 380,000 years',
    timeAgoLabel: '13.8 Billion Years Ago (z ≈ 1100)',
    temperature: '3,000 K → 2.725 K today',
    expansionNote: 'Photons decouple & travel freely across space',
    markerColor: '#DB72D9',
    beginnerExplanation:
      'For 380,000 years, the universe was a glowing fog where light could not travel far without bouncing off free electrons. When it cooled to ~3,000 K, electrons joined nuclei to make neutral atoms, suddenly letting light stream freely. Today we see that ancient light cooled into microwaves.',
    scientificExplanation:
      'At redshift z ≈ 1100 (T ≈ 3,000 K), thermal photon energies fell below hydrogen’s ionization energy (13.6 eV) enough for electrons to bind permanently to protons and helium nuclei (Recombination). With free electron scattering eliminated, photons decoupled and began streaming freely across the cosmos. Cosmic expansion stretched their wavelength by a factor of ~1100, producing today’s 2.725 K blackbody Cosmic Microwave Background (CMB).',
    physicalProcesses: [
      'Neutral hydrogen and helium atom formation',
      'Photon decoupling at the surface of last scattering',
      'Cosmological redshifting of blackbody spectrum from 3,000 K to 2.725 K',
    ],
    concepts: ['Last Scattering Surface', 'Blackbody Radiation', 'Baryon Acoustic Oscillations'],
    evidence: [
      'Penzias and Wilson (1964) accidental detection of isotropic microwave background',
      'COBE FIRAS spectrum matching an ideal 2.725 K blackbody to parts in 10⁵',
      'ESA Planck all-sky anisotropy map measuring ΔT/T ≈ 10⁻⁵',
    ],
    equations: [
      {
        label: 'Cosmological Temperature Scaling',
        formula: 'T(z) = T₀(1 + z)',
        note: 'With T₀ = 2.725 K today and z ≈ 1100, T ≈ 3,000 K at recombination.',
      },
    ],
    discoveries: [
      '1964: Penzias & Wilson detect the CMB (Nobel Prize 1978)',
      '2013: ESA Planck measures cosmic composition (68.3% Dark Energy, 26.8% Dark Matter, 4.9% Baryons)',
    ],
    unansweredQuestions: [
      'What explains slight large-angle statistical anomalies in the CMB sky map?',
      'Can next-generation CMB-S4 observatories detect primordial gravitational wave imprints?',
    ],
    keyTakeaways: [
      'The CMB is the oldest light we can directly observe—an imprint from 380,000 years after the Big Bang.',
      'Tiny 1-in-100,000 temperature ripples reveal the gravitational seeds of future galaxies.',
    ],
    relatedSimulation: 'big-bang',
    visualType: 'cmb',
    knowledgeCheck: {
      question: 'Why does the Cosmic Microwave Background appear in microwaves today instead of visible/infrared light?',
      options: [
        'Dust absorbed all blue light.',
        'Cosmic expansion stretched the photons’ wavelengths by a factor of ~1,100.',
        'Stars cooled the photons down.',
        'Dark energy converted light into radio waves.',
      ],
      correctIndex: 1,
      explanation:
        'As space expanded by a factor of ~1,100 since recombination, the wavelength of every CMB photon stretched proportionally, cooling its blackbody temperature from ~3,000 K to 2.725 K.',
    },
  },
  {
    id: 'cosmic-dark-ages',
    order: 5,
    shortTitle: 'Cosmic Dark Ages',
    title: 'The Cosmic Dark Ages',
    cosmicTime: 'T ≈ 380,000 to 150 Million years',
    timeAgoLabel: '13.8 – 13.65 Billion Years Ago',
    temperature: '3,000 K → 60 K',
    expansionNote: 'Dark matter halos collapse gravitationally',
    markerColor: '#64748B',
    beginnerExplanation:
      'After the warm glow of the early universe faded into infrared and microwaves, there were no stars or galaxies yet. Space was completely dark, while invisible dark matter quietly pulled neutral hydrogen gas into dense clumps.',
    scientificExplanation:
      'Between recombination and the ignition of the first stars, no astrophysical light sources existed. As CMB photons redshifted past the visible spectrum, the universe entered the Dark Ages. Meanwhile, cold dark matter—unaffected by radiation pressure—collapsed into filaments and minihalos (10⁵–10⁶ M☉), creating gravitational potential wells into which baryonic hydrogen and helium later fell.',
    physicalProcesses: [
      'Linear and non-linear growth of dark matter density perturbations',
      'Neutral hydrogen 21-cm hyperfine spin-flip transitions',
      'Cooling of primordial gas via molecular hydrogen (H₂)',
    ],
    concepts: ['Cold Dark Matter Halos', 'Jeans Instability', '21-cm Hydrogen Line'],
    evidence: [
      'CMB acoustic peaks showing dark matter began collapsing before recombination',
      'N-body cosmological simulations (Millennium, IllustrisTNG) matching observed large-scale web',
    ],
    equations: [
      {
        label: 'Jeans Mass',
        formula: 'M_J ∝ (T³ / ρ)^(1/2)',
        note: 'Gas clouds collapse when their mass exceeds the thermal pressure threshold M_J.',
      },
    ],
    discoveries: [
      '21-cm radio cosmology experiments (HERA, SKA) aim to map neutral hydrogen during the Dark Ages',
    ],
    unansweredQuestions: [
      'What particle or field constitutes cold dark matter?',
      'What is the exact 21-cm global absorption signal from Cosmic Dawn?',
    ],
    keyTakeaways: [
      'Dark matter built the gravitational scaffolding of the cosmos before stars existed.',
      'Without dark matter halos, ordinary gas could not have collapsed fast enough to form early galaxies.',
    ],
    relatedSimulation: 'galaxy-formation',
    visualType: 'dark-ages',
    knowledgeCheck: {
      question: 'What invisible component formed gravitational potential wells during the Cosmic Dark Ages?',
      options: ['Dark energy', 'Cold dark matter', 'Neutron stars', 'Black hole jets'],
      correctIndex: 1,
      explanation:
        'Cold dark matter does not interact electromagnetically with photons, allowing it to clump gravitationally early and pull ordinary gas into future galaxy sites.',
    },
  },
  {
    id: 'first-stars',
    order: 6,
    shortTitle: 'First Stars',
    title: 'Cosmic Dawn & First Stars (Population III)',
    cosmicTime: 'T ≈ 100 – 250 Million years',
    timeAgoLabel: '13.6 Billion Years Ago (z ≈ 15–20)',
    temperature: 'CMB ~ 60 K; Stellar Cores > 10⁷ K',
    expansionNote: 'Epoch of Reionization begins',
    markerColor: '#5DEBFF',
    beginnerExplanation:
      'Deep inside dense clouds of pure hydrogen and helium, gravity crushed gas until nuclear fusion ignited—lighting up the very first stars. These pioneer stars were huge, fiercely bright, short-lived, and forged the first heavy elements.',
    scientificExplanation:
      'Lacking heavy elements (metals) that normally cool star-forming gas efficiently, primordial clouds cooled only via trace molecular hydrogen (H₂) down to ~200 K. Consequently, the Jeans mass was high, producing massive Population III stars (typically tens to hundreds of solar masses). Their intense ultraviolet radiation began ionizing surrounding intergalactic hydrogen (Cosmic Reionization), and their supernovae seeded the cosmos with the first carbon, oxygen, and iron.',
    physicalProcesses: [
      'H₂ molecular cooling in ~10⁶ M☉ minihalos',
      'Ignition of proton-proton & CNO nuclear fusion',
      'Ultraviolet photoionization (Cosmic Reionization)',
      'Core-collapse and pair-instability supernovae',
    ],
    concepts: ['Population III Stars', 'Cosmic Reionization', 'Metal Enrichment', 'Nuclear Fusion'],
    evidence: [
      'JWST observations of ultra-luminous z > 10–14 galaxies and ionizing UV signatures',
      'Extremely metal-poor ancient stars in the Milky Way halo preserving single-supernova chemical fingerprints',
    ],
    equations: [
      {
        label: 'Mass-Energy Fusion',
        formula: 'E = Δm · c²',
        note: 'Four protons fuse into one ⁴He nucleus, converting ~0.7% of mass directly into energy.',
      },
    ],
    discoveries: [
      'JWST NIRCam & NIRSpec pushed observations of Cosmic Dawn back to ~290 million years after the Big Bang',
    ],
    unansweredQuestions: [
      'Have we directly detected an uncontaminated Population III stellar cluster yet?',
      'What was the exact initial mass function of the first stars?',
    ],
    keyTakeaways: [
      'The first stars ended the Cosmic Dark Ages and initiated Cosmic Reionization.',
      'They synthesized the universe’s first elements heavier than lithium.',
    ],
    relatedSimulation: 'stellar-evolution',
    visualType: 'first-stars',
    knowledgeCheck: {
      question: 'Why are the first (Population III) stars thought to have been much more massive on average than the Sun?',
      options: [
        'Gravity was ten times stronger in the early universe.',
        'Pure hydrogen-helium gas lacked heavy elements, making cooling less efficient and raising the Jeans mass.',
        'There were no magnetic fields.',
        'Dark energy compressed star-forming clouds.',
      ],
      correctIndex: 1,
      explanation:
        'Without heavy elements to radiate heat away efficiently, primordial clouds stayed warmer (~200 K), requiring larger masses to overcome thermal pressure and collapse.',
    },
  },
  {
    id: 'first-galaxies',
    order: 7,
    shortTitle: 'First Galaxies',
    title: 'First Galaxies & Supermassive Black Hole Seeds',
    cosmicTime: 'T ≈ 300 – 600 Million years',
    timeAgoLabel: '13.3 Billion Years Ago (z ≈ 10–14)',
    temperature: 'CMB ~ 30 K',
    expansionNote: 'Hierarchical assembly in cosmic filaments',
    markerColor: '#438DFF',
    beginnerExplanation:
      'Small groups of early stars merged inside growing dark matter halos to form the first compact galaxies. At the same time, massive black holes began growing rapidly at their centers.',
    scientificExplanation:
      'Protogalaxies assembled hierarchically as dark matter minihalos merged along cosmic web filaments. Deep JWST surveys (e.g., JADES, CEERS) reveal surprisingly bright, compact star-forming galaxies already in place at z > 10–14 (300–450 Myr post-Big Bang), alongside early active galactic nuclei powered by accreting black holes.',
    physicalProcesses: [
      'Hierarchical merging of dark matter halos and gas inflows',
      'Intense early starburst activity and feedback winds',
      'Rapid growth of central black hole seeds',
    ],
    concepts: ['Protogalaxies', 'Hierarchical Structure Formation', 'Active Galactic Nuclei'],
    evidence: [
      'JWST spectroscopic confirmation of galaxies like JADES-GS-z14-0 (~290 Myr after Big Bang)',
      'Detection of luminous quasars powered by billion-solar-mass black holes within the first 800 Myr',
    ],
    equations: [
      {
        label: 'Eddington Luminosity',
        formula: 'L_Edd = (4πGMm_p c) / σ_T',
        note: 'Maximum steady accretion luminosity before radiation pressure halts infalling gas.',
      },
    ],
    discoveries: [
      'JWST discovered unexpectedly bright galaxies at redshifts z = 11–14, refining early star-formation efficiency models',
    ],
    unansweredQuestions: [
      'Did the earliest supermassive black holes grow from stellar-mass remnants or direct-collapse gas clouds?',
    ],
    keyTakeaways: [
      'Galaxies built up bottom-up from smaller star-forming halos merging along dark matter filaments.',
      'JWST directly observes galaxies from just ~300 million years after the Big Bang.',
    ],
    relatedSimulation: 'galaxy-formation',
    visualType: 'first-galaxies',
    knowledgeCheck: {
      question: 'How did the first galaxies primarily form in standard cosmology?',
      options: [
        'One giant galaxy broke into billions of tiny pieces.',
        'Smaller dark matter halos and star clusters merged hierarchically along cosmic filaments.',
        'Supernovae pushed empty space into rings.',
        'Planets collided to create galactic cores.',
      ],
      correctIndex: 1,
      explanation:
        'Cosmological structure grows hierarchically ("bottom-up"): small halos form first and merge into larger galaxies.',
    },
  },
  {
    id: 'galaxy-evolution',
    order: 8,
    shortTitle: 'Galaxy Evolution',
    title: 'Galaxy Evolution & Cosmic Noon',
    cosmicTime: 'T ≈ 1 to 4 Billion years',
    timeAgoLabel: '12.8 – 9.8 Billion Years Ago (z ≈ 1.5–4)',
    temperature: 'CMB ~ 10 K → 6 K',
    expansionNote: 'Peak cosmic star-formation rate',
    markerColor: '#9A68FF',
    beginnerExplanation:
      'Around 2 to 4 billion years after the Big Bang, galaxies collided often, pulled in huge streams of fresh gas, and formed new stars faster than at any other time in cosmic history.',
    scientificExplanation:
      'Known as "Cosmic Noon" (z ≈ 2), the universe’s star-formation rate density peaked roughly 10 times higher than today. Cold gas accretion streams, frequent galaxy mergers, and feedback from supernovae and supermassive black holes transformed irregular clumps into ordered spiral disks and massive elliptical galaxies along the Hubble morphological sequence.',
    physicalProcesses: [
      'Cold filamentary gas accretion onto rotating disks',
      'Major mergers triggering starbursts and forming elliptical spheroids',
      'AGN feedback regulating gas cooling in massive galaxies',
    ],
    concepts: ['Cosmic Noon', 'Hubble Sequence', 'Galaxy Mergers', 'AGN Feedback'],
    evidence: [
      'Hubble Ultra Deep Field & ALMA dust/gas surveys tracking star formation across redshift',
      'Tidal tails and interacting galaxy pairs observed across all epochs',
    ],
    equations: [
      {
        label: 'Flat Galactic Rotation Curve',
        formula: 'v(r) = √(G M(<r) / r) ≈ const',
        note: 'Flat outer velocities imply an extended dark matter halo with M(<r) ∝ r.',
      },
    ],
    discoveries: [
      'Vera Rubin’s spectroscopic observations of spiral galaxies established strong observational evidence for dark matter halos',
    ],
    unansweredQuestions: [
      'How precisely do supermassive black hole jets quench star formation across entire galaxies?',
    ],
    keyTakeaways: [
      'Star formation across the universe peaked ~10 billion years ago during Cosmic Noon.',
      'Galaxy mergers and angular momentum conservation shaped spirals and ellipticals.',
    ],
    relatedSimulation: 'galaxy-formation',
    visualType: 'galaxy-evolution',
    knowledgeCheck: {
      question: 'What did Vera Rubin’s measurements of flat spiral galaxy rotation curves reveal?',
      options: [
        'Stars near the edge of galaxies are heavier than the core.',
        'Galaxies are embedded in vast, unseen halos of dark matter.',
        'Gravity turns repulsive at galactic edges.',
        'Spiral arms are solid rigid spokes.',
      ],
      correctIndex: 1,
      explanation:
        'Outer stars orbit much faster than visible matter alone could hold gravitationally, indicating extended dark matter halos.',
    },
  },
  {
    id: 'milky-way-assembly',
    order: 9,
    shortTitle: 'Milky Way Assembly',
    title: 'Milky Way Assembly & Spiral Disk Formation',
    cosmicTime: 'T ≈ 1 to 10 Billion years',
    timeAgoLabel: '~12 – 4 Billion Years Ago',
    temperature: 'CMB ~ 8 K → 3.5 K',
    expansionNote: 'Disk stabilization & Gaia-Enceladus merger',
    markerColor: '#DB72D9',
    beginnerExplanation:
      'Our own Milky Way grew over billions of years by pulling in smaller dwarf galaxies and settling into a spinning barred spiral disk with rich star-forming arms.',
    scientificExplanation:
      'ESA’s Gaia mission reveals the Milky Way’s layered assembly history: an ancient thick disk and halo, a major merger with the Gaia-Sausage-Enceladus dwarf galaxy ~10 billion years ago, and ongoing cold gas inflow sustaining a thin barred spiral disk (~100,000 light-years across) orbiting Sagittarius A*, our 4.3-million-solar-mass central black hole.',
    physicalProcesses: [
      'Tidal disruption and accretion of satellite dwarf galaxies',
      'Bar and spiral density-wave arm formation',
      'Continuous chemical enrichment of interstellar gas across stellar generations',
    ],
    concepts: ['Barred Spiral Galaxy', 'Galactic Archeology', 'Sagittarius A*', 'Orion Spur'],
    evidence: [
      'ESA Gaia astrometry mapping positions and velocities of over 1.8 billion stars',
      'Event Horizon Telescope direct horizon-scale image of Sagittarius A*',
    ],
    equations: [
      {
        label: 'Galactic Orbital Period (Solar Neighborhood)',
        formula: 'T_gal ≈ 2πR₀ / v₀ ≈ 225–250 Myr',
        note: 'At R₀ ≈ 8.2 kpc and v₀ ≈ 220–230 km/s, the Sun completes one "cosmic year" every ~230 Myr.',
      },
    ],
    discoveries: [
      'Gaia Data Release 3 uncovered ancient stellar streams from merged progenitor galaxies',
      '2022: Event Horizon Telescope imaged Sagittarius A* at the Milky Way center',
    ],
    unansweredQuestions: [
      'What triggered the exact timing of the Milky Way’s central bar buckling?',
      'How will the Milky Way–Andromeda merger in ~4.5 billion years reshape the Local Group?',
    ],
    keyTakeaways: [
      'The Milky Way is a barred spiral galaxy containing 100–400 billion stars.',
      'Our Solar System resides in the Orion Spur, ~26,000 light-years from the galactic center.',
    ],
    relatedSimulation: 'galaxy-formation',
    visualType: 'milky-way',
    knowledgeCheck: {
      question: 'Roughly how long does it take our Solar System to complete one orbit around the Milky Way?',
      options: ['24 hours', '365 days', '~230 million years', '13.8 billion years'],
      correctIndex: 2,
      explanation:
        'At ~8.2 kpc from the galactic center moving at ~220–230 km/s, one Galactic Year takes ~225–250 million years.',
    },
  },
  {
    id: 'solar-system-formation',
    order: 10,
    shortTitle: 'Solar System Birth',
    title: 'Solar System Formation',
    cosmicTime: 'T ≈ 9.2 Billion years',
    timeAgoLabel: '4.6 Billion Years Ago',
    temperature: 'Protoplanetary Disk: 1,500 K (inner) → 50 K (outer)',
    expansionNote: 'Nebular collapse & planetary accretion',
    markerColor: '#F59E0B',
    beginnerExplanation:
      'About 4.6 billion years ago, a rotating cloud of gas and cosmic dust collapsed to form our Sun at the center and a flat spinning disk around it. Dust grains stuck together into pebbles, boulders, and eventually the eight planets.',
    scientificExplanation:
      'A dense molecular cloud core—enriched by earlier generations of supernovae and AGB stars—collapsed under self-gravity. Conservation of angular momentum flattened the infalling material into a protoplanetary disk around the protosun. Inside the frost line, refractory silicates and metals accreted into terrestrial planets (Mercury–Mars); beyond the frost line, abundant ices enabled rapid core accretion and massive gas/ice giant envelopes (Jupiter–Neptune).',
    physicalProcesses: [
      'Gravitational collapse of a rotating molecular cloud core',
      'Disk flattening via conservation of angular momentum',
      'Condensation gradient across the protoplanetary frost line',
      'Planetesimal collision and planetary migration',
    ],
    concepts: ['Solar Nebula Hypothesis', 'Frost Line', 'Core Accretion', 'Angular Momentum'],
    evidence: [
      'Radiometric Pb-Pb dating of Calcium-Aluminum-rich Inclusions (CAIs) in meteorites: 4.567 billion years',
      'ALMA millimeter-wave images of young protoplanetary disks (e.g., HL Tauri) with concentric gaps',
    ],
    equations: [
      {
        label: 'Kepler’s Third Law',
        formula: 'T² = (4π² / GM☉) · a³',
        note: 'Relates orbital period T to semi-major axis a around central mass M☉.',
      },
    ],
    discoveries: [
      'ALMA resolved planetary formation rings in young stellar disks across Orion and Taurus',
      'OSIRIS-REx & Hayabusa2 returned pristine primordial asteroid samples (Bennu, Ryugu)',
    ],
    unansweredQuestions: [
      'How extensively did Jupiter and Saturn migrate during the early Grand Tack / Nice model eras?',
    ],
    keyTakeaways: [
      'All planets orbit in nearly the same plane and direction because they formed from one spinning disk.',
      'Temperature gradients across the disk explain why rocky worlds sit close to the Sun and giants sit farther out.',
    ],
    relatedSimulation: 'solar-system',
    visualType: 'solar-system',
    knowledgeCheck: {
      question: 'Why are the inner planets rocky while the outer planets became massive gas and ice giants?',
      options: [
        'Solar wind blew all rock into the center.',
        'Beyond the frost line, cooler temperatures allowed water and volatile ices to condense, helping massive cores capture thick gas envelopes.',
        'Jupiter stole rocks from Mars.',
        'Gravity was weaker near the Sun.',
      ],
      correctIndex: 1,
      explanation:
        'Inside the frost line only metals and silicates condensed; beyond it, abundant ices allowed faster growth of ~10 Earth-mass cores capable of accreting H/He gas.',
    },
  },
  {
    id: 'earth-formation',
    order: 11,
    shortTitle: 'Earth & Moon',
    title: 'Earth Formation, Moon Impact & Habitability',
    cosmicTime: 'T ≈ 9.25 Billion years',
    timeAgoLabel: '4.54 – 4.0 Billion Years Ago',
    temperature: 'Magma Ocean ~ 2,000 K → Liquid Water < 373 K',
    expansionNote: 'Planetary differentiation & Earth–Moon stabilization',
    markerColor: '#38BDF8',
    beginnerExplanation:
      'Early Earth was a molten world battered by space rocks. A giant collision with a Mars-sized protoplanet threw debris into orbit that formed our Moon, stabilizing Earth’s tilt as oceans cooled and life eventually emerged.',
    scientificExplanation:
      'Earth accreted over tens of millions of years, differentiating into an iron-nickel core, silicate mantle, and crust. Around ~4.5 billion years ago, a oblique giant impact with protoplanet Theia ejected mantle debris into a circumplanetary disk that coalesced into the Moon. Cooling condensed atmospheric steam into liquid oceans within ~150 million years, while Earth’s magnetic dipole and Moon-stabilized axial obliquity (23.4°) fostered long-term climate stability.',
    physicalProcesses: [
      'Core-mantle differentiation driven by gravitational and radiogenic heat',
      'Theia giant impact and lunar accretion',
      'Outgassing of early atmosphere and ocean condensation',
      'Geodynamo magnetic field shielding',
    ],
    concepts: ['Planetary Differentiation', 'Giant Impact Hypothesis', 'Habitable Zone', 'Axial Tilt'],
    evidence: [
      'Identical oxygen isotope ratios between Apollo lunar samples and Earth’s mantle',
      '4.4-billion-year-old Jack Hills zircon crystals indicating early liquid water',
    ],
    equations: [
      {
        label: 'Surface Escape Velocity',
        formula: 'v_esc = √(2GM / R) ≈ 11.186 km/s',
        note: 'Earth’s gravity retains water vapor and nitrogen/oxygen while lighter H₂ escapes.',
      },
    ],
    discoveries: [
      'Apollo lunar sample analyses revolutionized the Giant Impact model of Moon origin',
    ],
    unansweredQuestions: [
      'How much of Earth’s water came from hydrated interior minerals vs. carbonaceous asteroids/comets?',
    ],
    keyTakeaways: [
      'The Earth–Moon system was forged in a giant protoplanetary collision ~4.5 billion years ago.',
      'Liquid water appeared remarkably early in Earth’s geological history.',
    ],
    relatedSimulation: 'eclipses',
    visualType: 'earth',
    knowledgeCheck: {
      question: 'Which observation strongly supports the Giant Impact Hypothesis for the Moon’s formation?',
      options: [
        'The Moon has thick oceans.',
        'Lunar rocks share nearly identical oxygen isotope compositions with Earth’s mantle while having a tiny iron core.',
        'The Moon orbits backwards.',
        'The Moon is older than the Sun.',
      ],
      correctIndex: 1,
      explanation:
        'Shared isotopic signatures and a small lunar iron core match computer models of an oblique collision ejecting Earth’s silicate mantle material.',
    },
  },
  {
    id: 'modern-universe',
    order: 12,
    shortTitle: 'Modern Universe',
    title: 'Modern Universe & Accelerated Expansion',
    cosmicTime: 'T = 13.8 Billion years (Present)',
    timeAgoLabel: 'Present Day (z = 0)',
    temperature: 'CMB = 2.725 K',
    expansionNote: 'Dark energy-dominated acceleration (H₀ ≈ 67–73 km/s/Mpc)',
    markerColor: '#5DEBFF',
    beginnerExplanation:
      'Today, 13.8 billion years after the Big Bang, galaxies trace a vast glowing cosmic web separated by huge voids—and distant galaxies are accelerating away from each other driven by mysterious dark energy.',
    scientificExplanation:
      'In the present epoch, cosmic energy density is dominated by dark energy (~68%), followed by cold dark matter (~27%) and ordinary baryonic matter (~5%). Beginning ~5 billion years ago, dark energy overcame gravitational deceleration, causing cosmic expansion to accelerate. Matter forms a filamentary cosmic web of galaxy clusters and superclusters spanning billions of light-years.',
    physicalProcesses: [
      'Dark energy-driven accelerated metric expansion',
      'Filamentary clustering along the Cosmic Web',
      'Ongoing star formation, stellar death, and element recycling',
    ],
    concepts: ['Dark Energy', 'Cosmic Web', 'Hubble Tension', 'Observable Universe (~93 Gly diameter)'],
    evidence: [
      'Type Ia supernova luminosity-distance observations (1998) demonstrating accelerated expansion',
      'DESI and SDSS baryon acoustic oscillation (BAO) 3D galaxy maps',
    ],
    equations: [
      {
        label: 'Hubble-Lemaître Law',
        formula: 'v = H₀ · d',
        note: 'Recession velocity grows linearly with proper distance d for nearby galaxies.',
      },
    ],
    discoveries: [
      '1998: Supernova Cosmology Project & High-Z Team discover accelerating expansion (Nobel Prize 2011)',
      '2024: DESI releases largest 3D map of the universe to probe whether dark energy evolves over time',
    ],
    unansweredQuestions: [
      'Why do early-universe CMB estimates (H₀ ≈ 67.4) and late-universe distance ladders (H₀ ≈ 73) disagree (the Hubble Tension)?',
      'Is dark energy a constant vacuum energy Λ or a dynamic field?',
    ],
    keyTakeaways: [
      'Dark energy accelerates cosmic expansion, whereas dark matter provides gravitational attraction.',
      'The observable universe spans ~93 billion light-years across due to space expanding while light traveled.',
    ],
    relatedSimulation: 'cosmic-scale',
    visualType: 'modern',
    knowledgeCheck: {
      question: 'How do dark matter and dark energy differ in cosmic evolution?',
      options: [
        'They are two names for the same substance.',
        'Dark matter pulls matter together gravitationally; dark energy drives the accelerated expansion of space.',
        'Dark energy forms black holes; dark matter lights up stars.',
        'Dark matter only exists inside the Solar System.',
      ],
      correctIndex: 1,
      explanation:
        'Dark matter acts as attractive gravity that builds galaxies and clusters; dark energy acts repulsively on cosmic scales, accelerating spatial expansion.',
    },
  },
];

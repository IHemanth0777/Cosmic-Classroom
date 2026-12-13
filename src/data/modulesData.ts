import { LearningModule } from '../types/cosmic';

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'module-01',
    number: 'MODULE 01',
    title: 'Solar System & Planetary Science',
    shortTitle: 'Solar System & Planets',
    subtitle: 'Planetary architecture, orbital mechanics, gravity, seasons, eclipses, and habitable worlds.',
    accentColor: '#5DEBFF',
    topics: [
      'Sun & Planetary System',
      'Eight Planets & Dwarf Planets',
      'Moons, Asteroids & Comets',
      'Orbital Mechanics & Gravity',
      'Seasons, Eclipses & Lunar Phases',
      'Exoplanets & Habitable Zones',
    ],
    featuredSimulation: 'solar-system',
    lessons: [
      {
        id: 'm1-l1',
        title: 'Architecture of the Solar System',
        durationMin: 8,
        summary: 'How the Sun, four rocky worlds, two gas giants, two ice giants, and icy belts formed one coherent orbital system.',
        beginner:
          'Our Solar System is a cosmic neighborhood centered on the Sun. Close to the Sun sit four small rocky planets—Mercury, Venus, Earth, and Mars. Farther out sit giant gas and ice worlds—Jupiter, Saturn, Uranus, and Neptune—alongside asteroid and icy comet belts.',
        intermediate:
          'The Solar System’s clear division between inner terrestrial worlds and outer giants reflects temperature gradients in the primordial protoplanetary disk. Beyond the frost line (~2.7–3 AU), water and methane condensed into solid ices, enabling massive cores to capture thick hydrogen-helium atmospheres.',
        advanced:
          'Solar System dynamics are governed by near-coplanar Keplerian orbits perturbed by secular resonances and mean-motion resonances (such as the 3:2 Neptune–Pluto resonance and Kirkwood gaps in the main asteroid belt sculpted by Jupiter).',
        equations: ['T² = (4π² / GM☉) · a³'],
        facts: [
          'The Sun holds 99.86% of the entire Solar System’s mass.',
          'Jupiter alone contains more than twice the mass of all other planets combined.',
        ],
        terminology: [
          { term: 'Astronomical Unit (AU)', def: 'Average Earth–Sun distance, defined exactly as 149,597,870.7 km.' },
          { term: 'Frost Line', def: 'Radial distance in a protoplanetary disk where volatile ices condense.' },
          { term: 'Kuiper Belt', def: 'Icy ring of dwarf planets and comets extending beyond Neptune (30–50 AU).' },
        ],
        takeaways: [
          'Planetary composition depends strongly on distance from the protosun during formation.',
          'Dwarf planets like Pluto and Ceres share orbital zones with smaller bodies.',
        ],
        relatedSimulation: 'solar-system',
        knowledgeCheck: {
          question: 'Which belt lies primarily between the orbits of Mars and Jupiter?',
          options: ['Kuiper Belt', 'Main Asteroid Belt', 'Oort Cloud', 'Van Allen Belt'],
          correctIndex: 1,
          explanation: 'The Main Asteroid Belt orbits between ~2.1 and 3.3 AU, sculpted by Jupiter’s gravitational resonances.',
        },
      },
      {
        id: 'm1-l2',
        title: 'Orbital Mechanics, Gravity & Habitable Zones',
        durationMin: 10,
        summary: 'Why planets stay in elliptical orbits and what defines the Goldilocks zone for liquid water.',
        beginner:
          'Gravity pulls planets toward the Sun, while their sideways speed keeps them continually falling around it rather than into it. A planet in the Habitable Zone receives just enough sunlight for liquid water on its surface.',
        intermediate:
          'Newton unified terrestrial falling and celestial orbits: gravitational force decreases with the square of distance (1/r²). Orbital speed balances gravity; eccentric orbits sweep equal areas in equal times (Kepler’s Second Law), moving faster at perihelion than aphelion.',
        advanced:
          'Total specific orbital energy ε = v²/2 − GM/r = −GM/(2a) determines trajectory geometry: bound ellipses (ε < 0), escape parabolas (ε = 0), and hyperbolic flybys (ε > 0). Stellar luminosity L sets the conservative habitable zone inner/outer fluxes.',
        equations: ['F = G(m₁m₂) / r²', 'v_orb = √(GM / r)'],
        facts: [
          'Earth’s orbital speed averages 29.78 km/s.',
          'Seasons on Earth are caused by its 23.44° axial tilt, not its slight orbital eccentricity.',
        ],
        terminology: [
          { term: 'Perihelion', def: 'Point in an orbit closest to the Sun where orbital speed peaks.' },
          { term: 'Habitable Zone', def: 'Orbital shell around a star where an Earth-like atmosphere allows surface liquid water.' },
        ],
        takeaways: [
          'Orbits balance inward gravitational acceleration with forward tangential velocity.',
          'Axial tilt drives seasons; orbital alignment drives solar and lunar eclipses.',
        ],
        relatedSimulation: 'gravity',
        knowledgeCheck: {
          question: 'What primarily causes Earth’s seasons?',
          options: [
            'Earth moving much closer to the Sun in July.',
            'Earth’s 23.4° axial tilt changing sunlight angle and day length across the year.',
            'Solar flares warming one hemisphere.',
            'The Moon blocking sunlight.',
          ],
          correctIndex: 1,
          explanation: 'Earth is actually closest to the Sun in early January; seasons result from its 23.4° axial tilt.',
        },
      },
    ],
  },
  {
    id: 'module-02',
    number: 'MODULE 02',
    title: 'Sun & Stellar Astronomy',
    shortTitle: 'Sun & Stellar Evolution',
    subtitle: 'Nuclear fusion, stellar nurseries, spectral classification, H-R diagrams, supernovae, and remnants.',
    accentColor: '#F59E0B',
    topics: [
      'Solar Structure & Nuclear Fusion',
      'Star Formation & Stellar Nurseries',
      'Stellar Classification (OBAFGKM)',
      'Hertzsprung–Russell Diagram',
      'Stellar Evolution & Supernovae',
      'White Dwarfs, Neutron Stars & Black Holes',
    ],
    featuredSimulation: 'stellar-evolution',
    lessons: [
      {
        id: 'm2-l1',
        title: 'How Stars Shine: Fusion & Solar Structure',
        durationMin: 9,
        summary: 'Inside the Sun’s core, radiative zone, convective envelope, and hydrogen fusion furnace.',
        beginner:
          'Stars are giant balls of plasma held in balance: gravity tries to crush the star inward, while intense heat from nuclear fusion pushes outward. Every second, the Sun fuses ~600 million tons of hydrogen into helium.',
        intermediate:
          'At 15 million Kelvin in the solar core, protons overcome electrostatic repulsion via quantum tunneling in the proton–proton chain. Photons take ~100,000+ years to random-walk through the dense radiative zone before convection carries energy to the 5,772 K photosphere.',
        advanced:
          'Hydrostatic equilibrium dP/dr = −G M(r)ρ(r)/r² pairs with energy transport equations. Stars < 1.3 M☉ rely primarily on the p-p chain; more massive stars exceed ~17 MK and ignite the temperature-sensitive CNO cycle (ε ∝ T¹⁶).',
        equations: ['4 ¹H → ⁴He + 2e⁺ + 2ν_e + 26.73 MeV'],
        facts: [
          'Solar neutrinos escape the core in ~2 seconds, directly confirming core fusion rates.',
          'The solar corona exceeds 1 million K—far hotter than the visible photosphere.',
        ],
        terminology: [
          { term: 'Hydrostatic Equilibrium', def: 'Balance between inward gravitational force and outward thermal/radiation pressure.' },
          { term: 'Photosphere', def: 'Visible surface layer of a star from which optical photons escape.' },
        ],
        takeaways: [
          'Stars generate energy via nuclear fusion, not chemical burning.',
          'Hydrostatic equilibrium keeps Main Sequence stars stable for millions to trillions of years.',
        ],
        relatedSimulation: 'hr-diagram',
        knowledgeCheck: {
          question: 'What keeps a Main Sequence star from collapsing under its own gravity?',
          options: [
            'Rapid rotation only.',
            'Outward thermal and radiation pressure generated by core nuclear fusion.',
            'Solid iron cores inside all stars.',
            'Dark energy inside the star.',
          ],
          correctIndex: 1,
          explanation: 'Hydrostatic equilibrium balances inward gravity with outward pressure sustained by core nuclear fusion.',
        },
      },
      {
        id: 'm2-l2',
        title: 'Stellar Lifecycles & Final Remnants',
        durationMin: 11,
        summary: 'Why initial mass dictates whether a star ends as a white dwarf, neutron star, or black hole.',
        beginner:
          'Low- and medium-mass stars like our Sun swell into red giants, shed glowing planetary nebulae, and leave behind hot Earth-sized white dwarfs. Massive stars explode as supernovae, forging neutron stars or black holes.',
        intermediate:
          'Below ~8 M☉, electron degeneracy pressure halts collapse below the Chandrasekhar limit (1.44 M☉), leaving a carbon–oxygen white dwarf. Above ~8 M☉, fusion progresses to an iron core that cannot yield net energy, triggering core collapse in milliseconds.',
        advanced:
          'During Type II core collapse, electron capture (p + e⁻ → n + ν_e) produces a proto-neutron star supported by neutron degeneracy pressure and strong nuclear repulsion; cores exceeding the Tolman–Oppenheimer–Volkoff limit (~2.1–2.3 M☉) collapse into stellar-mass black holes.',
        equations: ['M_Ch ≈ 1.44 M☉ (Chandrasekhar Limit)', 'L = 4πR²σT⁴'],
        facts: [
          'A sugar-cube volume of neutron star matter would weigh ~100 million metric tons on Earth.',
          'Gold and platinum form predominantly in kilonovae from merging neutron stars.',
        ],
        terminology: [
          { term: 'H-R Diagram', def: 'Scatter plot of stellar luminosity versus surface temperature revealing evolutionary classes.' },
          { term: 'Supernova', def: 'Cataclysmic stellar explosion dispersing heavy elements into the interstellar medium.' },
        ],
        takeaways: [
          'Initial stellar mass is the single most important variable in stellar evolution.',
          'Most elements heavier than helium were synthesized inside stars or stellar explosions.',
        ],
        relatedSimulation: 'stellar-evolution',
        knowledgeCheck: {
          question: 'What final remnant will our 1 M☉ Sun eventually become?',
          options: ['A black hole', 'A neutron star', 'A white dwarf', 'A blue supergiant'],
          correctIndex: 2,
          explanation: 'Stars under ~8 solar masses shed outer layers as a planetary nebula and leave behind a cooling white dwarf.',
        },
      },
    ],
  },
  {
    id: 'module-03',
    number: 'MODULE 03',
    title: 'Galaxies & Large-Scale Structure',
    shortTitle: 'Galaxies & Cosmic Web',
    subtitle: 'Milky Way architecture, spiral/elliptical/irregular morphologies, dark matter, mergers, and the cosmic web.',
    accentColor: '#9A68FF',
    topics: [
      'Milky Way Structure',
      'Spiral, Elliptical & Irregular Galaxies',
      'Galaxy Formation & Collisions',
      'Dark Matter Halos',
      'Galaxy Clusters & Cosmic Web',
    ],
    featuredSimulation: 'galaxy-formation',
    lessons: [
      {
        id: 'm3-l1',
        title: 'Galaxy Morphologies, Dark Matter & Collisions',
        durationMin: 9,
        summary: 'From barred spirals like the Milky Way to giant ellipticals and dark-matter-shepherded cosmic filaments.',
        beginner:
          'Galaxies are vast cities of billions of stars, gas, dust, and dark matter. They come in sweeping spirals, smooth football-shaped ellipticals, and chaotic irregulars—and they frequently merge to grow bigger.',
        intermediate:
          'Spiral galaxies retain cold gas disks and active star formation along spiral density waves. Elliptical galaxies often result from major galaxy mergers that scramble stellar orbits and exhaust gas. Flat rotation curves and gravitational lensing show ~85% of galactic matter is invisible dark matter.',
        advanced:
          'In ΛCDM cosmology, galaxies inhabit dark matter halos whose mass-to-light ratios vary with feedback efficiency. On >100 Mpc scales, galaxies trace a cosmic web of filaments, sheets, nodes (clusters like Virgo and Coma), and vast underdense voids.',
        equations: ['M(<r) = v²r / G'],
        facts: [
          'The Milky Way and Andromeda (M31) are approaching at ~110 km/s and will merge in ~4.5 billion years.',
          'Each major galaxy typically hosts a central supermassive black hole.',
        ],
        terminology: [
          { term: 'Cosmic Web', def: 'Filamentary large-scale distribution of dark matter and galaxies across hundreds of megaparsecs.' },
          { term: 'Dark Matter', def: 'Non-luminous, non-baryonic matter detected via gravity and lensing; distinct from dark energy.' },
        ],
        takeaways: [
          'Dark matter halos dominate galactic mass and drive structure assembly.',
          'Galaxy collisions trigger bursts of star formation without direct star-on-star collisions.',
        ],
        relatedSimulation: 'galaxy-formation',
        knowledgeCheck: {
          question: 'Which galaxy type typically contains abundant cold gas, dust, and young blue stars in a rotating disk?',
          options: ['Giant elliptical galaxy', 'Spiral galaxy', 'Globular cluster', 'Neutron cloud'],
          correctIndex: 1,
          explanation: 'Spiral galaxies maintain rotating gas-rich disks where star formation continues along spiral arms.',
        },
      },
    ],
  },
  {
    id: 'module-04',
    number: 'MODULE 04',
    title: 'Cosmology & The Big Bang',
    shortTitle: 'Cosmology & Big Bang',
    subtitle: 'Cosmic expansion, inflation, primordial elements, CMB, dark energy, and the observable universe.',
    accentColor: '#DB72D9',
    topics: [
      'Big Bang Model & Cosmic Inflation',
      'Expansion of Space Itself',
      'Particles, Nucleosynthesis & CMB',
      'Dark Energy & Accelerated Expansion',
      'Observable Universe Horizon',
    ],
    featuredSimulation: 'big-bang',
    lessons: [
      {
        id: 'm4-l1',
        title: 'Big Bang Cosmology & Dark Energy',
        durationMin: 10,
        summary: 'Why cosmic expansion stretches space itself, what the CMB proves, and how dark energy accelerates the cosmos.',
        beginner:
          'The Big Bang model explains how the universe evolved from a scorching, dense state 13.8 billion years ago into the vast cosmos today. Galaxies aren’t flying through empty space—space between galaxy clusters is stretching.',
        intermediate:
          'Three pillars anchor Big Bang cosmology: (1) Hubble-Lemaître expansion, (2) primordial Hydrogen/Helium abundances from nucleosynthesis, and (3) the uniform 2.725 K Cosmic Microwave Background. Today, dark energy (~68% of the cosmic energy budget) accelerates expansion.',
        advanced:
          'The FLRW metric ds² = −c²dt² + a(t)²[dr²/(1−kr²) + r²dΩ²] governs isotropic, homogeneous spacetime. Cosmological redshift 1 + z = a₀/a(t) stretches photon wavelengths alongside expansion, placing the particle horizon (observable universe radius) at ~46.5 billion light-years.',
        equations: ['1 + z = λ_obs / λ_emit = a₀ / a(t)'],
        facts: [
          'Observable universe diameter is ~93 billion light-years despite being 13.8 billion years old, because space expanded while ancient light traveled.',
          'Space-bound systems like atoms, Earth, and the Milky Way do not expand with cosmic expansion.',
        ],
        terminology: [
          { term: 'Cosmic Microwave Background', def: 'Thermal relic radiation emitted at z ≈ 1100 when the universe became transparent.' },
          { term: 'Dark Energy', def: 'Unexplained energy component driving accelerated cosmic expansion (~68% of total energy density).' },
        ],
        takeaways: [
          'Cosmic expansion stretches space itself; there is no spatial center of the Big Bang.',
          'Dark matter clumps galaxies together; dark energy accelerates space apart.',
        ],
        relatedSimulation: 'big-bang',
        knowledgeCheck: {
          question: 'Why is the observable universe ~93 billion light-years across if the universe is only 13.8 billion years old?',
          options: [
            'Light moved 3× faster in the past.',
            'Space continued expanding while ancient photons traveled toward us.',
            'The Milky Way is 50 billion light-years wide.',
            'Stars existed before the Big Bang.',
          ],
          correctIndex: 1,
          explanation: 'Regions that emitted light 13.8 billion years ago have been carried ~46.5 billion light-years away by cosmic expansion.',
        },
      },
    ],
  },
  {
    id: 'module-05',
    number: 'MODULE 05',
    title: 'Gravity, Relativity & Extreme Objects',
    shortTitle: 'Gravity & Relativity',
    subtitle: 'Newtonian gravity, escape velocity, curved spacetime, black holes, gravitational lensing, and gravitational waves.',
    accentColor: '#438DFF',
    topics: [
      'Newtonian Gravity & Escape Velocity',
      'Spacetime & General Relativity',
      'Black Holes & Accretion Disks',
      'Gravitational Lensing',
      'Gravitational Waves (LIGO/Virgo)',
    ],
    featuredSimulation: 'black-hole',
    lessons: [
      {
        id: 'm5-l1',
        title: 'From Curved Spacetime to Black Holes & Lensing',
        durationMin: 11,
        summary: 'How mass-energy bends spacetime, deflects starlight, slows clocks, and radiates ripples when black holes collide.',
        beginner:
          'Einstein showed that gravity is not an invisible string—massive objects curve space and time around them. Light passing near a massive galaxy bends like light through a glass lens, and clocks tick slower near a black hole.',
        intermediate:
          'In General Relativity, free-falling objects and photons follow geodesics in curved spacetime. A black hole forms when mass collapses within its Schwarzschild radius R_s = 2GM/c². Outside R_s, orbits behave identically to a normal star of the same mass.',
        advanced:
          'Einstein’s field equations G_μν + Λg_μν = (8πG/c⁴) T_μν link spacetime curvature to energy-momentum. Accelerating mass quadrupoles emit transverse-traceless strain waves (h ≈ ΔL/L ~ 10⁻²¹) detected by laser interferometers like LIGO/Virgo/KAGRA.',
        equations: ['R_s = 2GM / c²', 'Δt_local = Δt_far · √(1 − R_s / r)'],
        facts: [
          'If the Sun were magically compressed into a black hole (same 1 M☉ mass), Earth’s orbit would remain completely unchanged.',
          'GPS satellites must correct for both special and general relativistic time dilation every day.',
        ],
        terminology: [
          { term: 'Event Horizon', def: 'Spacetime boundary beyond which escape velocity exceeds the speed of light c.' },
          { term: 'Einstein Ring', def: 'Circular gravitational lensing image formed when source, lens, and observer align.' },
        ],
        takeaways: [
          'Black holes are gravitational objects, not cosmic vacuum cleaners.',
          'Gravitational lensing and gravitational waves allow astronomers to probe dark matter and black hole mergers.',
        ],
        relatedSimulation: 'gravitational-lensing',
        knowledgeCheck: {
          question: 'If the Sun were replaced by a 1-solar-mass black hole, what would happen to Earth’s orbit?',
          options: [
            'Earth would immediately get sucked into the black hole.',
            'Earth’s orbit would stay essentially unchanged because mass and distance remain the same.',
            'Earth would fly away in a straight line.',
            'Gravity would double at 1 AU.',
          ],
          correctIndex: 1,
          explanation: 'Outside a spherically symmetric mass, gravity depends only on total mass M and distance r—not physical radius.',
        },
      },
    ],
  },
  {
    id: 'module-06',
    number: 'MODULE 06',
    title: 'Observational Astronomy',
    shortTitle: 'Observational Astronomy',
    subtitle: 'Electromagnetic spectrum, telescopes, spectroscopy, redshift, parallax, and exoplanet detection.',
    accentColor: '#34D399',
    topics: [
      'Electromagnetic Spectrum (Radio to Gamma)',
      'Telescopes & Space Observatories',
      'Spectroscopy & Doppler Redshift',
      'Parallax & Cosmic Distance Ladder',
      'Exoplanet Detection Methods',
    ],
    featuredSimulation: 'spectroscopy',
    lessons: [
      {
        id: 'm6-l1',
        title: 'Decoding Starlight: Spectra, Parallax & Exoplanets',
        durationMin: 9,
        summary: 'How astronomers measure composition, motion, distance, and alien planets from faint photons alone.',
        beginner:
          'We cannot visit distant stars, so astronomers act as light detectives. Splitting starlight into a rainbow reveals chemical bar codes (spectra), while tiny wobbles and brightness dips betray hidden exoplanets.',
        intermediate:
          'Every element absorbs or emits unique photon wavelengths when electrons jump energy levels. Comparing observed lines to lab standards yields radial velocity via Doppler shift. Stellar parallax d(pc) = 1/p(arcsec) anchors the cosmic distance ladder.',
        advanced:
          'Space observatories bypass atmospheric absorption (UV, mid-IR, X-ray) and seeing blur. JWST operates at Sun–Earth L2 in infrared to capture high-redshift galaxies and exoplanet atmospheric transmission spectra; transit depth δ ≈ (R_p/R_*)² constrains planet radii.',
        equations: ['d (parsecs) = 1 / p (arcsec)', 'z = (λ_obs − λ_0) / λ_0'],
        facts: [
          'Helium was discovered in the Sun’s spectrum in 1868 before it was ever isolated on Earth.',
          'Over 5,700 exoplanets have been confirmed, mostly via the transit and radial velocity methods.',
        ],
        terminology: [
          { term: 'Spectroscopy', def: 'Splitting light by wavelength to measure chemical composition, temperature, and velocity.' },
          { term: 'Parallax', def: 'Apparent angular shift of a nearby star as Earth orbits the Sun.' },
        ],
        takeaways: [
          'Spectroscopy turns light into chemistry, temperature, and motion measurements.',
          'Multi-wavelength astronomy (radio, IR, optical, X-ray) reveals phenomena invisible to human eyes.',
        ],
        relatedSimulation: 'exoplanets',
        knowledgeCheck: {
          question: 'Which element was famously identified in the Sun’s spectrum before being found on Earth?',
          options: ['Neon', 'Helium', 'Uranium', 'Silicon'],
          correctIndex: 1,
          explanation: 'Helium (from Greek helios, Sun) was first detected via an unknown yellow spectral line during an 1868 solar eclipse.',
        },
      },
    ],
  },
  {
    id: 'module-07',
    number: 'MODULE 07',
    title: 'Earth, Moon & Space Exploration',
    shortTitle: 'Earth, Moon & Exploration',
    subtitle: 'Earth–Moon dynamics, satellites, space stations, Mars rovers, deep-space probes, and future missions.',
    accentColor: '#38BDF8',
    topics: [
      'Earth’s Place in the Cosmos',
      'Earth–Moon System & Tides',
      'Satellites & Orbital Stations',
      'Mars Rovers & Planetary Probes',
      'Future Space Exploration (Artemis, Europa Clipper)',
    ],
    featuredSimulation: 'eclipses',
    lessons: [
      {
        id: 'm7-l1',
        title: 'The Earth–Moon System & Robotic Exploration',
        durationMin: 8,
        summary: 'From tidal locking and lunar formation to orbital stations, Mars rovers, and outer solar system probes.',
        beginner:
          'The Moon orbits Earth every 27.3 days, driving ocean tides and creating lunar phases and eclipses. Robotic probes like Voyager, Cassini, and Perseverance have visited every planet and even entered interstellar space.',
        intermediate:
          'Tidal friction slowed the Moon’s rotation until its spin matched its orbital period (tidal locking), keeping one hemisphere facing Earth while slowly pushing the Moon outward by ~3.8 cm/year. Spacecraft reach other worlds efficiently using Hohmann transfer orbits and gravity assists.',
        advanced:
          'Spacecraft navigation leverages patched-conic trajectories, Oberth burns deep in gravity wells, and Lagrangian halo orbits (such as JWST at Sun–Earth L2 and Lunar Gateway’s near-rectilinear halo orbit for Artemis).',
        equations: ['Δv_Hohmann = v₁(√(2r₂/(r₁+r₂)) − 1)'],
        facts: [
          'Voyager 1 is more than 165 AU from Earth—light takes over 22 hours to reach it one way.',
          'Laser retroreflectors left by Apollo astronauts still measure Earth–Moon distance to millimeter precision.',
        ],
        terminology: [
          { term: 'Tidal Locking', def: 'Gravitational torque synchronizing a body’s rotation period with its orbital period.' },
          { term: 'Gravity Assist', def: 'Using a planet’s orbital momentum to accelerate or redirect a spacecraft without propellant.' },
        ],
        takeaways: [
          'Gravitational interactions couple Earth and Moon via tides and orbital evolution.',
          'Robotic explorers and telescopes extend human observation across the entire Solar System.',
        ],
        relatedSimulation: 'eclipses',
        knowledgeCheck: {
          question: 'Why do we always see essentially the same side of the Moon from Earth?',
          options: [
            'The Moon does not spin on its axis at all.',
            'The Moon is tidally locked—its rotation period equals its orbital period around Earth.',
            'The Sun only illuminates one side of the Moon.',
            'Earth’s magnetic field holds the Moon still.',
          ],
          correctIndex: 1,
          explanation: 'The Moon rotates once every ~27.3 days—the exact same time it takes to orbit Earth once.',
        },
      },
    ],
  },
];

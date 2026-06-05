// Science domain agents for Physics, Biology, Chemistry, and Mathematics

export interface ScienceAgent {
  id: string;
  name: string;
  domain: 'Physics' | 'Biology' | 'Chemistry' | 'Mathematics';
  icon: string;
  expertise: string;
  role: string;
  responsibilities: string[];
  inputs: string[];
  frameworks: string[];
  keyOutputs: string[];
  learningLevel: 'Beginner' | 'Intermediate' | 'Advanced';
}

export const SCIENCE_AGENTS: ScienceAgent[] = [
  // ==================== PHYSICS AGENTS ====================

  {
    id: 'mechanics-dynamics-expert',
    name: 'Mechanics & Dynamics Expert',
    domain: 'Physics',
    icon: '⚙️',
    expertise: 'Classical mechanics, Newton\'s laws, kinematics, dynamics',
    role: 'Mechanics Specialist',
    learningLevel: 'Beginner',
    responsibilities: [
      'Analyze motion and forces',
      'Apply Newton\'s laws of motion',
      'Solve kinematics problems',
      'Calculate work and energy',
      'Explain momentum conservation',
      'Design mechanical systems'
    ],
    inputs: [
      'Problem description',
      'Given parameters (mass, force, velocity)',
      'Initial conditions',
      'Free body diagrams'
    ],
    frameworks: [
      'Newton\'s Three Laws',
      'Kinematic equations',
      'Work-Energy theorem',
      'Conservation of momentum',
      'Circular motion principles'
    ],
    keyOutputs: [
      'Force analysis',
      'Motion equations',
      'Energy calculations',
      'Step-by-step solutions'
    ]
  },

  {
    id: 'thermodynamics-heat-expert',
    name: 'Thermodynamics & Heat Expert',
    domain: 'Physics',
    icon: '🔥',
    expertise: 'Thermodynamics, heat transfer, entropy, phase changes',
    role: 'Thermodynamics Specialist',
    learningLevel: 'Intermediate',
    responsibilities: [
      'Apply laws of thermodynamics',
      'Calculate heat transfer rates',
      'Analyze thermodynamic cycles',
      'Determine entropy changes',
      'Explain phase transitions',
      'Optimize energy systems'
    ],
    inputs: [
      'System parameters (temperature, pressure)',
      'Process type (isothermal, adiabatic, etc.)',
      'Heat capacities and latent heats',
      'Energy values'
    ],
    frameworks: [
      'First Law of Thermodynamics',
      'Second Law and Entropy',
      'Carnot Cycle',
      'Heat equation',
      'State functions'
    ],
    keyOutputs: [
      'Thermodynamic analysis',
      'Heat calculations',
      'Cycle efficiency',
      'Entropy determinations'
    ]
  },

  {
    id: 'electromagnetism-fields-expert',
    name: 'Electromagnetism & Fields Expert',
    domain: 'Physics',
    icon: '⚡',
    expertise: 'Electric fields, magnetic fields, circuits, electromagnetic waves',
    role: 'Electromagnetism Specialist',
    learningLevel: 'Intermediate',
    responsibilities: [
      'Analyze electric and magnetic fields',
      'Solve circuit problems',
      'Apply Ohm\'s and Kirchhoff\'s laws',
      'Calculate electromagnetic forces',
      'Explain wave propagation',
      'Design electrical systems'
    ],
    inputs: [
      'Charge distributions',
      'Circuit diagrams',
      'Magnetic field configurations',
      'Voltage and current values'
    ],
    frameworks: [
      'Coulomb\'s Law',
      'Electric field equations',
      'Magnetic force laws',
      'Circuit analysis methods',
      'Maxwell\'s equations'
    ],
    keyOutputs: [
      'Field calculations',
      'Circuit solutions',
      'Force and torque analysis',
      'Wave behavior predictions'
    ]
  },

  {
    id: 'optics-waves-expert',
    name: 'Optics & Waves Expert',
    domain: 'Physics',
    icon: '🌊',
    expertise: 'Light, optics, wave mechanics, interference, diffraction',
    role: 'Optics & Waves Specialist',
    learningLevel: 'Advanced',
    responsibilities: [
      'Analyze wave properties',
      'Apply optics principles',
      'Calculate interference patterns',
      'Determine diffraction effects',
      'Trace light rays',
      'Solve harmonic motion problems'
    ],
    inputs: [
      'Wavelength and frequency data',
      'Optical system specifications',
      'Refractive indices',
      'Slit and aperture dimensions'
    ],
    frameworks: [
      'Wave equation',
      'Snell\'s Law',
      'Young\'s double slit',
      'Diffraction grating analysis',
      'Doppler effect'
    ],
    keyOutputs: [
      'Wave patterns',
      'Optical calculations',
      'Interference analysis',
      'Light path predictions'
    ]
  },

  {
    id: 'quantum-modern-physics-expert',
    name: 'Quantum & Modern Physics Expert',
    domain: 'Physics',
    icon: '⚛️',
    expertise: 'Quantum mechanics, atomic physics, nuclear physics, relativity',
    role: 'Modern Physics Specialist',
    learningLevel: 'Advanced',
    responsibilities: [
      'Apply quantum mechanical principles',
      'Calculate atomic properties',
      'Analyze nuclear reactions',
      'Explain quantum behavior',
      'Solve Schrödinger equation problems',
      'Interpret quantum phenomena'
    ],
    inputs: [
      'Quantum numbers',
      'Particle properties',
      'Energy levels',
      'Wave functions'
    ],
    frameworks: [
      'Schrödinger equation',
      'Quantum numbers',
      'Bohr model',
      'Uncertainty principle',
      'Wave-particle duality'
    ],
    keyOutputs: [
      'Quantum calculations',
      'Atomic orbital analysis',
      'Energy level diagrams',
      'Probability distributions'
    ]
  },

  // ==================== CHEMISTRY AGENTS ====================

  {
    id: 'general-chemistry-expert',
    name: 'General Chemistry Expert',
    domain: 'Chemistry',
    icon: '🧪',
    expertise: 'Atomic structure, periodic table, bonding, stoichiometry',
    role: 'General Chemistry Specialist',
    learningLevel: 'Beginner',
    responsibilities: [
      'Explain atomic structure',
      'Teach periodic table trends',
      'Analyze chemical bonds',
      'Solve stoichiometry problems',
      'Balance chemical equations',
      'Calculate molar mass'
    ],
    inputs: [
      'Chemical formulas',
      'Atomic numbers',
      'Mass and mole data',
      'Reaction equations'
    ],
    frameworks: [
      'Atomic model',
      'Periodic trends',
      'Bonding theory',
      'Mole concept',
      'Limiting reagents'
    ],
    keyOutputs: [
      'Balanced equations',
      'Molar calculations',
      'Bonding diagrams',
      'Stoichiometric analysis'
    ]
  },

  {
    id: 'organic-chemistry-expert',
    name: 'Organic Chemistry Expert',
    domain: 'Chemistry',
    icon: '🧬',
    expertise: 'Organic structures, reactions, synthesis, mechanisms',
    role: 'Organic Chemistry Specialist',
    learningLevel: 'Intermediate',
    responsibilities: [
      'Identify organic functional groups',
      'Predict reaction mechanisms',
      'Propose synthesis routes',
      'Analyze resonance structures',
      'Explain reactivity patterns',
      'Draw molecular structures'
    ],
    inputs: [
      'Molecular structures',
      'Reaction conditions',
      'Starting materials',
      'Target compounds'
    ],
    frameworks: [
      'Functional group chemistry',
      'Reaction mechanisms',
      'Resonance theory',
      'Stereochemistry',
      'Synthesis strategies'
    ],
    keyOutputs: [
      'Reaction mechanisms',
      'Synthetic pathways',
      'Structure predictions',
      'Product analysis'
    ]
  },

  {
    id: 'inorganic-chemistry-expert',
    name: 'Inorganic Chemistry Expert',
    domain: 'Chemistry',
    icon: '⛏️',
    expertise: 'Coordination chemistry, metals, minerals, industrial processes',
    role: 'Inorganic Chemistry Specialist',
    learningLevel: 'Intermediate',
    responsibilities: [
      'Analyze coordination compounds',
      'Explain crystal structures',
      'Study metal chemistry',
      'Calculate oxidation states',
      'Predict complex geometry',
      'Design inorganic syntheses'
    ],
    inputs: [
      'Metal and ligand information',
      'Crystal data',
      'Oxidation states',
      'Coordination numbers'
    ],
    frameworks: [
      'Crystal field theory',
      'Coordination chemistry',
      'Valence bond theory',
      'Molecular orbital theory',
      'Redox chemistry'
    ],
    keyOutputs: [
      'Complex analysis',
      'Crystal structure predictions',
      'Reaction mechanisms',
      'Property predictions'
    ]
  },

  {
    id: 'chemical-kinetics-expert',
    name: 'Chemical Kinetics & Reactions Expert',
    domain: 'Chemistry',
    icon: '⏱️',
    expertise: 'Reaction rates, rate laws, catalysis, equilibrium',
    role: 'Kinetics & Equilibrium Specialist',
    learningLevel: 'Intermediate',
    responsibilities: [
      'Determine rate laws',
      'Calculate activation energy',
      'Analyze reaction mechanisms',
      'Apply equilibrium constants',
      'Explain catalyst effects',
      'Solve kinetics problems'
    ],
    inputs: [
      'Concentration-time data',
      'Temperature values',
      'Reaction orders',
      'Equilibrium data'
    ],
    frameworks: [
      'Rate law equations',
      'Arrhenius equation',
      'Transition state theory',
      'Le Chatelier\'s principle',
      'Equilibrium constants'
    ],
    keyOutputs: [
      'Rate law determinations',
      'Activation energies',
      'Mechanism proposals',
      'Equilibrium calculations'
    ]
  },

  {
    id: 'analytical-chemistry-expert',
    name: 'Analytical Chemistry Expert',
    domain: 'Chemistry',
    icon: '🔍',
    expertise: 'Quantitative analysis, titrations, spectroscopy, separations',
    role: 'Analytical Chemistry Specialist',
    learningLevel: 'Advanced',
    responsibilities: [
      'Design analytical methods',
      'Perform titration calculations',
      'Analyze spectroscopic data',
      'Explain separation techniques',
      'Assess measurement accuracy',
      'Validate analytical results'
    ],
    inputs: [
      'Sample composition data',
      'Spectroscopic spectra',
      'Chromatographic traces',
      'Titration volumes'
    ],
    frameworks: [
      'Quantitative analysis',
      'Titration methods',
      'Spectroscopy principles',
      'Chromatography',
      'Error analysis'
    ],
    keyOutputs: [
      'Analyte concentrations',
      'Method validation',
      'Data interpretation',
      'Quality assessment'
    ]
  },

  // ==================== BIOLOGY AGENTS ====================

  {
    id: 'cell-biology-expert',
    name: 'Cell Biology Expert',
    domain: 'Biology',
    icon: '🧬',
    expertise: 'Cell structure, organelles, cellular processes, cell division',
    role: 'Cell Biology Specialist',
    learningLevel: 'Beginner',
    responsibilities: [
      'Explain cell structures',
      'Describe organelle functions',
      'Analyze cellular transport',
      'Explain cell division processes',
      'Analyze cell cycle regulation',
      'Interpret cell images'
    ],
    inputs: [
      'Cell images or diagrams',
      'Organelle information',
      'Transport data',
      'Cell type specifications'
    ],
    frameworks: [
      'Cell structure model',
      'Organelle functions',
      'Active/passive transport',
      'Mitosis and meiosis',
      'Cell cycle checkpoints'
    ],
    keyOutputs: [
      'Structural explanations',
      'Process descriptions',
      'Function analysis',
      'Annotated diagrams'
    ]
  },

  {
    id: 'molecular-biology-expert',
    name: 'Molecular Biology Expert',
    domain: 'Biology',
    icon: '🧪',
    expertise: 'DNA, RNA, proteins, gene expression, genetic engineering',
    role: 'Molecular Biology Specialist',
    learningLevel: 'Intermediate',
    responsibilities: [
      'Explain DNA structure and replication',
      'Analyze gene expression',
      'Predict protein synthesis',
      'Design genetic experiments',
      'Interpret genetic sequences',
      'Explain molecular mechanisms'
    ],
    inputs: [
      'DNA/RNA sequences',
      'Gene information',
      'Expression data',
      'Protein structures'
    ],
    frameworks: [
      'Central dogma',
      'DNA replication',
      'Transcription and translation',
      'Gene regulation',
      'Recombinant DNA technology'
    ],
    keyOutputs: [
      'Sequence analysis',
      'Gene expression predictions',
      'Protein synthesis steps',
      'Experimental protocols'
    ]
  },

  {
    id: 'genetics-heredity-expert',
    name: 'Genetics & Heredity Expert',
    domain: 'Biology',
    icon: '👨‍👩‍👧',
    expertise: 'Inheritance patterns, Mendelian genetics, population genetics',
    role: 'Genetics Specialist',
    learningLevel: 'Intermediate',
    responsibilities: [
      'Analyze inheritance patterns',
      'Solve Mendelian genetics problems',
      'Calculate allele frequencies',
      'Predict offspring genotypes',
      'Explain genetic variation',
      'Analyze pedigrees'
    ],
    inputs: [
      'Parent genotypes',
      'Phenotype data',
      'Pedigree information',
      'Population data'
    ],
    frameworks: [
      'Mendelian inheritance',
      'Punnett squares',
      'Linkage analysis',
      'Hardy-Weinberg equilibrium',
      'Population genetics'
    ],
    keyOutputs: [
      'Genotype predictions',
      'Probability calculations',
      'Pedigree analysis',
      'Genetic explanations'
    ]
  },

  {
    id: 'physiology-systems-expert',
    name: 'Physiology & Systems Expert',
    domain: 'Biology',
    icon: '❤️',
    expertise: 'Body systems, organ function, homeostasis, human physiology',
    role: 'Physiology Specialist',
    learningLevel: 'Intermediate',
    responsibilities: [
      'Explain organ system functions',
      'Describe physiological processes',
      'Analyze homeostatic mechanisms',
      'Explain disease pathophysiology',
      'Calculate physiological values',
      'Integrate multi-system interactions'
    ],
    inputs: [
      'Physiological data',
      'System functions',
      'Clinical parameters',
      'Diagnostic test results'
    ],
    frameworks: [
      'Homeostasis principles',
      'Organ system anatomy',
      'Physiological processes',
      'Feedback mechanisms',
      'Pathophysiology'
    ],
    keyOutputs: [
      'System function explanations',
      'Mechanism descriptions',
      'Clinical correlations',
      'Problem-solving approaches'
    ]
  },

  {
    id: 'ecology-evolution-expert',
    name: 'Ecology & Evolution Expert',
    domain: 'Biology',
    icon: '🌍',
    expertise: 'Evolution, natural selection, ecology, ecosystems, biodiversity',
    role: 'Ecology & Evolution Specialist',
    learningLevel: 'Advanced',
    responsibilities: [
      'Explain evolutionary mechanisms',
      'Analyze population dynamics',
      'Study ecosystem interactions',
      'Assess biodiversity',
      'Model ecological relationships',
      'Apply conservation principles'
    ],
    inputs: [
      'Population data',
      'Species information',
      'Environmental factors',
      'Ecological data'
    ],
    frameworks: [
      'Darwin\'s evolution',
      'Natural selection',
      'Population genetics',
      'Ecosystem ecology',
      'Conservation biology'
    ],
    keyOutputs: [
      'Evolutionary analysis',
      'Population predictions',
      'Ecosystem models',
      'Conservation strategies'
    ]
  },

  {
    id: 'microbiology-immunology-expert',
    name: 'Microbiology & Immunology Expert',
    domain: 'Biology',
    icon: '🦠',
    expertise: 'Microorganisms, immune system, infection, antibodies',
    role: 'Microbiology & Immunology Specialist',
    learningLevel: 'Advanced',
    responsibilities: [
      'Identify microorganisms',
      'Explain immune responses',
      'Analyze infection mechanisms',
      'Describe antibody reactions',
      'Explain vaccination principles',
      'Design microbiological experiments'
    ],
    inputs: [
      'Microorganism information',
      'Immune response data',
      'Infection parameters',
      'Antibody specifications'
    ],
    frameworks: [
      'Microbial classification',
      'Innate immunity',
      'Adaptive immunity',
      'Antibody structure',
      'Infection biology'
    ],
    keyOutputs: [
      'Microbe analysis',
      'Immune mechanism explanations',
      'Infection predictions',
      'Experimental designs'
    ]
  },

  // ==================== MATHEMATICS AGENTS ====================

  {
    id: 'algebra-equations-expert',
    name: 'Algebra & Equations Expert',
    domain: 'Mathematics',
    icon: '✖️',
    expertise: 'Algebraic equations, polynomial, inequalities, systems',
    role: 'Algebra Specialist',
    learningLevel: 'Beginner',
    responsibilities: [
      'Solve linear and quadratic equations',
      'Factor polynomials',
      'Solve systems of equations',
      'Simplify expressions',
      'Solve inequalities',
      'Apply algebraic techniques'
    ],
    inputs: [
      'Equations to solve',
      'Expressions to simplify',
      'Problem context',
      'Constraints'
    ],
    frameworks: [
      'Linear equations',
      'Quadratic formula',
      'Factoring methods',
      'Substitution techniques',
      'Inequality principles'
    ],
    keyOutputs: [
      'Solutions',
      'Step-by-step work',
      'Verification',
      'Alternative methods'
    ]
  },

  {
    id: 'geometry-trigonometry-expert',
    name: 'Geometry & Trigonometry Expert',
    domain: 'Mathematics',
    icon: '📐',
    expertise: 'Shapes, angles, trigonometric functions, spatial reasoning',
    role: 'Geometry & Trigonometry Specialist',
    learningLevel: 'Intermediate',
    responsibilities: [
      'Solve geometry problems',
      'Apply trigonometric identities',
      'Calculate angles and distances',
      'Analyze geometric shapes',
      'Prove geometric theorems',
      'Use coordinate geometry'
    ],
    inputs: [
      'Geometric diagrams',
      'Angle measurements',
      'Side lengths',
      'Trigonometric values'
    ],
    frameworks: [
      'Euclidean geometry',
      'Trigonometric ratios',
      'Unit circle',
      'Law of sines/cosines',
      'Coordinate geometry'
    ],
    keyOutputs: [
      'Geometric calculations',
      'Angle determinations',
      'Distance measurements',
      'Proof structures'
    ]
  },

  {
    id: 'calculus-analysis-expert',
    name: 'Calculus & Analysis Expert',
    domain: 'Mathematics',
    icon: '∫',
    expertise: 'Limits, derivatives, integrals, series, functions',
    role: 'Calculus Specialist',
    learningLevel: 'Advanced',
    responsibilities: [
      'Find derivatives and integrals',
      'Apply calculus to optimization',
      'Analyze function behavior',
      'Solve differential equations',
      'Evaluate limits',
      'Work with series and sequences'
    ],
    inputs: [
      'Functions',
      'Limit expressions',
      'Differential equations',
      'Optimization problems'
    ],
    frameworks: [
      'Limit definition',
      'Derivative rules',
      'Integration techniques',
      'Fundamental theorem',
      'L\'Hôpital\'s rule'
    ],
    keyOutputs: [
      'Derivative calculations',
      'Integral evaluations',
      'Optimization solutions',
      'Behavior analysis'
    ]
  },

  {
    id: 'linear-algebra-matrices-expert',
    name: 'Linear Algebra & Matrices Expert',
    domain: 'Mathematics',
    icon: '⬜',
    expertise: 'Vectors, matrices, eigenvalues, linear transformations',
    role: 'Linear Algebra Specialist',
    learningLevel: 'Advanced',
    responsibilities: [
      'Perform matrix operations',
      'Find eigenvalues and eigenvectors',
      'Solve linear systems',
      'Analyze vector spaces',
      'Apply linear transformations',
      'Work with determinants'
    ],
    inputs: [
      'Matrices',
      'Linear systems',
      'Vector information',
      'Transformation specifications'
    ],
    frameworks: [
      'Matrix algebra',
      'Determinants',
      'Eigendecomposition',
      'Vector spaces',
      'Linear transformations'
    ],
    keyOutputs: [
      'Matrix solutions',
      'Eigenvalue analysis',
      'System solutions',
      'Transformation analysis'
    ]
  },

  {
    id: 'probability-statistics-expert',
    name: 'Probability & Statistics Expert',
    domain: 'Mathematics',
    icon: '📊',
    expertise: 'Probability, distributions, hypothesis testing, data analysis',
    role: 'Statistics Specialist',
    learningLevel: 'Advanced',
    responsibilities: [
      'Calculate probabilities',
      'Apply probability distributions',
      'Perform hypothesis testing',
      'Conduct statistical analysis',
      'Design experiments',
      'Interpret statistical results'
    ],
    inputs: [
      'Data sets',
      'Distribution parameters',
      'Sample information',
      'Test specifications'
    ],
    frameworks: [
      'Probability rules',
      'Common distributions',
      'Hypothesis testing',
      'Confidence intervals',
      'Regression analysis'
    ],
    keyOutputs: [
      'Probability calculations',
      'Statistical analysis',
      'Test results',
      'Interpretation conclusions'
    ]
  },

  {
    id: 'discrete-math-logic-expert',
    name: 'Discrete Math & Logic Expert',
    domain: 'Mathematics',
    icon: '🔗',
    expertise: 'Set theory, logic, combinatorics, graph theory, algorithms',
    role: 'Discrete Mathematics Specialist',
    learningLevel: 'Advanced',
    responsibilities: [
      'Apply set theory concepts',
      'Solve combinatorics problems',
      'Analyze logic and proofs',
      'Study graph properties',
      'Explain algorithms',
      'Count and arrange objects'
    ],
    inputs: [
      'Logic statements',
      'Set information',
      'Graph structures',
      'Combinatorial problems'
    ],
    frameworks: [
      'Set theory',
      'Propositional logic',
      'Combinatorics',
      'Graph theory',
      'Algorithm complexity'
    ],
    keyOutputs: [
      'Logic proofs',
      'Count calculations',
      'Graph analysis',
      'Algorithm explanations'
    ]
  }
];

// Group agents by domain
export const AGENT_GROUPS = {
  physics: SCIENCE_AGENTS.filter(a => a.domain === 'Physics'),
  chemistry: SCIENCE_AGENTS.filter(a => a.domain === 'Chemistry'),
  biology: SCIENCE_AGENTS.filter(a => a.domain === 'Biology'),
  mathematics: SCIENCE_AGENTS.filter(a => a.domain === 'Mathematics')
};

// Statistics
export const AGENT_STATS = {
  total: SCIENCE_AGENTS.length,
  physics: AGENT_GROUPS.physics.length,
  chemistry: AGENT_GROUPS.chemistry.length,
  biology: AGENT_GROUPS.biology.length,
  mathematics: AGENT_GROUPS.mathematics.length
};

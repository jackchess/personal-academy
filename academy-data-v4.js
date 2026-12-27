const SUBJECTS = [
  {
    "id": "philosophy",
    "name": "Philosophy",
    "label": "Ideas & arguments",
    "desc": "From German idealism to contemporary philosophy.",
    "path": [
      "1800–1850: Hegel, Schopenhauer, Kierkegaard and Marx",
      "1850–1914: Nietzsche, pragmatism and the origins of analytic philosophy",
      "1914–1970: phenomenology, existentialism, language and critical theory",
      "1970–today: justice, power, mind, knowledge and technology"
    ]
  },
  {
    "id": "history",
    "name": "History",
    "label": "Capitalism & society",
    "desc": "The rise of capitalism and the making of the modern world.",
    "path": [
      "Commercial capitalism, colonial trade, institutions and finance",
      "Industrialisation, labour, revolutions and imperialism",
      "World wars, the Great Depression, decolonisation and the Cold War",
      "Globalisation, financialisation, emerging economies and the digital era"
    ]
  },
  {
    "id": "art",
    "name": "Art",
    "label": "Modern visual culture",
    "desc": "The twentieth century, with earlier movements where useful.",
    "path": [
      "Realism, Impressionism, Post-Impressionism and the birth of modernism",
      "Fauvism, Cubism, Expressionism, Dada, Bauhaus and Surrealism",
      "Postwar abstraction, Pop, Minimalism and Conceptual art",
      "Global modernisms, contemporary art, institutions and visual analysis"
    ]
  },
  {
    "id": "statistics",
    "name": "Statistics",
    "label": "Probability in practice",
    "desc": "Distributions, simulation, uncertainty and stochastic processes.",
    "path": [
      "Descriptive statistics, probability, normal and other distributions",
      "Sampling, estimation, regression and practical inference",
      "Monte Carlo simulation, bootstrap, correlation and risk",
      "Time series, Markov chains, random walks, Brownian motion and model checks"
    ]
  },
  {
    "id": "math",
    "name": "Mathematical Logic",
    "label": "Numerical fluency",
    "desc": "Mental arithmetic, algebra, logic and useful calculation techniques.",
    "path": [
      "Mental arithmetic, fractions, percentages, ratios and estimation",
      "Algebraic manipulation, equations, inequalities, powers and logarithms",
      "Logic, sets, counting, functions, graphs, vectors and matrices",
      "Mixed calculation drills, practical modelling, optimisation and problem solving"
    ]
  },
  {
    "id": "computing",
    "name": "Computer Science",
    "label": "Inside the machine",
    "desc": "Microchips, servers, networks, operating systems and modern computing.",
    "path": [
      "Binary, logic gates, transistors, CPUs, memory and storage",
      "Operating systems, processes, files, servers and databases",
      "Wi-Fi, Ethernet, IP, DNS, HTTP, TLS and cloud infrastructure",
      "Virtualisation, security, distributed systems and AI hardware"
    ]
  },
  {
    "id": "quantum",
    "name": "Quantum Physics",
    "label": "Matter & measurement",
    "desc": "The foundations of quantum theory, built from physical intuition.",
    "path": [
      "Units, energy, waves, light, atoms and the quantum revolution",
      "Wavefunctions, probability amplitudes, Schrödinger equation and measurement",
      "Spin, uncertainty, tunnelling, entanglement and quantum information",
      "Applications, quantum fields and a conceptual introduction to strings and open problems"
    ]
  }
];
const STARTER_LESSONS = [
  {
    "id": "v4-philosophy-01",
    "subject": "philosophy",
    "title": "Hegel: freedom, recognition and dialectic",
    "week": 1,
    "lang": "EN",
    "minutes": 12,
    "body": "In Hegel's Phenomenology of Spirit (1807), consciousness is not a fixed spectator looking at a finished world. Its understanding develops through experience: a way of knowing proves inadequate by its own standards, and a more adequate form emerges. Dialectic is therefore not a mechanical thesis–antithesis–synthesis formula. It is an examination of the tensions internal to a position.\n\nConsider recognition. A person may seek to establish independence by making another person acknowledge their authority. Yet recognition from someone whose independence has been denied is defective: the very dependence that guarantees obedience undermines the value of the acknowledgement. The famous lordship and bondage episode explores this tension. It is not simply a story about two historical individuals.\n\nHegel's broader account of freedom goes beyond the ability to choose without interference. In the Philosophy of Right (1821), freedom is also realised through social institutions, rights and ethical life. This does not mean every existing institution is rational or just. The philosophical question is whether institutions enable people to recognise themselves as free participants in a shared order.\n\nDistinguish three ideas: contradiction exposes the limits of a position; determinate negation transforms rather than merely discards its content; recognition concerns the social conditions of self-consciousness. These distinctions will matter when studying Marx, existentialism and critical theory.",
    "practice": "Imagine a manager who demands praise from employees but punishes disagreement. Explain why the praise may fail to provide the recognition the manager seeks. Then distinguish this problem from a simple logical contradiction.",
    "solution": "Because the employees cannot freely disagree, their praise is unreliable as independent recognition. The manager's strategy undermines its own purpose. This is a practical and conceptual tension, not simply the assertion of P and not-P.",
    "quiz": [
      {
        "q": "What makes Hegelian dialectic distinctive?",
        "options": [
          "A fixed three-step formula",
          "Examining tensions internal to a position",
          "Rejecting every earlier belief"
        ],
        "correct": 1,
        "why": "A position is assessed through its own claims and limitations."
      },
      {
        "q": "Why can coerced recognition be defective?",
        "options": [
          "It is not freely given by an independent subject",
          "It is always legally invalid",
          "It proves that freedom is impossible"
        ],
        "correct": 0,
        "why": "The independence of the recognising person matters."
      },
      {
        "q": "Which claim best describes Hegel's account of freedom?",
        "options": [
          "Freedom is only the absence of rules",
          "Freedom is identical to obedience",
          "Freedom can be realised through rational social institutions"
        ],
        "correct": 2,
        "why": "Hegel links freedom to ethical life and institutions, not merely individual choice."
      }
    ],
    "source": "Hegel, Phenomenology of Spirit (1807), Self-Consciousness; Elements of the Philosophy of Right (1821), Introduction and Ethical Life."
  },
  {
    "id": "v4-history-01",
    "subject": "history",
    "title": "The emergence of capitalism",
    "week": 1,
    "lang": "EN",
    "minutes": 12,
    "body": "Capitalism did not begin on a single date. Historians debate how market exchange, private ownership, wage labour, profit-seeking investment and competitive pressures became organised into a system. Merchants existed long before industrial capitalism; the existence of trade alone does not establish a capitalist economy.\n\nBetween the fifteenth and eighteenth centuries, European commercial networks expanded through maritime trade, chartered companies, credit and colonial expansion. Joint-stock arrangements allowed investors to share the risks of expensive voyages. States supported trade through legal privileges, naval power and monopolies. Enslavement, dispossession and coerced labour were central to many colonial commodity chains, so the history of accumulation cannot be separated from political power.\n\nA different emphasis concerns agrarian change. In parts of England, competitive leases and changing property relations encouraged agricultural producers to increase output and productivity. Historians disagree about the relative importance of agrarian institutions, colonial extraction, global trade, technological innovation and other factors. These are competing and sometimes complementary explanations, not a single settled sequence.\n\nIndustrial capitalism later brought mechanised production, factories, large fixed investments and new labour relations. A useful distinction is between commercial profit from buying and selling, and industrial profit from organising production. Both can coexist. To analyse a historical case, ask who owns productive assets, how labour is organised, how capital is financed and which institutions enforce the rules.",
    "practice": "Compare a seventeenth-century chartered trading company with a nineteenth-century textile factory. Identify one shared feature and two differences in how profits and risks arise.",
    "solution": "Both mobilise capital for profit. A trading company depends heavily on trade routes, prices, political privileges and voyage risks; a factory invests in machinery and labour to transform inputs into goods, facing productivity and demand risks. Neither model is independent of state institutions.",
    "quiz": [
      {
        "q": "Why is the existence of markets not sufficient to identify capitalism?",
        "options": [
          "Markets appeared only after factories",
          "Markets also existed in many non-capitalist societies",
          "Capitalism excludes trade"
        ],
        "correct": 1,
        "why": "Trade is older than the specific institutions and production relations associated with capitalism."
      },
      {
        "q": "What did joint-stock arrangements help investors do?",
        "options": [
          "Eliminate all commercial risk",
          "Abolish private ownership",
          "Pool capital and share risk"
        ],
        "correct": 2,
        "why": "Pooling investment spread exposure to costly ventures."
      },
      {
        "q": "Which explanation of capitalism's origins is most defensible?",
        "options": [
          "A contested combination of institutional, commercial, political and productive changes",
          "One invention caused everything",
          "Colonialism and labour relations are irrelevant"
        ],
        "correct": 0,
        "why": "Historians debate the relative weight of these interacting factors."
      }
    ],
    "source": "Fernand Braudel, Civilization and Capitalism, 15th–18th Century; Ellen Meiksins Wood, The Origin of Capitalism; Kenneth Pomeranz, The Great Divergence."
  },
  {
    "id": "v4-art-01",
    "subject": "art",
    "title": "From representation to modernism",
    "week": 1,
    "lang": "EN",
    "minutes": 12,
    "body": "Modernism is not one style. It describes a diverse set of responses to changes in perception, technology, politics and the institutions of art. To understand twentieth-century art, begin with the late nineteenth-century challenge to established conventions of representation.\n\nAcademic painting often prized polished surfaces, controlled perspective and historically elevated subjects. Impressionists explored changing light, visible brushwork and modern everyday life. Claude Monet's Impression, Sunrise (1872) does not eliminate representation: its harbour remains recognisable, but the handling of colour and atmosphere becomes a central subject.\n\nPost-Impressionist painters developed different approaches. Paul Cézanne investigated the relationship between visual perception and pictorial structure. His repeated studies of Mont Sainte-Victoire organise landscape through patches of colour and relationships between planes. The resulting space does not always conform to a single stable perspective. These experiments helped open possibilities later explored by Cubism.\n\nIn 1907, Pablo Picasso's Les Demoiselles d'Avignon fractured the conventional depiction of bodies and space. Its visual language drew on multiple sources, including African and Iberian objects; the colonial conditions under which African objects circulated in Europe are part of the historical context. Modernism is therefore both formal experimentation and a historically situated practice.\n\nWhen analysing an artwork, separate observation from interpretation. First identify composition, colour, line, surface and spatial relationships. Then explain how these features support an interpretation, and situate it historically. Avoid treating modernism as a simple march from realistic to abstract art.",
    "practice": "Compare reproductions of Monet's Impression, Sunrise and Cézanne's Mont Sainte-Victoire (choose any version). Describe two visual differences before interpreting them.",
    "solution": "Monet emphasises atmosphere and transient light through loose marks; Cézanne often builds more structured planes of colour and a sense of constructed space. Both depart from academic finish, but their pictorial problems differ.",
    "quiz": [
      {
        "q": "What is the best definition of modernism here?",
        "options": [
          "A single abstract style",
          "A diverse set of responses to modern conditions and artistic conventions",
          "Any art made after 1900"
        ],
        "correct": 1,
        "why": "Modernism includes distinct and sometimes competing approaches."
      },
      {
        "q": "What did Cézanne investigate?",
        "options": [
          "Pictorial structure and visual perception",
          "The complete elimination of colour",
          "Only photographic accuracy"
        ],
        "correct": 0,
        "why": "His arrangements of colour and planes influenced later experiments with space."
      },
      {
        "q": "What should precede an interpretation of a painting?",
        "options": [
          "An estimate of its price",
          "A judgement about the artist's personality",
          "Specific visual observations"
        ],
        "correct": 2,
        "why": "Formal evidence grounds interpretation."
      }
    ],
    "source": "Musée Marmottan Monet, Impression, Sunrise; MoMA, Les Demoiselles d'Avignon; Tate, Art Terms: Modernism."
  },
  {
    "id": "v4-statistics-01",
    "subject": "statistics",
    "title": "The normal distribution: think in standard deviations",
    "week": 1,
    "lang": "EN",
    "minutes": 12,
    "body": "A distribution describes how values are spread. A normal distribution is symmetric and bell-shaped, determined by its mean μ and standard deviation σ. The mean sets the centre; the standard deviation sets the scale. Many quantities are not normal, so treat this as a model to check rather than a universal law.\n\nA useful shortcut is the z-score: z = (x − μ) / σ. It converts a value into the number of standard deviations from the mean. For example, if test scores have mean 70 and standard deviation 10, a score of 85 has z = 1.5. You can compare values measured on different scales after standardising them.\n\nFor a normal distribution, approximately 68% of values lie within one standard deviation of the mean, 95% within two and 99.7% within three. Symmetry gives useful mental shortcuts: about 16% lie above μ + σ, and about 2.5% lie above μ + 2σ. These are approximations, not exact percentages.\n\nA common mistake is to confuse the distribution of individual observations with the sampling distribution of a mean. For independent observations with common standard deviation σ, the standard error of their mean is σ / √n. Increasing the sample size from 25 to 100 halves the standard error. The original observations do not become less variable.\n\nIn applications, inspect a histogram, outliers and asymmetry before using normal probabilities. Financial returns, for example, can exhibit heavy tails and changing volatility; a normal model may underestimate extreme events.",
    "practice": "Without a calculator: for X with mean 120 and standard deviation 15, find z for X = 150; estimate P(X > 150); then find the standard error for a sample of 25 independent observations.",
    "solution": "z = (150 − 120)/15 = 2. The upper tail is about 2.5% by the 95% rule (exact normal probability about 2.28%). Standard error = 15/5 = 3.",
    "quiz": [
      {
        "q": "Mean 50, standard deviation 5. What is the z-score of 40?",
        "options": [
          "−2",
          "−0.5",
          "2"
        ],
        "correct": 0,
        "why": "(40 − 50)/5 = −2."
      },
      {
        "q": "Approximately what fraction of normal values lies above μ + σ?",
        "options": [
          "32%",
          "16%",
          "5%"
        ],
        "correct": 1,
        "why": "About 32% lie outside ±1σ, split equally between the tails."
      },
      {
        "q": "If n increases from 16 to 64, the standard error becomes…",
        "options": [
          "One quarter",
          "Twice as large",
          "Half as large"
        ],
        "correct": 2,
        "why": "√64/√16 = 2, so the standard error halves."
      },
      {
        "q": "Which feature makes a normal model suspect?",
        "options": [
          "A finite mean",
          "Heavy tails and strong asymmetry",
          "Standardising the observations"
        ],
        "correct": 1,
        "why": "Heavy tails or asymmetry may make normal probabilities misleading."
      }
    ],
    "source": "OpenStax, Introductory Statistics, The Normal Distribution and The Central Limit Theorem."
  },
  {
    "id": "v4-math-01",
    "subject": "math",
    "title": "Mental arithmetic: percentages, factors and algebra",
    "week": 1,
    "lang": "EN",
    "minutes": 12,
    "body": "Mental speed comes from changing the shape of a calculation, not forcing yourself to multiply large numbers in your head. Start with the distributive law: a(b + c) = ab + ac. For 48 × 25, notice that 25 = 100/4. Compute 48/4 = 12, then multiply by 100: 1,200.\n\nPercentages are fractions. Ten percent is division by 10; five percent is half of that; 15% is 10% + 5%. A useful identity is a% of b = b% of a. For 18% of 50, calculate 50% of 18 = 9. To find 12.5% of 240, divide by 8: 30.\n\nFor successive changes, use multipliers rather than adding percentages. A 20% increase followed by a 20% decrease multiplies the original value by 1.2 × 0.8 = 0.96, a net loss of 4%. The reverse percentage depends on the new base.\n\nAlgebra is the same idea in symbolic form. To solve 3x + 12 = 48, subtract 12 from both sides, then divide by 3. To solve 4(x − 2) = 28, dividing by 4 first is faster than expanding. Always choose the operation that simplifies the expression without changing its meaning.\n\nLogic helps you detect mistakes: if a statement says \"all\", a single counterexample disproves it. For instance, \"two successive opposite percentage changes cancel\" is false because 100 → 120 → 96. Check your answer with a rough estimate and keep track of units.",
    "practice": "Try these mentally before revealing the answer: 64 × 125; 35% of 80; 200 increased by 10% then reduced by 10%; solve 5(x + 3) = 45. Aim for accuracy first, then speed.",
    "solution": "64 × 125 = 64/8 × 1000 = 8,000. 35% of 80 = 80% of 35 = 28. 200 × 1.1 × 0.9 = 198. x + 3 = 9, so x = 6.",
    "quiz": [
      {
        "q": "What is 72 × 25?",
        "options": [
          "1,600",
          "1,800",
          "2,000"
        ],
        "correct": 1,
        "why": "72/4 × 100 = 1,800."
      },
      {
        "q": "What is 12% of 75?",
        "options": [
          "9",
          "8",
          "12"
        ],
        "correct": 0,
        "why": "75% of 12 is three quarters of 12 = 9."
      },
      {
        "q": "A value falls by 25%. What increase restores it?",
        "options": [
          "25%",
          "30%",
          "33⅓%"
        ],
        "correct": 2,
        "why": "The new base is 75% of the original. 25/75 = 1/3."
      },
      {
        "q": "Solve 6(x − 4) = 42.",
        "options": [
          "7",
          "11",
          "3"
        ],
        "correct": 1,
        "why": "Divide by 6 first: x − 4 = 7; x = 11."
      },
      {
        "q": "What is 99 × 37?",
        "options": [
          "3,663",
          "3,737",
          "3,600"
        ],
        "correct": 0,
        "why": "100 × 37 − 37 = 3,663."
      }
    ],
    "source": "OpenStax, Prealgebra 2e, Properties of Real Numbers and Percents; Elementary Algebra 2e, Linear Equations."
  },
  {
    "id": "v4-computing-01",
    "subject": "computing",
    "title": "From transistors to a working computer",
    "week": 1,
    "lang": "EN",
    "minutes": 12,
    "body": "A microchip is a piece of semiconductor material containing electronic circuits. Its transistors can act as switches and, when combined, implement logic gates. A gate such as AND outputs 1 only when both inputs are 1. Networks of gates implement arithmetic, comparisons, memory and control.\n\nA CPU executes machine instructions. Its registers hold small amounts of data close to the execution units; caches hold frequently used data; RAM holds the working programs and data; persistent storage (such as an SSD) retains files after power is removed. These layers trade speed, capacity and cost. A computer does not need to fetch every operation from an SSD.\n\nConsider opening a webpage. The operating system starts or schedules a browser process, the CPU executes instructions, and RAM holds the working data. A network interface sends and receives data. The GPU may help draw the page. A server is a computer or software service that responds to requests; it may have many CPU cores, large memory, fast storage and network links. The term describes a role, not a fundamentally different kind of electronics.\n\nA Wi-Fi connection is a local radio link between a device and an access point. It is not the internet itself. A router forwards traffic between networks. DNS helps resolve domain names to network addresses, and HTTPS protects the browser's communication with the website using TLS. Each component solves a different problem.\n\nWhen troubleshooting, locate the layer: is the device connected to Wi-Fi, can it reach the router, does DNS resolve the name, and does the remote service respond? This is more useful than treating all failures as \"the internet is broken.\"",
    "practice": "Explain why a phone may show a strong Wi-Fi signal but fail to load a website. Name three possible failures outside the radio link.",
    "solution": "The router may have lost its upstream connection; DNS resolution may fail; the remote server or HTTPS connection may fail. A strong radio link does not guarantee end-to-end connectivity.",
    "quiz": [
      {
        "q": "Which component usually loses its contents when power is removed?",
        "options": [
          "SSD",
          "RAM",
          "Flash storage"
        ],
        "correct": 1,
        "why": "Ordinary RAM is volatile."
      },
      {
        "q": "What is the CPU primarily responsible for?",
        "options": [
          "Executing instructions",
          "Assigning every website its domain",
          "Storing all files permanently"
        ],
        "correct": 0,
        "why": "The CPU executes machine instructions and coordinates computation."
      },
      {
        "q": "What does DNS help do?",
        "options": [
          "Increase Wi-Fi signal strength",
          "Encrypt the entire internet",
          "Resolve domain names to network addresses"
        ],
        "correct": 2,
        "why": "DNS maps names to records including IP addresses."
      },
      {
        "q": "Why can Wi-Fi work while the internet fails?",
        "options": [
          "Wi-Fi is a local link, not the entire network path",
          "Wi-Fi always includes the remote server",
          "The CPU is necessarily broken"
        ],
        "correct": 0,
        "why": "Other network layers and remote services can fail independently."
      }
    ],
    "source": "Charles Petzold, Code; Nand2Tetris, The Elements of Computing Systems; Computer Networking: A Top-Down Approach, Kurose and Ross."
  },
  {
    "id": "v4-quantum-01",
    "subject": "quantum",
    "title": "Why light forced physics to change",
    "week": 1,
    "lang": "EN",
    "minutes": 12,
    "body": "Quantum physics arose when classical models failed to explain several experiments. Start with light. A classical electromagnetic wave has frequency f, wavelength λ and speed c in vacuum, related by c = fλ. Higher frequency means shorter wavelength. Classical waves can carry energy continuously.\n\nIn 1900, Max Planck introduced energy elements proportional to frequency in his treatment of blackbody radiation. In 1905, Albert Einstein proposed that light exchanges energy in discrete quanta. A photon has energy E = hf, where h is Planck's constant. Increasing frequency increases the energy of each photon; increasing intensity at fixed frequency generally increases the photon flux.\n\nThe photoelectric effect provides a concrete example. Light striking a metal can eject electrons if the photon energy exceeds the material's work function Φ. In the simplest model, the maximum kinetic energy of an emitted electron is Kmax = hf − Φ. Below the threshold frequency, simply increasing intensity does not produce ordinary single-photon emission. Above threshold, increasing frequency increases the maximum electron kinetic energy.\n\nThis does not mean light is just a stream of classical particles. Interference demonstrates wave-like behaviour, while detection events can be discrete. Quantum theory uses a different framework to predict outcomes. Later lessons will introduce amplitudes, complex numbers and measurement probabilities; do not confuse a probability amplitude with a probability.\n\nUseful units: 1 eV is approximately 1.602 × 10⁻¹⁹ J. For visible light, the shortcut E(eV) ≈ 1240 / λ(nm) lets you estimate photon energy without carrying large powers of ten.",
    "practice": "Estimate photon energies for wavelengths of 620 nm and 400 nm. A metal has a work function of 2.5 eV. Which light can produce ordinary single-photon photoemission, and what is the maximum kinetic energy?",
    "solution": "620 nm: 1240/620 = 2 eV, below threshold. 400 nm: 1240/400 = 3.1 eV, above threshold. Kmax = 3.1 − 2.5 = 0.6 eV.",
    "quiz": [
      {
        "q": "If the frequency of light doubles, photon energy…",
        "options": [
          "Doubles",
          "Halves",
          "Stays constant"
        ],
        "correct": 0,
        "why": "E = hf."
      },
      {
        "q": "What is the approximate energy of a 620 nm photon?",
        "options": [
          "0.5 eV",
          "2 eV",
          "620 eV"
        ],
        "correct": 1,
        "why": "1240/620 = 2 eV."
      },
      {
        "q": "In ordinary single-photon photoemission, what happens below threshold?",
        "options": [
          "Any intensity eventually ejects electrons",
          "Electron kinetic energy is negative",
          "No photoemission occurs through this mechanism"
        ],
        "correct": 2,
        "why": "A single photon must supply at least the work function."
      },
      {
        "q": "Which statement is accurate?",
        "options": [
          "Quantum light behaves exactly like classical particles",
          "Quantum light can exhibit interference and discrete detection",
          "Frequency and wavelength are unrelated"
        ],
        "correct": 1,
        "why": "Quantum phenomena include both wave-like interference and discrete events."
      }
    ],
    "source": "OpenStax, University Physics Volume 3, Photons and Matter Waves; Einstein (1905), On a Heuristic Viewpoint Concerning the Production and Transformation of Light."
  }
];
const LEGACY_BASE = [
['Philosophy','FR','Hegel: dialectique et négativité','La dialectique hégélienne n’est pas une simple recette « thèse-antithèse-synthèse ». Étudiez la négation déterminée, la médiation et la distinction entre entendement et raison. Dans la Phénoménologie de l’esprit (1807), les formes de conscience se transforment par leurs contradictions internes. Travail: reconstruire un argument sur la reconnaissance et identifier ses prémisses.','Pourquoi la négation déterminée est-elle différente d’une contradiction purement formelle ?','Elle produit un contenu conceptuel nouveau en conservant et transformant ce qui est nié.'],
['History','EN','1815 and the Congress of Vienna','Examine the Vienna settlement as a negotiated balance among major powers, not simply a restoration of the ancien régime. Distinguish legitimacy, equilibrium and the Concert of Europe. Evaluate the tension between dynastic order and nationalism, using the Polish-Saxon dispute as a case study.','How did balance-of-power concerns limit the principle of legitimacy?','Great-power bargaining over territory often overrode dynastic claims when strategic equilibrium was at stake.'],
['Art','FR','Du néoclassicisme au romantisme','Compare David et Géricault: composition, fonction politique, statut du sujet et expression de l’affect. Le Radeau de la Méduse (1819) met en tension peinture d’histoire et actualité. Analysez le traitement des corps et la direction des regards.','En quoi Le Radeau de la Méduse renouvelle-t-il la peinture d’histoire ?','Il élève une catastrophe contemporaine et politiquement chargée au format monumental de la peinture d’histoire.'],
['Literature','EN','Romanticism and the historical imagination','Read a short passage from Wordsworth’s 1800 Preface to Lyrical Ballads alongside a passage from Hugo’s 1827 Preface to Cromwell. Contrast the ordinary language of emotion with the sublime/grotesque distinction. Ask how genre and historical change shape literary form.','What different conventions do Wordsworth and Hugo challenge?','Wordsworth contests elevated poetic diction; Hugo challenges classical genre and decorum hierarchies.'],
['Mathematics','FR','Syntaxe et sémantique propositionnelles','Définissez une grammaire des formules avec ¬, ∧, ∨, →. Distinguez une valuation v : P → {0,1} de la relation de conséquence Γ ⊨ φ. Prouvez par table de vérité que (P → Q) est équivalent à (¬P ∨ Q), puis examinez la différence entre validité et démontrabilité.','Que signifie Γ ⊨ φ ?','Toute valuation qui satisfait toutes les formules de Γ satisfait également φ.'],
['Statistics','EN','Random variables and distribution functions','Define a random variable as a measurable function X: Ω → ℝ and its CDF F_X(x)=P(X≤x). Prove monotonicity and right-continuity of the CDF. Compare discrete probability mass functions and absolutely continuous densities. Explain why a density is not itself a probability.','Why can a continuous density exceed 1?','Only its integral over a region must be a probability between zero and one; density is probability per unit of x.'],
['AI','FR','Apprentissage statistique et généralisation','Formalisez le risque R(f)=E[L(f(X),Y)] et le risque empirique R̂_n(f). Étudiez le compromis approximation/estimation, le surapprentissage et le rôle de la validation hors échantillon. Distinguez corrélation prédictive et identification causale.','Pourquoi minimiser le risque empirique ne garantit-il pas un bon risque réel ?','Une classe de modèles trop flexible peut ajuster le bruit de l’échantillon et généraliser mal.'],
['Finance','EN','Market microstructure: historical foundations','Trace the evolution from early exchange trading to modern electronic limit-order books. Define bid, ask, spread, depth and price impact. Compare dealer markets with order-driven markets. Consider how market structure influences liquidity and transaction costs.','What is the difference between quoted spread and effective spread?','Quoted spread is best ask minus best bid; effective spread measures execution price relative to the prevailing midpoint.'],
['Quantum physics','FR','Des limites classiques à la quantification','Étudiez le rayonnement du corps noir et la catastrophe ultraviolette dans l’approximation classique. La loi de Planck introduit des quanta d’énergie E=hν. Identifiez les hypothèses physiques et la différence entre ajustement phénoménologique et interprétation ontologique.','Pourquoi la loi de Rayleigh–Jeans échoue-t-elle aux hautes fréquences ?','L’équipartition classique attribue une énergie moyenne non décroissante à une infinité de modes, produisant une divergence ultraviolette.']
];

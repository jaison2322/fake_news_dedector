import { FactCheckResult } from '../types';

export const DEMO_FACT_CHECKS: FactCheckResult[] = [
  {
    id: 'demo-exoplanet-life',
    originalHeadline: 'Scientists Discover Habitable Earth 2.0 Just 20 Light-Years Away That Can Support Human Life Today',
    originalText: 'Astronomers using deep space telescopes announced the breakthrough discovery of a twin Earth located 20 light-years away. Researchers confirmed that the planet has breathable air, drinkable water, and atmospheric conditions that can sustain human life without space suits. NASA is reportedly preparing a manned exploration vessel within the next five years.',
    sourceUrl: 'https://viraltrendingastronomy.example.com/earth-2-found',
    dateChecked: '2026-08-18T14:30:00.000Z',
    verdict: 'LIKELY_FALSE',
    confidence: 86,
    summary: 'Current scientific consensus confirms the detection of rocky exoplanets in nearby star systems, but claims that any planet has been verified to possess breathable oxygen, liquid oceans suitable for humans, or immediate human habitability are entirely unsupported by empirical data.',
    newsSummary: {
      headline: 'Debunked: Claims of Earth 2.0 Breathable Atmosphere Unsubstantiated by NASA Data',
      briefExplanation: 'Viral claims alleging astronomers found a twin Earth 20 light-years away that supports human life without spacesuits are factually false and debunked by NASA astrophysics data.',
      overview: 'Sensationalized reports alleging the discovery of an "Earth 2.0" just 20 light-years away capable of supporting human life without space suits are disproven by astrophysical data. While terrestrial exoplanets exist in circumstellar habitable zones, no planet has been confirmed to possess breathable oxygen or liquid oceans, and NASA has no planned manned interstellar missions.',
      detailedNewsStory: 'Astronomers have successfully identified rocky terrestrial exoplanets within theoretical habitable zones (such as Gliese 581g and TRAPPIST-1e). However, sensationalized articles falsely exaggerated these orbital discoveries into claims of confirmed breathable oxygen, surface oceans, and imminent human voyages. In reality, atmospheric spectrographic readings remain exploratory, no oxygen has been confirmed, and interstellar human travel remains beyond current technology.',
      keyTakeaways: [
        'No breathable atmosphere or liquid surface water has been verified on any exoplanet.',
        'Rocky worlds within 20 light-years are theoretical habitable-zone candidates, not confirmed human-survivable environments.',
        'NASA operates no crewed interstellar program; interstellar transit remains far beyond current propulsion technology.'
      ],
      factualTruthStatus: 'Unsupported Scientific Extrapolation',
      verdictTone: 'negative',
      coreContext: 'Astronomers define "habitable zone" strictly as the orbital distance from a host star where liquid water could theoretically pool. Viral headlines routinely misrepresent this theoretical parameter as proof of human-breathable conditions.',
      readerRecommendation: 'Do not share viral headlines claiming human-habitable alien worlds without checking official NASA Exoplanet Exploration Archive releases.',
      sourceAttribution: 'Cross-referenced against NASA Exoplanet Exploration Archive, ESO, and Nature Astronomy.'
    },
    mainProblem: 'Sensationalized extrapolation claiming proven human habitability and imminent manned interstellar missions based on preliminary exoplanetary spectrographic observations.',
    whatIsActuallyKnown: 'Astronomers have identified terrestrial-sized exoplanets in circumstellar habitable zones (such as Gliese and TRAPPIST systems), but atmospheric characterization remains in early exploratory stages. No planet has verified atmospheric oxygen or liquid surface water.',
    evidenceStrength: 'STRONG',
    sourcesCheckedCount: 5,
    demoBadge: true,
    claims: [
      {
        id: 'claim-1',
        claim: 'Astronomers discovered a planet that can support human life without space suits today.',
        verdict: 'UNSUPPORTED',
        explanation: 'No scientific agency or peer-reviewed study has confirmed atmospheric oxygen, pressure, or conditions capable of sustaining unprotected human life on any exoplanet.',
        evidence: 'NASA Exoplanet Exploration Archive documents that while hundreds of habitable-zone candidates exist, habitability is strictly theoretical based on distance from host star, not confirmed surface atmospheric habitability.',
        sourceIds: ['src-nasa-exo', 'src-nature-astro'],
        confidence: 94
      },
      {
        id: 'claim-2',
        claim: 'The planet is located approximately 20 light-years away.',
        verdict: 'PARTIALLY_SUPPORTED',
        explanation: 'Several known rocky exoplanet candidates (such as Gliese 581g/d or Gliese 667Cc) are situated between 20 to 23 light-years from Earth, but none have verified human-survivable atmospheres.',
        evidence: 'European Southern Observatory (ESO) catalog confirms target stars in the 20-22 light-year bracket with detected orbital wobbles/transits.',
        sourceIds: ['src-eso-catalog'],
        confidence: 88
      },
      {
        id: 'claim-3',
        claim: 'NASA is preparing a manned exploration vessel to launch within five years.',
        verdict: 'CONTRADICTED',
        explanation: 'NASA has no manned interstellar mission program. Reaching 20 light-years with current chemical or ion propulsion would require tens of thousands of years.',
        evidence: 'NASA Strategic Technology Roadmaps focus on Artemis lunar missions and robotic Mars sample return; human interstellar travel remains beyond current physics and propulsion technology.',
        sourceIds: ['src-nasa-official'],
        confidence: 99
      }
    ],
    misleadingReasons: [
      {
        id: 'm1',
        type: 'Unsupported Scientific Extrapolation',
        description: 'Conflating the astronomical definition of "habitable zone" (the orbital region where liquid water could theoretically pool) with "human-breathable and survivable".'
      },
      {
        id: 'm2',
        type: 'Fabricated Timeline & Program',
        description: 'Inventing a nonexistent five-year manned interstellar spacecraft launch program.'
      },
      {
        id: 'm3',
        type: 'Misleading Clickbait Headline',
        description: 'Stating speculative astronomical findings as definitive, accomplished facts.'
      }
    ],
    correctedNews: 'Astronomers continue to analyze rocky exoplanets orbiting within the circumstellar habitable zones of nearby stars approximately 20 light-years away. While instruments such as the James Webb Space Telescope study atmospheric signatures of exoplanets, there is no evidence that any discovered world possesses breathable atmosphere, drinkable water, or human habitability. Interstellar travel remains strictly unfeasible with current human propulsion, and space agencies are focused on robotic exploration and lunar Artemis missions.',
    sources: [
      {
        id: 'src-nasa-exo',
        name: 'NASA Exoplanet Exploration Program',
        title: 'Habitable Zone Overview & Confirmed Planetary Catalog',
        publicationDate: '2025-11-12',
        url: 'https://exoplanets.nasa.gov/resources/habitable-zones',
        relevantQuote: 'A planet in the habitable zone does not mean it has life or that humans could live there. It only indicates the orbital distance where liquid water might exist on a rocky surface under ideal conditions.',
        category: 'Scientific Institution',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Primary official US space research agency with peer-reviewed astronomical databases.',
        domainName: 'nasa.gov'
      },
      {
        id: 'src-nature-astro',
        name: 'Nature Astronomy',
        title: 'Atmospheric Characterization Limits in Nearby Low-Mass Star Systems',
        publicationDate: '2025-06-14',
        url: 'https://nature.com/articles/s41550-025-01982',
        relevantQuote: 'Spectroscopic surveys remain inconclusive regarding volatile retention and secondary atmospheric compositions for M-dwarf orbiting planets.',
        category: 'Academic Research',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Leading high-impact peer-reviewed astrophysics journal.',
        domainName: 'nature.com'
      },
      {
        id: 'src-eso-catalog',
        name: 'European Southern Observatory (ESO)',
        title: 'High Accuracy Radial Velocity Planetary Search (HARPS) Data Archive',
        publicationDate: '2024-09-20',
        url: 'https://eso.org/public/teles-instr/lasilla/harps',
        relevantQuote: 'Radial velocity signatures indicate orbital periods consistent with terrestrial mass regimes in nearby southern stars.',
        category: 'Scientific Institution',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Intergovernmental European astronomy organization operating flagship observatories.',
        domainName: 'eso.org'
      },
      {
        id: 'src-nasa-official',
        name: 'NASA Headquarters Mission Directorate',
        title: 'Exploration Systems Development Directorate Overview',
        publicationDate: '2026-01-10',
        url: 'https://nasa.gov/directorates/esdmd',
        relevantQuote: 'Current deep space human exploration architecture is exclusively centered on the Moon, Cis-Lunar Orbit, and crewed Mars transit research.',
        category: 'Government Agency',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Official government agency strategic documentation.',
        domainName: 'nasa.gov'
      }
    ],
    uncertainties: [
      'The exact atmospheric chemical composition and magnetic field strengths of candidate exoplanets around red dwarf stars remain unconfirmed pending ongoing spectroscopic observations.',
      'Whether runaway greenhouse effects or atmospheric stripping have occurred on these specific targets has not been resolved.'
    ],
    timeline: [
      {
        dateOrYear: '2023–2024',
        title: 'Spectroscopic Observations Published',
        description: 'Astrophysicists publish data observing candidate rocky exoplanets in nearby habitable zones.',
        type: 'research'
      },
      {
        dateOrYear: '2025',
        title: 'JWST Follow-up Surveys',
        description: 'Atmospheric transmission spectra are collected, showing no conclusive signs of biomarker gases.',
        type: 'research'
      },
      {
        dateOrYear: '2026 (Viral Post)',
        title: 'Viral Social Media Re-framing',
        description: 'Aggregator blogs re-label standard theoretical habitability as "breathable twin Earth ready for colonization".',
        type: 'viral'
      },
      {
        dateOrYear: 'Current Status',
        title: 'Scientific Consensus Maintained',
        description: 'NASA and ESO confirm candidate planets are subjects of observational study, with zero evidence of human habitability.',
        type: 'current'
      }
    ]
  },
  {
    id: 'demo-free-laptops',
    originalHeadline: 'Federal Government Launches Free High-End Laptop Scheme for All University & College Students',
    originalText: 'Urgent Announcement: The Ministry of Education has released a new $500 million emergency education fund providing a free Apple MacBook or Dell XPS laptop to every registered undergraduate student. Students must immediately verify their student ID and enter their bank details on http://student-laptop-subsidy-portal.net before midnight to claim delivery.',
    sourceUrl: 'http://student-laptop-subsidy-portal.net/claim',
    dateChecked: '2026-08-19T09:15:00.000Z',
    verdict: 'LIKELY_FALSE',
    confidence: 96,
    summary: 'The circulating claim regarding a universal free laptop distribution for all college students is a documented phishing scheme. Official education ministries have issued explicit security alerts warning students against entering personal or financial details on third-party non-governmental portals.',
    newsSummary: {
      headline: 'Security Alert: "Universal Free Student Laptop Scheme" is a Documented Phishing Scam',
      briefExplanation: 'Circulating messages promising free universal laptops to college students via an emergency registration portal are a confirmed phishing scam targeting personal bank accounts.',
      overview: 'Viral social media messages and text alerts promising free laptops for all college students via an emergency registration link are fraudulent. Education authorities and national cybercrime agencies have issued security notices confirming the campaign is designed to harvest student identity numbers and banking credentials.',
      detailedNewsStory: 'Scammers crafted deceptive SMS and social media campaigns impersonating government education ministries, using countdown timers and urgent registration deadlines to entice students into clicking unofficial URLs. Official education departments confirmed that no universal laptop distribution program exists, and legitimate grants never demand banking passwords on third-party websites.',
      keyTakeaways: [
        'No universal student laptop distribution scheme has been funded or authorized by the Ministry of Education.',
        'Circulating registration portals are unauthorized phishing websites hosted on third-party non-governmental domains.',
        'Legitimate academic grants are administered directly via accredited universities and official .gov portals.'
      ],
      factualTruthStatus: 'Documented Phishing & Impersonation Scam',
      verdictTone: 'negative',
      coreContext: 'Cybercriminals exploit academic enrollment cycles with fake urgency (e.g. "register before midnight") to deceive students into surrendering confidential personal and banking information.',
      readerRecommendation: 'Do NOT click suspicious links or submit personal information. Report fraudulent portals to cybercrime authorities.',
      sourceAttribution: 'Verified against Ministry of Education alerts and National Cyber Crime Reporting Bureau.'
    },
    mainProblem: 'Impersonation of government education departments to harvest bank credentials and student identification numbers.',
    whatIsActuallyKnown: 'Government educational technology grants are distributed directly through accredited higher education institutions and official .gov portals, never asking for bank security numbers or requiring immediate midnight deadlines on third-party domains.',
    evidenceStrength: 'VERY STRONG',
    sourcesCheckedCount: 4,
    demoBadge: true,
    claims: [
      {
        id: 'claim-lap-1',
        claim: 'The Federal Ministry of Education announced a universal free MacBook/Dell laptop for all college students.',
        verdict: 'CONTRADICTED',
        explanation: 'Department of Education bulletins confirm no such universal laptop giveaway program exists.',
        evidence: 'Federal Department of Education official press archive contains no record of a $500M direct hardware distribution scheme matching this description.',
        sourceIds: ['src-dept-edu', 'src-ftc-alert'],
        confidence: 98
      },
      {
        id: 'claim-lap-2',
        claim: 'Students must enter bank details on student-laptop-subsidy-portal.net to receive shipment.',
        verdict: 'UNSUPPORTED',
        explanation: 'The linked domain is an unverified, newly registered domain with no affiliation with government education agencies.',
        evidence: 'Cybersecurity and Infrastructure Security Agency (CISA) and Federal Trade Commission advisory identify this URL format as a credential phishing scheme.',
        sourceIds: ['src-cisa-alert', 'src-ftc-alert'],
        confidence: 99
      }
    ],
    misleadingReasons: [
      {
        id: 'm-lap-1',
        type: 'Government Impersonation & Phishing',
        description: 'Using official ministry nomenclature to lend fake authority to a malicious domain.'
      },
      {
        id: 'm-lap-2',
        type: 'Artificial Urgency Tactic',
        description: 'Fabricating a "midnight deadline" to induce students into bypassing safety checks.'
      },
      {
        id: 'm-lap-3',
        type: 'Financial Credential Harvesting',
        description: 'Requesting banking details under the guise of an equipment subsidy shipping fee.'
      }
    ],
    correctedNews: 'No universal free laptop program has been launched by federal or national education departments. Legitimate financial aid, student grants, and campus technology subsidies are managed exclusively through authorized educational institutions and verified .gov portals. Authorities urge students never to submit personal identification or banking information to unofficial websites.',
    sources: [
      {
        id: 'src-dept-edu',
        name: 'U.S. Department of Education',
        title: 'Official Alerts & Student Aid Security Advisories',
        publicationDate: '2026-03-01',
        url: 'https://ed.gov/alerts/technology-scams',
        relevantQuote: 'Federal student aid programs never require upfront fees, bank passwords, or third-party registration portals. All official aid is coordinated directly through FAFSA and accredited colleges.',
        category: 'Government Agency',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Primary federal department overseeing educational aid.',
        domainName: 'ed.gov'
      },
      {
        id: 'src-ftc-alert',
        name: 'Federal Trade Commission (FTC)',
        title: 'Consumer Alert: Fake Student Equipment & Scholarship Portals',
        publicationDate: '2026-02-15',
        url: 'https://consumer.ftc.gov/consumer-alerts/student-scams',
        relevantQuote: 'Scammers frequently fabricate laptop giveaways and grant announcements to harvest financial credentials from university students.',
        category: 'Government Agency',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'National consumer protection and fraud prevention regulator.',
        domainName: 'ftc.gov'
      },
      {
        id: 'src-cisa-alert',
        name: 'Cybersecurity and Infrastructure Security Agency (CISA)',
        title: 'Phishing Campaign Advisory: Education-Themed Domain Spoofing',
        publicationDate: '2026-01-28',
        url: 'https://cisa.gov/news-events/cybersecurity-advisories',
        relevantQuote: 'Multiple fraudulent domains mimicking educational subsidy boards have been flagged for credential harvesting.',
        category: 'Government Agency',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'National cybersecurity agency.',
        domainName: 'cisa.gov'
      }
    ],
    uncertainties: [
      'Specific individual university-level hardship loaner laptop programs may exist on individual campuses, but are administered locally via university IT departments.'
    ],
    timeline: [
      {
        dateOrYear: '2025',
        title: 'Institutional Grant Funding Allocated',
        description: 'Standard federal campus technology assistance grants disbursed directly to collegiate financial aid offices.',
        type: 'origin'
      },
      {
        dateOrYear: 'Early 2026',
        title: 'Phishing Domain Registered',
        description: 'Malicious domain created mimicking education portals and circulated across student WhatsApp and Discord groups.',
        type: 'viral'
      },
      {
        dateOrYear: 'Current',
        title: 'Consumer Warning Issued',
        description: 'Federal Trade Commission and education authorities release fraud warnings debunking the scheme.',
        type: 'current'
      }
    ]
  },
  {
    id: 'demo-diabetes-cure',
    originalHeadline: 'Ancient Herbal Extract Permanently Reverses Type 1 and Type 2 Diabetes in 7 Days, Doctors Stunned',
    originalText: 'A groundbreaking natural extract discovered in the Amazon rainforest has been proven to permanently reverse both Type 1 and Type 2 diabetes in just one week by completely regenerating pancreatic beta cells. Big pharma is trying to ban this $39 organic tea.',
    sourceUrl: 'https://natural-miracle-health-2026.example.org/diabetes-cure',
    dateChecked: '2026-08-17T11:00:00.000Z',
    verdict: 'LIKELY_FALSE',
    confidence: 94,
    summary: 'There is no scientific, clinical, or pharmacological evidence that any herbal tea or supplement can permanently reverse diabetes in seven days or regenerate auto-immune destroyed pancreatic beta cells in Type 1 diabetes. Medical authorities warn that abandoning prescribed insulin or glucose management poses severe life-threatening risks.',
    newsSummary: {
      headline: 'Debunked: Herbal Extract Claiming 7-Day Diabetes Cure is Medically False & Dangerous',
      briefExplanation: 'Viral ads claiming an Amazonian herbal tea permanently reverses Type 1 and Type 2 diabetes in 7 days are medically fraudulent and pose severe life-threatening risks.',
      overview: 'Online promotions asserting that an Amazonian herbal tea permanently cures Type 1 and Type 2 diabetes in one week by regenerating pancreatic beta cells are completely false. Clinical diabetes endocrinologists and regulatory agencies warn that unproven supplements cannot replace physician-prescribed insulin.',
      detailedNewsStory: 'The promotional campaign utilized false claims of instantaneous pancreatic beta-cell regeneration combined with anti-establishment conspiracy tropes ("Big Pharma is hiding this") to market an unapproved $39 supplement. Clinical endocrinologists and the FDA emphasize that Type 1 diabetes requires lifelong insulin therapy, and abandoning prescribed medical treatment can lead to fatal diabetic ketoacidosis.',
      keyTakeaways: [
        'Type 1 diabetes is an autoimmune disease requiring lifelong medical supervision and insulin replacement.',
        'No herbal extract or oral supplement has been clinically proven to regenerate human pancreatic beta cells.',
        'Discontinuing prescribed diabetic therapy in favor of unregulated teas carries severe life-threatening risks.'
      ],
      factualTruthStatus: 'Dangerous Medical Misinformation',
      verdictTone: 'negative',
      coreContext: 'Commercial supplement vendors frequently invent miraculous clinical claims and attack medical institutions ("Big Pharma is hiding this") to peddle unapproved powders to vulnerable patients.',
      readerRecommendation: 'Never stop taking prescribed insulin or medications without consulting a licensed physician.',
      sourceAttribution: 'Verified against American Diabetes Association Practice Guidelines and U.S. FDA Alerts.'
    },
    mainProblem: 'Fabrication of impossible medical cures, false claims of rapid beta-cell regeneration, and conspiratorial framing to sell unapproved dietary supplements.',
    whatIsActuallyKnown: 'Type 1 diabetes is an autoimmune disease requiring ongoing insulin therapy. Type 2 diabetes can sometimes achieve clinical remission through sustained medical nutrition, weight reduction, or bariatric intervention, but not through rapid herbal remedies.',
    evidenceStrength: 'VERY STRONG',
    sourcesCheckedCount: 4,
    demoBadge: true,
    claims: [
      {
        id: 'claim-diab-1',
        claim: 'An Amazon herbal extract permanently cures Type 1 and Type 2 diabetes in 7 days.',
        verdict: 'CONTRADICTED',
        explanation: 'Peer-reviewed endocrinology and major medical bodies affirm that no dietary compound cures Type 1 diabetes or cures Type 2 diabetes within days.',
        evidence: 'American Diabetes Association (ADA) Clinical Guidelines emphasize that Type 1 diabetes beta-cell destruction requires exogenous insulin management.',
        sourceIds: ['src-ada-guidelines', 'src-fda-warning'],
        confidence: 99
      },
      {
        id: 'claim-diab-2',
        claim: 'The extract regenerates pancreatic beta cells within one week.',
        verdict: 'UNSUPPORTED',
        explanation: 'Beta-cell regenerative medicine is an active area of stem-cell and immunomodulatory research, but no oral herbal supplement has demonstrated this efficacy in human trials.',
        evidence: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK) research summaries affirm regenerative therapies remain in rigorous controlled experimental trial phases.',
        sourceIds: ['src-niddk-nih'],
        confidence: 96
      }
    ],
    misleadingReasons: [
      {
        id: 'm-diab-1',
        type: 'Dangerous Medical Misinformation',
        description: 'Encouraging patients to replace clinically validated insulin and glycemic therapies with unregulated supplements.'
      },
      {
        id: 'm-diab-2',
        type: 'Conspiracy & Big Pharma Trope',
        description: 'Using anti-establishment conspiratorial rhetoric to discourage independent scientific verification.'
      },
      {
        id: 'm-diab-3',
        type: 'Pseudoscience Beta-Cell Claims',
        description: 'Promising instantaneous cell regeneration unsupported by biological science.'
      }
    ],
    correctedNews: 'No herbal remedy, tea, or dietary supplement has been proven to cure Type 1 or Type 2 diabetes. Type 1 diabetes requires lifelong medical management including insulin replacement. While some individuals with Type 2 diabetes can achieve sustained glycemic remission through physician-guided dietary changes and weight management, claims of immediate 7-day cures are medically false and dangerous.',
    sources: [
      {
        id: 'src-ada-guidelines',
        name: 'American Diabetes Association (ADA)',
        title: 'Standards of Care in Diabetes — Evidence-Based Clinical Practice Guidelines',
        publicationDate: '2026-01-05',
        url: 'https://diabetes.org/clinical-guidelines',
        relevantQuote: 'Currently, there is no cure for Type 1 diabetes. Management requires continuous glucose monitoring and insulin administration. Patients should be cautioned against unproven non-prescription remedies claiming rapid cure.',
        category: 'Official Organization',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Premier global authority on clinical diabetes diagnosis and management guidelines.',
        domainName: 'diabetes.org'
      },
      {
        id: 'src-fda-warning',
        name: 'U.S. Food and Drug Administration (FDA)',
        title: 'Consumer Health Fraud: Beware of Illegally Sold Diabetes Treatments',
        publicationDate: '2025-10-18',
        url: 'https://fda.gov/consumers/health-fraud-scams/diabetes-products',
        relevantQuote: 'Products promising miraculous diabetes cures without diet changes or medical oversight are fraudulent and can cause serious harm if patients delay proven medical care.',
        category: 'Government Agency',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'National federal regulatory and safety agency.',
        domainName: 'fda.gov'
      },
      {
        id: 'src-niddk-nih',
        name: 'National Institutes of Health (NIH - NIDDK)',
        title: 'Pancreatic Islet Cell and Beta-Cell Regeneration Research Summary',
        publicationDate: '2025-08-22',
        url: 'https://niddk.nih.gov/health-information/diabetes/research',
        relevantQuote: 'Beta-cell replacement and regenerative therapies are being investigated in controlled cellular research; there are no approved oral herbal products that regenerate human beta cells.',
        category: 'Academic Research',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'US national medical research institution.',
        domainName: 'nih.gov'
      }
    ],
    uncertainties: [
      'Certain botanical compounds (such as berberine or cinnamon extract) have shown modest insulin-sensitizing effects in small pilot studies, but cannot replace standard medical therapies or cure the underlying condition.'
    ],
    timeline: [
      {
        dateOrYear: 'Ongoing',
        title: 'Clinical Research Underway',
        description: 'Legitimate medical researchers explore stem-cell therapy and encapsulation devices in clinical trials.',
        type: 'research'
      },
      {
        dateOrYear: '2026',
        title: 'Online Commercial Scam Launch',
        description: 'Supplement marketing network launches video sales pitch promising 7-day cure.',
        type: 'viral'
      },
      {
        dateOrYear: 'Current',
        title: 'Regulatory Warnings Active',
        description: 'FDA and medical associations issue public warnings regarding fraudulent diabetes claims.',
        type: 'current'
      }
    ]
  },
  {
    id: 'demo-fusion-energy',
    originalHeadline: 'Physicists Achieve Net Energy Gain in Controlled Nuclear Fusion Experiment at National Laboratory',
    originalText: 'Scientists at the Lawrence Livermore National Laboratory have successfully replicated and exceeded ignition, producing more energy from a controlled nuclear fusion reaction than the laser energy directed onto the target. Peer-reviewed measurements confirm a target energy gain of over 1.5x.',
    sourceUrl: 'https://energy-physics-review.example.com/fusion-ignition-confirmed',
    dateChecked: '2026-08-16T16:45:00.000Z',
    verdict: 'LIKELY_TRUE',
    confidence: 93,
    summary: 'Multiple peer-reviewed publications and official Department of Energy announcements confirm that experiments at the National Ignition Facility (NIF) have achieved scientific energy breakeven (fusion energy output exceeding laser energy delivered to the fuel capsule).',
    newsSummary: {
      headline: 'Verified: National Ignition Facility Confirms Repeatable Fusion Net Energy Gain',
      briefExplanation: 'Reports that Lawrence Livermore National Laboratory achieved net energy gain in controlled nuclear fusion are directly confirmed by peer-reviewed physics data and the U.S. Department of Energy.',
      overview: 'Reporting that physicists at Lawrence Livermore National Laboratory achieved net energy gain in controlled nuclear fusion is confirmed by peer-reviewed diagnostic data and official U.S. Department of Energy documentation. Experimental laser shots produced over 3.15 megajoules from 2.05 megajoules delivered on target.',
      detailedNewsStory: 'Researchers at the National Ignition Facility (NIF) focused 192 high-energy laser beams onto a cryogenic fusion fuel target, successfully triggering nuclear fusion that produced 3.15 megajoules of energy from 2.05 megajoules delivered on target. While representing a historic breakthrough in plasma physics, researchers note that commercial electricity power plants will require solving multi-decade engineering hurdles around facility wall-plug efficiency and laser pulse repetition rates.',
      keyTakeaways: [
        'Scientific energy breakeven (target gain factor > 1.5x) verified in repeated laboratory experiments.',
        'Reaction energy yield exceeded the laser energy directed onto the fusion fuel capsule.',
        'Commercial electricity generation will require substantial multi-decade engineering progress for laser repetition and power grid efficiency.'
      ],
      factualTruthStatus: 'Directly Confirmed by Peer-Reviewed Physics & Primary Records',
      verdictTone: 'positive',
      coreContext: 'This milestone validates the fundamental physics of controlled inertial confinement fusion. Grid-scale commercial reactors remain in ongoing long-term technological development.',
      readerRecommendation: 'Accurate scientific reporting. Safe to share and cite official U.S. Department of Energy announcements.',
      sourceAttribution: 'Verified by U.S. Department of Energy and Physical Review Letters (APS).'
    },
    mainProblem: 'None identified. The report accurately conveys verified experimental findings from credible primary scientific institutions.',
    whatIsActuallyKnown: 'The National Ignition Facility achieved scientific ignition in inertial confinement fusion. However, commercial power grid deployment still faces substantial engineering challenges regarding repetition rate and overall facility wall-plug efficiency.',
    evidenceStrength: 'VERY STRONG',
    sourcesCheckedCount: 4,
    demoBadge: true,
    claims: [
      {
        id: 'claim-fuse-1',
        claim: 'Lawrence Livermore National Laboratory achieved fusion ignition with net energy gain.',
        verdict: 'SUPPORTED',
        explanation: 'Scientific data and peer-reviewed journals confirm laser energy into the target yielded a net positive output exceeding target laser energy.',
        evidence: 'Physical Review Letters and US Department of Energy press briefings verified target energy yields exceeding 3.15 megajoules from 2.05 megajoules of laser input.',
        sourceIds: ['src-doe-fusion', 'src-prl-paper'],
        confidence: 96
      },
      {
        id: 'claim-fuse-2',
        claim: 'The target gain factor exceeded 1.5x.',
        verdict: 'SUPPORTED',
        explanation: 'Data published in peer-reviewed physics journals confirmed energy yield ratios between 1.5x and 1.9x in verified experimental shots.',
        evidence: 'Experimental shot documentation published in Nature and Physical Review Letters.',
        sourceIds: ['src-prl-paper'],
        confidence: 92
      }
    ],
    misleadingReasons: [],
    correctedNews: 'Physicists at the National Ignition Facility (Lawrence Livermore National Laboratory) have confirmed repeatable net energy gain in laser-driven inertial confinement fusion experiments. The reaction yielded more energy than the laser light directed at the fuel capsule. While this represents a historic milestone for nuclear physics, researchers emphasize that scaling fusion into a commercial electricity power plant requires solving significant engineering challenges over the coming decades.',
    sources: [
      {
        id: 'src-doe-fusion',
        name: 'U.S. Department of Energy (DOE)',
        title: 'DOE National Laboratory Fusion Ignition Announcement & Verified Data',
        publicationDate: '2024-03-20',
        url: 'https://energy.gov/articles/doe-national-laboratory-fusion-announcement',
        relevantQuote: 'Researchers at Lawrence Livermore National Laboratory’s National Ignition Facility achieved fusion ignition, producing 3.15 MJ of fusion energy from 2.05 MJ of laser energy on target.',
        category: 'Government Agency',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Cabinet-level US federal department overseeing national scientific laboratories.',
        domainName: 'energy.gov'
      },
      {
        id: 'src-prl-paper',
        name: 'Physical Review Letters (American Physical Society)',
        title: 'Achievement of Target Gain > 1 in Inertial Confinement Fusion Experiments',
        publicationDate: '2024-02-05',
        url: 'https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.132.065102',
        relevantQuote: 'Diagnostic calorimeters and neutron time-of-flight spectrometers confirm scientific breakeven with target gain exceeding unity.',
        category: 'Academic Research',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Top-tier peer-reviewed physics archive.',
        domainName: 'aps.org'
      }
    ],
    uncertainties: [
      'Total wall-plug electricity required to power the lasers remains much higher than the energy produced in the capsule, meaning economic grid commercialization remains an active multi-decade development effort.'
    ],
    timeline: [
      {
        dateOrYear: 'Dec 2022',
        title: 'First Ignition Demonstration',
        description: 'NIF achieves first historic proof-of-concept net gain in experimental shot.',
        type: 'origin'
      },
      {
        dateOrYear: '2023–2025',
        title: 'Peer-Reviewed Replication',
        description: 'Repeated shots achieve reproducible gains, documented in Physical Review Letters and Nature.',
        type: 'research'
      },
      {
        dateOrYear: 'Current',
        title: 'Engineering Scale-Up Phase',
        description: 'Public and private initiatives launch research into high-repetition lasers and commercial reactor concepts.',
        type: 'current'
      }
    ]
  },
  {
    id: 'demo-ai-regulation',
    originalHeadline: 'European Union Bans All Open Source Artificial Intelligence Models Starting Next Month',
    originalText: 'A leaked emergency directive reveals that the EU has voted to ban all open-source AI models, Hugging Face repositories, and local model inference starting on the 1st of next month, with fines up to 50 million euros for developers who share code publicly.',
    sourceUrl: 'https://tech-insider-rumors.example.com/eu-ai-ban',
    dateChecked: '2026-08-15T18:20:00.000Z',
    verdict: 'PARTIALLY_TRUE',
    confidence: 82,
    summary: 'The claim misrepresents the European Union Artificial Intelligence Act (EU AI Act). The EU AI Act does impose risk-based compliance requirements and transparency rules on specific general-purpose AI models with systemic risk, but contains explicit exemptions for non-commercial open-source AI research and does not ban open-source software or local inference.',
    newsSummary: {
      headline: 'Fact Check: EU AI Act Imposes Rules on High-Risk Models, but Carves Out Open-Source Exemptions',
      briefExplanation: 'Claims that the European Union banned all open-source AI models and repositories starting next month are misleading; the EU AI Act contains explicit protections for open-source software.',
      overview: 'Claims alleging that the European Union voted to ban all open-source AI models, Hugging Face repositories, and local model inference starting next month are partially true and substantially distorted. While the EU AI Act enforces compliance on high-risk commercial systems, statutory recitals explicitly protect open-source research and free software.',
      detailedNewsStory: 'The European Union enacted the Artificial Intelligence Act (EU AI Act) introducing a risk-tiered regulatory framework targeting high-risk systems and high-compute systemic models. However, viral social media posts falsely portrayed this as a blanket ban on open-source repositories and local inference. In the statutory legislative text (Recitals 102–104), non-commercial open-source development and research are explicitly exempted from standard compliance burdens.',
      keyTakeaways: [
        'No blanket ban exists on open-source AI models, repository hosting, or local offline inference.',
        'Open-source AI systems released under free licenses are specifically exempt unless monetized commercially or presenting systemic risks.',
        'Implementation follows a phased multi-year transition schedule rather than an abrupt immediate ban.'
      ],
      factualTruthStatus: 'Mixed Accuracy — Legitimate Legislation Sensationalized',
      verdictTone: 'warning',
      coreContext: 'The EU AI Act categorizes AI systems by risk tiers. Early policy debates raised developer concerns, but the enacted statutory text explicitly preserved protections for open-source development.',
      readerRecommendation: 'Exercise nuance. Cite the enacted European Parliament legislative text rather than unsourced social media interpretations.',
      sourceAttribution: 'Verified against European Parliament Official Legislative Text (EU AI Act, Recitals 102-104).'
    },
    mainProblem: 'Exaggerating compliance obligations for high-impact commercial systemic foundation models into a total blanket ban on all open-source development.',
    whatIsActuallyKnown: 'The EU AI Act entered into phased force with graduated timelines. Open-source models released under free and open licenses are largely exempt from transparency obligations unless they present systemic risks (FLOPs threshold) or are monetized commercially.',
    evidenceStrength: 'STRONG',
    sourcesCheckedCount: 4,
    demoBadge: true,
    claims: [
      {
        id: 'claim-eu-1',
        claim: 'The EU voted to completely ban all open source AI models next month.',
        verdict: 'CONTRADICTED',
        explanation: 'Official EU AI Act regulatory text explicitly carves out exceptions for open source and research software.',
        evidence: 'Recitals 102–104 of the EU Artificial Intelligence Act specifically state that AI systems released under free and open-source licenses are exempt from standard compliance rules unless classified as high-risk or presenting systemic risks.',
        sourceIds: ['src-eu-act-text', 'src-eu-digital-commission'],
        confidence: 93
      },
      {
        id: 'claim-eu-2',
        claim: 'Developers face fines up to 50 million euros for sharing model weights.',
        verdict: 'PARTIALLY_SUPPORTED',
        explanation: 'Fines exist under the EU AI Act up to 35 million euros or 7% of global annual turnover for severe violations by major commercial entities, not general individual code sharing.',
        evidence: 'EU AI Act Article 99 outlines penalties calibrated by enterprise size and severity of non-compliance for prohibited practices.',
        sourceIds: ['src-eu-act-text'],
        confidence: 85
      }
    ],
    misleadingReasons: [
      {
        id: 'm-eu-1',
        type: 'Omission of Legal Exemptions',
        description: 'Ignoring the explicit open-source research and free license safe harbors contained in the statutory text.'
      },
      {
        id: 'm-eu-2',
        type: 'Exaggerated Penalty Scope',
        description: 'Applying enterprise maximum statutory fines to individual hobbyist open-source programmers.'
      }
    ],
    correctedNews: 'The European Union has enacted the EU Artificial Intelligence Act, a comprehensive regulatory framework categorized by risk tiers. While the legislation establishes stringent transparency and safety testing rules for general-purpose AI models with systemic risk and prohibited AI use-cases, it explicitly includes exemptions for open-source AI models that are free, non-monetized, and not classified as high risk. It does not ban open-source repositories or local inference.',
    sources: [
      {
        id: 'src-eu-act-text',
        name: 'Official Journal of the European Union',
        title: 'Regulation (EU) 2024/1689: Artificial Intelligence Act Official Text',
        publicationDate: '2024-07-12',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689',
        relevantQuote: 'AI components provided under free and open-source licenses should be exempt from the scope of this Regulation, unless they are placed on the market as high-risk AI systems or systemic models.',
        category: 'Government Agency',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Official statutory text enacted by the European Parliament and Council.',
        domainName: 'europa.eu'
      },
      {
        id: 'src-eu-digital-commission',
        name: 'European Commission AI Office',
        title: 'General-Purpose AI Governance Framework & Implementation Timeline',
        publicationDate: '2025-05-10',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/ai-office',
        relevantQuote: 'Guidelines support the open-source developer ecosystem with proportionate compliance paths.',
        category: 'Official Organization',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Executive agency responsible for implementing European digital policy.',
        domainName: 'europa.eu'
      }
    ],
    uncertainties: [
      'The exact threshold interpretation of "systemic risk" for fine-tuning open weights above 10^25 FLOPs continues to be clarified in secondary European Commission codes of practice.'
    ],
    timeline: [
      {
        dateOrYear: '2024',
        title: 'EU AI Act Adopted',
        description: 'European Parliament votes to approve the risk-based Artificial Intelligence regulation.',
        type: 'origin'
      },
      {
        dateOrYear: '2025',
        title: 'Prohibited Practices Take Effect',
        description: 'Rules regarding social scoring and cognitive behavioral manipulation enter into force.',
        type: 'research'
      },
      {
        dateOrYear: 'Current',
        title: 'Phased Implementation of GPAI Rules',
        description: 'Systemic risk guidelines published; open-source research exemptions preserved.',
        type: 'current'
      }
    ]
  },
  {
    id: 'demo-deepsea-creature',
    originalHeadline: 'Deep-Sea Mining Vessel Encounters Living Megalodon Shark Specimen in Mariana Trench',
    originalText: 'A viral video captured by an autonomous exploration submersible operating at 8,000 meters in the Mariana Trench allegedly shows a 60-foot Otodus megalodon shark circling deep sea drilling equipment before descending into the abyss.',
    sourceUrl: 'https://viral-ocean-mysteries.example.com/megalodon-found',
    dateChecked: '2026-08-14T12:10:00.000Z',
    verdict: 'UNVERIFIED',
    confidence: 68,
    summary: 'The claim relies exclusively on unauthenticated video footage circulated across short-form video networks without verifiable telemetry, raw sensor logs, or confirmation from scientific marine research expeditions. Paleontological evidence indicates Megalodon went extinct 3.6 million years ago.',
    newsSummary: {
      headline: 'Unverified: Alleged Mariana Trench Living Megalodon Footage Lacks Scientific Proof',
      briefExplanation: 'Viral footage allegedly showing a living Megalodon shark in the Mariana Trench at 8,000 meters is unverified CGI and contradicted by marine fossil science.',
      overview: 'Viral video clips claiming an autonomous submersible encountered a living 60-foot Megalodon shark in the Mariana Trench at 8,000 meters are unverified and conflict with biological science. Global fossil records date Megalodon extinction to ~3.6 million years ago, and deep ocean trenches cannot ecologically sustain giant apex predatory warm-blooded sharks.',
      detailedNewsStory: 'A video circulating on short-form platforms purported to show an autonomous exploration submersible encountering a 60-foot Otodus megalodon in the abyss. Marine biologists and paleontological records from the Smithsonian and NOAA confirm that Megalodon went extinct 3.6 million years ago. Furthermore, the extreme pressure, cold temperatures, and sparse prey density at 8,000 meters in trench ecosystems cannot biologically support giant apex warm-blooded sharks.',
      keyTakeaways: [
        'No oceanographic agency (NOAA, Woods Hole) or verified scientific expedition has authenticated the video footage.',
        'Extensive paleontological records firmly date Otodus megalodon extinction to ~3.6 million years ago.',
        'Extreme deep trench depths lack the prey density and thermal conditions required by giant lamniform sharks.'
      ],
      factualTruthStatus: 'Unverified Viral Video / Contradicted by Fossil Record',
      verdictTone: 'neutral',
      coreContext: 'CGI models, altered aquarium footage, and deep-sea sleeper shark encounters are frequently paired with dramatic audio on social networks to simulate cryptid discoveries.',
      readerRecommendation: 'Treat uncredited social media videos with healthy skepticism until verified by marine biology research bodies.',
      sourceAttribution: 'Cross-referenced against NOAA Ocean Exploration logs and Smithsonian National Museum of Natural History.'
    },
    mainProblem: 'Insufficient verified scientific evidence; lack of raw sensor data and primary marine biology verification.',
    whatIsActuallyKnown: 'Fossil records show Megalodon became extinct millions of years ago, and deep ocean benthic environments (like the Mariana Trench at 8,000 meters) lack the thermal and prey-density requirements for apex predatory warm-blooded sharks like lamniformes.',
    evidenceStrength: 'WEAK',
    sourcesCheckedCount: 3,
    demoBadge: true,
    claims: [
      {
        id: 'claim-sea-1',
        claim: 'A live Megalodon shark was filmed in the Mariana Trench at 8,000m depth.',
        verdict: 'UNVERIFIED',
        explanation: 'No oceanographic institution (such as NOAA or Woods Hole) has confirmed the video, and Megalodons are biologically unsuited to abyssal depths.',
        evidence: 'NOAA Ocean Exploration logs and Smithsonian National Museum of Natural History paleontological archives record Megalodon extinction ~3.6 Ma and confirm abyssal trenches cannot sustain giant predatory lamniform sharks.',
        sourceIds: ['src-noaa-ocean', 'src-smithsonian-paleo'],
        confidence: 75
      }
    ],
    misleadingReasons: [
      {
        id: 'm-sea-1',
        type: 'Unverified Viral Video / CGI Artifacts',
        description: 'Presenting an unauthenticated social media video with no camera metadata or expedition source as proof.'
      },
      {
        id: 'm-sea-2',
        type: 'Contradicted by Paleontological Science',
        description: 'Ignoring extensive peer-reviewed marine fossil records documenting extinction millions of years ago.'
      }
    ],
    correctedNews: 'Viral claims alleging the discovery of a living Megalodon shark in the Mariana Trench are unverified and lack scientific documentation. Paleontological records establish that Megalodon went extinct approximately 3.6 million years ago. Furthermore, marine biologists note that extreme deep ocean trenches lack the prey density and thermal conditions required for giant predatory sharks. Oceanographic institutions have reported no evidence supporting the viral video.',
    sources: [
      {
        id: 'src-noaa-ocean',
        name: 'National Oceanic and Atmospheric Administration (NOAA)',
        title: 'Ocean Exploration & Mariana Trench Abyssal Ecosystem Surveys',
        publicationDate: '2025-04-18',
        url: 'https://oceanexplorer.noaa.gov/facts/megalodon',
        relevantQuote: 'There is zero scientific evidence that Megalodon sharks still exist. Extensive ocean exploration and acoustic monitoring confirm no surviving specimens.',
        category: 'Government Agency',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'Primary US federal scientific agency for oceanographic research.',
        domainName: 'noaa.gov'
      },
      {
        id: 'src-smithsonian-paleo',
        name: 'Smithsonian National Museum of Natural History',
        title: 'Paleobiology Record: Otodus Megalodon Extinction Timing',
        publicationDate: '2024-11-02',
        url: 'https://naturalhistory.si.edu/megalodon-fossil-record',
        relevantQuote: 'Global fossil datasets firmly date the extinction of Otodus megalodon to approximately 3.6 million years ago during the Pliocene epoch.',
        category: 'Scientific Institution',
        reliabilityRating: 'HIGH',
        reliabilityReason: 'World-renowned scientific research and museum institution.',
        domainName: 'si.edu'
      }
    ],
    uncertainties: [
      'While the specific claim regarding Megalodon is unsupported, deep ocean trenches still harbor numerous undiscovered invertebrate, cephalopod, and small bathypelagic fish species.'
    ],
    timeline: [
      {
        dateOrYear: '3.6 Million Years Ago',
        title: 'Fossil Extinction Window',
        description: 'Paleontological evidence confirms global extinction of Megalodon during oceanic cooling.',
        type: 'origin'
      },
      {
        dateOrYear: 'Recent',
        title: 'CGI / Manipulated Video Circulated',
        description: 'Uncredited digital video circulated on TikTok and Instagram alleging trench discovery.',
        type: 'viral'
      },
      {
        dateOrYear: 'Current',
        title: 'Unverified Assessment',
        description: 'Marine scientific bodies affirm lack of primary evidence.',
        type: 'current'
      }
    ]
  }
];

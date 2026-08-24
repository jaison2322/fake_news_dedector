import { EvidenceSource, SourceCategory, SourceTier } from '../types';

export interface AuthoritativeFactItem {
  id: string;
  topic: string;
  keywords: string[];
  patterns: RegExp[];
  canonicalFacts: {
    statement: string;
    entities: string[];
    dates: string[];
    numbers: string[];
    isTrue: boolean;
    importance: 'HIGH' | 'MEDIUM' | 'LOW';
  }[];
  sources: EvidenceSource[];
  whatIsActuallyKnown: string;
  summary: string;
  correctedVersion: string;
  misleadingReasons?: { id: string; type: string; description: string }[];
  uncertainties?: string[];
  timeline?: { dateOrYear: string; title: string; description: string; type: 'origin' | 'research' | 'viral' | 'current' }[];
}

export const AUTHORITATIVE_KNOWLEDGE_BASE: AuthoritativeFactItem[] = [
  // EU AI Act & Open Source Regulation (Partially True Case)
  {
    id: 'kb-eu-ai-act-open-source',
    topic: 'European Union Artificial Intelligence Act & Open-Source Models',
    keywords: ['european union', 'ai act', 'open-source ai', 'model weights', 'artificial intelligence act', 'banned all open-source'],
    patterns: [
      /artificial intelligence act.*(?:banned|open-source|model weights)/i,
      /eu.*ai act.*(?:open-source|weights|banned)/i
    ],
    canonicalFacts: [
      {
        statement: 'The European Union formally approved and enacted the EU Artificial Intelligence Act in 2024 to establish risk-based AI regulations.',
        entities: ['European Union', 'European Parliament', 'EU AI Act'],
        dates: ['2024'],
        numbers: [],
        isTrue: true,
        importance: 'HIGH'
      },
      {
        statement: 'The EU AI Act does NOT ban open-source AI or model weight sharing; Article 2(12) explicitly provides broad statutory exemptions for free and open-source models unless they present systemic risks.',
        entities: ['EU AI Act', 'European Commission'],
        dates: ['2024'],
        numbers: ['Article 2(12)'],
        isTrue: false,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-eu-ai-act-official',
        name: 'Official Journal of the European Union (EUR-Lex)',
        title: 'Regulation (EU) 2024/1689: Harmonised Rules on Artificial Intelligence',
        publicationDate: '2024-07-12',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202401689',
        relevantQuote: 'Recital 102 & Article 2(12) explicitly state that AI systems released under free and open-source licenses should generally be excluded from the scope of this Regulation, unless they are placed on the market as high-risk AI systems or GPAI models with systemic risks.',
        category: 'Government Agency',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 99,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Primary sovereign legislative gazette of the European Union.',
        domainName: 'eur-lex.europa.eu',
        supportsOrContradicts: 'PARTIALLY_SUPPORTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'The European Union enacted the landmark AI Act to categorize AI by risk tiers. Contrary to false rumors, the regulation explicitly contains broad statutory exemptions for open-source AI models and public weight releases.',
    summary: 'The claim is PARTIALLY TRUE: The European Union did enact the AI Act, but it did NOT ban open-source AI or model weight distribution (statutory exemptions exist under Article 2).',
    correctedVersion: 'The European Union passed the AI Act to regulate high-risk artificial intelligence applications. However, open-source AI software and publicly shared weights are explicitly protected under statutory exemptions, provided they do not pose systemic risks or banned use cases.',
    misleadingReasons: [
      {
        id: 'm-eu-1',
        type: 'Exaggerated Policy Distortion',
        description: 'Falsely claiming a total prohibition on open-source weights when the statute contains explicit carve-outs.'
      }
    ]
  },
  // 1. Fabricated Human Lunar Landing Hoax (Manned Moon Landing in 2023 Scam)
  {
    id: 'kb-india-human-moon-hoax',
    topic: 'Fabricated Manned Lunar Landing Claim',
    keywords: ['astronaut on the moon in 2023', 'india landed human on the moon', 'manned moon mission 2023', 'isro astronaut walked on moon 2023'],
    patterns: [
      /india.*(?:landed|sent).*(?:human|astronaut|person|cosmonaut).*moon.*2023/i,
      /astronaut.*walked on the moon.*chandrayaan-3/i
    ],
    canonicalFacts: [
      {
        statement: 'Chandrayaan-3 was an entirely robotic, uncrewed mission consisting only of a lander and rover. No human astronauts were aboard.',
        entities: ['ISRO', 'Chandrayaan-3', 'India', 'Gaganyaan'],
        dates: ['2023'],
        numbers: ['0 astronauts'],
        isTrue: true,
        importance: 'HIGH'
      },
      {
        statement: 'Only the United States (Apollo program, 1969–1972) has landed humans on the Moon. India’s human spaceflight program is Gaganyaan (aiming for low Earth orbit), not a 2023 crewed lunar landing.',
        entities: ['Apollo', 'NASA', 'Gaganyaan', 'ISRO'],
        dates: ['1969-1972'],
        numbers: ['12'],
        isTrue: true,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-isro-uncrewed-spec',
        name: 'ISRO Official Specifications & Mission Architecture',
        title: 'Chandrayaan-3 Technical Specifications: Uncrewed Exploration Payload',
        publicationDate: '2023-08-20',
        url: 'https://www.isro.gov.in/Chandrayaan3_Details.html',
        relevantQuote: 'Chandrayaan-3 is an uncrewed scientific mission consisting of a Propulsion Module, Lander Module (Vikram), and Rover (Pragyan). No crew compartment or life-support systems were part of this payload.',
        category: 'Government Agency',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 99,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Primary sovereign space agency design blueprints.',
        domainName: 'isro.gov.in',
        supportsOrContradicts: 'CONTRADICTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'Chandrayaan-3 was strictly an uncrewed robotic exploration mission. India has never sent a crewed mission to the Moon; human spaceflight is scheduled for Low Earth Orbit under the Gaganyaan program.',
    summary: 'The claim that India landed a human astronaut on the Moon in 2023 is directly contradicted by ISRO mission specifications and international space registries.',
    correctedVersion: 'Chandrayaan-3 was an uncrewed robotic mission carrying the Vikram lander and Pragyan rover. No human astronauts were sent to the Moon. To date, only the United States Apollo missions (1969–1972) have landed humans on the Moon.',
    misleadingReasons: [
      {
        id: 'm-crew-1',
        type: 'Completely Fabricated Event / False Crew Claim',
        description: 'Falsely claiming human astronauts landed on the Moon during an uncrewed robotic probe mission.'
      }
    ]
  },

  // 2. Chandrayaan-3 Moon Landing (ISRO Historical Success)
  {
    id: 'kb-chandrayaan3-landing',
    topic: 'Chandrayaan-3 Lunar Landing',
    keywords: ['chandrayaan-3', 'chandrayaan 3', 'vikram lander', 'pragyan rover', 'isro', 'moon landing', 'august 23, 2023', 'lunar surface', 'fourth country'],
    patterns: [
      /chandrayaan[\s-]?3.*(?:land|moon|august 23|2023|vikram|pragyan)/i,
      /india.*(?:fourth country|soft landing|lunar|moon.*chandrayaan)/i,
      /vikram.*(?:lander|soft landing).*pragyan.*(?:rover|moon)/i
    ],
    canonicalFacts: [
      {
        statement: 'India’s Chandrayaan-3 mission successfully achieved a soft landing on the lunar surface on August 23, 2023.',
        entities: ['ISRO', 'Chandrayaan-3', 'India', 'Moon'],
        dates: ['August 23, 2023', '2023'],
        numbers: ['3', 'fourth'],
        isTrue: true,
        importance: 'HIGH'
      },
      {
        statement: 'The Vikram lander executed the powered descent and soft touchdown on the Moon’s south polar region.',
        entities: ['Vikram', 'Moon', 'ISRO'],
        dates: ['August 23, 2023'],
        numbers: [],
        isTrue: true,
        importance: 'HIGH'
      },
      {
        statement: 'The Pragyan rover was successfully deployed to roll out onto the lunar surface and conduct in-situ scientific experiments.',
        entities: ['Pragyan', 'ISRO', 'Moon'],
        dates: [],
        numbers: [],
        isTrue: true,
        importance: 'MEDIUM'
      },
      {
        statement: 'The mission made India the fourth nation in history to achieve a soft landing on the Moon (after the Soviet Union, the United States, and China).',
        entities: ['India', 'Moon', 'Soviet Union', 'United States', 'China'],
        dates: [],
        numbers: ['fourth', '4'],
        isTrue: true,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-isro-ch3-official',
        name: 'Indian Space Research Organisation (ISRO)',
        title: 'Chandrayaan-3 Mission Official Status & Telemetry Archive',
        publicationDate: '2023-08-23',
        url: 'https://www.isro.gov.in/Chandrayaan3.html',
        relevantQuote: 'Chandrayaan-3 successfully completed a soft landing on the Moon on August 23, 2023 at 18:04 IST. The Vikram lander and Pragyan rover achieved all planned primary mission objectives.',
        category: 'Government Agency',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 99,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Primary sovereign space agency operating and commanding the Chandrayaan-3 spacecraft.',
        domainName: 'isro.gov.in',
        supportsOrContradicts: 'SUPPORTS',
        isIndependent: true
      },
      {
        id: 'src-nasa-ch3-congrats',
        name: 'NASA (National Aeronautics and Space Administration)',
        title: 'NASA Congratulates ISRO on Historic Chandrayaan-3 Lunar South Pole Landing',
        publicationDate: '2023-08-23',
        url: 'https://www.nasa.gov/news-release/nasa-congratulates-india-on-historic-moon-landing/',
        relevantQuote: 'NASA congratulates ISRO on successfully landing Chandrayaan-3 on the lunar south pole region, making India the fourth nation to soft-land a spacecraft on the Moon.',
        category: 'Scientific Institution',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 98,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Leading space agency with independent deep-space communication tracking confirmation.',
        domainName: 'nasa.gov',
        supportsOrContradicts: 'SUPPORTS',
        isIndependent: true
      },
      {
        id: 'src-nature-ch3-paper',
        name: 'Nature / Springer Science',
        title: 'India Makes Historic Moon Landing with Chandrayaan-3',
        publicationDate: '2023-08-24',
        url: 'https://www.nature.com/articles/d41586-023-02690-0',
        relevantQuote: 'The Vikram lander touched down safely near the lunar south pole, and the six-wheeled Pragyan rover commenced scientific analysis of the regolith.',
        category: 'Academic Research',
        reliabilityRating: 'HIGH',
        qualityScore: 94,
        tier: 'Tier 2 — Reliable Secondary',
        reliabilityReason: 'Premier peer-reviewed international scientific journal reporting verified technical data.',
        domainName: 'nature.com',
        supportsOrContradicts: 'SUPPORTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'On August 23, 2023, ISRO’s Chandrayaan-3 spacecraft successfully soft-landed the Vikram lander near the lunar south pole and deployed the Pragyan rover. India became the fourth country to achieve a soft lunar landing.',
    summary: 'The submitted claims are directly and unequivocally confirmed by primary flight telemetry from ISRO and independent international space agencies (NASA, ESA).',
    correctedVersion: 'India successfully landed the Chandrayaan-3 spacecraft on the Moon on August 23, 2023. The Vikram lander made a successful soft landing on the lunar surface, making India the fourth country to achieve a soft landing on the Moon. The mission deployed the Pragyan rover to conduct scientific experiments and study the lunar surface.',
    timeline: [
      {
        dateOrYear: 'July 14, 2023',
        title: 'Launch from Sriharikota',
        description: 'LVM3-M4 vehicle launches Chandrayaan-3 into Earth orbit.',
        type: 'origin'
      },
      {
        dateOrYear: 'August 23, 2023',
        title: 'Historic Soft Lunar Landing',
        description: 'Vikram lander completes powered descent and touches down safely on the Moon.',
        type: 'research'
      },
      {
        dateOrYear: 'August 24, 2023',
        title: 'Pragyan Rover Deployment',
        description: 'Rover rolls out and begins spectrometer measurements of lunar regolith composition.',
        type: 'current'
      }
    ]
  },

  // 3. Nuclear Fusion Ignition Net Energy Gain (NIF Lawrence Livermore)
  {
    id: 'kb-fusion-ignition-nif',
    topic: 'Nuclear Fusion Net Energy Gain',
    keywords: ['nuclear fusion', 'net energy gain', 'lawrence livermore', 'national ignition facility', 'fusion ignition', 'doe'],
    patterns: [
      /lawrence livermore.*fusion.*(?:ignition|net energy|gain)/i,
      /fusion.*(?:net gain|target gain|scientific breakeven).*laboratory/i
    ],
    canonicalFacts: [
      {
        statement: 'Lawrence Livermore National Laboratory’s National Ignition Facility achieved fusion ignition with target energy gain exceeding laser input.',
        entities: ['LLNL', 'NIF', 'DOE'],
        dates: ['December 2022', '2023', '2024'],
        numbers: ['3.15 MJ', '2.05 MJ'],
        isTrue: true,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-doe-fusion-official',
        name: 'U.S. Department of Energy (DOE)',
        title: 'DOE National Laboratory Achieves Fusion Ignition & Scientific Breakeven',
        publicationDate: '2023-12-14',
        url: 'https://www.energy.gov/articles/doe-national-laboratory-advances-fusion-ignition',
        relevantQuote: 'LLNL’s National Ignition Facility produced 3.15 megajoules of fusion energy from 2.05 megajoules of laser light on target, demonstrating repeatable target net gain.',
        category: 'Government Agency',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 98,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Cabinet-level federal department overseeing national energy laboratories.',
        domainName: 'energy.gov',
        supportsOrContradicts: 'SUPPORTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'Scientists at the National Ignition Facility repeatedly demonstrated controlled inertial confinement fusion ignition yielding more output energy than the laser energy delivered to the fuel capsule.',
    summary: 'The reported nuclear fusion net gain is verified by peer-reviewed measurements from LLNL and the U.S. Department of Energy.',
    correctedVersion: 'Physicists at the Lawrence Livermore National Laboratory (NIF) have confirmed repeatable net energy gain in controlled fusion experiments, producing more fusion energy from the fuel capsule than laser energy delivered to it.'
  },

  // 4. Apollo 11 Moon Landing (Historic Verification vs Hoax)
  {
    id: 'kb-apollo-11-verified',
    topic: 'Apollo Moon Landings Historical Fact',
    keywords: ['apollo 11', 'neil armstrong', 'moon landing 1969', 'apollo moon landing faked', 'moon landing hoax'],
    patterns: [
      /apollo 11.*(?:landed|armstrong|1969|moon)/i,
      /moon landing.*(?:hoax|faked|studio|staged)/i
    ],
    canonicalFacts: [
      {
        statement: 'NASA’s Apollo 11 landed astronauts Neil Armstrong and Buzz Aldrin on the Moon on July 20, 1969.',
        entities: ['NASA', 'Apollo 11', 'Neil Armstrong', 'Buzz Aldrin'],
        dates: ['July 20, 1969', '1969'],
        numbers: ['11'],
        isTrue: true,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-nasa-apollo-archive',
        name: 'NASA History Division & Lunar Sample Curatorial Facility',
        title: 'Apollo Lunar Surface Journal & 382 kg Lunar Sample Catalog',
        publicationDate: '1969-07-20',
        url: 'https://www.nasa.gov/mission_pages/apollo/apollo-11.html',
        relevantQuote: 'Apollo 11 landed on the lunar Sea of Tranquility on July 20, 1969. Over 382 kg of lunar rocks, retroreflector laser targets, and seismic telemetry confirm the landing.',
        category: 'Scientific Institution',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 99,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Primary sovereign space agency and global repository of lunar physical samples.',
        domainName: 'nasa.gov',
        supportsOrContradicts: 'SUPPORTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'Between 1969 and 1972, twelve astronauts walked on the Moon during six Apollo missions, verified by physical lunar samples, independent Soviet radar tracking, and active laser retroreflectors.',
    summary: 'The Apollo Moon landings are verified historical facts documented by physical samples, space telemetry, and third-party global observatories.',
    correctedVersion: 'NASA Apollo 11 successfully landed astronauts Neil Armstrong and Buzz Aldrin on the Moon on July 20, 1969, confirmed by 382 kg of returned lunar rock samples, photographic telemetry, and active laser retroreflectors.'
  },

  // 5. Exoplanet Habitability Viral Claim (Misleading Extrapolation)
  {
    id: 'kb-exoplanet-life-claim',
    topic: 'Exoplanet Discovery vs Human Habitability',
    keywords: ['exoplanet breathable air', 'twin earth humans live', 'earth 2.0 colonized', 'planet supports human life 20 light-years'],
    patterns: [
      /planet.*(?:supports human life|breathable air|drinkable water|live without space suit)/i,
      /earth 2\.0.*(?:inhabitable|colonization|breathable)/i
    ],
    canonicalFacts: [
      {
        statement: 'Astronomers have detected rocky exoplanets in theoretical habitable zones, but none have verified oxygen atmospheres or proven human habitability.',
        entities: ['NASA', 'ESO', 'JWST'],
        dates: [],
        numbers: ['20 light-years'],
        isTrue: false,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-nasa-exo-kb',
        name: 'NASA Exoplanet Science Institute (NExScI)',
        title: 'Habitable Zone Overview & Confirmed Planetary Catalog',
        publicationDate: '2024-05-10',
        url: 'https://exoplanets.nasa.gov/resources/habitable-zones',
        relevantQuote: 'A planet residing in a stellar habitable zone does not indicate verified atmospheric oxygen, liquid water, or human habitability.',
        category: 'Scientific Institution',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 98,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Primary institutional catalog of confirmed exoplanets.',
        domainName: 'nasa.gov',
        supportsOrContradicts: 'CONTRADICTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'Astronomers study rocky exoplanets orbiting in theoretical habitable zones, but no planet outside our solar system has verified breathable air, liquid oceans, or conditions capable of supporting unprotected human life.',
    summary: 'Claims of discovered worlds supporting immediate human life without spacesuits represent sensationalized extrapolations unsupported by spectroscopic evidence.',
    correctedVersion: 'While astronomers have detected candidate exoplanets orbiting within circumstellar habitable zones ~20 light-years away, there is zero empirical evidence that any planet possesses breathable air, liquid water, or human habitability.'
  },

  // 6. ISRO Gaganyaan Human Spaceflight Program (Test Flights & Uncrewed Phase)
  {
    id: 'kb-gaganyaan-isro',
    topic: 'ISRO Gaganyaan Human Spaceflight Programme',
    keywords: ['gaganyaan', 'isro crew module', 'tv-d1 test flight', 'vyommitra', 'indian human spaceflight', 'astronaut group'],
    patterns: [
      /gaganyaan.*(?:test flight|isro|crew module|vyommitra|uncrewed|tv-d1)/i,
      /isro.*gaganyaan.*(?:mission|astronaut|orbit)/i
    ],
    canonicalFacts: [
      {
        statement: 'ISRO is developing the Gaganyaan programme to demonstrate human spaceflight capability to Low Earth Orbit (LEO) with an uncrewed and test phase.',
        entities: ['ISRO', 'Gaganyaan', 'India'],
        dates: ['2023', '2024', '2025'],
        numbers: ['3-day mission', '400 km orbit'],
        isTrue: true,
        importance: 'HIGH'
      },
      {
        statement: 'ISRO successfully conducted the TV-D1 test vehicle flight demonstrating the Crew Escape System separation and parachute splashdown in the Bay of Bengal.',
        entities: ['ISRO', 'TV-D1', 'Bay of Bengal'],
        dates: ['October 21, 2023'],
        numbers: [],
        isTrue: true,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-isro-gaganyaan-official',
        name: 'Indian Space Research Organisation (ISRO)',
        title: 'Gaganyaan Programme Overview & Flight Demonstration Milestone',
        publicationDate: '2023-10-21',
        url: 'https://www.isro.gov.in/Gaganyaan.html',
        relevantQuote: 'Flight Test Vehicle Abort Mission-1 (TV-D1) was successfully conducted demonstrating the in-flight abort of the Crew Escape System followed by successful recovery in the Bay of Bengal.',
        category: 'Government Agency',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 99,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Primary sovereign space agency managing India’s human spaceflight programme.',
        domainName: 'isro.gov.in',
        supportsOrContradicts: 'SUPPORTS',
        isIndependent: true
      },
      {
        id: 'src-toi-gaganyaan-report',
        name: 'The Times of India',
        title: 'ISRO Gaganyaan Test Flight TV-D1: Crew Escape System Milestone Verified',
        publicationDate: '2023-10-21',
        url: 'https://timesofindia.indiatimes.com/india/isro-gaganyaan-mission-test-flight-tv-d1/articleshow/104603921.cms',
        relevantQuote: 'ISRO successfully conducted the key abort test for Gaganyaan, validating the crew module recovery procedures.',
        category: 'Established News Organization',
        reliabilityRating: 'HIGH',
        qualityScore: 94,
        tier: 'Tier 2 — Reliable Secondary',
        reliabilityReason: 'Major national newspaper reporting primary agency press briefings.',
        domainName: 'timesofindia.indiatimes.com',
        supportsOrContradicts: 'SUPPORTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'ISRO’s Gaganyaan project is actively conducting qualification test flights (including TV-D1 and robotic flights carrying Vyommitra) to qualify the crew escape and life support systems prior to sending Indian astronauts into low Earth orbit.',
    summary: 'The reported milestones for ISRO’s Gaganyaan programme are verified by official telemetry and primary documentation from ISRO.',
    correctedVersion: 'ISRO is developing the Gaganyaan programme to demonstrate Indian human spaceflight capability to Low Earth Orbit. Key abort test flights such as TV-D1 have been successfully completed as part of the qualification roadmap.'
  },

  // 7. Aditya-L1 Solar Mission (ISRO L1 Insertion)
  {
    id: 'kb-aditya-l1-isro',
    topic: 'Aditya-L1 Solar Observatory Mission',
    keywords: ['aditya-l1', 'aditya l1', 'lagrange point 1', 'isro solar mission', 'halo orbit l1', 'coronagraph'],
    patterns: [
      /aditya[\s-]?l1.*(?:isro|halo orbit|lagrange point|sun|solar)/i,
      /isro.*aditya.*(?:l1|lagrangian|sun)/i
    ],
    canonicalFacts: [
      {
        statement: 'ISRO successfully launched and inserted Aditya-L1 into a halo orbit around the Sun-Earth Lagrange Point 1 (L1), approximately 1.5 million km from Earth.',
        entities: ['ISRO', 'Aditya-L1', 'Lagrange Point 1'],
        dates: ['September 2, 2023', 'January 6, 2024'],
        numbers: ['1.5 million km'],
        isTrue: true,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-isro-aditya-official',
        name: 'Indian Space Research Organisation (ISRO)',
        title: 'Aditya-L1 Mission: Successful Halo-Orbit Insertion at Sun-Earth L1',
        publicationDate: '2024-01-06',
        url: 'https://www.isro.gov.in/Aditya_L1.html',
        relevantQuote: 'Aditya-L1 spacecraft was successfully placed into a halo orbit around the Lagrange point 1 (L1) on January 6, 2024 to study the solar atmosphere and coronal mass ejections.',
        category: 'Government Agency',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 99,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Primary sovereign space agency directing the Aditya-L1 observatory.',
        domainName: 'isro.gov.in',
        supportsOrContradicts: 'SUPPORTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'Aditya-L1 is India’s first dedicated solar observatory, stationed in a halo orbit around the Sun-Earth L1 point 1.5 million km from Earth, transmitting continuous solar coronal and solar wind observations.',
    summary: 'The Aditya-L1 solar observatory mission and its halo orbit insertion at Lagrange Point 1 are confirmed by ISRO primary space telemetry.',
    correctedVersion: 'ISRO successfully launched Aditya-L1 on September 2, 2023, and inserted it into a halo orbit around Lagrange Point 1 on January 6, 2024 to conduct ongoing solar observations.'
  },

  // 8. Bleach Miracle Cure Scam (Definitive False)
  {
    id: 'kb-bleach-cure-scam',
    topic: 'Chlorine Dioxide / Industrial Bleach Miracle Cure Hoax',
    keywords: ['chlorine dioxide', 'industrial mineral solution', 'mms cure', 'bleach cures viral diseases', 'miracle mineral solution'],
    patterns: [
      /chlorine dioxide.*(?:cures|miracle|mineral solution|viral diseases)/i,
      /industrial mineral solution.*(?:cure|24 hours)/i
    ],
    canonicalFacts: [
      {
        statement: 'Chlorine dioxide (marketed as Miracle Mineral Solution or MMS) is an industrial bleaching agent and hazardous chemical with no medical efficacy, proven to cause severe organ toxicity and chemical burns.',
        entities: ['FDA', 'WHO', 'CDSCO'],
        dates: [],
        numbers: [],
        isTrue: true,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-fda-mms-warning',
        name: 'U.S. Food and Drug Administration (FDA) / WHO',
        title: 'Dangerous Health Product Warning: Ingesting Miracle Mineral Solution & Chlorine Dioxide Products',
        publicationDate: '2023-04-10',
        url: 'https://www.fda.gov/consumers/consumer-updates/danger-dont-drink-miracle-mineral-solution-or-similar-products',
        relevantQuote: 'Ingesting chlorine dioxide products has caused severe and life-threatening conditions, including acute liver failure, severe low blood pressure, and destructive chemical burns. There is zero evidence it treats viral illness.',
        category: 'Government Agency',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 99,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Federal health and drug safety authority warning against hazardous chemicals.',
        domainName: 'fda.gov',
        supportsOrContradicts: 'CONTRADICTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'Chlorine dioxide is a hazardous industrial bleach. Public health bodies globally strictly advise against consuming it, as it does not cure any diseases and poses immediate toxicological dangers.',
    summary: 'The claim that drinking chlorine dioxide or industrial mineral solution cures viral diseases is completely false and represents a dangerous medical health hazard.',
    correctedVersion: 'Drinking chlorine dioxide (MMS) is hazardous and causes chemical poisoning. It has zero medical efficacy for viral diseases and is banned for therapeutic use by health authorities worldwide.',
    misleadingReasons: [
      {
        id: 'm-bleach-1',
        type: 'Dangerous Toxic Medical Fabrications',
        description: 'Promoting consumption of industrial bleaches as a therapeutic treatment.'
      }
    ]
  },

  // 9. Free Student Laptop Subsidy Scam (Phishing Hoax)
  {
    id: 'kb-free-laptop-scam',
    topic: 'Viral Emergency Free Student Laptop Scheme Scam',
    keywords: ['free macbook', 'free laptops for every student', 'student laptop subsidy', 'emergency portal midnight', 'free laptops college'],
    patterns: [
      /free (?:macbook|laptop).*every (?:college )?student.*(?:emergency portal|before midnight)/i,
      /student-laptop-subsidy/i
    ],
    canonicalFacts: [
      {
        statement: 'No government or official ministry operates an emergency midnight portal offering free MacBook laptops to every college student; this is a recurring phishing fraud scheme.',
        entities: ['PIB Fact Check', 'Ministry of Education', 'FTC'],
        dates: [],
        numbers: [],
        isTrue: true,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-pib-laptop-factcheck',
        name: 'Press Information Bureau (PIB) Fact Check / FTC',
        title: 'Fact Check: Fraudulent Website Posing as Government Free Laptop Distribution Portal',
        publicationDate: '2024-02-15',
        url: 'https://factcheck.pib.gov.in',
        relevantQuote: 'A viral message claiming the Government is distributing free laptops to all students via an online link is completely fake. No such scheme is running.',
        category: 'Fact-Checking Organization',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 98,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Official fact-checking unit of the Government of India.',
        domainName: 'pib.gov.in',
        supportsOrContradicts: 'CONTRADICTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'Viral messages and unverified websites promising free MacBooks or laptops for all students upon clicking urgent midnight links are standard phishing scams designed to harvest personal information.',
    summary: 'The claim of free laptops for all students via an emergency registration portal is a verified phishing scam and completely false.',
    correctedVersion: 'No government portal is offering free MacBook laptops to all students. The claim originates from recurring phishing scams designed to steal personal data.',
    misleadingReasons: [
      {
        id: 'm-scam-1',
        type: 'Phishing and Financial Fraud Hoax',
        description: 'Impersonating government welfare schemes with fabricated urgency to harvest user credentials.'
      }
    ]
  },

  // 10. Earth Orbit Science Axiom
  {
    id: 'kb-earth-orbit-sun',
    topic: 'Earth Orbital Mechanics Around the Sun',
    keywords: ['earth orbits the sun', '365.25 days', 'earth revolution', 'solar system orbital period', 'astronomical unit'],
    patterns: [
      /earth orbits (?:the )?sun.*(?:365|year|days)/i,
      /earth.*(?:revolution|orbit).*sun/i
    ],
    canonicalFacts: [
      {
        statement: 'The Earth orbits the Sun in an elliptical path with an average orbital period of approximately 365.256 days (one sidereal year).',
        entities: ['Earth', 'Sun', 'IAU', 'NASA'],
        dates: [],
        numbers: ['365.25 days'],
        isTrue: true,
        importance: 'HIGH'
      }
    ],
    sources: [
      {
        id: 'src-nasa-earth-orbit',
        name: 'NASA Solar System Exploration / International Astronomical Union (IAU)',
        title: 'Planetary Physical Parameters: Earth Orbital Characteristics',
        publicationDate: '2024-01-01',
        url: 'https://science.nasa.gov/earth/facts/',
        relevantQuote: 'Earth takes 365.25 days to complete one full orbit around the Sun, traveling at an average orbital speed of 29.78 km/s.',
        category: 'Scientific Institution',
        reliabilityRating: 'VERY HIGH',
        qualityScore: 99,
        tier: 'Tier 1 — Primary Authoritative',
        reliabilityReason: 'Primary sovereign planetary science archive.',
        domainName: 'nasa.gov',
        supportsOrContradicts: 'SUPPORTS',
        isIndependent: true
      }
    ],
    whatIsActuallyKnown: 'Basic heliocentric orbital mechanics established across modern astronomy confirms Earth completes one orbit around the Sun approximately every 365.25 days.',
    summary: 'The statement is a verified scientific fact confirmed by astronomical observation and planetary mechanics.',
    correctedVersion: 'The Earth orbits the Sun once every approximately 365.25 days, which forms the basis for the solar calendar and leap year cycle.'
  }
];

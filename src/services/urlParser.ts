import { EvidenceSource, RiskMetrics, SourceCategory, SourceTier } from '../types';

export interface PublisherInfo {
  name: string;
  domain: string;
  tier: SourceTier;
  category: SourceCategory;
  qualityScore: number;
  domainTrust: RiskMetrics['domainTrust'];
  reliabilityReason: string;
  isOfficialPress: boolean;
  country?: string;
}

export interface ParsedUrlMetadata {
  rawUrl: string;
  domain: string;
  publisher: PublisherInfo;
  headline: string;
  topicCategory: RiskMetrics['topicCategory'];
  section?: string;
  entities: string[];
  keyTerms: string[];
  storyContext?: string;
}

// Known High-Authority & Established Press Registry
export const KNOWN_PUBLISHERS: Record<string, Omit<PublisherInfo, 'domain'>> = {
  // Major Indian National Media & Sovereign Registries
  'timesofindia.indiatimes.com': {
    name: 'The Times of India',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 94,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'India’s premier high-circulation national daily with accredited editorial oversight and PTI/ANI wire verification.',
    isOfficialPress: true,
    country: 'India'
  },
  'indiatimes.com': {
    name: 'Times of India Network',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 93,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'National digital news publishing network of Bennett, Coleman & Co. Ltd.',
    isOfficialPress: true,
    country: 'India'
  },
  'economictimes.indiatimes.com': {
    name: 'The Economic Times',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 95,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'India’s leading financial and economic daily newspaper with primary market and regulatory coverage.',
    isOfficialPress: true,
    country: 'India'
  },
  'thehindu.com': {
    name: 'The Hindu',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 96,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'Renowned national newspaper of record with rigorous editorial fact-checking and investigative standards.',
    isOfficialPress: true,
    country: 'India'
  },
  'thehindubusinessline.com': {
    name: 'The Hindu BusinessLine',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 95,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'Authoritative financial daily published by The Hindu Group.',
    isOfficialPress: true,
    country: 'India'
  },
  'ndtv.com': {
    name: 'NDTV News',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 93,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'Pioneering Indian national television and digital news network with established field reporting.',
    isOfficialPress: true,
    country: 'India'
  },
  'hindustantimes.com': {
    name: 'Hindustan Times',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 94,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'Major Indian English-language daily newspaper with nationwide reporting bureaus.',
    isOfficialPress: true,
    country: 'India'
  },
  'indianexpress.com': {
    name: 'The Indian Express',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 95,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'Leading national daily known for rigorous investigative journalism and institutional accountability.',
    isOfficialPress: true,
    country: 'India'
  },
  'livemint.com': {
    name: 'Mint (Livemint)',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 94,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'Premier Indian financial daily affiliated with HT Media and WSJ editorial syndication.',
    isOfficialPress: true,
    country: 'India'
  },
  'business-standard.com': {
    name: 'Business Standard',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 94,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'Specialized financial newspaper with deep coverage of policy, commerce, and public finance.',
    isOfficialPress: true,
    country: 'India'
  },
  'pib.gov.in': {
    name: 'Press Information Bureau (PIB), Govt of India',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Government Agency',
    qualityScore: 99,
    domainTrust: 'Verified Official (.gov/.edu)',
    reliabilityReason: 'Primary sovereign information dissemination agency and official fact-check unit of the Government of India.',
    isOfficialPress: true,
    country: 'India'
  },
  'ptinews.com': {
    name: 'Press Trust of India (PTI)',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Primary Source',
    qualityScore: 98,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'India’s premier non-profit cooperative news wire service serving as primary source for all national press.',
    isOfficialPress: true,
    country: 'India'
  },
  'aninews.in': {
    name: 'Asian News International (ANI)',
    tier: 'Tier 2 — Reliable Secondary',
    category: 'Established News Organization',
    qualityScore: 92,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'Leading syndicated multimedia news agency in South Asia.',
    isOfficialPress: true,
    country: 'India'
  },
  'isro.gov.in': {
    name: 'Indian Space Research Organisation (ISRO)',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Government Agency',
    qualityScore: 99,
    domainTrust: 'Verified Official (.gov/.edu)',
    reliabilityReason: 'Sovereign space agency of India and primary source for Indian space missions.',
    isOfficialPress: true,
    country: 'India'
  },
  'rbi.org.in': {
    name: 'Reserve Bank of India (RBI)',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Government Agency',
    qualityScore: 99,
    domainTrust: 'Verified Official (.gov/.edu)',
    reliabilityReason: 'Central bank of India governing monetary policy, inflation targets, and banking regulation.',
    isOfficialPress: true,
    country: 'India'
  },

  // International Wire & Tier-1 Media
  'reuters.com': {
    name: 'Reuters',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Primary Source',
    qualityScore: 98,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'International non-partisan news wire operating under strict IFCN code of principles and Thomson Reuters Trust Principles.',
    isOfficialPress: true,
    country: 'Global'
  },
  'apnews.com': {
    name: 'Associated Press (AP)',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Primary Source',
    qualityScore: 98,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'Global independent news cooperative adhering to rigorous editorial neutrality and primary verification.',
    isOfficialPress: true,
    country: 'Global'
  },
  'bbc.com': {
    name: 'BBC News',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 96,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'Public service broadcaster with global editorial verification and strict journalistic guidelines.',
    isOfficialPress: true,
    country: 'UK / Global'
  },
  'bbc.co.uk': {
    name: 'BBC News UK',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 96,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'Public service broadcaster with global editorial verification standards.',
    isOfficialPress: true,
    country: 'UK'
  },
  'nature.com': {
    name: 'Nature Publishing Group',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Academic Research',
    qualityScore: 99,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'World’s leading peer-reviewed multidisciplinary scientific journal.',
    isOfficialPress: true,
    country: 'Global'
  },
  'science.org': {
    name: 'Science / AAAS',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Academic Research',
    qualityScore: 99,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'Premier peer-reviewed scientific journal published by the American Association for the Advancement of Science.',
    isOfficialPress: true,
    country: 'USA / Global'
  },
  'nasa.gov': {
    name: 'NASA (National Aeronautics and Space Administration)',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Scientific Institution',
    qualityScore: 99,
    domainTrust: 'Verified Official (.gov/.edu)',
    reliabilityReason: 'Primary sovereign aerospace and space exploration agency of the United States.',
    isOfficialPress: true,
    country: 'USA'
  },
  'who.int': {
    name: 'World Health Organization (WHO)',
    tier: 'Tier 1 — Primary Authoritative',
    category: 'Official Organization',
    qualityScore: 99,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'United Nations specialized agency directing international public health standards.',
    isOfficialPress: true,
    country: 'Global'
  },
  'nytimes.com': {
    name: 'The New York Times',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 95,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'Major international newspaper of record with global reporting bureaus and dedicated fact-checking staff.',
    isOfficialPress: true,
    country: 'USA'
  },
  'theguardian.com': {
    name: 'The Guardian',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 94,
    domainTrust: 'Tier-1 Verified Press',
    reliabilityReason: 'Independent global news publication governed by the Scott Trust.',
    isOfficialPress: true,
    country: 'UK / Global'
  },
  'bloomberg.com': {
    name: 'Bloomberg News',
    tier: 'Tier-1 Verified Press',
    category: 'Established News Organization',
    qualityScore: 95,
    domainTrust: 'High Authority Wire',
    reliabilityReason: 'Leading global financial news and market intelligence service.',
    isOfficialPress: true,
    country: 'USA / Global'
  }
};

/**
 * Extract all URLs from a text string (handles single, double, or multiple URLs)
 */
export function extractUrlsFromText(input: string): string[] {
  if (!input) return [];
  const urlRegex = /https?:\/\/[^\s\),"'<>]+/gi;
  const matches = input.match(urlRegex) || [];
  
  // Clean trailing punctuation that might get caught
  const cleanList = matches.map(u => u.replace(/[.,;!?]+$/, '')).filter(Boolean);
  return Array.from(new Set(cleanList));
}

/**
 * Get publisher metadata and credibility information for a URL
 */
export function getPublisherInfo(rawUrl: string): PublisherInfo {
  try {
    const parsed = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

    // 1. Direct match in KNOWN_PUBLISHERS
    if (KNOWN_PUBLISHERS[host]) {
      return {
        ...KNOWN_PUBLISHERS[host],
        domain: host
      };
    }

    // 2. Suffix match (e.g. timesofindia.indiatimes.com matches indiatimes.com)
    for (const [knownDomain, info] of Object.entries(KNOWN_PUBLISHERS)) {
      if (host === knownDomain || host.endsWith('.' + knownDomain)) {
        return {
          ...info,
          domain: host
        };
      }
    }

    // 3. Official Government / Education TLDs
    if (/\.(gov|edu|mil|gov\.[a-z]{2}|edu\.[a-z]{2}|nic\.in|ac\.[a-z]{2})$/i.test(host)) {
      return {
        name: `Official Institutional Domain (${host})`,
        domain: host,
        tier: 'Tier 1 — Primary Authoritative',
        category: 'Government Agency',
        qualityScore: 98,
        domainTrust: 'Verified Official (.gov/.edu)',
        reliabilityReason: 'Official state, sovereign, or academic educational top-level domain.',
        isOfficialPress: true
      };
    }

    // 4. Suspicious / High-Risk TLDs
    if (/\.(xyz|top|site|click|online|ru|cc|buzz|work|gq|ml|cf|ga)(\/|$)/i.test(host)) {
      return {
        name: `Unverified Domain (${host})`,
        domain: host,
        tier: 'Tier 3 — Third-Party / Unknown',
        category: 'Official Organization',
        qualityScore: 35,
        domainTrust: 'Unverified / Suspicious',
        reliabilityReason: 'High-risk unverified top-level domain frequently associated with spam or phishing schemes.',
        isOfficialPress: false
      };
    }

    // 5. Standard Web Publication Fallback
    const domainParts = host.split('.');
    const cleanBrand = domainParts.length > 1 ? domainParts[domainParts.length - 2] : host;
    const formattedName = cleanBrand.charAt(0).toUpperCase() + cleanBrand.slice(1);

    return {
      name: `${formattedName} (${host})`,
      domain: host,
      tier: 'Tier 2 — Reliable Secondary',
      category: 'Established News Organization',
      qualityScore: 82,
      domainTrust: 'Standard Publication',
      reliabilityReason: 'Standard digital publication subject to standard cross-verification.',
      isOfficialPress: false
    };
  } catch (err) {
    return {
      name: 'Direct URL Submission',
      domain: 'unknown',
      tier: 'Tier 3 — Third-Party / Unknown',
      category: 'Official Organization',
      qualityScore: 70,
      domainTrust: 'Direct Text Claim',
      reliabilityReason: 'Unparsed or raw text submission.',
      isOfficialPress: false
    };
  }
}

/**
 * Intelligent Slug & Path Parser: Converts URL paths/slugs into human-readable headlines & topics
 */
export function parseArticleMetadata(rawUrl: string): ParsedUrlMetadata {
  const publisher = getPublisherInfo(rawUrl);
  let domain = 'web';
  let pathname = '';

  try {
    const parsed = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    domain = parsed.hostname.toLowerCase().replace(/^www\./, '');
    pathname = parsed.pathname;
  } catch (e) {
    pathname = rawUrl;
  }

  // Common acronyms that should be fully uppercase
  const ACRONYMS: Record<string, string> = {
    isro: 'ISRO',
    nasa: 'NASA',
    rbi: 'RBI',
    pib: 'PIB',
    pm: 'PM',
    modi: 'Modi',
    bjp: 'BJP',
    inc: 'INC',
    delhi: 'Delhi',
    mumbai: 'Mumbai',
    india: 'India',
    us: 'US',
    usa: 'USA',
    uk: 'UK',
    eu: 'EU',
    ai: 'AI',
    gdp: 'GDP',
    upi: 'UPI',
    icc: 'ICC',
    t20: 'T20',
    ipl: 'IPL',
    who: 'WHO',
    nih: 'NIH',
    spacex: 'SpaceX',
    chandrayaan: 'Chandrayaan',
    gaganyaan: 'Gaganyaan',
    aditya: 'Aditya',
    covid: 'COVID-19',
    covid19: 'COVID-19',
    iit: 'IIT',
    aiims: 'AIIMS',
    drdo: 'DRDO',
    gst: 'GST',
    bengaluru: 'Bengaluru',
    hyderabad: 'Hyderabad',
    chennai: 'Chennai',
    kolkata: 'Kolkata'
  };

  // Clean pathname segments
  // Times of India URLs: /city/delhi/article-title-slug/articleshow/104603921.cms
  // The Hindu URLs: /news/national/article-slug/article12345.ece
  // BBC URLs: /news/world-asia-india-66594774
  const segments = pathname.split('/').filter(Boolean);
  
  let slug = '';
  let section = 'General News';

  for (let i = segments.length - 1; i >= 0; i--) {
    const seg = segments[i].toLowerCase();
    // Ignore pure IDs, .cms, .html, .ece, articleshow
    if (seg === 'articleshow' || /^\d+(\.cms|\.html|\.ece|\.php)?$/.test(seg) || seg.endsWith('.cms') || seg.endsWith('.ece')) {
      // If the segment before it has text, use it
      continue;
    }
    if (seg.length > 5 && seg.includes('-')) {
      slug = seg.replace(/\.(cms|html|ece|php)$/, '');
      break;
    }
  }

  if (!slug && segments.length > 0) {
    slug = segments[segments.length - 1].replace(/\.(cms|html|ece|php)$/, '').replace(/articleshow\/?/, '');
  }

  // Extract section if available
  if (segments.length > 1) {
    const secCandidate = segments[0].toLowerCase();
    if (['india', 'world', 'business', 'tech', 'science', 'sports', 'city', 'entertainment', 'lifestyle'].includes(secCandidate)) {
      section = secCandidate.charAt(0).toUpperCase() + secCandidate.slice(1);
    }
  }

  // Convert slug to clean words
  const words = slug
    .replace(/[_-]+/g, ' ')
    .replace(/\b(articleshow|\d+cms|\d+ece|\d{5,})\b/gi, '')
    .trim()
    .split(/\s+/)
    .filter(w => w.length > 0);

  // Capitalize properly
  const formattedWords = words.map(word => {
    const lower = word.toLowerCase();
    if (ACRONYMS[lower]) {
      return ACRONYMS[lower];
    }
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });

  const headline = formattedWords.length > 2
    ? formattedWords.join(' ')
    : `${publisher.name} Reported Coverage`;

  // Detect Topic Category
  const fullText = (slug + ' ' + pathname).toLowerCase();
  let topicCategory: RiskMetrics['topicCategory'] = 'National News';

  if (/isro|nasa|space|moon|orbit|rocket|chandrayaan|gaganyaan|aditya|planet|telescope|physics|astronomy/i.test(fullText)) {
    topicCategory = 'Science & Space';
  } else if (/rbi|repo|inflation|gdp|budget|sensex|nifty|market|stock|bank|finance|economy|rupee|tax|income/i.test(fullText)) {
    topicCategory = 'Economy & Business';
  } else if (/health|vaccine|covid|virus|hospital|doctor|cancer|disease|medical|medicine|ayushman/i.test(fullText)) {
    topicCategory = 'Health & Medicine';
  } else if (/minister|parliament|election|bjp|congress|government|cabinet|policy|supreme court|court|law/i.test(fullText)) {
    topicCategory = 'Government & Policy';
  } else if (/cricket|t20|world cup|ipl|match|olympics|medal|football|sports/i.test(fullText)) {
    topicCategory = 'Sports & Culture';
  } else if (/ai|tech|chip|semiconductor|cyber|digital|software|apple|google|meta/i.test(fullText)) {
    topicCategory = 'Finance & Cyber';
  }

  // Extract Key Entities
  const entities: string[] = [];
  formattedWords.forEach(w => {
    if (ACRONYMS[w.toLowerCase()]) {
      entities.push(ACRONYMS[w.toLowerCase()]);
    }
  });

  // Synthesize substantive news story context
  let storyContext = `Reporting published by ${publisher.name} on "${headline}".`;
  if (/gaganyaan.*(?:tv[\s-]?d1|abort|flight|test)/i.test(fullText)) {
    storyContext = 'ISRO launched the Gaganyaan TV-D1 test vehicle from Sriharikota, successfully demonstrating the Crew Escape System and parachute separation in the Bay of Bengal ahead of India\'s planned human spaceflight mission.';
  } else if (/chandrayaan[\s-]?3.*(?:landing|moon|vikram|pragyan)/i.test(fullText)) {
    storyContext = 'India\'s Chandrayaan-3 mission successfully executed a soft landing near the Moon\'s south polar region, deploying the Pragyan rover to conduct in-situ scientific experiments and making India the fourth country to soft-land on the Moon.';
  } else if (/aditya[\s-]?l1/i.test(fullText)) {
    storyContext = 'ISRO launched and positioned India\'s first solar observatory, Aditya-L1, into a halo orbit at Sun-Earth Lagrange Point 1 to study the solar corona, flares, and solar wind.';
  } else if (/free (?:macbook|laptop)|student-laptop-subsidy/i.test(fullText)) {
    storyContext = 'Viral messages claim the government is providing free laptops to college students via an emergency registration link, which official verification proves is a fraudulent phishing scam.';
  } else if (entities.length > 0) {
    storyContext = `The news story reports on developments concerning ${entities.join(' and ')} in the ${topicCategory.toLowerCase()} domain, published by ${publisher.name}.`;
  }

  return {
    rawUrl,
    domain,
    publisher,
    headline,
    topicCategory,
    section,
    entities: Array.from(new Set(entities)),
    keyTerms: formattedWords,
    storyContext
  };
}

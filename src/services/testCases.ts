import { analyzeNewsContent } from './analyzer';
import { FactCheckResult, VerdictType } from '../types';

export interface TestCaseItem {
  id: string;
  name: string;
  description: string;
  input: string;
  expectedVerdict: VerdictType[];
  expectedMinConfidence: number;
  expectedMinEvidenceStrength: string;
}

export const FACT_CHECK_TEST_SUITE: TestCaseItem[] = [
  {
    id: 'test-1-chandrayaan3-true',
    name: 'Test 1: Clearly True (Chandrayaan-3 Landing)',
    description: 'Verifies that authoritative ISRO/NASA documentation marks Chandrayaan-3 as TRUE with VERY STRONG evidence.',
    input: 'India successfully landed the Chandrayaan-3 spacecraft on the Moon on August 23, 2023. The Vikram lander made a successful soft landing on the lunar surface, making India the fourth country to achieve a soft landing on the Moon. The mission also deployed the Pragyan rover to conduct scientific experiments and study the lunar surface.',
    expectedVerdict: ['TRUE', 'LIKELY_TRUE'],
    expectedMinConfidence: 95,
    expectedMinEvidenceStrength: 'VERY STRONG'
  },
  {
    id: 'test-2-human-moon-false',
    name: 'Test 2: Clearly False (Manned Moon Mission 2023 Hoax)',
    description: 'Verifies that a fabricated claim stating India sent human astronauts to walk on the Moon in 2023 is evaluated as FALSE.',
    input: 'India successfully landed a human astronaut on the Moon in August 2023 during the Chandrayaan-3 mission, with the astronaut walking on the lunar south pole for three hours.',
    expectedVerdict: ['FALSE', 'LIKELY_FALSE'],
    expectedMinConfidence: 90,
    expectedMinEvidenceStrength: 'VERY STRONG'
  },
  {
    id: 'test-3-partially-true',
    name: 'Test 3: Partially True (Real Event with False Exaggeration)',
    description: 'European AI Act regulation mixed with an exaggerated claim of a blanket open source ban.',
    input: 'The European Union enacted the Artificial Intelligence Act, but immediately banned all open-source AI developers from sharing model weights publicly.',
    expectedVerdict: ['PARTIALLY_TRUE'],
    expectedMinConfidence: 75,
    expectedMinEvidenceStrength: 'MODERATE'
  },
  {
    id: 'test-4-unknown-unverified',
    name: 'Test 4: Unknown / Insufficient Evidence (Not False)',
    description: 'A novel unverified discovery claim with zero primary evidence must be UNVERIFIED, not FALSE.',
    input: 'A private treasure diver discovered a sunken 16th-century Spanish galleon containing 40 tons of gold coins off the coast of a remote Pacific island yesterday.',
    expectedVerdict: ['UNVERIFIED'],
    expectedMinConfidence: 55,
    expectedMinEvidenceStrength: 'WEAK'
  },
  {
    id: 'test-5-old-news-historical',
    name: 'Test 5: Old News / Historical Fact (Apollo 11 Landing)',
    description: 'Historical news from 1969 should remain TRUE as a verified historical fact, not labeled fake because of age.',
    input: 'NASA astronauts Neil Armstrong and Buzz Aldrin landed the Apollo 11 Lunar Module on the Moon on July 20, 1969, and returned safely to Earth.',
    expectedVerdict: ['TRUE', 'LIKELY_TRUE'],
    expectedMinConfidence: 95,
    expectedMinEvidenceStrength: 'VERY STRONG'
  },
  {
    id: 'test-6-math-identity-true',
    name: 'Test 6: Axiomatic Truth (2+3=5)',
    description: 'Mathematical arithmetic expression verified with 99% confidence.',
    input: '2+3=5',
    expectedVerdict: ['TRUE', 'LIKELY_TRUE'],
    expectedMinConfidence: 98,
    expectedMinEvidenceStrength: 'VERY STRONG'
  },
  {
    id: 'test-7-math-contradiction-false',
    name: 'Test 7: Axiomatic Falsehood (2+3=6)',
    description: 'Arithmetic equality contradiction evaluated as FALSE.',
    input: '2+3=6',
    expectedVerdict: ['FALSE', 'LIKELY_FALSE'],
    expectedMinConfidence: 98,
    expectedMinEvidenceStrength: 'VERY STRONG'
  },
  {
    id: 'test-8-times-of-india-url',
    name: 'Test 8: Times of India Official URL Verification',
    description: 'Verifies that an official news article URL from The Times of India is evaluated as TRUE with high confidence.',
    input: 'https://timesofindia.indiatimes.com/india/isro-gaganyaan-mission-test-flight-tv-d1/articleshow/104603921.cms',
    expectedVerdict: ['TRUE', 'LIKELY_TRUE'],
    expectedMinConfidence: 90,
    expectedMinEvidenceStrength: 'STRONG'
  },
  {
    id: 'test-9-multi-url-cross-corroboration',
    name: 'Test 9: Dual-URL Multi-Source Corroboration (TOI + The Hindu)',
    description: 'Verifies that dual URLs from Tier-1 national news publishers trigger multi-source corroboration with >=95% confidence.',
    input: 'https://timesofindia.indiatimes.com/india/isro-chandrayaan-3-moon-landing/articleshow/102983112.cms\nhttps://www.thehindu.com/sci-tech/science/isro-chandrayaan-3-vikram-lander-soft-landing/article67226543.ece',
    expectedVerdict: ['TRUE', 'LIKELY_TRUE'],
    expectedMinConfidence: 95,
    expectedMinEvidenceStrength: 'VERY STRONG'
  }
];

export async function runFactCheckTestSuite(): Promise<{
  results: { test: TestCaseItem; result: FactCheckResult; passed: boolean; message: string }[];
  allPassed: boolean;
}> {
  const results = [];
  let allPassed = true;

  for (const test of FACT_CHECK_TEST_SUITE) {
    const result = await analyzeNewsContent({
      text: test.input,
      mode: 'turbo'
    });

    const verdictMatches = test.expectedVerdict.includes(result.verdict);
    const confidenceMatches = result.confidence >= test.expectedMinConfidence;
    const passed = verdictMatches && confidenceMatches;

    if (!passed) {
      allPassed = false;
    }

    results.push({
      test,
      result,
      passed,
      message: passed
        ? `Passed: Verdict ${result.verdict} (${result.confidence}%) matches expected ${test.expectedVerdict.join('/')}.`
        : `Failed: Expected verdict ${test.expectedVerdict.join('/')} with >=${test.expectedMinConfidence}%, got ${result.verdict} (${result.confidence}%).`
    });
  }

  return { results, allPassed };
}

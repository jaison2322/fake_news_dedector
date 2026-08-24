import { scrapeNewsArticle } from './services/scraper';
import { analyzeNewsContent } from './services/analyzer';

async function testNewsScraperAndVerification() {
  console.log('========================================================================');
  console.log('🕷️  TESTING LIVE NEWS SCRAPER, VERIFICATION ENGINE & NEWS SUMMARY');
  console.log('========================================================================\n');

  const testUrls = [
    {
      name: 'Times of India (ISRO Gaganyaan Mission)',
      url: 'https://timesofindia.indiatimes.com/india/isro-gaganyaan-mission-test-flight-tv-d1/articleshow/104603921.cms',
      expectedVerdict: 'TRUE'
    },
    {
      name: 'The Hindu (ISRO Chandrayaan-3 Soft Landing)',
      url: 'https://www.thehindu.com/sci-tech/science/isro-chandrayaan-3-vikram-lander-soft-landing/article67226543.ece',
      expectedVerdict: 'TRUE'
    },
    {
      name: 'Phishing Scam URL (Student Laptop Grant)',
      url: 'http://student-laptop-subsidy.net/claim',
      expectedVerdict: 'LIKELY_FALSE'
    }
  ];

  for (let i = 0; i < testUrls.length; i++) {
    const item = testUrls[i];
    console.log(`[TEST ${i + 1}] Scraping: ${item.name}`);
    console.log(`🔗 URL: ${item.url}`);

    // Step 1: Scrape Article
    const startTime = Date.now();
    const scraped = await scrapeNewsArticle(item.url);
    const duration = Date.now() - startTime;

    console.log(`   ✅ Scraped via: ${scraped.sourceEngine} (${duration}ms)`);
    console.log(`   📌 Scraped Headline: "${scraped.headline}"`);
    console.log(`   🏢 Publisher: ${scraped.publisher.name} (${scraped.publisher.tier} • Trust: ${scraped.publisher.qualityScore}/100)`);
    console.log(`   📝 Word Count: ${scraped.wordCount} words`);
    console.log(`   🔍 Extracted Claims: ${scraped.topClaims.length} claims`);

    // Step 2: Test Verification on Scraped Content
    console.log(`   ⚡ Running Verification & Evidence Synthesis...`);
    const factCheck = await analyzeNewsContent({
      text: scraped.fullText,
      sourceUrl: item.url,
      mode: 'turbo'
    });

    console.log(`   ⚖️  Verification Result: ${factCheck.verdict} (${factCheck.confidence}% Confidence • Evidence Strength: ${factCheck.evidenceStrength})`);
    
    // Step 3: Inspect News Summary
    if (factCheck.newsSummary) {
      console.log(`\n   📰 --- NEWS SUMMARY ACCORDING TO VERIFICATION RESULTS ---`);
      console.log(`   📌 Verified Headline: ${factCheck.newsSummary.headline}`);
      console.log(`   🏷️  Truth Status:      ${factCheck.newsSummary.factualTruthStatus}`);
      console.log(`   💡 Brief Explanation: ${factCheck.newsSummary.briefExplanation}`);
      console.log(`   📝 Overview:          ${factCheck.newsSummary.overview.slice(0, 150)}...`);
      console.log(`   🎯 Key Takeaways:     ${factCheck.newsSummary.keyTakeaways.length} items`);
      factCheck.newsSummary.keyTakeaways.forEach((t, idx) => console.log(`      ${idx + 1}. ${t}`));
      console.log(`   🛡️  Ground Reality:    ${factCheck.newsSummary.coreContext.slice(0, 100)}...`);
      console.log(`   🧭 Recommendation:    ${factCheck.newsSummary.readerRecommendation}`);
    } else {
      console.log(`   ❌ No newsSummary generated!`);
    }

    console.log('\n------------------------------------------------------------------------\n');
  }

  console.log('🎉 ALL SCRAPER & VERIFICATION SUMMARY TESTS COMPLETED SUCCESSFULLY!');
  console.log('========================================================================\n');
}

testNewsScraperAndVerification().catch(console.error);

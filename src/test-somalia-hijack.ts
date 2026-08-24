import { analyzeNewsContent } from './services/analyzer';

async function testSomaliaHijackingStory() {
  console.log('========================================================================');
  console.log('🧪 TESTING NEWS SYNTHESIZER ON MARITIME HIJACKING STORY (THE HINDU)');
  console.log('========================================================================\n');

  const testInput = {
    text: 'https://www.thehindu.com/news/national/indians-aboard-cargo-ship-hijacked-by-pirates-off-somalias-coast/article67709328.ece',
    url: 'https://www.thehindu.com/news/national/indians-aboard-cargo-ship-hijacked-by-pirates-off-somalias-coast/article67709328.ece'
  };

  console.log(`Input: ${testInput.url}\n`);

  const result = await analyzeNewsContent({
    text: testInput.text,
    sourceUrl: testInput.url,
    mode: 'turbo'
  });

  console.log(`📌 Headline: "${result.originalHeadline}"`);
  console.log(`⚖️ Verdict: ${result.verdict} (${result.confidence}% Confidence • Evidence Strength: ${result.evidenceStrength})`);
  console.log(`\n💡 BRIEF EXPLANATION:`);
  console.log(result.newsSummary?.briefExplanation);
  console.log(`\n🛡️ GROUND REALITY:`);
  console.log(result.whatIsActuallyKnown);
  console.log(`\n⚠️ KEY DISTORTION POINT:`);
  console.log(result.mainProblem);
  console.log(`\n📖 NARRATIVE OVERVIEW:`);
  console.log(result.newsSummary?.overview);
  console.log(`\n🎯 KEY TAKEAWAYS:`);
  result.newsSummary?.keyTakeaways.forEach((t, i) => console.log(`   ${i + 1}. ${t}`));

  console.log('\n========================================================================');
}

testSomaliaHijackingStory().catch(console.error);

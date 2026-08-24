import { runFactCheckTestSuite } from './services/testCases';

async function main() {
  console.log('====================================================');
  console.log('🧪 RUNNING TRUTHLENS AI ACCURACY VERIFICATION SUITE');
  console.log('====================================================\n');

  const { results, allPassed } = await runFactCheckTestSuite();

  for (const r of results) {
    const symbol = r.passed ? '✅ [PASS]' : '❌ [FAIL]';
    console.log(`${symbol} ${r.test.name}`);
    console.log(`   Expected: ${r.test.expectedVerdict.join('/')} (Min Confidence: ${r.test.expectedMinConfidence}%)`);
    console.log(`   Actual:   ${r.result.verdict} (${r.result.confidence}% Confidence • Evidence Strength: ${r.result.evidenceStrength})`);
    console.log(`   Summary:  ${r.result.summary}`);
    if (r.result.newsSummary) {
      console.log(`   News Summary Headline: ${r.result.newsSummary.headline}`);
      console.log(`   News Summary Status:   ${r.result.newsSummary.factualTruthStatus}`);
      console.log(`   News Summary Overview: ${r.result.newsSummary.overview.slice(0, 100)}...`);
      console.log(`   News Summary Takeaways: (${r.result.newsSummary.keyTakeaways.length} items)`);
    }
    console.log('');
  }

  console.log('====================================================');
  if (allPassed) {
    console.log(`🎉 ALL ${results.length} ACCURACY TESTS PASSED!`);
  } else {
    console.log('⚠️ SOME TESTS FAILED.');
  }
  console.log('====================================================');
}

main().catch(console.error);

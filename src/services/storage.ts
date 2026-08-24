import { FactCheckResult, VerdictType } from '../types';
import { DEMO_FACT_CHECKS } from '../data/demoData';

const STORAGE_KEY = 'truthlens_fact_checks_v1';

export function getStoredFactChecks(): FactCheckResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Initialize with demo data
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_FACT_CHECKS));
      return DEMO_FACT_CHECKS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEMO_FACT_CHECKS;
  } catch (err) {
    console.error('Error reading fact checks from storage', err);
    return DEMO_FACT_CHECKS;
  }
}

export function saveFactCheck(result: FactCheckResult): void {
  try {
    const existing = getStoredFactChecks();
    // Prepend new check, avoiding duplicates by id
    const filtered = existing.filter(item => item.id !== result.id);
    const updated = [result, ...filtered].slice(0, 50); // Cap at 50 items to prevent localStorage overflow
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Error saving fact check to storage', err);
  }
}

export function deleteFactCheck(id: string): FactCheckResult[] {
  try {
    const existing = getStoredFactChecks();
    const updated = existing.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Error deleting fact check', err);
    return getStoredFactChecks();
  }
}

export function clearAllHistory(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  } catch (err) {
    console.error('Error clearing history', err);
  }
}

export function resetToDemoData(): FactCheckResult[] {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_FACT_CHECKS));
    return DEMO_FACT_CHECKS;
  } catch (err) {
    console.error('Error resetting demo data', err);
    return DEMO_FACT_CHECKS;
  }
}

export interface DashboardStats {
  totalChecks: number;
  likelyTrueCount: number;
  partiallyTrueCount: number;
  likelyFalseCount: number;
  unverifiedCount: number;
  avgConfidence: number;
  sourcesVerifiedCount: number;
  claimsAnalyzedCount: number;
  topMisleadingPatterns: { pattern: string; count: number }[];
}

export function calculateDashboardStats(checks: FactCheckResult[]): DashboardStats {
  const total = checks.length;
  let trueCount = 0;
  let partialCount = 0;
  let falseCount = 0;
  let unverifiedCount = 0;
  let totalConfidence = 0;
  let totalSources = 0;
  let totalClaims = 0;
  const patternMap: Record<string, number> = {};

  checks.forEach(c => {
    const v = c.verdict;
    if (v === 'TRUE' || v === 'LIKELY_TRUE' || v === 'MOSTLY_TRUE') trueCount++;
    else if (v === 'PARTIALLY_TRUE' || v === 'CONFLICTING_EVIDENCE') partialCount++;
    else if (v === 'FALSE' || v === 'LIKELY_FALSE' || v === 'MOSTLY_FALSE') falseCount++;
    else unverifiedCount++;

    totalConfidence += c.confidence || 0;
    totalSources += c.sourcesCheckedCount || c.sources?.length || 0;
    totalClaims += c.claims?.length || 0;

    c.misleadingReasons?.forEach(m => {
      patternMap[m.type] = (patternMap[m.type] || 0) + 1;
    });
  });

  const topMisleadingPatterns = Object.entries(patternMap)
    .map(([pattern, count]) => ({ pattern, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    totalChecks: total,
    likelyTrueCount: trueCount,
    partiallyTrueCount: partialCount,
    likelyFalseCount: falseCount,
    unverifiedCount: unverifiedCount,
    avgConfidence: total > 0 ? Math.round(totalConfidence / total) : 0,
    sourcesVerifiedCount: totalSources,
    claimsAnalyzedCount: totalClaims,
    topMisleadingPatterns
  };
}

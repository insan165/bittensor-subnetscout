// Transparent subnet router: scores every subnet for a task type.
// score = 0.45*capabilityMatch + 0.30*quality + 0.15*latencyScore + 0.10*costScore
import subnets from '../data/subnets.json' with { type: 'json' };

export function classifyTask(prompt) {
  const p = prompt.toLowerCase();
  if (/(image|picture|draw|photo|gambar|lukis)/.test(p)) return 'image';
  if (/(predict|forecast|price|match|win|prediksi|harga)/.test(p)) return 'prediction';
  if (/(research|search|find|latest|news|riset|cari)/.test(p)) return 'research';
  if (/(code|function|bug|program|kode)/.test(p)) return 'code';
  return 'text';
}

export function rankSubnets(taskType, { maxLatencyMs = 5000, budgetTao = 0.001 } = {}) {
  const maxCost = Math.max(...subnets.map(s => s.costTao));
  return subnets.map(s => {
    const match = s.capabilities.includes(taskType) ? 1 : (s.capabilities.includes('text') && taskType !== 'image' ? 0.4 : 0);
    const latencyScore = Math.max(0, 1 - s.latencyMs / maxLatencyMs);
    const costScore = 1 - s.costTao / maxCost;
    const score = 0.45 * match + 0.30 * s.quality + 0.15 * latencyScore + 0.10 * costScore;
    return { ...s, match, score: Number(score.toFixed(4)), withinBudget: s.costTao <= budgetTao };
  }).sort((a, b) => b.score - a.score);
}

export function route(prompt, opts) {
  const taskType = classifyTask(prompt);
  const ranked = rankSubnets(taskType, opts);
  return { taskType, chosen: ranked[0], alternatives: ranked.slice(1, 4), ranked };
}

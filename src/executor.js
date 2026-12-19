// Execution adapters.
// REAL path: public no-key inference API (Pollinations text API) so a task
// completes end-to-end today. Each subnet adapter has the same interface:
//   async run(prompt) -> { output, latencyMs, mode }
// To plug a real subnet API (e.g. Chutes SN64), set CHUTES_API_KEY and
// implement run() against https://api.chutes.ai — the router does not change.
export async function runPublicInference(prompt) {
  const t0 = Date.now();
  const url = 'https://gen.pollinations.ai/text/' + encodeURIComponent(prompt);
  let res, output;
  for (let attempt = 0; attempt < 3; attempt++) {
    res = await fetch(url, { signal: AbortSignal.timeout(60000) });
    output = (await res.text()).trim();
    if (res.ok && !output.startsWith('Free limit')) break;
    await new Promise(r => setTimeout(r, 20000));
  }
  if (!res.ok || output.startsWith('Free limit')) throw new Error('public inference HTTP ' + res.status + ' ' + output.slice(0, 120));
  return { output, latencyMs: Date.now() - t0, mode: 'real-public-api' };
}

// Deterministic simulation for subnet comparison when no key is configured.
// Clearly labelled; never presented as a real subnet response.
export function runSimulated(subnet, prompt) {
  const seed = [...prompt].reduce((a, c) => a + c.charCodeAt(0), subnet.netuid);
  const jitter = (seed % 300) - 150;
  return {
    output: `[simulated SN${subnet.netuid} ${subnet.name}] Would process: "${prompt.slice(0, 80)}"`,
    latencyMs: Math.max(200, subnet.latencyMs + jitter),
    mode: 'simulated'
  };
}

export async function executeTask(prompt, routing) {
  const chosen = routing.chosen;
  let primary;
  try {
    primary = await runPublicInference(prompt);
  } catch (e) {
    primary = { ...runSimulated(chosen, prompt), mode: 'simulated-fallback', error: String(e.message || e) };
  }
  const comparisons = routing.alternatives.map(s => ({
    netuid: s.netuid, name: s.name, score: s.score,
    estLatencyMs: s.latencyMs, estCostTao: s.costTao, quality: s.quality
  }));
  return {
    prompt, taskType: routing.taskType,
    chosen: { netuid: chosen.netuid, name: chosen.name, score: chosen.score, estCostTao: chosen.costTao, quality: chosen.quality },
    result: primary, comparisons,
    costReport: { estimatedTao: chosen.costTao, actualMode: primary.mode, note: primary.mode === 'real-public-api' ? 'Executed via free public API; TAO figure is the subnet list estimate.' : 'Simulated execution; no TAO spent.' },
    ts: new Date().toISOString()
  };
}

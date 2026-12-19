import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { route } from './router.js';
import { executeTask } from './executor.js';
import subnets from '../data/subnets.json' with { type: 'json' };

const PORT = process.env.PORT || 8787;
const HIST = new URL('../data/history.json', import.meta.url);
async function loadHist() { try { return JSON.parse(await readFile(HIST, 'utf8')); } catch { return []; } }
async function saveHist(h) { await mkdir(new URL('../data/', import.meta.url), { recursive: true }); await writeFile(HIST, JSON.stringify(h, null, 2)); }
const json = (res, code, obj) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };

const server = createServer(async (req, res) => {
  try {
    if (req.url === '/' ) { const html = await readFile(new URL('../public/index.html', import.meta.url)); res.writeHead(200, {'content-type':'text/html'}); return res.end(html); }
    if (req.url === '/api/subnets') return json(res, 200, subnets);
    if (req.url === '/api/history') return json(res, 200, await loadHist());
    if (req.url === '/api/task' && req.method === 'POST') {
      let body = ''; for await (const c of req) body += c;
      const { prompt } = JSON.parse(body || '{}');
      if (!prompt) return json(res, 400, { error: 'prompt required' });
      const report = await executeTask(prompt, route(prompt));
      const hist = await loadHist(); hist.unshift(report); await saveHist(hist.slice(0, 50));
      return json(res, 200, report);
    }
    json(res, 404, { error: 'not found' });
  } catch (e) { json(res, 500, { error: String(e.message || e) }); }
});
server.listen(PORT, () => console.log(`SubnetScout http://localhost:${PORT}`));

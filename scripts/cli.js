#!/usr/bin/env node
import { route } from '../src/router.js';
import { executeTask } from '../src/executor.js';
const prompt = process.argv.slice(2).join(' ') || 'Research the latest Bittensor subnet developments';
const report = await executeTask(prompt, route(prompt));
console.log(JSON.stringify(report, null, 2));

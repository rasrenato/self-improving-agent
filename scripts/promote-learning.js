#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const workspaceRoot = process.env.OPENCLAW_WORKSPACE || '/root/.openclaw/workspace';

const targets = {
  agents: path.join(workspaceRoot, 'AGENTS.md'),
  tools: path.join(workspaceRoot, 'TOOLS.md'),
  memory: path.join(workspaceRoot, 'memory', `${new Date().toISOString().slice(0, 10)}.md`),
  saidas: path.join(workspaceRoot, 'saidas', 'tecnico', `promotion-note-${new Date().toISOString().slice(0, 10)}.md`),
};

function usage() {
  console.log(`Usage:
  node scripts/promote-learning.js --target agents --title "Rule" --body "Text"
  node scripts/promote-learning.js --target tools --title "Gotcha" --body "Text"
  node scripts/promote-learning.js --target memory --body "- note"
  node scripts/promote-learning.js --target saidas --title "Finding" --body "Text"\n`);
}

function arg(name, fallback = '') {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return process.argv[idx + 1] || fallback;
}

const target = arg('target');
const title = arg('title');
const body = arg('body');

if (!target || !targets[target] || !body) {
  usage();
  process.exit(1);
}

const filePath = targets[target];
fs.mkdirSync(path.dirname(filePath), { recursive: true });

let content = '';
if (target === 'memory') {
  content = `\n${body}\n`;
} else if (target === 'saidas') {
  content = `# ${title || 'Promotion note'}\n\n${body}\n`;
} else {
  content = `\n## ${title || 'Promoted learning'}\n\n${body}\n`;
}

fs.appendFileSync(filePath, content);
console.log(JSON.stringify({ ok: true, target, filePath }, null, 2));

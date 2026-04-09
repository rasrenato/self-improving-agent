#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const workspaceRoot = process.env.OPENCLAW_WORKSPACE || '/root/.openclaw/workspace';
const learningsDir = path.join(workspaceRoot, '.learnings');

function nowIso() {
  return new Date().toISOString();
}

function dateStamp() {
  return nowIso().slice(0, 10).replace(/-/g, '');
}

function nextId(prefix, filePath) {
  const raw = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';
  const matches = [...raw.matchAll(new RegExp(`\
## \\[${prefix}-${dateStamp()}-(\\d{3})\\]`, 'g'))];
  const next = matches.length ? Math.max(...matches.map((m) => Number(m[1]))) + 1 : 1;
  return `${prefix}-${dateStamp()}-${String(next).padStart(3, '0')}`;
}

function append(fileName, content) {
  fs.mkdirSync(learningsDir, { recursive: true });
  const filePath = path.join(learningsDir, fileName);
  fs.appendFileSync(filePath, content);
}

function arg(name, fallback = '') {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return process.argv[idx + 1] || fallback;
}

const type = process.argv[2];

if (!['learning', 'error', 'feature'].includes(type)) {
  console.log(`Usage:
  node scripts/log-learning.js learning --summary "..." --details "..." --action "..." --area infra
  node scripts/log-learning.js error --summary "..." --error "..." --context "..." --fix "..." --area infra
  node scripts/log-learning.js feature --summary "..." --context "..." --implementation "..." --area infra\n`);
  process.exit(0);
}

if (type === 'learning') {
  const fileName = 'LEARNINGS.md';
  const filePath = path.join(learningsDir, fileName);
  const id = nextId('LRN', filePath);
  const summary = arg('summary');
  const details = arg('details');
  const action = arg('action');
  const area = arg('area', 'infra');
  append(fileName, `\n## [${id}] learning\n\n**Logged**: ${nowIso()}\n**Priority**: medium\n**Status**: pending\n**Area**: ${area}\n\n### Summary\n${summary}\n\n### Details\n${details}\n\n### Suggested Action\n${action}\n\n---\n`);
}

if (type === 'error') {
  const fileName = 'ERRORS.md';
  const filePath = path.join(learningsDir, fileName);
  const id = nextId('ERR', filePath);
  const summary = arg('summary');
  const err = arg('error');
  const context = arg('context');
  const fix = arg('fix');
  const area = arg('area', 'infra');
  append(fileName, `\n## [${id}] error\n\n**Logged**: ${nowIso()}\n**Priority**: high\n**Status**: pending\n**Area**: ${area}\n\n### Summary\n${summary}\n\n### Error\n\`\`\`\n${err}\n\`\`\`\n\n### Context\n${context}\n\n### Suggested Fix\n${fix}\n\n---\n`);
}

if (type === 'feature') {
  const fileName = 'FEATURE_REQUESTS.md';
  const filePath = path.join(learningsDir, fileName);
  const id = nextId('FEAT', filePath);
  const summary = arg('summary');
  const context = arg('context');
  const implementation = arg('implementation');
  const area = arg('area', 'infra');
  append(fileName, `\n## [${id}] feature\n\n**Logged**: ${nowIso()}\n**Priority**: medium\n**Status**: pending\n**Area**: ${area}\n\n### Requested Capability\n${summary}\n\n### User Context\n${context}\n\n### Suggested Implementation\n${implementation}\n\n---\n`);
}

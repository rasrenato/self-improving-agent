#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const workspaceRoot = process.env.OPENCLAW_WORKSPACE || '/root/.openclaw/workspace';

function arg(name, fallback = '') {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return process.argv[idx + 1] || fallback;
}

function usage() {
  console.log(`Usage:
  node scripts/extract-asset.js --type skill --name my-skill --summary "..."
  node scripts/extract-asset.js --type script --name my-script --summary "..."
  node scripts/extract-asset.js --type note --name my-note --summary "..."\n`);
}

const type = arg('type');
const name = arg('name');
const summary = arg('summary');

if (!['skill', 'script', 'note'].includes(type) || !name || !summary) {
  usage();
  process.exit(1);
}

if (type === 'skill') {
  const dir = path.join(workspaceRoot, 'skills', name);
  fs.mkdirSync(dir, { recursive: true });
  const skillPath = path.join(dir, 'SKILL.md');
  if (!fs.existsSync(skillPath)) {
    fs.writeFileSync(
      skillPath,
      `---\nname: ${name}\ndescription: Extracted from recurring learnings. Refine this description before relying on it broadly.\n---\n\n# ${name}\n\n## Summary\n\n${summary}\n`,
    );
  }
  console.log(JSON.stringify({ ok: true, type, path: skillPath }, null, 2));
  process.exit(0);
}

if (type === 'script') {
  const dir = path.join(workspaceRoot, 'scripts');
  fs.mkdirSync(dir, { recursive: true });
  const scriptPath = path.join(dir, `${name}.sh`);
  if (!fs.existsSync(scriptPath)) {
    fs.writeFileSync(scriptPath, `#!/usr/bin/env bash\n# ${summary}\n`);
  }
  console.log(JSON.stringify({ ok: true, type, path: scriptPath }, null, 2));
  process.exit(0);
}

if (type === 'note') {
  const dir = path.join(workspaceRoot, 'saidas', 'tecnico');
  fs.mkdirSync(dir, { recursive: true });
  const notePath = path.join(dir, `${name}.md`);
  if (!fs.existsSync(notePath)) {
    fs.writeFileSync(notePath, `# ${name}\n\n${summary}\n`);
  }
  console.log(JSON.stringify({ ok: true, type, path: notePath }, null, 2));
}

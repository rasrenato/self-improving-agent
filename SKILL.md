---
name: self-improvement
description: Capture high-value learnings, errors, and recurring better approaches for an OpenClaw-first solo operator workflow. Use when a command fails, a tool/runtime assumption is wrong, a better recurring pattern is discovered, or a missing capability should become a durable asset. Review before major operational work and promote only what improves future execution.
---

# Self-Improvement

Use this skill as a lean improvement loop, not as a generic logging system.

## Goal

Turn mistakes, friction, and discoveries into durable operational advantage.

## First-use setup

Ensure the workspace has:

```bash
mkdir -p /root/.openclaw/workspace/.learnings
[ -f /root/.openclaw/workspace/.learnings/LEARNINGS.md ] || printf "# Learnings\n\n---\n" > /root/.openclaw/workspace/.learnings/LEARNINGS.md
[ -f /root/.openclaw/workspace/.learnings/ERRORS.md ] || printf "# Errors\n\n---\n" > /root/.openclaw/workspace/.learnings/ERRORS.md
[ -f /root/.openclaw/workspace/.learnings/FEATURE_REQUESTS.md ] || printf "# Feature Requests\n\n---\n" > /root/.openclaw/workspace/.learnings/FEATURE_REQUESTS.md
```

Never overwrite existing files.
Do not log secrets, tokens, private keys, or raw sensitive output.

## What to log

### Log to `ERRORS.md`
- command/runtime failures worth remembering
- integration breakages
- repeated tool gotchas

### Log to `LEARNINGS.md`
- corrected assumptions
- better recurring approaches
- operational patterns worth reusing
- simplifications that reduce future friction

### Log to `FEATURE_REQUESTS.md`
- missing capabilities that should become scripts, skills, bridges, or workflows

## What not to log

Do not log everything.
Only capture things that should change future execution.

Skip:
- trivial one-off mistakes
- noise without reusable value
- full transcripts when a short summary is enough

## Promotion rule

Promote quickly when the learning is durable.

### Promote to workspace files
- `AGENTS.md` for workflow rules
- `TOOLS.md` for tool gotchas
- `memory/YYYY-MM-DD.md` for important operational events
- `MEMORY.md` only when the learning is long-term and main-session appropriate

### Promote to assets
- `skills/` when the pattern becomes reusable capability
- `scripts/` when repeated manual work should become deterministic
- `saidas/tecnico/` when the finding needs a concrete technical record

## Review rule

Review `.learnings/` before:
- major fork work
- operational changes on the VPS
- repeating a workflow that already caused friction

## References

Read `references/flow-promotion-path.md` when deciding where a learning should be promoted.

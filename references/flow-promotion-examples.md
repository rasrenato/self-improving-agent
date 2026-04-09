# Flow promotion examples

## Promote to AGENTS.md
Use for workflow rules.

Example:
- title: `Gateway blockers`
- body: `When Dockerized local control planes cannot reach loopback-only host services, prefer a local proxy or topology adjustment instead of repeated direct retries.`

## Promote to TOOLS.md
Use for tool/environment gotchas.

Example:
- title: `Mission Control gateway reachability`
- body: `Mission Control in Docker cannot reach an OpenClaw gateway bound only to host loopback without an explicit local bridge or proxy path.`

## Promote to memory/YYYY-MM-DD.md
Use for operational events.

Example body:
- `- Confirmado bloqueio estrutural entre Mission Control em Docker e gateway OpenClaw em loopback do host; exige ponte local segura.`

## Promote to saidas/tecnico/
Use for technical findings that need durable writeups.

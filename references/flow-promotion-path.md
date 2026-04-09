# Flow promotion path

## Principle
A learning is only useful if it changes future execution.

## Promotion targets

### AGENTS.md
Use for:
- workflow rules
- delegation rules
- recurring execution guardrails

### TOOLS.md
Use for:
- command/tool gotchas
- auth/setup caveats
- environment-specific notes

### memory/YYYY-MM-DD.md
Use for:
- important operational events
- short-lived context worth carrying over the next sessions

### MEMORY.md
Use only for:
- durable user/business preferences
- long-term operating model decisions
- facts worth remembering beyond daily logs

### skills/
Use for:
- repeated patterns that become reusable capabilities
- operator leverage that should be callable again

### scripts/
Use for:
- manual repetitive actions that should become deterministic

### saidas/tecnico/
Use for:
- technical audits
- architecture notes
- runtime findings that need a durable artifact

## Decision rule
If a learning does not improve future execution, do not promote it.

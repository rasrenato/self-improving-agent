# Asset extraction

## Goal
Turn recurring learnings into reusable workspace assets with minimal friction.

## Supported outputs
- skill scaffold in `skills/<name>/SKILL.md`
- script scaffold in `scripts/<name>.sh`
- technical note in `saidas/tecnico/<name>.md`

## Rule
Do not extract assets for one-off noise.
Extract only when the pattern is likely to be reused.

## Example
A recurring local topology blocker can become:
- a technical note for current architecture
- a script if the fix is procedural
- a skill if the pattern becomes a reusable operator capability

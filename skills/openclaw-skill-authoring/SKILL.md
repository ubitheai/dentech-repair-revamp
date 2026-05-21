---
name: openclaw-skill-authoring
description: Create, review, and improve OpenClaw AgentSkills and SKILL.md files from requirements or source documentation. Use when building a new skill, converting internal docs into a skill, choosing SKILL.md frontmatter, organizing references/scripts/assets, adding OpenClaw metadata gates, validating skill quality, or packaging a .skill artifact.
---
# OpenClaw Skill Authoring

Create lean, triggerable skills that give future agents just enough procedural knowledge to act reliably.

## Workflow

1. Clarify the target task with concrete examples unless the source document already defines the workflow.
2. Choose a short lowercase hyphenated skill name under 64 characters.
3. Decide the smallest useful structure:
   - single `SKILL.md` for small skills;
   - `references/` for detailed docs loaded on demand;
   - `scripts/` for deterministic repeated operations;
   - `assets/` for templates or files used in outputs.
4. Write `SKILL.md` as an index: quick-start steps, reference pointers, and guardrails. Do not dump full docs into the body.
5. Put detailed or variant-specific material in one-level-deep reference files.
6. Test any scripts by running them.
7. Validate the skill before calling it complete.

## Required SKILL.md shape

Use only `name` and `description` for normal custom skills:

```markdown
---
name: skill-name
description: What the skill does and when to use it, including concrete trigger contexts.
---
# Skill Title

Core instructions...
```

Put all trigger criteria in `description`; the agent only sees frontmatter before deciding whether to load the body.

## Body guidelines

- Keep the body under 500 lines, preferably much shorter.
- Use imperative instructions.
- Include quick-start patterns for common cases.
- Link resources with `{baseDir}`, for example `Read {baseDir}/references/api.md`.
- Avoid duplication between `SKILL.md` and references.
- Do not include secrets; name environment variables instead.
- Do not add clutter files like README, changelog, or installation guides unless the skill directly needs them.

## References

Read `{baseDir}/references/openclaw-skill-format.md` when you need the full OpenClaw-specific reference for optional frontmatter fields, metadata gates, directory patterns, quality checks, and common mistakes.

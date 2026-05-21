# OpenClaw Skill Format Reference

## Directory structure

```text
skill-name/
├── SKILL.md
├── references/
├── scripts/
└── assets/
```

Only `SKILL.md` is required. Use the optional directories only when they reduce repeated work or context load.

- `references/`: documentation read into context on demand.
- `scripts/`: executable code for deterministic repeatable tasks.
- `assets/`: output resources like templates, images, fonts, or boilerplate. Do not load these into context unless necessary.

Keep reference files one level deep from the skill root.

## Frontmatter

Required:

- `name`: lowercase letters, digits, and hyphens only; folder name must match.
- `description`: what the skill does and when to use it. This is the primary trigger mechanism.

Optional advanced fields:

- `homepage`: URL shown in macOS Skills UI.
- `user-invocable`: expose as a slash command; default `true`.
- `disable-model-invocation`: hide from model prompt; default `false`.
- `command-dispatch`: set to `tool` to bypass the model.
- `command-tool`: tool name for direct dispatch.
- `command-arg-mode`: argument forwarding mode; default `raw`.
- `metadata`: single-line JSON string for OpenClaw gates and UI hints.

For most skills, use only `name` and `description`.

## OpenClaw metadata gates

When a skill depends on platform, binaries, env vars, or config, put a single-line JSON object in `metadata`:

```yaml
metadata: {"openclaw":{"emoji":"🔧","os":["darwin","linux"],"primaryEnv":"API_KEY","requires":{"bins":["python3"],"anyBins":["ffmpeg","avconv"],"env":["API_KEY"],"config":["channels.slack"]}}}
```

Rules:

- Keep `metadata` on one line.
- Put `os`, `always`, `emoji`, and `primaryEnv` under `metadata.openclaw`.
- Put `bins`, `anyBins`, `env`, and `config` under `metadata.openclaw.requires`.
- Do not over-gate; omit gates unless the skill genuinely cannot run without them.
- Do not store secrets in the skill. Reference env var names only.

## Progressive disclosure patterns

### Small skill

Use only `SKILL.md` when the whole skill fits comfortably under 200 lines.

### Index plus references

Use `SKILL.md` for quick starts and link detailed docs:

```markdown
## References
- API patterns: `{baseDir}/references/api-patterns.md`
- Examples: `{baseDir}/references/examples.md`
```

### Domain or variant references

Split by access pattern so the agent loads only what it needs, e.g. `references/aws.md`, `references/gcp.md`, or `references/supabase-api.md`.

### Scripts plus references

Use scripts for operations that are repeatedly regenerated or need reproducibility. Test scripts before completion.

## Quality checklist

Before calling a skill complete:

- Frontmatter has exactly the trigger language future agents need.
- `SKILL.md` is an index, not a reference dump.
- Simple tasks can be done from `SKILL.md` alone.
- Detailed material lives in references and is linked with `{baseDir}`.
- No content is duplicated between body and references.
- No secrets are present.
- Scripts, if any, were executed successfully.
- Body is under 500 lines.
- Reference files over 100 lines have a table of contents.
- Folder name matches frontmatter `name`.

## Common mistakes

- Putting trigger guidance only in the body.
- Stuffing full documentation into `SKILL.md` instead of references.
- Duplicating content across body and reference files.
- Using multiline YAML for `metadata`.
- Putting `os` under `requires`.
- Including API keys or credentials.
- Nesting reference folders too deeply.
- Creating README, changelog, or unrelated support docs.

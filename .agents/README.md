# Project skills

Installed for this repository on 2026-11-01. Codex discovers the skills in `.agents/skills/`; global skill folders were not modified.

| Source | Installed content |
| --- | --- |
| [Vercel agent-skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | `web-design-guidelines` |
| [Impeccable](https://github.com/pbakaus/impeccable) | The complete published `.agents/skills/impeccable` bundle, including references, launcher, checksums and bundled agent definitions |
| [Emil Kowalski’s skills](https://github.com/emilkowalski/skills) | All 16 skills published under `skills/` at the recorded revision |

Exact commits and installed paths are recorded in [skill-sources.json](skill-sources.json). Files were installed using Codex’s skill-installer with a project destination and verified against the source Git blobs, allowing the archive’s CRLF conversion for the Windows launcher. Upstream executable file modes are preserved.

Published root license and notice files are retained under [third-party-licenses](third-party-licenses/). Vercel’s source repository contained no root LICENSE or NOTICE file at the recorded revision; none was invented.

This is a skill-bundle installation. Impeccable’s optional automatic hooks were not configured, and its project initialization/design commands were not run. Its launcher can download its pinned, checksum-verified engine on first use; that runtime download was not performed during installation. The project’s existing design decision remains in [docs/ui-direction.md](../docs/ui-direction.md).

The skill files retain their upstream contents. To update, use the recorded repository and source paths with the skill installer, review the replacement, and refresh this provenance record. The installer refuses to overwrite existing skill directories.

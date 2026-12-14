---
name: write-adr
description: Write an architecture decision record for Dünya Rehberi. Use when a change introduces or reverses a structural choice (new layer, dependency, external API, storage, tooling, language or browser support policy).
---

# Write an ADR

1. List `docs/adr/` and take the next four-digit number.
2. Copy `docs/adr/template.md` to `docs/adr/NNNN-short-imperative-title.md`.
3. Fill in, in English:
   - **Context**: the forces and the problem, with concrete facts from the code.
   - **Decision**: what we do, stated plainly; tables for rules that apply per folder or tool.
   - **Consequences**: what gets easier, what gets harder, what cost we accept.
4. Status `Accepted` when the change lands in the same pull request, otherwise `Proposed`.
5. If it replaces an older record, set the old record's status to
   `Superseded by [NNNN](NNNN-title.md)` (the only edit allowed to an accepted record).
6. Add a row to the table in `docs/adr/README.md`.
7. Link the ADR from the commit body.

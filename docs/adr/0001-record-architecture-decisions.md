# 0001. Record architecture decisions

- Status: Accepted
- Date: 2026-12-14

## Context

The project is being restructured from a set of page scripts into a layered codebase. Reviewers
(course instructors, future contributors, AI assistants) need to know why the code is shaped the
way it is, not only how.

## Decision

Keep architecture decision records in `docs/adr/`, one Markdown file per decision, numbered
sequentially, using [template.md](template.md). Accepted records are not edited; a new record
supersedes an old one.

## Consequences

- Decisions and their trade-offs are discoverable next to the code.
- Writing a record costs a few minutes per significant change.

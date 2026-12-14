# 0002. No build step, native ES modules

- Status: Accepted
- Date: 2026-12-14

## Context

This is the CEN303 final project, hosted on GitHub Pages. Graders read the repository and expect
the files they read to be the files the browser runs. The original scripts shared variables
through the global scope, so load order mattered and names could collide between files.

## Decision

Plain HTML, a single external stylesheet and JavaScript as native ES modules
(`<script type="module">`). No bundler, no framework, no transpiler. `package.json` holds
development tools only.

## Consequences

- Each file has its own scope; dependencies are explicit `import` statements.
- Modules are deferred by default, so script order in HTML no longer matters.
- The site must be served over HTTP (`npm run serve` or Live Server). Opening `index.html` from
  the file system does not work, because modules and `fetch` need an origin.
- No minification; acceptable for a site of this size.

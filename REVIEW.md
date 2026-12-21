# REVIEW.md

## Direction

- **Purpose:** show reusable U.S. Web Design System (USWDS) patterns that a developer can copy into any web framework.
- **Now:** an Angular site with one page per pattern, each with its own HTML, Sass, and TypeScript.
- **Not here:** a component library or Angular-specific abstractions that obscure how a pattern is built.

## Always check

- A pattern's code stays in its own page folder, easy to read and transpose.
- A new or changed pattern keeps its accessibility semantics.

## Do not report

- Formatting, lint, typecheck, and test failures; CI enforces them.
- A `tsx` devDependency or `tsx <file>.ts` script: repository scripts run under `tsx` by design, even where Node can strip types. Never suggest `node <file>.ts`.
- That linter installs are unpinned, by design: actionlint is built from `main`, not a pinned commit or `@latest`, and rebuilt on every setup.

## Org review preferences

These are defaults a reviewer weighs, never a checklist in place of its own review.

- The change solves the stated problem at its cause, with the simplest change that does.
- The premise the change rests on holds; a convention copied without its reason is worth questioning.
- Weigh deleting over adding: unused code and speculative options are usually worth raising.

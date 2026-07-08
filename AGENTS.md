# FE Monorepo — Agent Guide

## Overview

pnpm workspace monorepo for **Simply UI**, a framework-agnostic web component library built with Lit.

```
FE/
├── packages/simply/    # @simply/ui — Lit component library
├── .cursor/rules/      # Cursor agent rules
└── .cursor/skills/     # Agent workflows
```

## Commands

Run from repo root:

| Command | Description |
|---------|-------------|
| `pnpm install` | Install all workspace dependencies |
| `pnpm dev` | Start dev watchers (turbo) |
| `pnpm build` | Build all packages |
| `pnpm test` | Run all tests |
| `pnpm lint` | Lint all packages |
| `pnpm storybook` | Start Storybook for @simply/ui |

Package-specific: `pnpm --filter @simply/ui <script>`

## Package Structure

- **@simply/ui** (`packages/simply/`) — Lit web components, design tokens, Storybook docs
- See `packages/simply/AGENTS.md` for component development workflow

## Naming Conventions

- Custom element tags: `simply-*` (e.g. `simply-button`)
- Package scope: `@simply/*`
- Component directories: kebab-case (`button/`, `input-field/`)
- Files: `component-name.ts`, `component-name.styles.ts`, etc.

## Testing Standards / 测试规范

Every component **must** include a `<name>.test.ts` file. Tests use **Vitest** + **@open-wc/testing** (happy-dom).

| Command | Description |
|---------|-------------|
| `pnpm test` | Run all tests via Turbo (upstream `build` runs first) |
| `pnpm build` | Production build — run alongside tests before finishing work |

**Agent gate:** Write tests before marking a component complete. Cover render, attributes, events, slots, disabled states, and basic a11y. See `.cursor/rules/simply-testing.mdc` and `packages/simply/AGENTS.md`.

每个组件必须包含测试文件；完成组件前须通过 `pnpm test`。

## Bilingual Documentation / 双语文档

Documentation is **Chinese + English**. Component READMEs require both languages; agent guides and rules use bilingual sections (中文为主或中英并列). Storybook titles stay English; story docs switch via the **Language / 语言** toolbar (`en` | `zh`) using the `i18n()` helper — see `packages/simply/.storybook/i18n.ts`. Code comments: English.

详见 `.cursor/rules/simply-bilingual-docs.mdc` 与 `.cursor/rules/simply-storybook.mdc`。

## What NOT to Do

- **No React, Vue, or Angular** dependencies — this is a framework-agnostic web component library
- Do not add framework-specific wrappers unless explicitly requested
- Do not use shadow DOM piercing or global CSS overrides in components
- Do not skip tests or stories when adding components
- Do not ship components without bilingual README.md
- Do not commit `node_modules/`, `dist/`, or `storybook-static/`

## Adding New Packages

1. Create `packages/<name>/` with `package.json` (scoped name)
2. Add to `pnpm-workspace.yaml` if not covered by `packages/*`
3. Add turbo tasks if needed
4. Document in this file

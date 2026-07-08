# @simply/ui — Agent Guide

Lit-based, framework-agnostic web component library.

## Tech Stack

- **Lit** + TypeScript
- **Vite** (library mode)
- **Storybook 8** (`@storybook/web-components-vite`)
- **Vitest** + `@open-wc/testing`
- **ESLint** + Prettier
- **CSS Variables** for theming (`src/tokens/`)

## Commands

```bash
pnpm --filter @simply/ui dev          # Vite watch build
pnpm --filter @simply/ui build        # Production build
pnpm --filter @simply/ui test         # Run tests
pnpm --filter @simply/ui storybook    # Dev server :6006
pnpm --filter @simply/ui lint         # ESLint
```

## Adding a Component

Use `.cursor/skills/create-component/SKILL.md` for the full workflow.

### Required Files per Component

```
src/components/<name>/
├── <name>.ts           # Lit component (tag: simply-<name>)
├── <name>.styles.ts    # Scoped styles using CSS variables
├── <name>.stories.ts   # Storybook stories
├── <name>.test.ts      # Vitest tests
└── README.md           # API documentation
```

### Checklist

1. Create directory under `src/components/<name>/`
2. Implement `simply-<name>` custom element
3. Use design tokens from `src/tokens/` — no hardcoded theme values
4. Add stories covering variants, sizes, and states
5. **Add `<name>.test.ts`** — required; see Testing section below
6. Document props/events/slots in **bilingual README.md** (中文 + English)
7. Export from `src/index.ts`
8. Run `pnpm test` and `pnpm build` — both must pass before marking complete

### Testing (required) / 测试（必须）

**Every component MUST have `<name>.test.ts`.** Use Vitest + `@open-wc/testing`.

| Area | Verify |
|------|--------|
| Render | Default slot content; shadow DOM structure |
| Attributes | Reflected props match attributes (`variant`, `size`, `disabled`) |
| Events | Custom events fire (`oneEvent`); correct detail |
| Disabled | Blocks interaction and event dispatch |
| Slots | Default and named slots render content |
| A11y basics | Native element/role; `disabled` / `aria-*` where applicable |

**Agent workflow:** Write tests **before** marking the component complete. Reference: `button/button.test.ts`. Full rules: `.cursor/rules/simply-testing.mdc`.

```bash
pnpm --filter @simply/ui test          # run once
pnpm --filter @simply/ui test:watch     # during development
pnpm test                              # from repo root (turbo)
```

**Turbo:** Root `pnpm test` → `turbo test` → each package's `test` script. Turbo runs `dependsOn: ["^build"]` so upstream packages build first. CI should run `pnpm test` and `pnpm build` before merge.

### Bilingual README / 双语 README

Each component README **must** include Chinese and English. Use the template in `.cursor/rules/simply-bilingual-docs.mdc`. Example: `button/README.md`.

### Storybook i18n / Storybook 双语

Storybook has a **Language / 语言** toolbar toggle (`en` | `zh`) configured in `.storybook/preview.ts`. Story titles and export names stay **English**; docs and descriptions switch with the locale.

**How to add bilingual story content:**

1. Import the helper: `import { i18n } from '../../../.storybook/i18n.js';`
2. Wrap copy in `i18n({ en: '...', zh: '...' })` for:
   - `parameters.docs.description.component` (meta)
   - `parameters.docs.description.story` (per story)
   - `argTypes.<prop>.description`
3. Keep `title`, story export names, and slot labels in **English**.

**Reference:** `button/button.stories.ts` and `.storybook/i18n.ts`.

```typescript
parameters: {
  docs: {
    description: {
      component: i18n({
        en: 'English component description.',
        zh: '中文组件描述。',
      }),
    },
  },
},
argTypes: {
  variant: {
    description: i18n({ en: 'Visual style.', zh: '视觉样式。' }),
  },
},
```

The preview decorator resolves `i18n()` objects at render time from the toolbar `locale` global — no runtime mutation of source files.

## Naming

- Element: `simply-*` (e.g. `simply-button`)
- Class: `Simply*` (e.g. `SimplyButton`)
- Events: `simply-*` (e.g. `simply-click`)
- CSS variables: `--simply-*` (e.g. `--simply-color-primary`)

## What NOT to Do

- No React/Vue/Angular dependencies or wrappers
- No hardcoded colors — use tokens
- No skipping tests or stories
- No global styles leaking outside shadow DOM

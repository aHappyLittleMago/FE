# @simply/ui

Framework-agnostic Lit web component library — **Simply UI**.

框架无关的 Lit Web 组件库。

## Overview / 概述

Simply UI provides themed, accessible custom elements (`simply-*`) built with Lit, design tokens, and Storybook documentation.

Simply UI 提供基于 Lit 的主题化、可访问的 Web 组件（`simply-*`），含设计令牌与 Storybook 文档。

## Quick Start / 快速开始

```bash
pnpm install
pnpm dev          # watch build
pnpm test         # run all tests (turbo)
pnpm build        # production build
pnpm storybook    # Storybook :6006
```

```html
<script type="module">
  import '@simply/ui';
</script>
<simply-button variant="primary">Click me</simply-button>
```

## Package Scripts / 脚本

| Script | Description |
|--------|-------------|
| `dev` | Vite watch build |
| `build` | TypeScript declarations + Vite production build |
| `test` | Vitest (`src/**/*.test.ts`) |
| `test:watch` | Vitest watch mode |
| `storybook` | Dev server on port 6006 |
| `lint` | ESLint |

## Component Structure / 组件结构

```
src/components/<name>/
├── <name>.ts           # Lit component
├── <name>.styles.ts    # Scoped styles (CSS variables)
├── <name>.stories.ts   # Storybook
├── <name>.test.ts      # Vitest — required
└── README.md           # Bilingual API docs (中文 + EN)
```

## Documentation / 文档

- **Agents:** `AGENTS.md` — development workflow
- **Testing:** `.cursor/rules/simply-testing.mdc`
- **Bilingual docs:** `.cursor/rules/simply-bilingual-docs.mdc`
- **Create component:** `.cursor/skills/create-component/SKILL.md`

## Tech Stack / 技术栈

Lit · TypeScript · Vite · Vitest · @open-wc/testing · Storybook 8 · ESLint · Prettier

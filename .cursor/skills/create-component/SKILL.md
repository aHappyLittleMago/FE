---
name: create-component
description: >-
  Create a new Simply UI Lit web component in packages/simply. Use when adding
  a component, creating simply-* elements, or extending the @simply/ui library.
---

# Create Simply UI Component

## Prerequisites

Read `packages/simply/AGENTS.md` and an existing component (e.g. `button/`) for patterns.

## Directory Template

```
packages/simply/src/components/<name>/
├── <name>.ts
├── <name>.styles.ts
├── <name>.stories.ts
├── <name>.test.ts
└── README.md
```

## Naming

| Item | Convention | Example |
|------|------------|---------|
| Directory | kebab-case | `input-field/` |
| Custom element | `simply-<name>` | `simply-input-field` |
| Class | `Simply<Name>` | `SimplyInputField` |
| Event | `simply-<action>` | `simply-change` |

## Checklist

```
- [ ] Create component directory with all 5 files (including <name>.test.ts)
- [ ] Implement Lit component with styles using CSS variables
- [ ] Add Storybook stories (variants, sizes, states)
- [ ] Add tests — REQUIRED before marking complete (render, attributes, events, slots, disabled, a11y)
- [ ] Write bilingual README.md (中文 + English)
- [ ] Export from src/index.ts
- [ ] Run pnpm test && pnpm build — both must pass
```

## Implementation Patterns

### Component (`<name>.ts`)

```typescript
import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { styles } from './<name>.styles.js';

@customElement('simply-<name>')
export class Simply<Name> extends LitElement {
  static styles = styles;

  @property({ type: String, reflect: true })
  variant = 'primary';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  render() {
    return html`<button part="root" ?disabled=${this.disabled}><slot></slot></button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'simply-<name>': Simply<Name>;
  }
}
```

### Styles (`<name>.styles.ts`)

Use CSS variables from `src/tokens/` — never hardcode colors:

```typescript
import { css } from 'lit';
export const styles = css`
  :host { display: inline-block; }
  button { background: var(--simply-color-primary); }
`;
```

### Events

```typescript
private _handleClick(e: Event) {
  if (this.disabled) { e.preventDefault(); return; }
  this.dispatchEvent(new CustomEvent('simply-click', { bubbles: true, composed: true }));
}
```

### Slots

- Default slot for main content
- Named slots (`slot="icon"`) only when the design requires multiple content areas

## Story Requirements

Story titles and export names stay **English**. Use `i18n()` for bilingual docs — readers switch language via the Storybook **Language / 语言** toolbar.

```typescript
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { i18n } from '../../../.storybook/i18n.js';
import './<name>.js';

const meta: Meta = {
  title: 'Components/<Name>',
  component: 'simply-<name>',
  tags: ['autodocs'],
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
    disabled: {
      description: i18n({ en: 'Prevents interaction.', zh: '禁用交互。' }),
    },
  },
};
export default meta;
type Story = StoryObj;

export const Primary: Story = {
  parameters: {
    docs: {
      description: {
        story: i18n({ en: 'Default state.', zh: '默认状态。' }),
      },
    },
  },
  render: () => html`<simply-<name>>Label</simply-<name>>`,
};
```

Locale toggle: `packages/simply/.storybook/preview.ts` → `globalTypes.locale`. Reference: `button/button.stories.ts`.

## Test Requirements

**Mandatory.** Every component needs `<name>.test.ts`. Write tests **before** marking the component complete.

Use **Vitest** + **@open-wc/testing** (`fixture`, `expect`, `oneEvent`). Cover:

| Area | Verify |
|------|--------|
| Render | Slot content; shadow DOM structure |
| Attributes | Reflected props (`variant`, `size`, `disabled`) |
| Events | Custom events fire; use `oneEvent` |
| Disabled | Blocks clicks and event dispatch |
| Slots | Default and named slots |
| A11y basics | Native element/role; `disabled` / `aria-*` |

Full standards: `.cursor/rules/simply-testing.mdc`. Reference: `button/button.test.ts`.

```typescript
import { fixture, expect, oneEvent } from '@open-wc/testing';
import './<name>.js';
import type { Simply<Name> } from './<name>.js';

describe('simply-<name>', () => {
  it('renders with default slot', async () => {
    const el = await fixture<Simply<Name>>(`<simply-<name>>Click</simply-<name>>`);
    expect(el.textContent?.trim()).to.equal('Click');
  });

  it('reflects disabled attribute', async () => {
    const el = await fixture<Simply<Name>>(`<simply-<name> disabled>Label</simply-<name>>`);
    expect(el.hasAttribute('disabled')).to.be.true;
  });
});
```

## README Requirements (bilingual)

Each `README.md` **must** include Chinese and English. Template: `.cursor/rules/simply-bilingual-docs.mdc`.

```markdown
# simply-<name>

EN description.

中文描述。

---

## Usage / 用法
## Properties / 属性
## Events / 事件
## Slots / 插槽
```

Storybook: English titles (`Components/<Name>`); use `i18n({ en, zh })` for docs/argTypes descriptions (see `.cursor/rules/simply-storybook.mdc`).

## Export Registration

Add to `packages/simply/src/index.ts`:

```typescript
export { Simply<Name> } from './components/<name>/<name>.js';
```

Side-effect import registers the custom element:

```typescript
import './components/<name>/<name>.js';
```

## Verification

```bash
pnpm --filter @simply/ui test    # vitest run — must pass before complete
pnpm --filter @simply/ui build
pnpm test                        # from root via turbo (build deps first)
pnpm storybook
```

Confirm the component appears in Storybook, all tests pass, and README is bilingual.

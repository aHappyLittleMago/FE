import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { i18n } from '../../../.storybook/i18n.js';
import './button.js';

const meta: Meta = {
  title: 'Components/Button',
  component: 'simply-button',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: i18n({
          en: 'Primary action control with variant, size, and disabled states. Use for form submission, navigation, and inline actions.',
          zh: '主操作控件，支持 variant、size 与 disabled 状态。适用于表单提交、导航与行内操作。',
        }),
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline'],
      description: i18n({
        en: 'Visual style variant.',
        zh: '视觉样式变体。',
      }),
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: i18n({
        en: 'Button size preset.',
        zh: '按钮尺寸预设。',
      }),
    },
    disabled: {
      control: 'boolean',
      description: i18n({
        en: 'Prevents interaction and dims the button.',
        zh: '禁用交互并降低按钮视觉权重。',
      }),
    },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
      description: i18n({
        en: 'Native button type for form contexts.',
        zh: '表单场景下的原生 button type。',
      }),
    },
  },
};

export default meta;
type Story = StoryObj;

export const Primary: Story = {
  args: { variant: 'primary', size: 'md', disabled: false },
  parameters: {
    docs: {
      description: {
        story: i18n({
          en: 'Default primary button — use for the main call to action on a page or in a dialog.',
          zh: '默认主按钮 — 用于页面或对话框中的主要操作。',
        }),
      },
    },
  },
  render: ({ variant, size, disabled }) => html`
    <simply-button variant=${variant} size=${size} ?disabled=${disabled}>Primary</simply-button>
  `,
};

export const Secondary: Story = {
  args: { variant: 'secondary', size: 'md' },
  parameters: {
    docs: {
      description: {
        story: i18n({
          en: 'Secondary actions that support but do not compete with the primary action.',
          zh: '次要操作，用于辅助主操作而非与之竞争。',
        }),
      },
    },
  },
  render: ({ variant, size }) => html`
    <simply-button variant=${variant} size=${size}>Secondary</simply-button>
  `,
};

export const Outline: Story = {
  args: { variant: 'outline', size: 'md' },
  parameters: {
    docs: {
      description: {
        story: i18n({
          en: 'Low-emphasis variant for tertiary actions or dense toolbars.',
          zh: '低强调变体，适用于三级操作或紧凑工具栏。',
        }),
      },
    },
  },
  render: ({ variant, size }) => html`
    <simply-button variant=${variant} size=${size}>Outline</simply-button>
  `,
};

export const Sizes: Story = {
  parameters: {
    docs: {
      description: {
        story: i18n({
          en: 'Three size presets: sm, md (default), and lg.',
          zh: '三种尺寸预设：sm、md（默认）与 lg。',
        }),
      },
    },
  },
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <simply-button size="sm">Small</simply-button>
      <simply-button size="md">Medium</simply-button>
      <simply-button size="lg">Large</simply-button>
    </div>
  `,
};

export const Disabled: Story = {
  parameters: {
    docs: {
      description: {
        story: i18n({
          en: 'Disabled state blocks clicks and keyboard activation across all variants.',
          zh: '禁用状态会阻止所有变体的点击与键盘激活。',
        }),
      },
    },
  },
  render: () => html`
    <div style="display: flex; gap: 1rem;">
      <simply-button variant="primary" disabled>Primary</simply-button>
      <simply-button variant="secondary" disabled>Secondary</simply-button>
      <simply-button variant="outline" disabled>Outline</simply-button>
    </div>
  `,
};

export const AllVariants: Story = {
  parameters: {
    docs: {
      description: {
        story: i18n({
          en: 'Side-by-side comparison of primary, secondary, and outline variants.',
          zh: 'primary、secondary 与 outline 变体并排对比。',
        }),
      },
    },
  },
  render: () => html`
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <simply-button variant="primary">Primary</simply-button>
      <simply-button variant="secondary">Secondary</simply-button>
      <simply-button variant="outline">Outline</simply-button>
    </div>
  `,
};

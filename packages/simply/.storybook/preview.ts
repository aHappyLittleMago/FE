import type { Preview } from '@storybook/web-components';
import { applyLocaleToContext } from './i18n.js';
import '../src/tokens/index.css';

const preview: Preview = {
  globalTypes: {
    locale: {
      name: 'Language / 语言',
      description: 'Storybook documentation language / Storybook 文档语言',
      defaultValue: 'en',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'zh', title: '中文' },
        ],
        dynamicTitle: true,
        showName: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      applyLocaleToContext(context);
      return Story();
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;

import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    'getting-started',
    'authentication',
    {
      type: 'category',
      label: 'API Reference',
      items: [
        'api-reference/overview',
        'api-reference/analysis',
      ],
    },
    'rate-limits',
    'idempotency',
    'errors',
    'billing',
    'sdks',
  ],
};

export default sidebars;

import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'AML You Developer Docs',
  tagline: 'Analyze the source of funds for any wallet address',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.amlyou.com',
  baseUrl: '/',

  organizationName: 'amlyou',
  projectName: 'docs-website',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'AML You',
      logo: {
        alt: 'AML You Logo',
        src: 'img/logo-dark.svg',
        srcDark: 'img/logo.svg',
        width: 80,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://github.com/amlyou',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      logo: {
        alt: 'AML You',
        src: 'img/logo.svg',
        width: 120,
      },
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Getting Started', to: '/docs/getting-started'},
            {label: 'Authentication', to: '/docs/authentication'},
            {label: 'API Reference', to: '/docs/api-reference/overview'},
          ],
        },
        {
          title: 'Resources',
          items: [
            {label: 'Rate Limits', to: '/docs/rate-limits'},
            {label: 'Error Handling', to: '/docs/errors'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} AML You. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'go', 'python'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

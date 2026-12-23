// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'watsonx.data integration SaaS Modernization Runbook',
  tagline: 'From cloud account to production',
  favicon: 'img/logo.svg',

  // The deploy workflow sets these from the GitHub repo. Locally they fall back to localhost.
  url: process.env.SITE_URL || 'http://localhost:3000',
  baseUrl: process.env.BASE_URL || '/',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/',
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      docs: {sidebar: {autoCollapseCategories: true}},
      navbar: {
        title: 'SaaS Modernization Runbook',
        logo: {alt: 'SaaS Modernization Runbook', src: 'img/logo.svg'},
        items: [
          {to: '/get-started', label: 'Get started', position: 'left'},
          {
            label: 'Stages',
            position: 'left',
            items: [
              {to: '/get-started', label: '1. Get started'},
              {to: '/access-and-projects', label: '2. Access and projects'},
              {to: '/remote-engine', label: '3. Remote engine'},
              {to: '/connections-and-environments', label: '4. Connections and environments'},
              {to: '/assess', label: '5. Assess'},
              {to: '/migrate', label: '6. Migrate'},
              {to: '/orchestrate', label: '7. Orchestrate'},
              {to: '/test', label: '8. Test'},
              {to: '/promote', label: '9. Promote to production'},
              {to: '/cut-over', label: '10. Cut over'},
              {to: '/operate', label: '11. Operate'},
            ],
          },
          {to: '/troubleshooting', label: 'Troubleshooting', position: 'left'},
          {to: '/reference', label: 'Reference', position: 'left'},
        ],
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;

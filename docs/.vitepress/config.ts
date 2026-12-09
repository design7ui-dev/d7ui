import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitepress';

const pkg = JSON.parse(
  readFileSync(new URL('../../package.json', import.meta.url), 'utf8'),
) as { version: string };

export default defineConfig({
  title: 'Design7 UI',
  description:
    'Zero-dependency, TypeScript-strict React Data Grid and accessible UI component suite.',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: 'https://docs.d7ui.com',
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtm.js?id=GTM-5WDZ6SNZ' }],
    ['script', {}, `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());`],
    ['noscript', {}, `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5WDZ6SNZ" height="0" width="0" style="display:none;visibility:hidden"></iframe>`],
  ],

  themeConfig: {
    siteTitle: 'Design7 UI',
    search: {
      provider: 'local',
    },

    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Data Grid', link: '/grid/overview' },
      { text: 'Components', link: '/components/foundation' },
      { text: 'API', link: '/api/core' },
      { text: 'Changelog', link: '/changelog' },
      { text: 'Showcase', link: 'https://d7ui.com' },
      { text: 'Playground', link: 'https://d7ui.com/playground' },
    ],

    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Packages Overview', link: '/guide/packages' },
          { text: 'Theming & CSS Tokens', link: '/guide/theming' },
          { text: 'Accessibility', link: '/guide/accessibility' },
        ],
      },
      {
        text: 'Data Grid',
        items: [
          { text: 'Grid & ColumnDef', link: '/grid/overview' },
          { text: 'Features & Virtualization', link: '/grid/features' },
        ],
      },
      {
        text: 'Components',
        items: [
          { text: 'Foundation & Layout', link: '/components/foundation' },
          { text: 'Form Inputs', link: '/components/inputs' },
          { text: 'Dropdowns', link: '/components/dropdowns' },
          { text: 'Pickers & Overlays', link: '/components/overlays-pickers' },
          { text: 'Extended & Rich Suite', link: '/components/extended' },
          { text: 'Gantt', link: '/components/gantt' },
          { text: 'Scheduler', link: '/components/scheduler' },
          { text: 'Calendar', link: '/components/calendar' },
          { text: 'Kanban', link: '/components/kanban' },
          { text: 'Chart', link: '/components/chart' },
          { text: 'DashboardLayout', link: '/components/dashboard' },
        ],
      },
      {
        text: 'Packages API',
        items: [
          { text: '@design7/core', link: '/api/core' },
          { text: '@design7/tokens', link: '/api/tokens' },
          { text: '@design7/excel-export', link: '/api/excel-export' },
          { text: 'Changelog', link: '/changelog' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/design7ui-dev/d7ui/issues' },
    ],

    footer: {
      message: `Design7 UI v${pkg.version} Documentation`,
      copyright: 'Report bugs or request components via GitHub Issues.',
    },
  },
});

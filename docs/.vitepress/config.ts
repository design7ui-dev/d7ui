import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Design7 UI',
  description:
    'Zero-dependency, TypeScript-strict Data Grid and accessible UI component suite for React and Angular.',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: 'https://docs.d7ui.com',
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/brand/favicon.png' }],
    // Google Tag Manager: production hostname only (no localhost, LAN or preview hosts).
    [
      'script',
      {},
      `(function(){var h=window.location.hostname;if(h!=='docs.d7ui.com')return;window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=GTM-5WDZ6SNZ';document.head.appendChild(s);})();`,
    ],
  ],

  themeConfig: {
    logo: { light: '/brand/logo.svg', dark: '/brand/logo-white.svg', alt: 'Design7' },
    siteTitle: 'UI',
    search: {
      provider: 'local',
    },

    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Data Grid', link: '/grid/overview' },
      { text: 'Components', link: '/components/inputs' },
      { text: 'Charts', link: '/components/chart' },
      { text: 'React', link: '/guide/getting-started', activeMatch: '^/(guide|grid|components)/' },
      { text: 'Angular', link: '/angular/getting-started' },
      { text: 'React Native', link: '/react-native/getting-started' },
      { text: 'API', link: '/api/core' },
      { text: 'Changelog', link: '/changelog' },
      {
        text: 'Playground',
        items: [
          { text: 'Overview Showcase', link: 'https://d7ui.com' },
          { text: 'React Playground', link: 'https://d7ui.com/playground' },
          { text: 'Angular Playground', link: 'https://d7ui.com/angular/playground' },
          { text: 'React Native Playground', link: 'https://d7ui.com/react-native/playground/overview' },
        ],
      },
    ],

    sidebar: {
      '/angular/': [
      {
        text: 'Angular',
        items: [
          { text: 'Getting Started', link: '/angular/getting-started' },
          { text: 'Components & Grid', link: '/angular/components' },
          { text: 'Chart, Sparkline & Gauge', link: '/angular/charts' },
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
      '/react-native/': [
      {
        text: 'React Native',
        items: [
          { text: 'Getting Started', link: '/react-native/getting-started' },
          { text: 'iOS look', link: '/react-native/ios-look' },
          { text: 'Android look', link: '/react-native/android-look' },
          { text: 'Foundations', link: '/react-native/foundations' },
          { text: 'Inputs & Actions', link: '/react-native/inputs' },
          { text: 'Overlays', link: '/react-native/overlays' },
          { text: 'Lists & Grid', link: '/react-native/lists' },
          { text: 'Data Grid and grid JSON', link: '/react-native/data-grid' },
          { text: 'Document Editor', link: '/react-native/document-editor' },
          { text: 'Attachments & Comments', link: '/react-native/files-comments' },
          { text: 'Planning & Boards', link: '/react-native/planning' },
          { text: 'AI Agent', link: '/react-native/agent' },
          { text: 'Navigation', link: '/react-native/navigation' },
          { text: 'Motion and haptics', link: '/react-native/motion-haptics' },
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
      '/': [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Packages Overview', link: '/guide/packages' },
          { text: 'Suite Releases', link: '/guide/suite-versions' },
          { text: 'Theming & CSS Tokens', link: '/guide/theming' },
          { text: 'Icon Specification', link: '/guide/icons' },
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
        text: 'Charts',
        items: [
          { text: 'Charts Overview', link: '/components/chart' },
          { text: 'All Chart Guides', link: '/components/charts/' },
          { text: 'Bar & Line', link: '/components/charts/bar-line' },
          { text: 'Area & Combo', link: '/components/charts/area-combo' },
          { text: 'Pie & Funnel', link: '/components/charts/pie-funnel' },
          { text: 'Candlestick & OHLC', link: '/components/charts/financial' },
          { text: 'Heatmap & Stats', link: '/components/charts/analytics' },
          { text: 'Radar & Waterfall', link: '/components/charts/radar-waterfall' },
          { text: 'Sparkline & Gauge', link: '/components/charts/sparkline-gauge' },
          { text: 'Specialty, Map & Animation', link: '/components/charts/specialty' },
        ],
      },
      {
        text: 'Rich Apps',
        items: [
          { text: 'Gantt', link: '/components/gantt' },
          { text: 'Chat & Agent UI', link: '/components/chat' },
          { text: 'Rich Document Editor', link: '/components/rich-document-editor' },
          { text: 'Scheduler', link: '/components/scheduler' },
          { text: 'Kanban', link: '/components/kanban' },
          { text: 'Comments', link: '/components/comments' },
          { text: 'Calendar', link: '/components/calendar' },
          { text: 'Extended & Rich Suite', link: '/components/extended' },
        ],
      },
      {
        text: 'Components',
        items: [
          { text: 'Form Inputs', link: '/components/inputs' },
          { text: 'Dropdowns', link: '/components/dropdowns' },
          { text: 'Date & Time', link: '/components/date-time' },
          { text: 'Buttons & Actions', link: '/components/actions' },
          { text: 'Navigation', link: '/components/navigation' },
          { text: 'Layout & Display', link: '/components/foundation' },
          { text: 'PaneGroup', link: '/components/pane-group' },
          { text: 'App Shells', link: '/components/app-shells' },
          { text: 'Overlays & Feedback', link: '/components/overlays' },
          { text: 'DashboardLayout', link: '/components/dashboard' },
          { text: 'Diagram, PDF, Image & Print', link: '/components/documents-print' },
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
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/design7ui-dev/d7ui/issues' },
    ],

    footer: {
      message: 'Design7 UI Documentation',
      copyright: 'Report bugs or request components via GitHub Issues.',
    },
  },
});

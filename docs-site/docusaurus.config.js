import { themes as prismThemes } from 'prism-react-renderer';
require('dotenv').config();

const BASE_URL = process.env.DOCS_BASE_URL || '/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Mono Studio',
  tagline: 'Mobile-first IDE powered by Mono Editor, Linux tools, and an extensible TypeScript SDK.',
  favicon: 'img/favicon.png',

  markdown: {
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  plugins: [
    () => ({
      name: 'api-proxy',
      configureWebpack() {
        return {
          devServer: {
            proxy: [
              {
                context: ['/api'],
                target: 'http://localhost:3001',
                changeOrigin: true,
              },
            ],
          },
        };
      },
    }),
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          { from: ['/docs/intro', '/docs/getting-started/what-is-an-extension'], to: '/docs/build/' },
          { from: '/docs/getting-started/ready-an-extension', to: '/docs/build/hello-world' },
          { from: ['/docs/getting-started/extension-structure', '/docs/getting-started/understanding-main'], to: '/docs/build/architecture-and-lifecycle' },
          { from: '/docs/getting-started/know-manifest-json', to: '/docs/build/manifest-reference' },
          { from: '/docs/getting-started/know-setting-configurations', to: '/docs/build/settings-and-storage' },
          { from: ['/docs/getting-started/core-modules-api', '/docs/api/index-1'], to: '/docs/api/' },
          { from: ['/docs/getting-started/advanced-react-ui', '/docs/guides/activity-bar-and-sidebar'], to: '/docs/build/sidebar-and-views' },
          { from: '/docs/getting-started/code-professional-extension', to: '/docs/build/cookbook' },
          { from: '/docs/getting-started/compile-and-build', to: '/docs/build/build-package-publish' },
          { from: '/docs/guides/commands-module', to: '/docs/api/commands' },
          { from: '/docs/guides/context-key', to: '/docs/build/context-keys' },
          { from: '/docs/guides/fs-module', to: '/docs/api/fs' },
          { from: '/docs/guides/menus-module', to: '/docs/build/menus-reference' },
          { from: '/docs/guides/rc-collapsible-and-modal', to: '/docs/api/ui' },
          { from: '/mono-editor', to: '/docs/mono-editor/' },
        ],
      },
    ],
  ],

  future: {
    v4: true,
    faster: false,
  },

  url: process.env.SITE_URL || 'https://monostudio-code.vercel.app',
  baseUrl: BASE_URL,
  organizationName: 'monostudio-in',
  projectName: 'mscode-sdk',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  customFields: {
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY: process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY,
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/monostudio-in/mscode-sdk/tree/main/docs-site/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/mono-social-card.png',
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Mono Studio',
        logo: {
          alt: 'Mono Studio Logo',
          src: 'img/mono-logo.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'monoStudioSidebar',
            position: 'left',
            label: 'Mono Studio',
          },
          {
            type: 'docSidebar',
            sidebarId: 'buildSidebar',
            position: 'left',
            label: 'Build',
          },
          {
            type: 'docSidebar',
            sidebarId: 'apiSidebar',
            position: 'left',
            label: 'API',
          },
          {
            to: '/store',
            label: 'Store',
            position: 'left',
          },
          {
            type: 'docSidebar',
            sidebarId: 'monoEditorSidebar',
            position: 'left',
            label: 'Mono Editor',
          },
          {
            href: 'https://t.me/monostudio_in',
            label: 'Telegram',
            position: 'right',
          },
          {
            href: 'https://github.com/monostudio-in/mscode',
            label: 'GitHub',
            position: 'right',
          },
          {
            type: 'custom-authAvatar',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Learn',
            items: [
              { label: 'Mono Studio Guide', to: '/docs/mono-studio/' },
              { label: 'Official Extensions', to: '/docs/mono-studio/extensions/' },
              { label: 'Troubleshooting & FAQ', to: '/docs/mono-studio/troubleshooting' },
            ],
          },
          {
            title: 'Developers',
            items: [
              { label: 'Build an Extension', to: '/docs/build/' },
              { label: 'Publishing & MSCE CLI', to: '/docs/build/build-package-publish' },
              { label: 'Publishing Policy', to: '/docs/build/publishing-policy' },
              { label: 'Security & Integrity', to: '/docs/build/security' },
              { label: 'Extension API Reference', to: '/docs/api/' },
            ],
          },
          {
            title: 'Ecosystem',
            items: [
              { label: 'Extension Store', to: '/store' },
              { label: 'Publisher Dashboard', to: '/publisher' },
              { label: 'Mono Editor', to: '/docs/mono-editor/' },
            ],
          },
          {
            title: 'Legal & Trust',
            items: [
              { label: 'Terms of Service', to: '/legal/terms' },
              { label: 'Privacy Policy', to: '/legal/privacy' },
              { label: 'Content Policy', to: '/legal/content-policy' },
              { label: 'DMCA / Takedown', to: '/legal/takedown' },
            ],
          },
          {
            title: 'Community',
            items: [
              { label: 'Telegram Channel', href: 'https://t.me/monostudio_in' },
              { label: 'Mono Studio GitHub', href: 'https://github.com/monostudio-in/mscode' },
              { label: 'Mono SDK GitHub', href: 'https://github.com/monostudio-in/mscode-sdk' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Mono Studio (monostudio-in).`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.oneDark,
        additionalLanguages: ['bash', 'json', 'json5', 'php', 'java', 'python', 'dart', 'sql'],
      },
    }),
};

export default config;
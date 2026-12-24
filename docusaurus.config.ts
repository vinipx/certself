import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes as prismThemes } from 'prism-react-renderer';
import { loadProvider, visibleTrackIds } from './plugins/content';
import { site } from './src/lib/site';

const ids = visibleTrackIds();
const providers = [...new Set(ids.map(id => id.split('/')[0]))].map(loadProvider);

const config: Config = {
  title: site.name,
  tagline: site.tagline,
  favicon: 'img/logo.svg',
  url: site.url,
  baseUrl: process.env.BASE_URL || '/',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  plugins: ['./plugins/catalog.ts'],
  presets: [['classic', {
    docs: {
      path: 'content',
      // Only the study guides of visible tracks. The URL is the folder path: /<provider>/<track>/study-guide/<page>.
      include: ids.map(id => `${id}/study-guide/**/*.{md,mdx}`),
      routeBasePath: '/',
      sidebarPath: './sidebars.ts',
      editUrl: `${site.repo}/edit/main/`,
      breadcrumbs: false,
    },
    blog: false,
    theme: { customCss: ['./src/css/fonts.css', './src/css/custom.css'] },
  } satisfies Preset.Options]],
  themeConfig: {
    colorMode: { defaultMode: 'dark', respectPrefersColorScheme: false },
    navbar: {
      title: site.name,
      logo: { alt: '', src: 'img/logo-dark.svg', width: 28, height: 28 },
      items: [
        { to: '/certifications', label: 'Certifications', position: 'right' },
        { to: '/progress', label: 'Your progress', position: 'right' },
        { type: 'custom-buyMeACoffee', position: 'right' },
        { href: site.repo, label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      links: [
        { title: 'Certifications', items: [{ label: 'All certifications', to: '/certifications' }, ...providers.map(p => ({ label: p.name, to: `/${p.id}` }))] },
        { title: 'Project', items: [
          { label: 'Contribute', to: '/contributing' },
          { label: 'GitHub', href: site.repo },
          { label: 'Buy me a coffee', href: site.supportUrl },
        ] },
      ],
      copyright: site.disclaimer,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: {
        plain: { ...prismThemes.nightOwl.plain, backgroundColor: 'var(--cs-sunken)' },
        styles: [...prismThemes.nightOwl.styles, { types: ['comment', 'prolog', 'cdata'], style: { color: 'var(--cs-ink-2)' } }],
      },
      additionalLanguages: ['bash', 'python', 'json', 'yaml', 'java', 'hcl', 'sql'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

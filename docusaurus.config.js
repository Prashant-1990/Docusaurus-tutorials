// @ts-check
const { themes: prismThemes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Getting Started With Docusaurus',
  tagline: 'Step-by-step guides to help you learn effectively',
  favicon: 'img/favicon.ico',
  future: {
    v4: true,
  },
  url: 'https://docusaurus-tutorials.netlify.app',
  baseUrl: '/',
  projectName: 'Docusaurus Tutorials',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'algolia-site-verification',
        content: '13EDC903DD7AC00C',
      },
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },  


  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          lastVersion: 'current',
          versions: {
            current: {
              label: '2.0',
            },
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        gtag: {
          trackingID: 'G-2ZKWX23HWC', // Use your GA4 Measurement ID (starts with 'G-')
          anonymizeIP: true, // Optional: Anonymize IP addresses
        },        
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',

      algolia: {
        appId: 'ZRMZHNHP89',
        apiKey: '9ef0a19b3ce2266a5b9e3511c38840ae',
        indexName: 'docusarus_netlify_app_zrmzhnhp89_pages',
        contextualSearch: true,
        replaceSearchResultPathname: {
          from: '/docs/',
          to: '/',
        },
        searchParameters: {},
        searchPagePath: 'search',
        insights: false,
      },

navbar: {
  title: 'Tutorial Hub',
  logo: {
    alt: 'Site Logo',
    src: 'img/logo.svg',
  },
  items: [

    {
      type: 'docsVersionDropdown',
      position: 'right',
    },
  ],
},


      footer: {
        style: 'dark',
        links: [
          {
            title: 'More',
            items: [
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/prashant-mathapathi-66865269',
              },
              {
                label: 'Contact',
                href: 'mailto:mathapathi.prashant8@gmail.com',
              },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Created by Prashant Mathapathi.`,
      },

      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['python', 'bash'],
      },

      announcementBar: {
        id: 'support_us',
        content: '🚀 Welcome to the Tutorial Hub! Stay tuned for more tutorials.',
        backgroundColor: '#fafbfc',
        textColor: '#091E42',
        isCloseable: false,
      },
    }),
};

module.exports = config;

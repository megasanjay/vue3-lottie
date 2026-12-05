// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    'nuxt-og-image',
    'nuxt-llms',
    'nuxt-agent-discovery',
    '@nuxtjs/mcp-toolkit'
  ],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      script: [
        {
          'src': 'https://umami.sanjaysoundarajan.dev/mushroom',
          'defer': true,
          'data-website-id': '904eaa04-329e-4930-b09d-111afa6d0aff'
        }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://vue3-lottie.vercel.app',
    name: 'Vue 3 Lottie'
  },

  content: {
    build: {
      markdown: {
        toc: {
          searchDepth: 1
        }
      }
    },
    experimental: {
      sqliteConnector: 'native'
    }
  },

  ui: {
    eslint: {
      ignore: ['^stars$', '^star-layer$', '^star$'],
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  runtimeConfig: {
    public: {
      // Overridable with NUXT_PUBLIC_SITE_URL. Server code must use this rather than
      // the request's Host header, which the caller controls.
      siteUrl: 'https://vue3-lottie.vercel.app'
    }
  },

  experimental: {
    asyncContext: true
  },

  compatibilityDate: '2026-06-30',

  agentDiscovery: {
    // The defaults also skip `/api/`, but here that prefix holds the API reference docs
    // (`/api/props`, `/api/events`), not server routes, so they must be served as Markdown too
    excludePrefixes: {
      replace: ['/_', '/mcp', '/.well-known/']
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  llms: {
    domain: 'https://vue3-lottie.vercel.app',
    title: 'Vue 3 Lottie',
    description: 'A simple Vue 3 component for adding Lottie animations to your Vue 3 and Nuxt applications.',
    full: {
      title: 'Vue 3 Lottie - Full Documentation',
      description: 'The full documentation for the vue3-lottie component library.'
    },
    sections: [
      {
        title: 'Introduction',
        contentCollection: 'docs',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/introduction%' }
        ]
      },
      {
        title: 'API',
        contentCollection: 'docs',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/api%' }
        ]
      },
      {
        title: 'Examples',
        contentCollection: 'docs',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/examples%' }
        ]
      },
      {
        title: 'AI',
        contentCollection: 'docs',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/ai%' }
        ]
      }
    ]
  },

  mcp: {
    name: 'vue3-lottie'
  },

  ogImage: {
    zeroRuntime: true
  },

  prerender: {
    routes: [
      '/'
    ],
    crawlLinks: true
  }
})

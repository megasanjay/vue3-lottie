export default defineAppConfig({
  ui: {
    colors: {
      primary: 'sky',
      neutral: 'zinc'
    },
    footer: {
      slots: {
        root: 'border-t border-default',
        left: 'text-sm text-muted'
      }
    }
  },
  seo: {
    siteName: 'Vue 3 Lottie'
  },
  header: {
    title: '',
    to: '/',
    logo: {
      alt: '',
      light: '',
      dark: ''
    },
    search: true,
    colorMode: true,
    links: [{
      'icon': 'i-simple-icons-npm',
      'to': 'https://www.npmjs.com/package/vue3-lottie',
      'target': '_blank',
      'aria-label': 'vue3-lottie on npm'
    }, {
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/megasanjay/vue3-lottie',
      'target': '_blank',
      'aria-label': 'GitHub'
    }]
  },
  footer: {
    credits: 'Made with ❤️ by Sanjay Soundarajan',
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-x',
      'to': 'https://x.com/megasanjay',
      'target': '_blank',
      'aria-label': 'Sanjay Soundarajan on X'
    }, {
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/megasanjay/vue3-lottie',
      'target': '_blank',
      'aria-label': 'vue3-lottie on GitHub'
    }]
  },
  toc: {
    title: 'On this page',
    bottom: {
      title: 'Links',
      edit: 'https://github.com/megasanjay/vue3-lottie/edit/main/docs/content',
      links: [{
        icon: 'i-lucide-star',
        label: 'Star on GitHub',
        to: 'https://github.com/megasanjay/vue3-lottie',
        target: '_blank'
      }, {
        icon: 'i-lucide-bug',
        label: 'Report an issue',
        to: 'https://github.com/megasanjay/vue3-lottie/issues/new',
        target: '_blank'
      }]
    }
  }
})

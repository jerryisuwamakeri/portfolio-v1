
export default {
  target: 'static',
  server: {
    port: 8000,
    host: '0.0.0.0',
  },
  head: {
    title: 'Makeri, Jerry Isuwa — Fullstack Engineer',
    htmlAttrs: { lang: 'en' },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { name: 'theme-color', content: '#ffffff' },
    ],
    link: [
      { rel: 'icon', type: 'image/jpeg', href: '/image.jpg' },
      { rel: 'apple-touch-icon', href: '/image.jpg' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap'
      }
    ],
    // Apply the saved or system theme before first paint, so there is no flash.
    script: [{
      hid: 'theme',
      innerHTML: "(function(){try{var t=localStorage.getItem('jerry-theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()"
    }],
    __dangerouslyDisableSanitizersByTagID: { theme: ['innerHTML'] }
  },
  loading: { color: '#4b96ff' },
  css: [
    '@/assets/css/tailwind.css',
  ],
  plugins: ['~/plugins/theme.client.js'],
  buildModules: [
    '@nuxtjs/tailwindcss'
  ],
  modules: [],
  build: {
    postcss: {
      preset: {
        stage: 1
      }
    },
    extractCSS: true,
    extend (config, ctx) {}
  },
  generate: {
    fallback: true
  }
}

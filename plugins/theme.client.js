// Keep the theme class in sync after hydration. The inline script in
// nuxt.config.js applies it before first paint.
export default () => {
  let saved = null
  try { saved = localStorage.getItem('jerry-theme') } catch (e) {}
  const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.classList.toggle('dark', dark)
}

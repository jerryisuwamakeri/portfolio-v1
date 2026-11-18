<template>
  <div class="site">
    <header class="wrap">
      <nav class="inner nav" aria-label="Main navigation">
        <nuxt-link :to="{ name: 'index' }" class="brand">Jerry Makeri</nuxt-link>

        <div class="menu">
          <nuxt-link v-for="r in routes" :key="r.name" :to="{ name: r.name }" :exact="r.name === 'index'" class="menu-link">{{ r.label }}</nuxt-link>
        </div>

        <div class="nav-right">
          <theme-toggle />
          <nuxt-link :to="{ name: 'about' }" class="avatar" aria-label="About Jerry">
            <img src="/headshot.jpg" alt="" width="50" height="50">
          </nuxt-link>
          <button class="circle burger" type="button" :aria-label="open ? 'Close menu' : 'Open menu'" :aria-expanded="open ? 'true' : 'false'" @click="open = !open">
            <svg v-if="!open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      </nav>

      <div v-if="open" class="sheet">
        <nuxt-link v-for="r in routes" :key="r.name" :to="{ name: r.name }" class="sheet-link">{{ r.label }}</nuxt-link>
      </div>
    </header>

    <main class="main">
      <nuxt />
    </main>

    <footer class="wrap">
      <div class="inner foot">
        <div>
          <nuxt-link :to="{ name: 'index' }" class="brand">Jerry Makeri</nuxt-link>
          <p class="foot-text">Fullstack engineer building complete software products for clients around the world.</p>
          <div class="foot-social">
            <a class="circle" :href="contact.github" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
            </a>
            <a class="circle" :href="contact.linkedin" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>
            </a>
            <a class="circle" :href="contact.x" target="_blank" rel="noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" /></svg>
            </a>
          </div>
        </div>
        <div class="foot-links">
          <nuxt-link v-for="r in routes" :key="r.name" :to="{ name: r.name }">{{ r.label }}</nuxt-link>
        </div>
      </div>
      <p class="inner foot-copy">&copy; {{ year }} Makeri, Jerry Isuwa</p>
    </footer>
  </div>
</template>

<script>
import ThemeToggle from '~/components/ThemeToggle.vue'
import { contact } from '~/data/profile'

export default {
  components: { ThemeToggle },
  data () {
    return {
      open: false,
      contact,
      year: new Date().getFullYear(),
      routes: [
        { name: 'index', label: 'Home' },
        { name: 'work', label: 'Work' },
        { name: 'about', label: 'About' },
        { name: 'contact', label: 'Contact' }
      ]
    }
  },
  watch: {
    $route () { this.open = false }
  }
}
</script>

<style scoped>
.site { min-height: 100vh; display: flex; flex-direction: column; }
.main { flex: 1; }

.nav { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding-block: 36px; }
.brand { font-weight: 600; font-size: 1.35rem; letter-spacing: -0.01em; }
.menu { display: flex; gap: 40px; font-weight: 500; color: var(--fg-2); }
.menu-link:hover, .menu-link.nuxt-link-active { color: var(--fg); }
.menu-link.nuxt-link-active { text-decoration: underline; text-underline-offset: 8px; text-decoration-thickness: 2px; }
.nav-right { display: flex; align-items: center; gap: 12px; }

.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  padding: 3px;
  background: var(--fg);
}
.avatar img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; object-position: 50% 20%; border: 3px solid var(--bg); background: #fff; }

.burger { display: none; }
.sheet { display: none; }

@media (max-width: 860px) {
  .menu, .avatar { display: none; }
  .burger { display: inline-grid; }
  .nav { padding-block: 24px; }
  .sheet { display: grid; gap: 4px; padding-bottom: 24px; }
  .sheet-link { font-size: 1.6rem; font-weight: 500; padding: 10px 0; border-bottom: 1px solid var(--line); }
}

.foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 40px; padding-top: 72px; margin-top: 112px; border-top: 1px solid var(--line); }
.foot-text { margin-top: 10px; color: var(--fg-2); font-size: 1rem; max-width: 36ch; }
.foot-social { display: flex; gap: 12px; margin-top: 24px; }
.foot-links { display: grid; gap: 12px; font-weight: 500; align-content: start; }
.foot-links a:hover { color: var(--blue); }
.foot-copy { padding-block: 40px 56px; color: var(--muted); font-size: 0.9rem; }
</style>

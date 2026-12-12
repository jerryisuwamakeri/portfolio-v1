<template>
  <div class="wrap">
    <div class="inner">
      <section class="top">
        <div>
          <h1>Hi, I'm Makeri, Jerry Isuwa.</h1>
          <div class="prose">
            <p>I'm a fullstack engineer with more than seven years of production work. I usually own a product end to end: the database, the API, the web and mobile clients, and the servers they run on.</p>
            <p>I write Go, PHP, JavaScript, TypeScript, Java, Dart and Elixir, and choose whatever suits the project. I've built fintech, agritech, healthcare, travel, e-commerce, ticketing and education platforms, most of them from scratch.</p>
            <p>I work remotely with small teams and directly with clients in {{ countries }}.</p>
          </div>
        </div>
        <img class="photo" src="/headshot.jpg" alt="Makeri, Jerry Isuwa" width="420" height="420">
      </section>

      <div class="shead">
        <h2>Experience<span>Remote contract and full-time roles since 2020.</span></h2>
        <a class="btn sm" :href="linkedin" target="_blank" rel="noreferrer">View LinkedIn</a>
      </div>
      <div class="xp">
        <div v-for="e in experience" :key="e.org + e.when" class="xp-row">
          <span class="when">{{ e.when }}</span>
          <span><b>{{ e.org }}</b><span class="note">{{ e.note }}</span></span>
          <span class="role">{{ e.role }}</span>
        </div>
      </div>

      <div class="shead">
        <h2>Stack<span>Proven tools, chosen to suit the problem.</span></h2>
      </div>
      <div class="stack">
        <div v-for="[k, v] in stack" :key="k"><h3>{{ k }}</h3><p>{{ v }}</p></div>
      </div>

      <div class="shead">
        <h2>Education</h2>
      </div>
      <div class="edu">
        <div v-for="[k, v] in education" :key="k"><b>{{ k }}</b><span>{{ v }}</span></div>
      </div>
    </div>
  </div>
</template>

<script>
import { contact, countries, experience, stack, education } from '~/data/profile'

export default {
  layout: 'app',
  data () {
    return { countries, experience, stack, education, linkedin: contact.linkedin }
  },
  head () {
    return {
      title: 'About — Makeri, Jerry Isuwa',
      meta: [
        { hid: 'description', name: 'description', content: 'Fullstack engineer with more than seven years of production work across web, mobile, backend and infrastructure.' },
        { hid: 'og:title', property: 'og:title', content: 'About — Makeri, Jerry Isuwa' }
      ]
    }
  }
}
</script>

<style scoped>
.top { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 64px; align-items: center; padding-top: 40px; }
@media (max-width: 900px) { .top { grid-template-columns: 1fr; gap: 40px; } }
.top h1 { font-size: clamp(2.2rem, 4.4vw, 3.4rem); line-height: 1.15; font-weight: 400; }
.prose { display: grid; gap: 18px; margin-top: 28px; font-size: 1.15rem; color: var(--fg-2); max-width: 40rem; }
.photo { width: min(420px, 100%); aspect-ratio: 1; object-fit: cover; object-position: 50% 30%; border-radius: 32px; justify-self: center; }

.xp-row { display: grid; grid-template-columns: 13rem minmax(0, 1fr) minmax(0, 17rem); gap: 4px 32px; padding: 22px 0; border-top: 1px solid var(--line); align-items: baseline; }
.xp-row:last-child { border-bottom: 1px solid var(--line); }
.when { color: var(--muted); font-size: 0.95rem; }
.xp-row b { font-size: 1.2rem; font-weight: 500; }
.note { display: block; color: var(--fg-2); font-size: 0.98rem; }
.role { color: var(--fg-2); font-size: 0.98rem; }
@media (max-width: 820px) { .xp-row { grid-template-columns: 1fr; gap: 2px; } }

.stack { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
@media (max-width: 980px) { .stack { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 620px) { .stack { grid-template-columns: 1fr; } }
.stack div { background: var(--panel); border-radius: 24px; padding: 30px; display: grid; gap: 10px; align-content: start; }
.stack h3 { font-size: 1.25rem; font-weight: 500; }
.stack p { color: var(--fg-2); font-size: 1rem; }

.edu { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 32px; }
@media (max-width: 620px) { .edu { grid-template-columns: 1fr; } }
.edu b { display: block; font-weight: 500; font-size: 1.1rem; }
.edu span { color: var(--fg-2); font-size: 0.98rem; }
</style>

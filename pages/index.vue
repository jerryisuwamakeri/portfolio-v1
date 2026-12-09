<template>
  <div>
    <!-- Hero -->
    <section class="wrap">
      <div class="inner hero">
        <div>
          <h1>Helping businesses ship complete software products, from the server to the screen.</h1>
          <p class="lede">I design APIs and databases, build web and mobile apps, and run the servers they live on, in whatever language the project needs.</p>
          <div class="hero-btns">
            <a class="btn dark" :href="`mailto:${contact.email}`">Start a project</a>
            <nuxt-link class="btn" :to="{ name: 'work' }">See my work</nuxt-link>
          </div>
          <nuxt-link class="arrow-link hero-more" :to="{ name: 'about' }">
            <span class="circle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
            Learn more about Jerry
          </nuxt-link>
        </div>
        <div class="portrait">
          <img src="/headshot.jpg" alt="Makeri, Jerry Isuwa" width="480" height="480">
          <span v-for="t in floating" :key="t.name" class="float" :class="t.pos"><i :style="{ background: t.color }" />{{ t.name }}</span>
        </div>
      </div>
    </section>

    <!-- Intro -->
    <section class="wrap">
      <div class="inner intro">
        <div class="facts">
          <div v-for="[n, label] in stats" :key="label"><b>{{ n }}</b><span>{{ label }}</span></div>
          <p class="facts-foot">Clients in {{ countries }}.</p>
        </div>
        <div>
          <h2>Hi, I'm Makeri, Jerry Isuwa. I'm a fullstack engineer who owns products from the first database table to the final release.</h2>
          <h2 class="soft">I've built fintech, agritech, healthcare, travel, e-commerce and education platforms, most of them from scratch.</h2>
        </div>
      </div>
    </section>

    <!-- Featured -->
    <section class="wrap">
      <div class="inner">
        <div class="shead">
          <h2>Featured work<span>Three systems I built recently.</span></h2>
          <nuxt-link class="btn sm" :to="{ name: 'work' }">See all work</nuxt-link>
        </div>
        <div class="cards">
          <case-card v-for="c in caseStudies" :key="c.slug" :item="c" />
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="wrap">
      <div class="inner cta">
        <div>
          <h2>Have a product that needs building? Let's talk.</h2>
          <p>Tell me what you are building, and I will reply within a day or two.</p>
        </div>
        <div class="cta-btns">
          <a class="btn dark" :href="`mailto:${contact.email}`">Email me</a>
          <nuxt-link class="btn" :to="{ name: 'contact' }">Other ways to reach me</nuxt-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import CaseCard from '~/components/CaseCard.vue'
import { caseStudies } from '~/data/projects'
import { contact, stats, countries } from '~/data/profile'

export default {
  components: { CaseCard },
  layout: 'app',
  data () {
    return {
      caseStudies,
      contact,
      stats,
      countries,
      floating: [
        { name: 'Go', pos: 'f1', color: 'var(--blue)' },
        { name: 'React', pos: 'f2', color: 'var(--green)' },
        { name: 'Laravel', pos: 'f3', color: 'var(--red)' },
        { name: 'Next.js', pos: 'f4', color: 'var(--purple)' },
        { name: 'React Native', pos: 'f5', color: 'var(--yellow)' },
        { name: 'AWS', pos: 'f6', color: 'var(--blue)' }
      ]
    }
  },
  head () {
    return {
      title: 'Makeri, Jerry Isuwa — Fullstack Engineer',
      meta: [
        { hid: 'description', name: 'description', content: 'Fullstack engineer who builds and ships complete software products: backends, web and mobile apps, and cloud infrastructure.' },
        { hid: 'og:title', property: 'og:title', content: 'Makeri, Jerry Isuwa — Fullstack Engineer' },
        { hid: 'og:image', property: 'og:image', content: '/headshot.jpg' }
      ]
    }
  }
}
</script>

<style scoped>
.hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: center; padding-block: 24px 40px; }
.hero h1 { font-size: clamp(2.2rem, 4.2vw, 3.5rem); line-height: 1.18; font-weight: 400; max-width: 17ch; }
.lede { margin-top: 24px; font-size: 1.15rem; color: var(--fg-2); max-width: 42ch; }
.hero-btns { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; margin-top: 40px; }
.hero-btns .btn { min-width: 240px; }
.hero-more { margin-top: 64px; }
@media (max-width: 980px) {
  .hero { grid-template-columns: 1fr; }
  .hero-more { margin-top: 40px; }
}

.portrait { position: relative; justify-self: center; width: min(540px, 100%); aspect-ratio: 1; }
.portrait img {
  position: absolute;
  inset: 9% 9%;
  width: 82%;
  height: 82%;
  object-fit: cover;
  object-position: 50% 30%;
  border-radius: 40px;
  box-shadow: 0 40px 80px -40px rgba(31, 32, 40, 0.45);
}
.float {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 999px;
  background: var(--card);
  box-shadow: 0 12px 30px -12px rgba(31, 32, 40, 0.3);
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
  animation: bob 6s ease-in-out infinite;
}
.float i { width: 12px; height: 12px; border-radius: 50%; }
.f1 { top: 8%; left: 2%; animation-delay: -1s; }
.f2 { top: 4%; right: 4%; animation-delay: -3s; }
.f3 { top: 42%; left: -2%; animation-delay: -2s; }
.f4 { top: 38%; right: -2%; animation-delay: -4s; }
.f5 { bottom: 12%; left: 6%; animation-delay: -5s; }
.f6 { bottom: 6%; right: 8%; animation-delay: -0.5s; }
@keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@media (max-width: 520px) {
  .float { font-size: 0.76rem; padding: 7px 12px; }
  .f3 { left: 0; }
  .f4 { right: 0; }
}

.intro { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 64px; align-items: start; padding-top: 96px; }
@media (max-width: 980px) { .intro { grid-template-columns: 1fr; gap: 40px; padding-top: 64px; } }
.intro h2 { font-size: clamp(1.7rem, 2.9vw, 2.3rem); line-height: 1.28; font-weight: 400; }
.intro h2.soft { color: var(--muted); margin-top: 24px; }
.facts { background: var(--fg); color: var(--bg); border-radius: 32px; padding: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 32px 24px; }
html.dark .facts { background: var(--panel); color: var(--fg); }
.facts b { display: block; font-size: 2.8rem; line-height: 1; font-weight: 600; }
.facts span { display: block; margin-top: 8px; font-size: 0.95rem; opacity: 0.7; }
.facts-foot { grid-column: 1 / -1; border-top: 1px solid rgba(127, 127, 127, 0.35); padding-top: 22px; font-size: 0.95rem; opacity: 0.85; }
@media (max-width: 420px) { .facts { padding: 28px; } .facts b { font-size: 2.3rem; } }
</style>

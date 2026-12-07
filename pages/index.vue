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
/* ── Intro ── */
.intro {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-start;
  width: 100%;
}
.intro-copy {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.intro-title {
  font-size: 1.875rem;
  font-weight: 700;
  max-width: 42rem;
  color: var(--fore-primary);
  line-height: 1.2;
}
.intro-sub {
  font-size: 1rem;
  font-weight: 400;
  max-width: 32rem;
  margin-bottom: 1rem;
  color: var(--fore-primary);
}
.avatar {
  width: 80px;
  margin-bottom: 1.5rem;
}
.avatar img {
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 50%;
  display: block;
}

/* ── About ── */
.about { margin-top: 6rem; }
.about .prose-block { margin-bottom: 2rem; }

/* ── Toolbox ── */
.toolbox { padding: 6rem 0; }
.tools {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

/* ── Works ── */
.work-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.work-li { padding: 1.25rem 0; }
.work-link {
  display: flex;
  flex-direction: column;
  padding: 1.25rem 0;
  margin: -1.25rem 0;
  border-bottom: 2px solid var(--border);
  transition: background-color 150ms ease;
}
.work-link:hover { background: var(--back-subtle); }
@media (min-width: 768px) {
  /* Bleed into the page gutter so the hover highlight reads full-width */
  .work-link { padding: 1.25rem 1.75rem; margin: -1.25rem -1.75rem; }
}
.work-main { max-width: 32rem; }
.work-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
  color: var(--fore-primary);
  transition: color 150ms ease;
}
.work-link:hover .work-title { color: var(--accent); }
.ext-mark {
  font-size: 0.85em;
  color: var(--fore-subtle);
  margin-left: 0.25rem;
}
.work-excerpt { margin-bottom: 0.75rem; }
.work-date {
  font-size: 0.875rem;
  white-space: nowrap;
}
.works-more { margin-top: 2rem; }
.projects { margin-top: 6rem; }

/* ── Contact ── */
.contact {
  height: 18rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 8rem 0;
  text-align: center;
}
.contact-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.875rem;
  font-weight: 700;
}
.contact-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--back-subtle);
  color: var(--accent);
}
.contact-icon svg { width: 28px; height: 28px; }
.contact-text { margin: 0.75rem 0; }
.contact .btn-gradient { margin-top: 2rem; }

@media (min-width: 640px) {
  .avatar { width: 186px; margin-bottom: 0; }
  .tools { grid-template-columns: repeat(4, 1fr); }
}
@media (min-width: 768px) {
  .intro { flex-direction: row; }
  .intro-title { font-size: 3rem; }
}
@media (min-width: 1024px) {
  .work-link {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .work-excerpt { margin-bottom: 0; padding-right: 1.5rem; }
}
</style>

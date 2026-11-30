<template>
  <div class="wrap">
    <article class="inner">
      <nuxt-link class="back" :to="{ name: 'work' }">← All work</nuxt-link>

      <header class="head">
        <div class="tags">
          <span v-for="t in item.tags" :key="t" class="tag">{{ t }}</span>
          <span v-if="item.status" class="tag ok">{{ item.status }}</span>
        </div>
        <h1>{{ item.title }}</h1>
        <p class="lede">{{ item.lede }}</p>
      </header>

      <div class="panel" :class="`tint-${item.tint}`">
        <case-art :kind="item.art" />
      </div>

      <div class="body">
        <dl class="facts">
          <div v-for="[k, v] in item.facts" :key="k"><dt>{{ k }}</dt><dd>{{ v }}</dd></div>
          <div><dt>Stack</dt><dd>{{ item.stack.join(', ') }}</dd></div>
        </dl>
        <div>
          <h2>What I built</h2>
          <ul class="points">
            <li v-for="[b, rest] in item.points" :key="b"><span><b>{{ b }}</b> {{ rest }}</span></li>
          </ul>
        </div>
      </div>

      <nav class="next">
        <span>Next case study</span>
        <nuxt-link :to="`/work/${next.slug}`">{{ next.title }} →</nuxt-link>
      </nav>
    </article>
  </div>
</template>

<script>
import CaseArt from '~/components/CaseArt.vue'
import { caseStudies } from '~/data/projects'

export default {
  components: { CaseArt },
  layout: 'app',
  validate ({ params }) {
    return caseStudies.some(c => c.slug === params.slug)
  },
  asyncData ({ params }) {
    const i = caseStudies.findIndex(c => c.slug === params.slug)
    return { item: caseStudies[i], next: caseStudies[(i + 1) % caseStudies.length] }
  },
  head () {
    return {
      title: `${this.item.title} — Makeri, Jerry Isuwa`,
      meta: [
        { hid: 'description', name: 'description', content: this.item.lede },
        { hid: 'og:title', property: 'og:title', content: this.item.title }
      ]
    }
  }
}
</script>

<style scoped>
.back { display: inline-block; margin-top: 16px; color: var(--fg-2); font-weight: 500; }
.back:hover { color: var(--fg); }
.head { display: grid; gap: 20px; padding-block: 36px 48px; max-width: 48rem; }
.head > * { min-width: 0; }
.head h1 { font-size: clamp(1.8rem, 4.4vw, 3.4rem); line-height: 1.15; font-weight: 400; overflow-wrap: break-word; }
.lede { font-size: 1.2rem; color: var(--fg-2); }

.panel { border-radius: 32px; padding: 56px; display: grid; place-items: center; overflow: hidden; }
@media (max-width: 620px) { .panel { padding: 24px; border-radius: 24px; } }

.body { display: grid; grid-template-columns: minmax(0, 18rem) minmax(0, 1fr); gap: 64px; padding-top: 64px; }
@media (max-width: 860px) { .body { grid-template-columns: 1fr; gap: 40px; padding-top: 44px; } }
.facts { margin: 0; display: grid; gap: 22px; align-content: start; }
.facts dt { font-size: 0.88rem; color: var(--muted); }
.facts dd { margin: 2px 0 0; font-weight: 500; }
.body h2 { font-size: 1.6rem; font-weight: 500; margin-bottom: 24px; }
.points { list-style: none; padding: 0; margin: 0; display: grid; gap: 18px; }
.points li { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 12px; font-size: 1.05rem; color: var(--fg-2); }
.points li::before {
  content: '';
  width: 24px;
  height: 24px;
  border-radius: 50%;
  margin-top: 2px;
  background: var(--blue-soft) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%234B96FF' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12l5 5L20 7'/%3E%3C/svg%3E") center / 12px no-repeat;
}
.points b { color: var(--fg); font-weight: 600; }

.next { display: grid; gap: 6px; margin-top: 96px; padding-top: 40px; border-top: 1px solid var(--line); }
.next span { color: var(--muted); font-size: 0.95rem; }
.next a { font-size: clamp(1.5rem, 3vw, 2.1rem); font-weight: 400; }
.next a:hover { color: var(--blue); }
</style>

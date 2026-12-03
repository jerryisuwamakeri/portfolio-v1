<template>
  <div class="wrap">
    <div class="inner">
      <div class="page-head">
        <h1>Work</h1>
        <p>Products I have built for clients, and code I have published.</p>
      </div>

      <h2 class="label">Case studies</h2>
      <div class="cards">
        <case-card v-for="c in caseStudies" :key="c.slug" :item="c" />
      </div>

      <div class="shead">
        <h2>Live in production<span>Client products you can visit today.</span></h2>
      </div>
      <div class="cards">
        <site-card v-for="p in liveProjects" :key="p.title" :item="p" />
      </div>

      <div class="shead">
        <h2>Open source<span>Code you can read before we work together.</span></h2>
        <a class="btn sm" :href="github" target="_blank" rel="noreferrer">View GitHub</a>
      </div>
      <div class="repos">
        <a v-for="r in openSource" :key="r.title" class="repo" :href="r.url" target="_blank" rel="noreferrer">
          <span class="repo-lang">{{ r.lang }}</span>
          <h3>{{ r.title }}</h3>
          <p>{{ r.text }}</p>
          <span class="repo-link">View repository →</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import CaseCard from '~/components/CaseCard.vue'
import SiteCard from '~/components/SiteCard.vue'
import { caseStudies, liveProjects, openSource } from '~/data/projects'
import { contact } from '~/data/profile'

export default {
  components: { CaseCard, SiteCard },
  layout: 'app',
  data () {
    return { caseStudies, liveProjects, openSource, github: contact.github }
  },
  head () {
    return {
      title: 'Work — Makeri, Jerry Isuwa',
      meta: [
        { hid: 'description', name: 'description', content: 'Case studies, live client products and open-source projects by Makeri, Jerry Isuwa.' },
        { hid: 'og:title', property: 'og:title', content: 'Work — Makeri, Jerry Isuwa' }
      ]
    }
  }
}
</script>

<style scoped>
.label { font-size: 1rem; font-weight: 500; color: var(--muted); margin-bottom: 28px; }
</style>

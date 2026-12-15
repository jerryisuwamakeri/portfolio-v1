<template>
  <div class="wrap">
    <div class="inner">
      <div class="page-head">
        <h1>Let's build something.</h1>
        <p>I take on freelance projects, contract work and full-time roles. Email is the quickest way to reach me, and I reply within a day or two.</p>
      </div>

      <div class="mail">
        <a :href="`mailto:${contact.email}`" class="addr">{{ contact.email }}</a>
        <div class="mail-btns">
          <a class="btn dark" :href="`mailto:${contact.email}`">Email me</a>
          <button class="btn" type="button" @click="copy">{{ copied ? 'Copied' : 'Copy address' }}</button>
        </div>
      </div>

      <div class="links">
        <a v-for="l in links" :key="l.name" :href="l.href" target="_blank" rel="noreferrer" class="link">
          <span>{{ l.name }}</span>
          <b>{{ l.handle }} →</b>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import { contact } from '~/data/profile'

export default {
  layout: 'app',
  data () {
    return {
      contact,
      copied: false,
      links: [
        { name: 'GitHub', handle: 'jerryisuwamakeri', href: contact.github },
        { name: 'LinkedIn', handle: 'jerryisuwamakeri', href: contact.linkedin },
        { name: 'X', handle: '@makerijerry', href: contact.x }
      ]
    }
  },
  methods: {
    copy () {
      navigator.clipboard.writeText(this.contact.email).then(() => {
        this.copied = true
        setTimeout(() => { this.copied = false }, 1600)
      }).catch(() => {})
    }
  },
  head () {
    return {
      title: 'Contact — Makeri, Jerry Isuwa',
      meta: [
        { hid: 'description', name: 'description', content: 'Get in touch with Makeri, Jerry Isuwa for freelance, contract or full-time work.' },
        { hid: 'og:title', property: 'og:title', content: 'Contact — Makeri, Jerry Isuwa' }
      ]
    }
  }
}
</script>

<style scoped>
.mail { background: var(--panel); border-radius: 32px; padding: 48px; display: flex; justify-content: space-between; align-items: center; gap: 32px; flex-wrap: wrap; }
@media (max-width: 620px) { .mail { padding: 32px 24px; border-radius: 24px; } }
.addr { font-size: clamp(1.3rem, 3.4vw, 2.2rem); font-weight: 500; overflow-wrap: anywhere; }
.addr:hover { color: var(--blue); }
.mail-btns { display: flex; flex-wrap: wrap; gap: 12px; }

.links { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 24px; }
@media (max-width: 820px) { .links { grid-template-columns: 1fr; } }
.link { border: 2px solid var(--line); border-radius: 24px; padding: 28px; display: grid; gap: 6px; transition: border-color 0.15s; }
.link:hover { border-color: var(--fg); }
.link span { color: var(--muted); font-size: 0.95rem; }
.link b { font-weight: 500; font-size: 1.15rem; overflow-wrap: anywhere; }
</style>

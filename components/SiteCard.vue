<template>
  <a :href="item.url" target="_blank" rel="noreferrer" class="card">
    <span class="card-meta">{{ item.sector }} · {{ item.date }}</span>
    <h3>{{ item.title }}</h3>
    <p>{{ item.text }}</p>
    <span class="card-link">{{ host }} ↗</span>
  </a>
</template>

<script>
import { hostOf } from '~/data/projects'

export default {
  props: {
    item: { type: Object, required: true }
  },
  computed: {
    host () { return hostOf(this.item.url) }
  }
}
</script>

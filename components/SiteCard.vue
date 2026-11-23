<template>
  <a :href="item.url" target="_blank" rel="noreferrer" class="card">
    <div class="card-img" :class="`tint-${item.tint}`">
      <div class="site">
        <div class="site-bar"><i /><i /><i /></div>
        <div class="site-body">
          <small>{{ host }}</small>
          <b>{{ item.title }}</b>
          <div class="site-lines"><i /><i /><i /></div>
        </div>
      </div>
    </div>
    <span class="card-meta">{{ item.sector }} · {{ item.date }}</span>
    <h3>{{ item.title }}</h3>
    <p>{{ item.text }}</p>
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

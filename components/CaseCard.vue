<template>
  <nuxt-link :to="`/work/${item.slug}`" class="card">
    <div class="card-img case-img" :class="`tint-${item.tint}`">
      <case-art :kind="item.art" compact />
    </div>
    <span class="card-meta">{{ item.tags[0] }}</span>
    <h3>{{ item.title }}</h3>
    <p>{{ item.short }}</p>
  </nuxt-link>
</template>

<script>
import CaseArt from '~/components/CaseArt.vue'

export default {
  components: { CaseArt },
  props: {
    item: { type: Object, required: true }
  }
}
</script>

<style scoped>
.case-img { padding: 24px; }
</style>

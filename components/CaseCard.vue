<template>
  <nuxt-link :to="`/work/${item.slug}`" class="card">
    <span class="card-meta">{{ item.tags[0] }}</span>
    <h3>{{ item.title }}</h3>
    <p>{{ item.short }}</p>
    <span class="card-link">Read the case study →</span>
  </nuxt-link>
</template>

<script>
export default {
  props: {
    item: { type: Object, required: true }
  }
}
</script>

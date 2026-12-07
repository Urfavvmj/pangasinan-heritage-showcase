<script setup lang="ts">
// Home page: a hero introduction and the searchable HeritageGrid organism.
const { sites, categories } = useSites()
useHead({ title: 'Explore' })
</script>

<template>
  <div>
    <section class="hero">
      <div class="container hero__inner">
        <BaseText variant="eyebrow">Province of Pangasinan</BaseText>
        <BaseText variant="display">Discover the heritage of Pangasinan</BaseText>
        <BaseText variant="lead">
          Islands, lighthouses, hot springs and pilgrim churches, all in one light, fast guide built for mobile data.
        </BaseText>
        <div class="hero__actions">
          <BaseButton href="#sites" size="lg" class="hero__cta">Start exploring</BaseButton>
          <BaseButton to="/about" variant="secondary" size="lg">About the project</BaseButton>
        </div>
      </div>
    </section>

    <div id="sites" class="container page-section">
      <HeritageGrid :sites="sites" :categories="categories" heading="Heritage sites" />
    </div>
  </div>
</template>

<style scoped>
.hero { background: var(--color-surface); padding-block: var(--space-7); }
.hero__inner { display: grid; gap: var(--space-4); }
.hero__actions { display: flex; flex-wrap: wrap; gap: var(--space-3); }
.page-section { padding-top: var(--space-7); scroll-margin-top: 5rem; }
</style>

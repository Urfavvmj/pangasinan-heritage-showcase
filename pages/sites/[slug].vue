<script setup lang="ts">
// Detail page for one heritage site. Pre-rendered for every slug at build time.
const route = useRoute()
const { bySlug, sites } = useSites()

const site = bySlug(String(route.params.slug))
if (!site) {
  throw createError({ statusCode: 404, statusMessage: 'Heritage site not found', fatal: true })
}

// Suggest other sites in the same category (falls back to any other site)
const related = computed(() => {
  const same = sites.filter(s => s.slug !== site.slug && s.category === site.category)
  return (same.length ? same : sites.filter(s => s.slug !== site.slug)).slice(0, 2)
})

useHead({ title: site.name, meta: [{ name: 'description', content: site.summary }] })
</script>

<template>
  <article v-if="site" class="container detail">
    <BaseButton to="/" variant="ghost" size="sm" class="detail__back">
      <BaseIcon name="arrowLeft" :size="18" /> All sites
    </BaseButton>

    <header class="detail__header">
      <BaseText variant="eyebrow">{{ site.category }} · {{ site.town }}</BaseText>
      <BaseText variant="display">{{ site.name }}</BaseText>
      <BaseText variant="lead" muted>{{ site.summary }}</BaseText>
    </header>

    <div class="detail__layout">
      <BaseImage :src="site.image" :alt="site.imageAlt" priority rounded ratio="16 / 10" :width="960" :height="600" />

      <div class="detail__content">
        <BaseText v-for="(p, i) in site.description" :key="i">{{ p }}</BaseText>

        <aside class="detail__tips" aria-labelledby="tips-heading">
          <BaseText id="tips-heading" as="h2" variant="h3">Visitor tips</BaseText>
          <ul>
            <li v-for="tip in site.tips" :key="tip">{{ tip }}</li>
          </ul>
        </aside>
      </div>
    </div>

    <section class="detail__related" aria-labelledby="related-heading">
      <BaseText id="related-heading" as="h2" variant="h2">You might also like</BaseText>
      <ul class="detail__related-list">
        <li v-for="r in related" :key="r.slug"><HeritageCard :site="r" /></li>
      </ul>
    </section>
  </article>
</template>

<style scoped>
.detail { display: grid; gap: var(--space-5); padding-top: var(--space-5); }
.detail__back { justify-self: start; }
.detail__header { display: grid; gap: var(--space-3); }
.detail__layout { display: grid; gap: var(--space-5); }
.detail__content { display: grid; gap: var(--space-4); align-content: start; }
.detail__tips { background: var(--color-surface); border-radius: var(--radius-md); padding: var(--space-4) var(--space-5); }
.detail__tips ul { margin: var(--space-2) 0 0; padding-left: var(--space-5); }
.detail__related { display: grid; gap: var(--space-4); margin-top: var(--space-5); }
/* Related cards sit in full-width rows, so the card's container query
   switches them to the horizontal layout on tablets and up. */
.detail__related-list { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--space-4); }

@media (min-width: 64rem) {
  .detail__layout { grid-template-columns: 3fr 2fr; align-items: start; }
}
</style>

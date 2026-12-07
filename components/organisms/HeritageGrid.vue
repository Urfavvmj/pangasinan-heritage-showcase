<script setup lang="ts">
/**
 * ORGANISM: HeritageGrid
 * Molecules used: SearchForm, HeritageCard.  Atoms used: BaseText, BaseButton.
 * A searchable, filterable grid of heritage sites. It receives the
 * list of sites as a prop (it does not fetch data), filters it in the
 * browser and renders one HeritageCard per result.
 *
 * Responsive logic: an INTRINSIC grid, with no media queries:
 *   grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr))
 * The browser fits as many 17rem-wide columns as the space allows:
 * 1 column on phones, 2 on tablets, 3 or more on desktops. min(100%, …)
 * stops overflow on very small screens (320px).
 */
import type { HeritageSite } from '~/types/site'

const props = withDefaults(defineProps<{
  sites: HeritageSite[]
  categories?: string[]
  heading?: string
  searchable?: boolean
}>(), {
  categories: () => [],
  heading: 'Heritage sites',
  searchable: true
})

const query = ref('')
const category = ref('')

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return props.sites.filter((site) => {
    const matchesText = !q || [site.name, site.town, site.summary].some(f => f.toLowerCase().includes(q))
    const matchesCategory = !category.value || site.category === category.value
    return matchesText && matchesCategory
  })
})

function reset() { query.value = ''; category.value = '' }

const headingId = useId()
</script>

<template>
  <section class="grid-section" :aria-labelledby="headingId">
    <BaseText :id="headingId" as="h2" variant="h1">{{ heading }}</BaseText>

    <SearchForm
      v-if="searchable"
      v-model:query="query"
      v-model:category="category"
      :categories="categories"
      class="grid-section__search"
    />

    <!-- Polite live region: screen readers announce the new count after filtering -->
    <p class="grid-section__count" role="status" aria-live="polite">
      Showing {{ results.length }} of {{ sites.length }} sites
    </p>

    <ul v-if="results.length" class="grid">
      <li v-for="(site, i) in results" :key="site.slug" class="grid__item">
        <HeritageCard :site="site" :priority="i === 0" />
      </li>
    </ul>

    <div v-else class="grid-section__empty">
      <BaseText variant="h3" as="p">No sites match your search.</BaseText>
      <BaseText muted>Try a town name like “Bolinao”, or clear the filters.</BaseText>
      <BaseButton variant="secondary" @click="reset">Clear filters</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.grid-section { display: grid; gap: var(--space-4); }
.grid-section__count { margin: 0; font-size: var(--text-sm); color: var(--color-text-muted); }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
  gap: var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}
.grid__item { min-width: 0; }

.grid-section__empty {
  display: grid;
  justify-items: start;
  gap: var(--space-3);
  padding: var(--space-6);
  background: var(--color-surface);
  border-radius: var(--radius-md);
}
</style>

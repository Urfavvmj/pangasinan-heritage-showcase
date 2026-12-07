<script setup lang="ts">
/**
 * MOLECULE: HeritageCard
 * Atoms used: BaseImage, BaseText, BaseIcon.
 * Shows a preview of one tourist site and links to its detail page.
 *
 * Responsive logic uses a CONTAINER QUERY, not a screen breakpoint:
 * the card reads the width of the space it is placed in. In a narrow
 * grid column it stacks (image on top); in a wide slot (featured
 * section, tablet list) it switches to image-left, text-right.
 */
import type { HeritageSite } from '~/types/site'

const props = withDefaults(defineProps<{
  site: HeritageSite
  headingLevel?: 'h2' | 'h3'  // keeps the page heading outline correct
  priority?: boolean          // pass true for the first card on screen
}>(), { headingLevel: 'h3', priority: false })
</script>

<template>
  <div class="card-container">
    <article class="card">
      <BaseImage
        class="card__image"
        :src="site.image"
        :alt="site.imageAlt"
        :priority="priority"
        ratio="16 / 10"
      />
      <div class="card__body">
        <BaseText variant="eyebrow">{{ site.category }}</BaseText>
        <BaseText :as="headingLevel" variant="h3">
          <!-- The whole card is clickable through this one link (see .card__link::after),
               so screen readers hear a single, descriptive link per card. -->
          <NuxtLink :to="`/sites/${site.slug}`" class="card__link">{{ site.name }}</NuxtLink>
        </BaseText>
        <BaseText variant="small" muted class="card__town">
          <BaseIcon name="pin" :size="16" />
          {{ site.town }}, Pangasinan
        </BaseText>
        <BaseText variant="small" class="card__summary">{{ site.summary }}</BaseText>
      </div>
    </article>
  </div>
</template>

<style scoped>
/* The wrapper is the container the card measures itself against */
.card-container { container-type: inline-size; height: 100%; }

.card {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  height: 100%;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  transition: box-shadow var(--duration), transform var(--duration);
}
.card:hover, .card:focus-within { box-shadow: var(--shadow-card-hover); transform: translateY(-2px); }

.card__body { display: grid; align-content: start; gap: var(--space-2); padding: var(--space-4); }
.card__town { display: flex; align-items: center; gap: var(--space-1); }

.card__link { color: var(--color-text); text-decoration: none; }
.card__link:hover { color: var(--color-primary); text-decoration: underline; }
/* Stretch the link over the whole card for a large touch target */
.card__link::after { content: ''; position: absolute; inset: 0; }
.card__link:focus-visible { outline: none; box-shadow: none; }
.card:focus-within { outline: 3px solid var(--color-focus); outline-offset: 2px; box-shadow: 0 0 0 7px var(--color-focus-halo); }

/* Wide container (≥ 34rem): horizontal layout */
@container (min-width: 34rem) {
  .card { grid-template-columns: 40% 1fr; grid-template-rows: 1fr; }
  .card__image { height: 100%; aspect-ratio: auto !important; }
  .card__body { padding: var(--space-5); align-content: center; }
}
</style>

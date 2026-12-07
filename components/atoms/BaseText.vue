<script setup lang="ts">
/**
 * ATOM: BaseText (Typography)
 * Separates the *look* of text (variant) from its *meaning* (as).
 * Example: a card title can look like an h3 but be marked up as <h2>
 * so the page keeps a correct heading outline for screen readers.
 */
type Variant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'lead' | 'small' | 'eyebrow'

const props = withDefaults(defineProps<{
  variant?: Variant
  as?: string        // the HTML element to render, e.g. 'h1', 'p', 'span'
  muted?: boolean    // secondary text colour
}>(), {
  variant: 'body',
  muted: false
})

// Sensible default element for each variant
const defaultTag: Record<Variant, string> = {
  display: 'h1', h1: 'h1', h2: 'h2', h3: 'h3',
  body: 'p', lead: 'p', small: 'p', eyebrow: 'p'
}
const tag = computed(() => props.as ?? defaultTag[props.variant])
</script>

<template>
  <component :is="tag" class="text" :class="[`text--${variant}`, { 'text--muted': muted }]">
    <slot />
  </component>
</template>

<style scoped>
.text { margin: 0; }

.text--display { font-family: var(--font-serif); font-size: var(--text-3xl); line-height: var(--leading-tight); font-weight: 700; }
.text--h1 { font-family: var(--font-serif); font-size: var(--text-2xl); line-height: var(--leading-tight); font-weight: 700; }
.text--h2 { font-size: var(--text-xl); line-height: var(--leading-tight); font-weight: 700; }
.text--h3 { font-size: var(--text-lg); line-height: var(--leading-tight); font-weight: 700; }
.text--body { font-size: var(--text-base); }
.text--lead { font-size: var(--text-lg); }
.text--small { font-size: var(--text-sm); }
.text--eyebrow {
  font-size: var(--text-sm);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}
.text--muted { color: var(--color-text-muted); }

/* Keep reading lines comfortable on wide screens */
.text--body, .text--lead { max-width: 65ch; }
</style>

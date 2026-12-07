<script setup lang="ts">
/**
 * ATOM (documentation helper): ColorSwatch
 * Shows one colour token from tokens.css with its name and value,
 * so designers and developers can see the palette on the
 * /design-system page. The token itself is the atom; this component
 * makes it visible.
 */
const props = defineProps<{
  token: string      // CSS custom property name, e.g. '--color-sea-700'
  hex: string        // displayed value
  usage?: string     // where the token is used
  dark?: boolean     // use white label text on dark swatches
}>()
</script>

<template>
  <figure class="swatch">
    <div class="swatch__chip" :style="{ background: `var(${props.token})` }" :class="{ 'swatch__chip--dark': dark }">
      <span>Aa</span>
    </div>
    <figcaption class="swatch__caption">
      <code>{{ token }}</code>
      <span class="swatch__hex">{{ hex }}</span>
      <span v-if="usage" class="swatch__usage">{{ usage }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.swatch { margin: 0; border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: var(--color-bg); }
.swatch__chip { height: 4.5rem; display: flex; align-items: flex-end; padding: var(--space-2) var(--space-3); color: var(--color-ink-900); font-weight: 700; font-size: var(--text-lg); }
.swatch__chip--dark { color: var(--color-white); }
.swatch__caption { display: grid; gap: 2px; padding: var(--space-2) var(--space-3); font-size: var(--text-sm); }
.swatch__hex { color: var(--color-text-muted); font-family: ui-monospace, monospace; }
.swatch__usage { color: var(--color-text-muted); }
code { font-size: 0.8rem; word-break: break-all; }
</style>

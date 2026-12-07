<script setup lang="ts">
/**
 * ATOM: BaseImage
 * A performance-safe <img>:
 *  - `alt` is required (use alt="" only for purely decorative images),
 *  - width/height + aspect-ratio reserve space, so the layout never jumps (CLS),
 *  - lazy-loads by default; set `priority` for the first visible image (LCP),
 *  - optional srcset/sizes so phones download smaller files than desktops,
 *  - paths from public/ get the site's base path (works on GitHub Pages).
 */
const props = withDefaults(defineProps<{
  src: string
  alt: string
  width?: number
  height?: number
  srcset?: string
  sizes?: string
  ratio?: string       // CSS aspect-ratio, e.g. '16 / 9'
  priority?: boolean   // above-the-fold image: load eagerly, high priority
  rounded?: boolean
}>(), {
  width: 640,
  height: 400,
  ratio: '16 / 10',
  priority: false,
  rounded: false
})

const asset = useAssetUrl()
const resolvedSrc = computed(() => asset(props.src))
</script>

<template>
  <img
    class="image"
    :class="{ 'image--rounded': rounded }"
    :src="resolvedSrc"
    :alt="alt"
    :width="width"
    :height="height"
    :srcset="srcset"
    :sizes="sizes"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : 'auto'"
    decoding="async"
    :style="{ aspectRatio: ratio }"
  >
</template>

<style scoped>
.image {
  width: 100%;
  height: auto;
  object-fit: cover;
  background: var(--color-surface-alt); /* placeholder colour while loading */
}
.image--rounded { border-radius: var(--radius-md); }
</style>

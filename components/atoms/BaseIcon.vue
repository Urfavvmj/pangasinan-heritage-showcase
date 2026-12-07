<script setup lang="ts">
/**
 * ATOM: BaseIcon
 * Inline SVG icons, so there is no icon font or sprite to download.
 * Decorative by default (aria-hidden). Pass `label` when the icon is
 * the only thing that explains a control, and it becomes role="img".
 */
import { icons, type IconName } from '~/utils/icons'

const props = withDefaults(defineProps<{
  name: IconName
  size?: number | string   // px number or any CSS length
  label?: string           // accessible name; omit for decorative icons
}>(), { size: 24 })

const cssSize = computed(() => typeof props.size === 'number' ? `${props.size}px` : props.size)
</script>

<template>
  <svg
    class="icon"
    viewBox="0 0 24 24"
    :width="cssSize"
    :height="cssSize"
    fill="currentColor"
    focusable="false"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  >
    <path :d="icons[name]" />
  </svg>
</template>

<style scoped>
.icon { flex-shrink: 0; display: inline-block; vertical-align: middle; }
</style>

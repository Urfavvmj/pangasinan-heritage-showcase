<script setup lang="ts">
/**
 * MOLECULE: NavItem
 * Atoms used: BaseIcon (optional), typography tokens.
 * One link in the site navigation. NuxtLink adds aria-current="page"
 * on the active route, and the styles use that attribute, so the
 * visual "you are here" state and the screen-reader state can never
 * disagree.
 *
 * Responsive logic: the `layout` prop.
 *  - 'stacked'    (mobile drawer): full-width row, 48px tall, left bar marks the active page.
 *  - 'inline'     (desktop bar): compact, underline marks the active page.
 *  - 'responsive' (default): stacked below 48rem, inline from 48rem up.
 *    Pure CSS, so the server-rendered HTML is already correct on every
 *    device and nothing jumps after JavaScript loads.
 */
import type { IconName } from '~/utils/icons'

withDefaults(defineProps<{
  to: string
  label: string
  icon?: IconName
  layout?: 'inline' | 'stacked' | 'responsive'
}>(), { layout: 'responsive' })
</script>

<template>
  <li class="nav-item" :class="`nav-item--${layout}`">
    <NuxtLink :to="to" class="nav-item__link">
      <BaseIcon v-if="icon" :name="icon" :size="20" />
      <span>{{ label }}</span>
    </NuxtLink>
  </li>
</template>

<style scoped>
.nav-item { list-style: none; }

.nav-item__link {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--tap-target);
  color: var(--color-text);
  font-weight: 600;
  text-decoration: none;
  transition: color var(--duration), background-color var(--duration), border-color var(--duration);
}
.nav-item__link:hover { color: var(--color-primary); }

/* Stacked (mobile drawer), also the mobile default for 'responsive' */
.nav-item--stacked .nav-item__link,
.nav-item--responsive .nav-item__link { min-height: 48px; padding: var(--space-3) var(--space-4); border-left: 4px solid transparent; }
.nav-item--stacked .nav-item__link:hover,
.nav-item--responsive .nav-item__link:hover { background: var(--color-surface-alt); }
.nav-item--stacked .nav-item__link[aria-current='page'],
.nav-item--responsive .nav-item__link[aria-current='page'] { color: var(--color-primary); border-left-color: var(--color-primary); background: var(--color-surface-alt); }

/* Inline (desktop bar) */
.nav-item--inline .nav-item__link { min-height: var(--tap-target); padding: var(--space-2) var(--space-3); border-left: 0; border-bottom: 3px solid transparent; background: none; }
.nav-item--inline .nav-item__link[aria-current='page'] { color: var(--color-primary); border-bottom-color: var(--color-primary); background: none; }

@media (min-width: 48rem) {
  .nav-item--responsive .nav-item__link { min-height: var(--tap-target); padding: var(--space-2) var(--space-3); border-left: 0; border-bottom: 3px solid transparent; }
  .nav-item--responsive .nav-item__link:hover { background: none; }
  .nav-item--responsive .nav-item__link[aria-current='page'] { border-bottom-color: var(--color-primary); background: none; }
}
</style>

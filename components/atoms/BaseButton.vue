<script setup lang="ts">
/**
 * ATOM: BaseButton
 * One component for every clickable action. It renders:
 *  - <NuxtLink> when `to` is given (internal navigation),
 *  - <a> when `href` is given (external link or #anchor),
 *  - <button> otherwise.
 * Every size keeps a minimum 44px tap target (WCAG 2.5.5).
 */
type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(defineProps<{
  variant?: Variant
  size?: Size
  to?: string
  href?: string
  type?: 'button' | 'submit' | 'reset'
  block?: boolean      // stretch to full width (useful on mobile)
  iconOnly?: boolean   // square button for an icon; requires an aria-label
  disabled?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  block: false,
  iconOnly: false,
  disabled: false
})

const tag = computed(() => {
  if (props.to) return resolveComponent('NuxtLink')
  if (props.href) return 'a'
  return 'button'
})

// Only pass the attributes that make sense for the rendered element
const bindings = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) {
    // External links open in a new tab; in-page anchors (#id) do not
    const external = /^https?:\/\//.test(props.href)
    return external ? { href: props.href, rel: 'noopener', target: '_blank' } : { href: props.href }
  }
  return { type: props.type, disabled: props.disabled }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="bindings"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--block': block, 'btn--icon': iconOnly }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--tap-target);
  padding: var(--space-2) var(--space-5);
  border: 2px solid transparent;
  border-radius: var(--radius-pill);
  font: inherit;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--duration), color var(--duration), border-color var(--duration);
}

.btn--sm { padding: var(--space-1) var(--space-4); font-size: var(--text-sm); }
.btn--lg { padding: var(--space-3) var(--space-6); font-size: var(--text-lg); }
.btn--block { display: flex; width: 100%; }
.btn--icon { padding: 0; width: var(--tap-target); }

.btn--primary { background: var(--color-primary); color: var(--color-on-primary); }
.btn--primary:hover { background: var(--color-primary-hover); }

.btn--secondary { background: var(--color-bg); color: var(--color-primary); border-color: var(--color-primary); }
.btn--secondary:hover { background: var(--color-surface-alt); }

.btn--ghost { background: transparent; color: var(--color-primary); }
.btn--ghost:hover { background: var(--color-surface-alt); }

.btn:disabled { opacity: 0.55; cursor: not-allowed; }
</style>

<script setup lang="ts">
/**
 * ORGANISM: HeaderNav
 * Molecules used: NavItem.  Atoms used: BaseButton, BaseIcon, BaseText.
 * The site-wide header: brand, primary navigation and a mobile menu.
 *
 * Responsive logic (mobile-first, one breakpoint at 48rem / 768px):
 *  - Mobile: brand + "Menu" button. The button toggles a drawer of
 *    stacked NavItems. aria-expanded / aria-controls tell screen
 *    readers whether it is open; Escape closes it and returns focus.
 *  - ≥ 48rem: the button is hidden and the same list shows inline.
 * One list of links is used for both layouts, so there is no duplicate
 * markup for assistive technology to read twice.
 */
const props = withDefaults(defineProps<{
  links?: { to: string, label: string }[]
  brand?: string
}>(), {
  links: () => [
    { to: '/', label: 'Explore' },
    { to: '/about', label: 'About' },
    { to: '/design-system', label: 'Design System' }
  ],
  brand: 'Pangasinan Heritage'
})

const open = ref(false)
const toggleRef = ref<{ $el: HTMLElement } | null>(null)
const menuId = useId()

const route = useRoute()
// Close the drawer after navigating
watch(() => route.fullPath, () => { open.value = false })

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    toggleRef.value?.$el?.focus()
  }
}

</script>

<template>
  <header class="header" @keydown="onKeydown">
    <div class="container header__bar">
      <NuxtLink to="/" class="header__brand">
        <BaseIcon name="wave" :size="28" />
        <span>{{ brand }}</span>
      </NuxtLink>

      <BaseButton
        ref="toggleRef"
        variant="ghost"
        class="header__toggle"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="menuId"
        @click="open = !open"
      >
        <BaseIcon :name="open ? 'close' : 'menu'" />
        <span>{{ open ? 'Close' : 'Menu' }}</span>
      </BaseButton>

      <nav :id="menuId" class="header__nav" :class="{ 'header__nav--open': open }" aria-label="Main">
        <ul class="header__list">
          <NavItem
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            :label="link.label"
            layout="responsive"
          />
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.header__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  min-height: 4rem;
}

.header__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--tap-target);
  color: var(--color-primary);
  font-family: var(--font-serif);
  font-size: var(--text-lg);
  font-weight: 700;
  text-decoration: none;
}

/* ---- Mobile (default) ---- */
.header__nav { display: none; flex-basis: 100%; padding-bottom: var(--space-3); }
.header__nav--open { display: block; }
.header__list { margin: 0; padding: 0; display: grid; }

/* ---- Tablet & desktop ---- */
@media (min-width: 48rem) {
  .header__toggle { display: none; }
  .header__nav { display: block; flex-basis: auto; padding: 0; }
  .header__list { display: flex; gap: var(--space-2); }
}
</style>

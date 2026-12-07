<script setup lang="ts">
// Living style guide: every component of the library rendered with real
// props. Each demo block has an id so it can be linked to (and screenshotted)
// on its own, for example /design-system#heritage-card.
const { sites, categories } = useSites()
useHead({ title: 'Design System' })

const colors = [
  { token: '--color-sea-900', hex: '#062F40', usage: 'Footer, focus ring', dark: true },
  { token: '--color-sea-700', hex: '#0B4F6C', usage: 'Primary, links', dark: true },
  { token: '--color-sea-500', hex: '#1B7A9E', usage: 'Accents', dark: true },
  { token: '--color-sea-100', hex: '#E3F1F6', usage: 'Tinted surface' },
  { token: '--color-sand-600', hex: '#8A5A00', usage: 'Eyebrow text', dark: true },
  { token: '--color-sand-400', hex: '#F2B84B', usage: 'Focus halo, decorative' },
  { token: '--color-sand-100', hex: '#FDF4E2', usage: 'Warm surface' },
  { token: '--color-coral-700', hex: '#A63D2A', usage: 'Errors', dark: true },
  { token: '--color-ink-900', hex: '#1A1F24', usage: 'Body text', dark: true },
  { token: '--color-ink-600', hex: '#4A5560', usage: 'Muted text, field borders', dark: true },
  { token: '--color-ink-300', hex: '#A9B4BF', usage: 'Dividers (decorative)' },
  { token: '--color-white', hex: '#FFFFFF', usage: 'Background' }
]
const iconNames = ['search', 'menu', 'close', 'pin', 'arrowRight', 'arrowLeft', 'wave', 'landmark'] as const

const demoQuery = ref('')
const demoCategory = ref('')
</script>

<template>
  <div class="container ds">
    <header class="ds__intro">
      <BaseText variant="eyebrow">Atomic Design</BaseText>
      <BaseText variant="display">Design System</BaseText>
      <BaseText variant="lead" muted>Atoms build molecules, and molecules build organisms. Every block below is the real component, rendered live.</BaseText>
    </header>

    <!-- ================= ATOMS ================= -->
    <BaseText as="h2" variant="h1" class="ds__level">Atoms</BaseText>

    <section id="button" class="ds__block" aria-labelledby="h-button">
      <BaseText id="h-button" as="h3" variant="h2">Button</BaseText>
      <div class="ds__row">
        <BaseButton>Primary</BaseButton>
        <BaseButton variant="secondary">Secondary</BaseButton>
        <BaseButton variant="ghost">Ghost</BaseButton>
        <BaseButton disabled>Disabled</BaseButton>
      </div>
      <div class="ds__row">
        <BaseButton size="sm">Small</BaseButton>
        <BaseButton size="md">Medium</BaseButton>
        <BaseButton size="lg">Large</BaseButton>
        <BaseButton icon-only variant="secondary" aria-label="Search"><BaseIcon name="search" /></BaseButton>
      </div>
      <div class="ds__narrow"><BaseButton block>Block button (full width)</BaseButton></div>
    </section>

    <section id="typography" class="ds__block" aria-labelledby="h-typo">
      <BaseText id="h-typo" as="h3" variant="h2">Typography</BaseText>
      <div class="ds__stack">
        <BaseText variant="eyebrow" as="p">Eyebrow · category label</BaseText>
        <BaseText variant="display" as="p">Display · Hundred Islands</BaseText>
        <BaseText variant="h1" as="p">Heading 1 · Cape Bolinao</BaseText>
        <BaseText variant="h2" as="p">Heading 2 · Balungao Hot Spring</BaseText>
        <BaseText variant="h3" as="p">Heading 3 · Patar Beach</BaseText>
        <BaseText variant="lead">Lead · An introduction paragraph that sets the scene for the page.</BaseText>
        <BaseText>Body · Standard reading text at 16px with a 1.6 line height, capped at 65 characters per line.</BaseText>
        <BaseText variant="small" muted>Small, muted · captions and secondary details.</BaseText>
      </div>
    </section>

    <section id="color-tokens" class="ds__block" aria-labelledby="h-colors">
      <BaseText id="h-colors" as="h3" variant="h2">Color Tokens</BaseText>
      <div class="ds__swatches">
        <ColorSwatch v-for="c in colors" :key="c.token" v-bind="c" />
      </div>
    </section>

    <section id="icon" class="ds__block" aria-labelledby="h-icon">
      <BaseText id="h-icon" as="h3" variant="h2">Icon</BaseText>
      <ul class="ds__icons">
        <li v-for="n in iconNames" :key="n"><BaseIcon :name="n" :size="32" /><code>{{ n }}</code></li>
      </ul>
    </section>

    <section id="image" class="ds__block" aria-labelledby="h-image">
      <BaseText id="h-image" as="h3" variant="h2">Image</BaseText>
      <div class="ds__images">
        <figure><BaseImage :src="sites[0].image" :alt="sites[0].imageAlt" ratio="16 / 10" rounded /><figcaption>ratio 16 / 10, rounded</figcaption></figure>
        <figure><BaseImage :src="sites[1].image" :alt="sites[1].imageAlt" ratio="1 / 1" rounded /><figcaption>ratio 1 / 1</figcaption></figure>
        <figure><BaseImage :src="sites[2].image" :alt="sites[2].imageAlt" ratio="4 / 3" /><figcaption>ratio 4 / 3, square corners</figcaption></figure>
      </div>
    </section>

    <!-- ================= MOLECULES ================= -->
    <BaseText as="h2" variant="h1" class="ds__level">Molecules</BaseText>

    <section id="heritage-card" class="ds__block" aria-labelledby="h-card">
      <BaseText id="h-card" as="h3" variant="h2">Heritage Card</BaseText>
      <BaseText variant="small" muted>Narrow container (stacked) and wide container (horizontal): same component, the layout follows the space it is given.</BaseText>
      <div class="ds__cards">
        <div class="ds__card-narrow"><HeritageCard :site="sites[0]" heading-level="h3" /></div>
        <div class="ds__card-wide"><HeritageCard :site="sites[1]" heading-level="h3" /></div>
      </div>
    </section>

    <section id="search-form" class="ds__block" aria-labelledby="h-search">
      <BaseText id="h-search" as="h3" variant="h2">Search Form</BaseText>
      <SearchForm v-model:query="demoQuery" v-model:category="demoCategory" :categories="categories" />
      <BaseText variant="small" muted>v-model values → query: “{{ demoQuery }}”, category: “{{ demoCategory || 'All' }}”</BaseText>
      <div class="ds__narrow"><SearchForm label="Search (narrow container)" /></div>
    </section>

    <section id="nav-item" class="ds__block" aria-labelledby="h-nav">
      <BaseText id="h-nav" as="h3" variant="h2">Navigation Item</BaseText>
      <div class="ds__navs">
        <div>
          <BaseText variant="small" muted>layout="inline"</BaseText>
          <nav aria-label="Inline navigation example">
            <ul class="ds__nav-inline">
              <NavItem to="/design-system" label="Current page" layout="inline" />
              <NavItem to="/about" label="About" layout="inline" />
            </ul>
          </nav>
        </div>
        <div>
          <BaseText variant="small" muted>layout="stacked" with icon</BaseText>
          <nav aria-label="Stacked navigation example">
            <ul class="ds__nav-stacked">
              <NavItem to="/design-system" label="Current page" icon="landmark" layout="stacked" />
              <NavItem to="/about" label="About" icon="pin" layout="stacked" />
            </ul>
          </nav>
        </div>
      </div>
    </section>

    <!-- ================= ORGANISMS ================= -->
    <BaseText as="h2" variant="h1" class="ds__level">Organisms</BaseText>

    <section id="header-navigation" class="ds__block" aria-labelledby="h-header">
      <BaseText id="h-header" as="h3" variant="h2">Header Navigation</BaseText>
      <BaseText muted>The live header at the top of this page is the HeaderNav organism. Narrow the window below 768px to see the menu button and drawer.</BaseText>
    </section>

    <section id="heritage-grid" class="ds__block" aria-labelledby="h-grid">
      <BaseText id="h-grid" as="h3" variant="h2">Heritage Grid</BaseText>
      <HeritageGrid :sites="sites.slice(0, 3)" :categories="categories" heading="Heritage Grid (3 sites)" />
    </section>
  </div>
</template>

<style scoped>
.ds { display: grid; gap: var(--space-6); padding-top: var(--space-6); }
.ds__intro { display: grid; gap: var(--space-3); }
.ds__level { border-bottom: 3px solid var(--color-primary); padding-bottom: var(--space-2); margin-top: var(--space-5); }
.ds__block { display: grid; gap: var(--space-4); padding: var(--space-5); border: 1px solid var(--color-border); border-radius: var(--radius-md); scroll-margin-top: 5rem; }
.ds__row { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; }
.ds__narrow { max-width: 20rem; }
.ds__stack { display: grid; gap: var(--space-3); }
.ds__swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr)); gap: var(--space-3); }
.ds__icons { display: flex; flex-wrap: wrap; gap: var(--space-4); list-style: none; margin: 0; padding: 0; }
.ds__icons li { display: grid; justify-items: center; gap: var(--space-1); min-width: 5rem; color: var(--color-primary); }
.ds__icons code { font-size: 0.75rem; color: var(--color-text-muted); }
.ds__images { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr)); gap: var(--space-4); }
.ds__images figure { margin: 0; display: grid; gap: var(--space-2); font-size: var(--text-sm); color: var(--color-text-muted); }
.ds__cards { display: grid; gap: var(--space-5); }
.ds__card-narrow { max-width: 20rem; }
.ds__navs { display: grid; gap: var(--space-5); grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); }
.ds__nav-inline { display: flex; margin: 0; padding: 0; }
.ds__nav-stacked { margin: 0; padding: 0; border: 1px solid var(--color-border); border-radius: var(--radius-sm); }
</style>

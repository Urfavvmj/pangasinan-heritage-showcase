<template>
  <div class="layout">
    <a href="#main" class="skip-link">Skip to main content</a>
    <HeaderNav />
    <main id="main" class="layout__main" tabindex="-1">
      <slot />
    </main>
    <footer class="footer">
      <div class="container footer__inner">
        <BaseText variant="small">Pangasinan Heritage Digital Showcase · A student project for Urdaneta City University (CITE)</BaseText>
        <BaseText variant="small">Illustrations are original placeholders. Replace them with licensed photos from the Provincial Tourism Office.</BaseText>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: grid; grid-template-rows: auto 1fr auto; }
.layout__main:focus { outline: none; }
.footer { background: var(--color-sea-900); color: var(--color-white); padding-block: var(--space-6); margin-top: var(--space-8); }
.footer__inner { display: grid; gap: var(--space-2); }
</style>

<script setup lang="ts">
useHead({ title: 'About' })
</script>

<template>
  <div class="container about">
    <BaseText variant="eyebrow">About the project</BaseText>
    <BaseText variant="display">Built for every phone in the province</BaseText>
    <BaseText variant="lead">
      The Pangasinan Heritage Digital Showcase promotes the province's cultural and natural sites.
      It is designed for visitors on 3G and 4G mobile data first.
    </BaseText>

    <ul class="about__list">
      <li><strong>Lightning fast:</strong> every page is pre-rendered to static HTML, uses system fonts and lazy-loads images.</li>
      <li><strong>Mobile-first:</strong> styles start from a 320px screen and add layout as space grows.</li>
      <li><strong>Maintainable:</strong> an Atomic Design component library, with content kept in a separate data file.</li>
      <li><strong>Accessible:</strong> built to WCAG 2.1 AA, with landmarks, a skip link, visible focus and labelled controls.</li>
      <li><strong>Deployable:</strong> <code>npm run generate</code> outputs a static folder for any CDN or static host.</li>
    </ul>

    <BaseButton to="/design-system" variant="secondary">View the design system</BaseButton>
  </div>
</template>

<style scoped>
.about { display: grid; gap: var(--space-4); padding-top: var(--space-7); justify-items: start; }
.about__list { display: grid; gap: var(--space-2); padding-left: var(--space-5); max-width: 65ch; }
</style>

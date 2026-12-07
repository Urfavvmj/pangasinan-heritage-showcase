<script setup lang="ts">
// The favicon is linked here (not in nuxt.config) so it also gets the
// base path when the site is served from a GitHub Pages sub-folder.
const asset = useAssetUrl()
useHead({
  link: [{ rel: 'icon', type: 'image/svg+xml', href: asset('/favicon.svg') }]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

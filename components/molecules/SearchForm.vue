<script setup lang="ts">
/**
 * MOLECULE: SearchForm
 * Atoms used: BaseIcon, BaseButton.
 * A labelled search field plus a category filter. It owns no data:
 * it reports what the user typed through v-model, and the parent
 * organism (HeritageGrid) decides what to do with it. That keeps the
 * form reusable on any page that needs filtering.
 *
 * Responsive logic: container query. Narrow = fields stacked, full width.
 * Wide (≥ 36rem) = one row: search grows, select and button stay compact.
 */
const query = defineModel<string>('query', { default: '' })
const category = defineModel<string>('category', { default: '' })

const props = withDefaults(defineProps<{
  categories?: string[]
  label?: string
  placeholder?: string
}>(), {
  categories: () => [],
  label: 'Search heritage sites',
  placeholder: 'e.g. Bolinao, lighthouse'
})

const emit = defineEmits<{ submit: [] }>()

// useId() gives stable ids that match between server and client render
const inputId = useId()
const selectId = useId()
</script>

<template>
  <div class="search-container">
    <form class="search" role="search" @submit.prevent="emit('submit')">
      <div class="search__field search__field--grow">
        <label :for="inputId" class="search__label">{{ label }}</label>
        <div class="search__input-wrap">
          <BaseIcon name="search" :size="20" class="search__icon" />
          <input
            :id="inputId"
            v-model="query"
            class="search__input"
            type="search"
            :placeholder="placeholder"
            autocomplete="off"
            enterkeyhint="search"
          >
        </div>
      </div>

      <div v-if="categories.length" class="search__field">
        <label :for="selectId" class="search__label">Category</label>
        <select :id="selectId" v-model="category" class="search__select">
          <option value="">All categories</option>
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>

      <BaseButton type="submit" class="search__submit">Search</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.search-container { container-type: inline-size; }

.search { display: grid; gap: var(--space-3); }
.search__field { display: grid; gap: var(--space-1); }
.search__label { font-size: var(--text-sm); font-weight: 600; }

.search__input-wrap { position: relative; }
.search__icon { position: absolute; left: var(--space-3); top: 50%; transform: translateY(-50%); color: var(--color-text-muted); pointer-events: none; }

.search__input, .search__select {
  width: 100%;
  min-height: var(--tap-target);
  padding: var(--space-2) var(--space-3);
  border: 2px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  color: var(--color-text);
  font: inherit;
  font-size: max(16px, 1rem); /* 16px+ stops iOS from zooming on focus */
}
.search__input { padding-left: calc(var(--space-3) + 28px); }
.search__input:focus, .search__select:focus { border-color: var(--color-primary); }

@container (min-width: 36rem) {
  .search { grid-template-columns: 1fr 12rem auto; align-items: end; }
}
</style>

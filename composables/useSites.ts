import sites from '~/data/sites.json'
import type { HeritageSite, SiteCategory } from '~/types/site'

// Data-access layer: pages ask this composable for content instead of
// importing JSON directly. Swapping the JSON for a CMS API later only
// changes this file.
export function useSites() {
  const all = sites as HeritageSite[]
  const categories: SiteCategory[] = ['Nature', 'Heritage', 'Faith', 'Beach']

  const bySlug = (slug: string) => all.find(site => site.slug === slug)

  return { sites: all, categories, bySlug }
}

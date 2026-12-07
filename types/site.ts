// Shape of one heritage site. Content lives in data/sites.json, separate
// from the components, so it can later be moved to a headless CMS
// without touching any UI code.
export type SiteCategory = 'Nature' | 'Heritage' | 'Faith' | 'Beach'

export interface HeritageSite {
  slug: string
  name: string
  town: string
  category: SiteCategory
  summary: string
  description: string[]
  image: string
  imageAlt: string
  tips: string[]
}

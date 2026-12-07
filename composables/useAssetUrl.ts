import { joinURL } from 'ufo'

// Turns a path from the public/ folder (e.g. "/images/patar-beach.svg") into
// a URL that also works when the site is served from a sub-folder, such as
// GitHub Pages: https://<user>.github.io/<repository>/images/patar-beach.svg
// Nuxt adds the base path to its own files and links automatically, but not
// to plain strings stored in data files, so images go through this helper.
export function useAssetUrl() {
  const { app } = useRuntimeConfig()
  return (path: string) => (path.startsWith('/') ? joinURL(app.baseURL, path) : path)
}

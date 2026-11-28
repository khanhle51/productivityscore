// Resolve a file from `public/` so the app works whether it is served from
// the domain root (Vercel/Render) or from a sub-path (GitHub Pages project site).
//
// Vite injects the configured `base` as `import.meta.env.BASE_URL`, which always
// ends with a slash: "/" in dev, "/productivityscore/" on GitHub Pages.
const BASE_URL = import.meta.env.BASE_URL || '/';

export function assetUrl(path = '') {
  const base = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  return `${base}${String(path).replace(/^\/+/, '')}`;
}

export { BASE_URL };

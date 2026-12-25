/**
 * Put this in the page's <head> so the theme is set before the page paints and
 * dark mode doesn't flash. Next.js: in the root layout. Vite: in index.html.
 */
export const themeScript = `(() => {
    const saved = localStorage.getItem('appearance') ?? 'system';
    const dark = saved === 'dark' || (saved === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
})();`;

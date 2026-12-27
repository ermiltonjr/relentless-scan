import { env } from 'cloudflare:workers'
import type { APIRoute } from 'astro'

export const GET: APIRoute = async ({ site }) => {
  const { results: mangas } = await env.DB.prepare('SELECT slug FROM mangas').all<{ slug: string }>()
  const { results: chapters } = await env.DB.prepare(
    'SELECT mangas.slug, chapters.number FROM chapters JOIN mangas ON mangas.id = chapters.manga_id',
  ).all<{ slug: string; number: number }>()

  const paths = [
    '/',
    ...mangas.map((manga) => `/manga/${manga.slug}`),
    ...chapters.map((chapter) => `/manga/${chapter.slug}/ler/${chapter.number}`),
  ]
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n')

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
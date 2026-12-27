import { env } from 'cloudflare:workers'
import type { APIRoute } from 'astro'

export const DELETE: APIRoute = async ({ params }) => {
  const manga = await env.DB.prepare('SELECT id FROM mangas WHERE slug = ?')
    .bind(params.slug)
    .first<{ id: number }>()
  if (!manga) {
    return Response.json({ error: 'Mangá não encontrado' }, { status: 404 })
  }

  await env.DB.batch([
    env.DB.prepare('DELETE FROM pages WHERE chapter_id IN (SELECT id FROM chapters WHERE manga_id = ?)').bind(manga.id),
    env.DB.prepare('DELETE FROM chapters WHERE manga_id = ?').bind(manga.id),
    env.DB.prepare('DELETE FROM mangas WHERE id = ?').bind(manga.id),
  ])

  let files = 0
  let listed: R2Objects
  do {
    listed = await env.IMAGES.list({ prefix: `${params.slug}/` })
    const keys = listed.objects.map((object) => object.key)
    if (keys.length) await env.IMAGES.delete(keys)
    files += keys.length
  } while (listed.truncated)

  return Response.json({ deleted: params.slug, files }, { status: 200 })
}
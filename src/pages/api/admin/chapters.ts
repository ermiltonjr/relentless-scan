import { env } from 'cloudflare:workers'
import type { APIRoute } from 'astro'

export const POST: APIRoute = async ({ request }) => {
  const body = (await request.json().catch(() => null)) as { slug?: unknown; number?: unknown; title?: unknown } | null
  const slug = typeof body?.slug === 'string' ? body.slug : ''
  const number = typeof body?.number === 'number' ? body.number : NaN
  const title = typeof body?.title === 'string' ? body.title.trim() : ''

  if (slug === '' || !Number.isFinite(number) || number < 0) {
    return Response.json({ error: 'Slug ou número inválido' }, { status: 400 })
  }

  const manga = await env.DB.prepare('SELECT id FROM mangas WHERE slug = ?').bind(slug).first<{ id: number }>()
  if (!manga) {
    return Response.json({ error: 'Mangá não encontrado' }, { status: 404 })
  }

  const created = await env.DB.prepare(
    'INSERT INTO chapters (manga_id, number, title) VALUES (?, ?, ?) ON CONFLICT (manga_id, number) DO NOTHING RETURNING *',
  )
    .bind(manga.id, number, title || null)
    .first()

  if (created) {
    return Response.json({ chapter: created }, { status: 201 })
  }

  const chapter = await env.DB.prepare('SELECT * FROM chapters WHERE manga_id = ? AND number = ?')
    .bind(manga.id, number)
    .first()
  return Response.json({ chapter }, { status: 200 })
}
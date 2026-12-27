import { env } from 'cloudflare:workers'
import type { APIRoute } from 'astro'

export const PUT: APIRoute = async ({ params, request }) => {
  const type = request.headers.get('Content-Type') ?? ''
  if (!/^image\/(webp|jpeg|png)$/.test(type)) {
    return Response.json({ error: 'A capa precisa ser WebP, JPEG ou PNG' }, { status: 400 })
  }

  const manga = await env.DB.prepare('SELECT id FROM mangas WHERE slug = ?')
    .bind(params.slug)
    .first<{ id: number }>()
  if (!manga) {
    return Response.json({ error: 'Mangá não encontrado' }, { status: 404 })
  }

  const key = `${params.slug}/capa-${Date.now()}`
  await env.IMAGES.put(key, await request.arrayBuffer(), { httpMetadata: { contentType: type } })
  await env.DB.prepare('UPDATE mangas SET cover_key = ? WHERE id = ?').bind(key, manga.id).run()

  return Response.json({ key }, { status: 200 })
}
import { env } from 'cloudflare:workers'
import type { APIRoute } from 'astro'

export const POST: APIRoute = async ({ request }) => {
    const body = (await request.json().catch( () => null )) as { slug?:unknown; title?: unknown } | null
    const slug = typeof body?.slug === 'string' ? body.slug.trim() : ''
    const title = typeof body?.title === 'string' ? body.title.trim() : ''

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || title === '') {
        return Response.json({ error: 'Slug ou título inválido' }, { status: 400 })
    }

    const manga = await env.DB.prepare('INSERT INTO mangas (slug, title) VALUES (?, ?) ON CONFLICT (slug) DO NOTHING RETURNING *')
        .bind(slug, title)
        .first()

    if (!manga) {
        return Response.json({ error: 'Ja existe um manga com esse slug'}, { status: 409})
    }
    return Response.json({ manga }, { status: 201})
}
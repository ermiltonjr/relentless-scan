import { env } from 'cloudflare:workers'
import type { APIRoute } from 'astro'

const isPositiveInteger = (value: number) => Number.isInteger(value) && value > 0

export const PUT: APIRoute = async ({ params, request, url }) => {
    const number = Number(params.number)
    const page = Number(params.page)
    const width = Number(url.searchParams.get('w'))
    const height = Number(url.searchParams.get('h'))
    const type = request.headers.get('Content-Type') ?? ''

    if (
        !Number.isFinite(number) ||
        !isPositiveInteger(page) ||
        !isPositiveInteger(width) ||
        !isPositiveInteger(height) ||
        !/^image\/(webp|jpeg|png)$/.test(type)
    ) {
        return Response.json({ error: 'Dados da paginas invalidos'}, { status: 400})
    }

    const chapter = await env.DB.prepare(
        'SELECT chapters.id FROM chapters JOIN mangas ON mangas.id = chapters.manga_id WHERE mangas.slug = ? AND chapters.number = ?')
            .bind(params.slug, number)
            .first<{ id: number }>()
    if (!chapter) {
        return Response.json({ error: 'Capitulo nao encontrado'}, { status: 404})
    }

    const key = `${params.slug}/${number}/${page}`
    await env.IMAGES.put(key, await request.arrayBuffer(), { httpMetadata: { contentType: type } })
    await env.DB.prepare(
        `INSERT INTO pages (chapter_id, number, file_key, width, height) VALUES (?, ?, ?, ?, ?) 
         ON CONFLICT (chapter_id, number) DO UPDATE SET width = excluded.width, height = excluded.height`)
         .bind(chapter.id, page, key, width, height)
         .run()
    
    return Response.json({ key }, { status: 200})
}
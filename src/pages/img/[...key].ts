import { env } from 'cloudflare:workers'
import type { APIRoute } from 'astro'

export const GET: APIRoute = async ({ params }) => {
  const image = await env.IMAGES.get(params.key!)
  if (!image) {
    return new Response('Imagem não encontrada', { status: 404 })
  }

  return new Response(image.body, {
    headers: {
      'Content-Type': image.httpMetadata?.contentType ?? 'application/octet-stream',
      'Cache-Control': 'public, max-age=86400',
    },
  })
}
import { env } from 'cloudflare:workers'
import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware((context, next) => {
    if (context.url.pathname.startsWith('/api/admin/')) {
        const token = context.request.headers.get('Authorization')
        if (!env.ADMIN_TOKEN || token !== `Bearer ${env.ADMIN_TOKEN}`){
            return Response.json({ error: 'Token invalido'}, { status: 401})
        }
    }
    return next()
})
import { readdir } from 'node:fs/promises'
import { join } from 'node:path'

const [folder, slug, chapter, title] = process.argv.slice(2)
const number = Number(chapter)
const SITE_URL = Bun.env.SITE_URL ?? 'http://localhost:4321'
const auth = { Authorization: `Bearer ${Bun.env.ADMIN_TOKEN}` }

function fail(message: string): never {
  console.error(message)
  process.exit(1)
}

if (!folder || !slug || !Number.isFinite(number)) {
  fail('uso: pnpm upload <pasta> <slug> <capitulo> [titulo]')
}

const files = (await readdir(folder))
  .filter((name) => /\.(webp|jpe?g|png)$/i.test(name))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
if (!files.length) fail('Nenhuma imagem na pasta')

const response = await fetch(`${SITE_URL}/api/admin/chapters`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...auth },
  body: JSON.stringify({ slug, number, title }),
})
if (!response.ok) fail(`Capítulo: ${response.status} ${await response.text()}`)

for (const [index, name] of files.entries()) {
  const bytes = await Bun.file(join(folder, name)).bytes()
  const { width, height, format } = await new Bun.Image(bytes).metadata()
  const url = `${SITE_URL}/api/admin/mangas/${slug}/chapters/${number}/pages/${index + 1}?w=${width}&h=${height}`
  const upload = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': `image/${format}`, ...auth },
    body: bytes,
  })
  if (!upload.ok) fail(`${name}: ${upload.status} ${await upload.text()} (rode de novo para continuar)`)
  console.log(`${index + 1}/${files.length} ${name} ${width}x${height}`)
}
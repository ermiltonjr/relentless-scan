import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'relentless-scan',
    compatibilityDate: '2026-12-01',
    env: {
      DB: bindings.d1({ name: 'relentless-db', id: '14eb3b6c-9d05-423b-aa3d-b5de43c5e238' }),
      IMAGES: bindings.r2({ name: 'relentless-images' }),
      ADMIN_TOKEN: bindings.secret(),
    },
  },
})
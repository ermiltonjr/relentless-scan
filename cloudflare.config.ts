import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'relentless-scan',
    compatibilityDate: '2026-12-01',
  },
})
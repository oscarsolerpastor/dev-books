// @ts-check
import { defineConfig, envField } from 'astro/config'
import node from '@astrojs/node'

import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  adapter: node({
    mode: 'standalone'
  }),
  vite: {
    plugins: [tailwindcss()]
  },
  output: 'server',
  env: {
    schema: {
      SHOW_BUY_BUTTON: envField.boolean({
        default: true,
        context: 'server',
        access: 'public'
      }),
      SCRORE_API_ENDPOINT: envField.string({
        context: 'server',
        access: 'public'
      })
    }
  }
})

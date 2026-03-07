import { defineConfig } from 'vite'

export default defineConfig({
  base: '/jikaheimo-rpg/',
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts']
  }
})

import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  platform: 'node',
  dts: true,
  splitting: false,
  sourcemap: false,
  clean: true,
  minify: false,
  treeshake: false,
  keepNames: true,
})

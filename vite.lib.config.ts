import react from '@vitejs/plugin-react'
import * as path from 'node:path'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

/*
 * Сборка библиотеки на экспорт. Вход — barrel src/index.ts, а НЕ main.tsx:
 * там createRoot, это dev/Storybook-харнесс, и в бандл он попасть не должен.
 * Весь харнесс (main/App/App.css, src/test, src/layouts, *.stories.*, *.test.*)
 * исключён и из бандла, и из эмита .d.ts.
 */

const browsers = ['chrome121', 'edge121', 'firefox134', 'safari18.2']

const EXCLUDE = [
  'src/main.tsx',
  'src/App.tsx',
  'src/App.css',
  'src/index.css',
  'src/test/**',
  'src/layouts/**',
  'src/assets/**',
  'src/types/**',
  'src/hooks/**',
  '**/*.stories.*',
  '**/*.test.*',
  '**/*.bench.*',
]

export default defineConfig({
  plugins: [
    react(),
    dts({
      // Типы собираем из публичного входа; харнесс в эмит не попадает.
      entryRoot: 'src',
      include: ['src'],
      exclude: EXCLUDE,
      tsconfigPath: 'tsconfig.app.json',
    }),
  ],

  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      'component': path.resolve(import.meta.dirname, 'src/components'),
    },
  },

  build: {
    target: browsers,
    cssTarget: browsers,
    // public/ — демо-материал Storybook, в пакет не идёт.
    copyPublicDir: false,
    // Один бандл стилизации style.css: CSS-модули хешируются на сборке,
    // JS на них ссылается, отдельных css-чанков на компонент нет. Переменные
    // (token.css) и объединённый styles.css дособерёт scripts/split-css.mjs.
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      // react/react-dom — peer: их приносит потребитель, в бандл не кладём.
      external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'],
      output: {
        assetFileNames: assetInfo =>
          assetInfo.names?.some(name => name.endsWith('.css')) ? 'style.css' : '[name][extname]',
      },
    },
  },
})

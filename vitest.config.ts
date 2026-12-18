import react from '@vitejs/plugin-react'
import {defineConfig, type Plugin} from 'vitest/config'

/*
 * jsdom не применяет правила внутри @layer в getComputedStyle (проверено:
 * слоёный .x даёт position: static). Тесты же читают реальный CSS компонентов
 * через getComputedStyle/user-event (pointer-events, visually-hidden), поэтому
 * для jsdom разворачиваем единственную обёртку @layer components { … }:
 * внутренние правила переотступлены на 4 пробела, а закрывающая скобка слоя —
 * единственная «}» в нулевой колонке, так что снять её безопасно. Хоистнутые
 * @property лежат после неё и не затрагиваются. В браузере (dev, прод) слои
 * работают нативно — этот разворот только для среды тестов.
 */
const flattenLayerForJsdom: Plugin = {
    name: 'flatten-css-layer-for-jsdom',
    enforce: 'pre',
    transform(code, id) {
        if (!id.includes('.module.css')) return null
        if (!code.startsWith('@layer components {')) return null

        const flat = code
            .replace(/^@layer components \{\r?\n/, '')
            .replace(/^\}\r?\n/m, '')

        return {code: flat, map: null}
    },
}

export default defineConfig({
    plugins: [flattenLayerForJsdom, react()],
    css: {modules: {generateScopedName: '[local]'}},
    test: {
        environment: 'jsdom',
        globals: true,
        css: true,
        setupFiles: ['./src/test/setup.ts'],
    },
})

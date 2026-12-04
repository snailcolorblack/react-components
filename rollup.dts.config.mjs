import {dts} from 'rollup-plugin-dts';

/*
 * Сворачивает per-file .d.ts (их эмитит vite-plugin-dts) в один
 * самодостаточный dist/index.d.ts без внешних реэкспортов. Работает
 * на готовых .d.ts, не пере-типизируя исходники, поэтому не спотыкается
 * о нативные command/commandfor, на которых падал api-extractor.
 *
 * Самодостаточный index.d.ts резолвится во всех режимах (node16, bundler),
 * а не только в bundler, и убирает дерево dist/components из пакета.
 */
export default {
    input: 'dist/index.d.ts',
    output: {file: 'dist/index.bundled.d.ts', format: 'es'},
    plugins: [dts()],
};

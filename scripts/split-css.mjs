// split-css.mjs — досборка CSS-артефактов пакета после vite build.
//
// vite собирает стилизацию компонентов в dist/style.css (CSS-модули, @layer
// components). Переменные компонентов в JS-бандл не идут — их собираем здесь
// из исходников в dist/token.css, а объединённый dist/styles.css (token + style)
// оставляем для обратной совместимости и как «всё сразу».
//
// Порядок в styles.css важен: token.css первым. Дефолты токенов (:root в
// @layer components) должны идти ДО правил компонентов (классы в том же слое) —
// тогда класс выигрывает у :root-дефолта по порядку в слое, как и было, когда
// стилизация была неслоёной.

import {readFileSync, writeFileSync} from 'node:fs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const write = (path, data) => writeFileSync(new URL(`../${path}`, import.meta.url), data);

/*
 * token.css — только переменные: структурный скелет (tokens.css: размеры,
 * шкала, container, тайминги, easing через @property) и дефолты знобиков
 * компонентов (component-tokens.css: --<компонент>-<свойство> на :root
 * в @layer components + пустые публичные ручки через @property). Оставляем
 * читаемым — его открывают, чтобы посмотреть и перебить токены.
 */
const token = `${read('src/tokens.css').trimEnd()}\n\n${read('src/component-tokens.css').trimEnd()}\n`;

const style = read('dist/style.css').trimEnd();

write('dist/token.css', token);
write('dist/styles.css', `${token}\n${style}\n`);

console.log('split-css: dist/token.css и dist/styles.css собраны');

// Scroll.tsx

/* -------------------------------------------------------------------------- */
/*  ЛЕНТА С ПРОКРУТКОЙ                                                        */
/*                                                                            */
/*  Это обычный блок с overflow, а не виджет. Прокрутку, инерцию, полосу,     */
/*  жесты трекпада и пальца, клавиши, привязку к элементам и перенос фокуса   */
/*  делает браузер. Нашего здесь ровно две вещи, и обе — потому что           */
/*  платформа их не делает:                                                   */
/*                                                                            */
/*      колесо: Chromium не переводит вертикальное колесо в горизонтальную    */
/*      прокрутку (замерено — лента стоит, уезжает страница);                 */
/*                                                                            */
/*      табуляция: до прокручиваемой области без фокусируемого содержимого    */
/*      с клавиатуры не добраться, а Chromium, в отличие от Firefox,          */
/*      сам её остановкой не делает.                                          */
/* -------------------------------------------------------------------------- */

/* --- Почему tabindex ставится не всегда ------------------------------------ */
/*
 *  Лента из карточек-ссылок уже доступна: Tab ведёт по карточкам, а лента
 *  едет за фокусом сама. Лишняя остановка на самой ленте в такой раскладке
 *  только удлиняет путь.
 *
 *  Лента из картинок или текста — другое дело: внутри останавливаться не
 *  на чем, и без tabindex её содержимое для клавиатуры просто не
 *  существует. Поэтому смотрим на содержимое и решаем по нему.
 *
 *  Заодно появляется роль: замерено, <div> с aria-label и без роли
 *  в дерево доступности не попадает вовсе — имя теряется. Тег со своей
 *  ролью (ul, section) обходится своей.
 */
/* -------------------------------------------------------------------------- */

import {useCallback, useId, useLayoutEffect, useRef, useState, type ElementType, type Ref} from 'react';
import {FOCUSABLE} from '../focusable.ts';
import {page, useScrollFallback} from './Scroll.fallback.ts';
import {useWheel} from './Scroll.wheel.ts';
import type {ScrollProps} from './Scroll.interface.ts';
import styles from './Scroll.module.css';

/* Теги, у которых своей роли нет и её приходится давать. */
const ROLELESS = new Set(['div', 'span']);

function Scroll<T extends ElementType = 'div'>({
                                                   as,
                                                   axis = 'inline',
                                                   direction,
                                                   mode = 'smooth',
                                                   label,
                                                   trap = false,
                                                   fade = false,
                                                   arrows = false,
                                                   startLabel,
                                                   endLabel,
                                                   bleed = false,
                                                   overflow = false,
                                                   bar = true,
                                                   className = '',
                                                   children,
                                                   ref,
                                                   ...props
                                               }: ScrollProps<T>) {

    /*
     * Нужна ли лента в табуляции, знает только разметка, и узнать это
     * можно лишь после отрисовки. Состояние меняется один раз на набор
     * детей — не на прокрутку.
     */
    const [standalone, setStandalone] = useState(false);
    const nodeRef = useRef<HTMLElement>(null);
    /*
     * Узел нужен двоим: обработчику колеса и нам — посмотреть, есть ли
     * внутри фокусируемое. Поэтому ref раздваивается, а чужой проходит
     * насквозь: иначе ссылка снаружи молча оставалась бы пустой
     * (поймано тестом).
     */
    const fanout = useCallback((node: HTMLElement | null) => {
        nodeRef.current = node;

        if (typeof ref === 'function') ref(node);
        else if (ref) (ref as {current: HTMLElement | null}).current = node;
    }, [ref]);
    const attach = useWheel(fanout as Ref<HTMLElement>);

    /*
     * Fallback растушёвки/стрелок для движков без scroll-driven анимаций и
     * ::scroll-button(). Хук сам пишет --scroll-fade-* и отдаёт состояние краёв;
     * на поддерживающих движках не подписывается ни на что.
     */
    const {edges, needArrows} = useScrollFallback(nodeRef, axis, fade, arrows);
    /* Уникальное имя якоря на ленту — к нему привязываются fallback-стрелки
       (position-anchor). CSS-ident, поэтому из useId убираем двоеточия. */
    const anchorName = `--scroll-${useId().replace(/[^a-z0-9]/gi, '')}`;

    /*
     * anchor-name ставим ТОЛЬКО когда рисуем свои стрелки: иначе перебили бы
     * инлайном якорь --scroll-strip, которым пользуется нативный ::scroll-button.
     */
    useLayoutEffect(() => {
        const node = nodeRef.current;

        if (node === null) return;

        if (needArrows) {
            node.style.setProperty('anchor-name', anchorName);
            node.style.setProperty('--scroll-anchor', anchorName);
        } else {
            node.style.removeProperty('anchor-name');
            node.style.removeProperty('--scroll-anchor');
        }
    }, [needArrows, anchorName]);

    const Component = (as ?? 'div') as ElementType;
    const tag = typeof Component === 'string' ? Component : '';
    /*
     * Пропсы полиморфного компонента типизированы через generic, и достать
     * из них конкретный ключ напрямую TypeScript не даёт. Приведение здесь
     * одно и на все три: своё решение по роли, имени и табуляции компонент
     * принимает, только если снаружи ничего не передали.
     */
    const given = props as {role?: string, tabIndex?: number, 'aria-label'?: string};
    const classes = [styles.scroll, className].filter(Boolean).join(' ');

    useLayoutEffect(() => {
        const node = nodeRef.current;

        if (node === null) return;

        /* Свои fallback-стрелки не считаем содержимым: они фокусируемы, но
           относятся к самой ленте, а не к тому, ради чего ей нужна остановка. */
        const hasContent = [...node.querySelectorAll(FOCUSABLE)]
            .some(el => !el.hasAttribute('data-scroll-arrow'));

        setStandalone(!hasContent);
    }, [children]);

    /*
     * Отступ родителя, за который лента выходит. Снимается один раз
     * и записывается переменной — наблюдателя за размером нет намеренно:
     * он считал бы на каждое изменение ширины, а отступ меняется редко.
     * Там, где он всё же меняется по медиавыражению, значение передают
     * строкой, и тогда замера не происходит вовсе.
     *
     * bleed и overflow — взаимоисключающие режимы выхода за коробку: оба
     * перекраивают margin/padding ленты, и вместе дали бы кашу из двух
     * наборов правил. overflow главнее — при нём bleed гасится, а оставшуюся
     * от прежнего рендера переменную снимаем.
     */
    useLayoutEffect(() => {
        const node = nodeRef.current;

        if (node === null) return;
        if (bleed === false || overflow !== false) {
            node.style.removeProperty('--scroll-bleed');

            return;
        }
        if (typeof bleed === 'string') {
            node.style.setProperty('--scroll-bleed', bleed);

            return;
        }

        const parent = node.parentElement;

        if (parent === null) return;

        const style = getComputedStyle(parent);
        /*
         * Сторона выбирается физическая, с поправкой на направление письма:
         * в горизонтальной вёрстке это ровно то же, что paddingInlineStart,
         * но логические свойства умеет не всякая среда — jsdom на них
         * отвечает нулём, и правило молча переставало работать (поймано
         * тестом). В браузере оба пути дают одно и то же, замерено
         * и слева направо, и справа налево.
         */
        const padding = axis === 'block'
            ? style.paddingTop
            : style.direction === 'rtl' ? style.paddingRight : style.paddingLeft;

        node.style.setProperty('--scroll-bleed', padding);
    }, [axis, bleed, overflow, children]);

    /*
     * Режим overflow со строковой величиной: пишем её переменной, как у bleed.
     * Булев true режим просто включает, а величину берёт из --scroll-overflow.
     */
    useLayoutEffect(() => {
        const node = nodeRef.current;

        if (node === null) return;
        if (typeof overflow === 'string') node.style.setProperty('--scroll-overflow', overflow);
        else node.style.removeProperty('--scroll-overflow');
    }, [overflow]);

    /*
     * Имена стрелок — в CSS-переменные: их читает и ::scroll-button()
     * через content, и фолбэк для движков без него. Строки оборачиваем
     * в кавычки — в content переменная подставляется как <string>.
     */
    useLayoutEffect(() => {
        const node = nodeRef.current;

        if (node === null || !arrows) return;

        node.style.setProperty('--scroll-arrow-start-label', JSON.stringify(startLabel));
        node.style.setProperty('--scroll-arrow-end-label', JSON.stringify(endLabel));
    }, [arrows, startLabel, endLabel]);

    return (
        <Component
            {...props}
            ref={attach}
            /*
             * Эти же атрибуты читает обработчик колеса: так он остаётся
             * один на все ленты и не перевешивается при смене пропа.
             */
            data-axis={axis}
            data-direction={direction}
            data-mode={mode}
            data-trap={trap || undefined}
            data-fade={fade || undefined}
            data-arrows={arrows || undefined}
            data-bleed={bleed === false || overflow !== false ? undefined : ''}
            data-overflow={overflow === false ? undefined : ''}
            data-bar={bar ? undefined : 'none'}
            tabIndex={standalone ? (given.tabIndex ?? 0) : given.tabIndex}
            role={standalone && ROLELESS.has(tag) ? (given.role ?? 'group') : given.role}
            aria-label={label === undefined ? given['aria-label'] : label}
            className={classes}
        >
            {/*
              * Трек нужен только режиму overflow: там дети лежат во flex-боксе,
              * который уезжает за блок отрицательным margin. В остальных режимах
              * обёртки нет намеренно — иначе у as="ul" между списком и его <li>
              * встаёт <div> (невалидная разметка, роль списка теряется — поймано
              * тестом), а строка style-флекса на ленте не доходит до детей.
              */}
            {overflow === false ? children : <div>{children}</div>}
            {/*
              * Настоящие кнопки-стрелки для движков без ::scroll-button().
              * position: fixed (в CSS) выносит их из потока — на размер прокрутки
              * не влияют. Видны только там, где нет нативных (управляет needArrows)
              * и есть anchor positioning (управляет @supports в CSS).
              */}
            {needArrows && (
                <>
                    <button
                        type="button"
                        className={styles.arrow}
                        data-axis={axis}
                        data-scroll-arrow=""
                        data-side="start"
                        disabled={edges.start}
                        aria-label={edges.startLabel}
                        onClick={() => { if (nodeRef.current) page(nodeRef.current, axis, -1); }}
                    />
                    <button
                        type="button"
                        className={styles.arrow}
                        data-axis={axis}
                        data-scroll-arrow=""
                        data-side="end"
                        disabled={edges.end}
                        aria-label={edges.endLabel}
                        onClick={() => { if (nodeRef.current) page(nodeRef.current, axis, 1); }}
                    />
                </>
            )}
        </Component>
    );
}

export {Scroll};

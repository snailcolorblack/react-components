// Accordion.tsx

/* -------------------------------------------------------------------------- */
/*  РАБОТА С АККОРДЕОНОМ                                                      */
/*                                                                            */
/*  Под компонентом нативные <details> и <summary>. Раскрытие, Enter и Space,  */
/*  роль с состоянием «развёрнут», поиск по странице внутри свёрнутого блока   */
/*  — всё это браузер делает сам, состояние здесь не нужно.                    */
/*                                                                            */
/*  Анатомия: Accordion > Accordion.Header + Accordion.Content.                */
/*  Только точечная запись: подкомпоненты наружу отдельными именами            */
/*  не экспортируются.                                                         */
/* -------------------------------------------------------------------------- */

/* --- 1. Одиночный блок ---------------------------------------------------- */
/*
 *  <Accordion>
 *      <Accordion.Header>Заголовок</Accordion.Header>
 *      <Accordion.Content>Содержимое</Accordion.Content>
 *  </Accordion>
 *
 *  Раскрытым при загрузке — проп open, как у нативного <details>:
 *      <Accordion open>…</Accordion>
 *
 *  Это неуправляемый режим: дальше открытием распоряжается пользователь,
 *  React в него не вмешивается. Если нужно знать состояние — слушайте
 *  событие toggle: <Accordion onToggle={event => …}>.
 */

/* --- 2. Группа: открыт только один ---------------------------------------- */
/*
 *  <Accordion name="faq">…</Accordion>
 *  <Accordion name="faq">…</Accordion>
 *
 *  Общий name делает блоки взаимоисключающими — это нативный атрибут
 *  <details>, никакого JS. Замерено: при раскрытии второго первый
 *  закрывается сам, а блок без name к группе не относится и остаётся
 *  как был.
 *
 *  Имя группы должно быть уникальным на странице, иначе два несвязанных
 *  списка начнут закрывать друг друга.
 */

/* --- 3. Заголовок как настоящий заголовок --------------------------------- */
/*
 *  <Accordion.Header as="h3">Раздел</Accordion.Header>
 *
 *  По умолчанию подпись оборачивается в <span>: аккордеон не обязан быть
 *  заголовком, и лишний h-уровень ломает оглавление страницы. Но если блоки
 *  действительно разделы документа, as даёт им место в структуре —
 *  скринридер сможет перемещаться по ним как по заголовкам.
 *
 *  Уровень выбирайте по месту в документе, а не по внешнему виду: h3 под
 *  h2, а не потому, что h3 меньше.
 */

/* --- Иконка --------------------------------------------------------------- */
/*
 *  <Accordion.Header icon={<MyIcon/>}>…</Accordion.Header>
 *
 *  Значок приходит пропом; без него место значка пустует — собственного
 *  набора иконок библиотека не несёт. Иконка помечена aria-hidden и поворачивается на 45°
 *  при раскрытии — поворот считается от исходного положения, так что крестик
 *  из плюса получается сам. Поворот несимметричной иконке снаружи не отменить:
 *  класс обёртки хеширует CSS-модуль, и до него не дотянуться. Передавайте
 *  тогда иконку, которой поворот не вредит, или разные icon на открытый
 *  и закрытый блок.
 *
 *  Состояние иконкой не передаётся: его уже несёт сам <summary>, и дублировать
 *  это текстом («Развернуть/Свернуть») не нужно — скринридер прочитает дважды.
 */
/* -------------------------------------------------------------------------- */


import {Typography} from "../Typography/Typography.tsx";
import type {AccordionProps, AccordionHeaderProps, AccordionContentProps} from "./Accordion.interface.ts";
import styles from "./Accordion.module.css";


function Accordion({
                       className = '',
                       children,
                       ...props
                   }: AccordionProps) {

    const classes = [styles.accordion, className].filter(Boolean).join(' ');

    return (
        <details className={classes} {...props}>
            {children}
        </details>
    )
}

function AccordionHeader({
                             icon,
                             as: Title = 'span',
                             className = '',
                             children,
                             ...props
                         }: AccordionHeaderProps) {

    const classes = [styles.accordion_header, className].filter(Boolean).join(' ');

    return (
        <summary className={classes} {...props}>
            <Typography as={Title} className={styles.accordion_header__title}>{children}</Typography>
            <div
                className={[styles.icon, icon === undefined && styles.icon_default].filter(Boolean).join(' ')}
                aria-hidden="true"
            >
                {icon}
            </div>
        </summary>
    );
}

function AccordionContent({
                              className = '',
                              children,
                              ...props
                          }: AccordionContentProps) {

    const classes = [styles.accordion_content, className].filter(Boolean).join(' ');

    return (
        <div className={classes} {...props}>
            {children}
        </div>
    );
}

Accordion.Header = AccordionHeader;
Accordion.Content = AccordionContent;
export {Accordion};

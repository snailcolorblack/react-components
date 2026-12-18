// useMountGate.ts

/* -------------------------------------------------------------------------- */
/*  КОГДА РИСОВАТЬ СОДЕРЖИМОЕ НАКЛАДНОГО БЛОКА                                 */
/*                                                                            */
/*  Один ответ на три стратегии монтажа — общий для Popover, Select           */
/*  и Dropdown:                                                               */
/*                                                                            */
/*      eager — содержимое в разметке всегда. SSR отдаёт его в HTML,          */
/*              поисковик видит, Ctrl+F находит. Цена — узлы закрытого         */
/*              блока живут и согласовываются React впустую (см. useLinger).   */
/*      lazy  — ничего до первого открытия; дальше остаётся смонтированным.   */
/*              Прокрутка и введённый текст переживают закрытие. Для тяжёлого  */
/*              содержимого, которое открывают часто.                         */
/*      open  — только пока открыт, с доживанием анимации ухода (useLinger):  */
/*              снять детей в миг закрытия — значит показать, как уезжает      */
/*              пустая коробка. Для самого тяжёлого; состояние при каждом      */
/*              закрытии сбрасывается.                                         */
/*                                                                            */
/*  Хуки зовутся безусловно, поэтому все три ветки считаются всегда, а режим   */
/*  лишь выбирает ответ. В eager/lazy useLinger получает open = undefined,     */
/*  его эффект выходит сразу — ни слушателей, ни кадров ожидания.              */
/* -------------------------------------------------------------------------- */

import {useState, type RefObject} from 'react';
import {useLinger} from './useLinger.ts';
import type {MountMode} from '../components/Popover/Popover.interface.ts';

export type {MountMode};

/**
 * Рисовать ли гейтируемое содержимое сейчас.
 *
 * @param mode  стратегия монтажа
 * @param open  открыт ли блок (нужен только `lazy` и `open`)
 * @param node  узел, у которого `open`-режим спрашивает про анимацию ухода
 */
export function useMountGate(mode: MountMode, open: boolean, node: RefObject<HTMLElement | null>) {
    const [latched, setLatched] = useState(false);
    const live = useLinger(mode === 'open' ? open : undefined, node);

    /* Подстройка состояния под изменившийся проп, а не эффект: первое
       открытие обязано попасть в этот же кадр, иначе содержимое опоздает. */
    if (mode === 'lazy' && open && !latched) setLatched(true);

    if (mode === 'eager') return true;
    if (mode === 'lazy') return latched;

    return live;
}

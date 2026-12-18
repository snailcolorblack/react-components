import {useState} from 'react';
import {Button} from '../Button/Button';
import {Typography} from '../Typography/Typography';
import {Popover} from './Popover';
import type {Meta, StoryObj} from '@storybook/react-vite';

/*
 * Проба монтажа: засекает время своего появления и считает, сколько раз
 * её вообще смонтировали. По ней видно разницу режимов mount — eager
 * монтируется один раз сразу, lazy при первом открытии и дальше живёт,
 * open пересоздаётся на каждое открытие (счётчик растёт, время обновляется).
 */
let mounts = 0;

function MountProbe() {
    const [info] = useState(() => ({at: new Date().toLocaleTimeString(), n: ++mounts}));

    return (
        <Typography as="p">
            Смонтировано в {info.at} (всего раз: {info.n}).
        </Typography>
    );
}

const meta = {
    title: 'Слои/Popover',
    component: Popover,
    args: {label: 'Поповер', id: 'story-popover'},
    argTypes: {
        placement: {control: 'inline-radio', options: ['block-end', 'block-start', 'inline-end', 'inline-start']},
        popover: {control: 'inline-radio', options: ['auto', 'manual', 'hint']},
        mount: {control: 'inline-radio', options: ['eager', 'lazy', 'open']},
    },
    parameters: {
        docs: {description: {component: `Нативный \`popover\`: верхний слой (не режется \`overflow\` и не спорит с \`z-index\`),
Esc, закрытие кликом мимо, возврат фокуса и вытеснение соседнего \`auto\`-поповера.
Позиция — на CSS anchor positioning, с переворотом у края экрана.

Своей роли компонент не ставит: \`<div popover>\` попадает в дерево доступности как
generic. Задайте её сами под содержимое и обязательно дайте \`label\` — иначе область
останется безымянной.`}},
    },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * `popover="auto"`: Esc и клик мимо закрывают его сами, фокус
 * возвращается на кнопку, одновременно открыт только один. Всё это
 * делает браузер.
 */
export const Базовый: Story = {
    render: args => <>
        <Button popoverTarget="story-popover" variant="OUTLINE">Открыть</Button>
        <Popover {...args} id="story-popover">
            <Typography as="p">Содержимое поповера. Нажмите Esc или мимо.</Typography>
        </Popover>
    </>,
};

export const Сбоку: Story = {
    args: {placement: 'inline-end', id: 'story-popover-side'},
    render: args => <>
        <Button popoverTarget="story-popover-side" variant="OUTLINE">Открыть сбоку</Button>
        <Popover {...args} id="story-popover-side">
            <Typography as="p">Если справа не хватит места, браузер перевернёт его сам.</Typography>
        </Popover>
    </>,
};

/** `manual` не реагирует ни на Esc, ни на клик мимо: закрывает только кнопка. */
export const Ручной: Story = {
    args: {popover: 'manual', id: 'story-popover-manual'},
    render: args => <>
        <Button popoverTarget="story-popover-manual" variant="OUTLINE">Открыть ручной</Button>
        <Popover {...args} id="story-popover-manual">
            <Typography as="p">Закройте кнопкой ниже.</Typography>
            <Button popoverTarget="story-popover-manual" popoverTargetAction="hide">Закрыть</Button>
        </Popover>
    </>,
};

/**
 * `mount="lazy"`: содержимого нет в разметке до первого открытия, дальше оно
 * остаётся смонтированным. Откройте и закройте несколько раз — время и счётчик
 * в пробе не меняются: смонтировали её один раз, при первом открытии.
 *
 * Для тяжёлых панелей (медиа, большие формы), которые открывают часто.
 */
export const ЛенивыйПриОткрытии: Story = {
    args: {mount: 'lazy', id: 'story-popover-lazy'},
    render: args => <>
        <Button popoverTarget="story-popover-lazy" variant="OUTLINE">Открыть лениво</Button>
        <Popover {...args} id="story-popover-lazy"><MountProbe/></Popover>
    </>,
};

/**
 * `mount="open"`: содержимое живёт только пока поповер открыт, а при закрытии
 * размонтируется — с доживанием анимации ухода (как у Dialog). Откройте
 * и закройте несколько раз: счётчик в пробе растёт, время обновляется —
 * содержимое пересоздаётся каждый раз, и его состояние сбрасывается.
 *
 * Для самого тяжёлого содержимого, которому сброс состояния не вредит.
 */
export const ТолькоПокаОткрыт: Story = {
    args: {mount: 'open', id: 'story-popover-open'},
    render: args => <>
        <Button popoverTarget="story-popover-open" variant="OUTLINE">Открыть</Button>
        <Popover {...args} id="story-popover-open"><MountProbe/></Popover>
    </>,
};

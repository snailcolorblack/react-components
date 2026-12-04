import {Alert} from './Alert';
import type {Meta, StoryObj} from '@storybook/react-vite';

/* Демо-значки живут в сторис: компонент не несёт собственного набора. */
function Mark({shape}: {shape: 'ok' | 'warn' | 'error'}) {
    const paths = {
        ok: <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>,
        warn: <path d="M10 3l8 14H2z M10 8v4 M10 15h.01" stroke="currentColor" strokeWidth="2" fill="none"/>,
        error: <path d="M10 2a8 8 0 100 16 8 8 0 000-16z M7 7l6 6 M13 7l-6 6" stroke="currentColor" strokeWidth="2" fill="none"/>,
    };

    return <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">{paths[shape]}</svg>;
}

const meta = {
    title: 'Сообщения/Alert',
    component: Alert,
    args: {children: 'Срок действия ключа истекает'},
    argTypes: {variant: {control: 'inline-radio', options: [undefined, 'SUCCESS', 'WARNING', 'ERROR']}},
    parameters: {
        docs: {description: {component: `Плашка с сообщением. Без \`live\` это просто оформление: замерено — в дереве
доступности generic без роли, текст читается в обычном порядке.

\`live\` превращает её в живой регион, и роль выводится из варианта: ERROR получает
\`role="alert"\` (assertive, перебивает чтение), остальные — \`role="status"\` (polite).
Важно: живой регион должен быть в DOM ДО появления текста, иначе он часто молчит —
держите плашку постоянной, а меняйте содержимое.

Контента компонент не несёт: слово важности задаётся пропом \`label\` (с вариантом
обязателен), значок — пропом \`icon\`. Цвета строятся из одного акцента: заливка 16%,
рамка 85%, тон иконки отдельно.`}},layout: 'padded'},
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Варианты: Story = {
    render: args => (
        <div style={{display: 'grid', gap: '0.75rem', inlineSize: 'min(24rem, calc(100vw - 2rem))'}}>
            <Alert {...args}>Нейтральная плашка</Alert>
            <Alert {...args} variant="SUCCESS" label="Готово.">Данные сохранены</Alert>
            <Alert {...args} variant="WARNING" label="Предупреждение.">Срок действия ключа истекает</Alert>
            <Alert {...args} variant="ERROR" label="Ошибка.">Не удалось сохранить</Alert>
        </div>
    ),
};

/**
 * `live` превращает плашку в живой регион: ERROR получает `role="alert"`
 * (assertive), остальные — `role="status"` (polite). Ставьте его только
 * для сообщений, появившихся в ответ на действие, иначе скринридер будет
 * зачитывать плашку при каждой перерисовке.
 */
export const ЖивойРегион: Story = {
    args: {live: true, variant: 'ERROR', label: 'Ошибка.', children: 'Не удалось сохранить'},
};

/**
 * Значок приходит пропом `icon`. Силуэты у вариантов разные не для
 * красоты: цвет в высоком контрасте подменяет система, а форма остаётся.
 */
export const СоЗначком: Story = {
    render: () => (
        <div style={{display: 'grid', gap: '0.75rem'}}>
            <Alert variant="SUCCESS" label="Готово." icon={<Mark shape="ok"/>}>Черновик сохранён</Alert>
            <Alert variant="WARNING" label="Предупреждение." icon={<Mark shape="warn"/>}>Место на диске заканчивается</Alert>
            <Alert variant="ERROR" label="Ошибка." icon={<Mark shape="error"/>}>Не удалось связаться с сервером</Alert>
        </div>
    ),
};

/** Значок — произвольный `ReactNode`, не обязательно svg. */
export const СвойЗначок: Story = {
    args: {variant: 'SUCCESS', label: 'Готово.', icon: <span aria-hidden="true">✺</span>, children: 'Данные сохранены'},
};

/** Прямой `svg` внутри плашки красится тоном варианта автоматически. */
export const ИконкаВТексте: Story = {
    args: {variant: 'SUCCESS', label: 'Готово.'},
    render: args => (
        <Alert {...args}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Данные сохранены
        </Alert>
    ),
};

/**
 * Без значка вариант держат цвет и слово `label` в начале текста. Слово
 * скрыто от глаз и читается только озвучкой — но в режиме высокого
 * контраста, где цвета подменяет система, плашка без значка показывает его
 * глазами: одного цвета мало (WCAG 1.4.1).
 */
export const ВариантыЦеликом: Story = {
    render: () => (
        <div style={{display: 'grid', gap: '0.75rem'}}>
            <Alert variant="SUCCESS" label="Готово.">Черновик сохранён</Alert>
            <Alert variant="WARNING" label="Предупреждение.">Место на диске заканчивается</Alert>
            <Alert variant="ERROR" label="Ошибка.">Не удалось связаться с сервером</Alert>
        </div>
    ),
};

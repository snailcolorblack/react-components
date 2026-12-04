import {JsonViewer} from './JsonViewer';
import type {Meta, StoryObj} from '@storybook/react-vite';

/* Демо-локаль: подписи кнопок и русская плюрализация счётчика. */
const LABELS = {expand: 'Раскрыть всё', collapse: 'Свернуть всё', copy: 'Копировать', copied: 'Скопировано'};

function amount(length: number, kind: 'object' | 'array') {
    if (kind === 'array') return `${length} шт.`;

    const tens = length % 100;
    const ones = length % 10;
    const word = tens >= 11 && tens <= 14 ? 'полей'
        : ones === 1 ? 'поле'
            : ones >= 2 && ones <= 4 ? 'поля'
                : 'полей';

    return `${length} ${word}`;
}

const ANSWER = {
    name: 'Рубль',
    code: 643,
    active: true,
    closedAt: null,
    rate: {buy: 1.1, sell: 1.2, history: [1.05, 1.08, 1.1]},
    countries: ['RU', 'KZ'],
    empty: {},
    alsoEmpty: [],
};

/** Сотни узлов: тот размер, под который компонент и делался. */
const BIG = {
    accounts: Array.from({length: 60}, (_, index) => ({
        id: index,
        number: `KZ${String(index).padStart(16, '0')}`,
        currency: index % 2 === 0 ? 'KZT' : 'USD',
        balance: index * 1234.5,
        closed: index % 7 === 0,
        owner: {lastName: 'Иванов', name: 'Иван', document: {kind: 'паспорт', number: index}},
    })),
};

const meta = {
    title: 'Данные/JsonViewer',
    component: JsonViewer,
    args: {labels: LABELS, count: amount},
    decorators: [
        Story => (
            <div style={{inlineSize: 'min(44rem, calc(100vw - 4rem))'}}>
                <Story/>
            </div>
        ),
    ],
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component: `Дерево JSON со сворачиванием. Сворачивают нативные \`<details>\` и \`<summary>\`:
клавиатура и роль с состоянием «развёрнут» приходят от платформы, а весь вид свёрнутого
и раскрытого узла держится на правиле \`details[open]\` — состояния в React для этого нет,
и раскрытие не вызывает перерисовки.

Узел — настоящий компонент, а не функция-помощник. Иначе \`useState\` внутри считался бы
по порядку вызова, число вызовов зависело бы от формы данных, и первое же изменение JSON
отдавало бы одному узлу состояние другого.

Запятые рисует разметка, а не \`::after\`: так они попадают в выделение и в копию,
и из просмотра можно вставить кусок как JSON.

Замерено в Chromium 141: дерево из шестидесяти счетов в закрытом виде — 25 элементов
разметки, в раскрытом — 4644, разворачивается целиком за 62мс. Содержимое закрытых веток
по умолчанию не рисуется; цена — поиск по странице их не находит, и для него есть
\`lazy={false}\`.`,
            },
        },
    },
} satisfies Meta<typeof JsonViewer>;

export default meta;

type Story = StoryObj<typeof meta>;

/** По умолчанию раскрыт корень и его прямые дети. */
export const Ответ: Story = {
    args: {value: ANSWER},
};

/** Всё свёрнуто: видно только, сколько внутри. */
export const Свёрнуто: Story = {
    args: {value: ANSWER, defaultDepth: 0},
};

/** Всё раскрыто сразу. */
export const Раскрыто: Story = {
    args: {value: ANSWER, defaultDepth: Infinity},
};

/** Без кнопок: действия над деревом сделаете свои. */
export const БезКнопок: Story = {
    args: {value: ANSWER, toolbar: false},
};

/** Большой ответ. Раскройте всё и посмотрите, как держится. */
export const Большой: Story = {
    args: {value: BIG, defaultDepth: 1},
};

/**
 * `lazy={false}` рисует и закрытые ветки. Тогда их находит поиск
 * по странице — замерено, текст в закрытом `<details>` поиск видит,
 * когда он есть в разметке.
 */
export const ДляПоиска: Story = {
    args: {value: BIG, defaultDepth: 0, lazy: false},
};

/** Счётчик и подписи кнопок — свои. */
export const СвоиПодписи: Story = {
    args: {
        value: ANSWER,
        defaultDepth: 0,
        count: (length, kind) => `${length} ${kind === 'array' ? 'items' : 'keys'}`,
        labels: {expand: 'Expand all', collapse: 'Collapse all', copy: 'Copy', copied: 'Copied'},
    },
};

/** Простое значение в корне — тоже допустимый JSON. */
export const ОдноЗначение: Story = {
    args: {value: 'просто строка', toolbar: false},
};

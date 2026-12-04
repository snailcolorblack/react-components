import {Accordion} from './Accordion';
import type {Meta, StoryObj} from '@storybook/react-vite';

/* Демо-значок: контент задаёт потребитель, библиотека его не несёт. */
function Plus() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 2v12 M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
    );
}

const meta = {
    title: 'Раскрытие/Accordion',
    component: Accordion,
    /*
     * Обёртка с шириной — не украшение. <details> занимает всю ширину
     * места, а #storybook-root сжимается по содержимому (у body
     * в index.css стоит place-items: center, и justify-items в блочном
     * контейнере делает детей сжатыми). Поэтому ширину задавало
     * содержимое, и при раскрытии она менялась вместе с ним: замерено —
     * 208px закрытым и 460px открытым, с подскоком левого края
     * с 488 на 363.
     *
     * Проценты здесь бесполезны: они считались бы от той же плавающей
     * ширины. Единицы окна определённые, поэтому работают.
     */
    decorators: [
        Story => (
            <div style={{inlineSize: 'min(32rem, calc(100vw - 4rem))'}}>
                <Story/>
            </div>
        ),
    ],
    parameters: {
        docs: {description: {component: `Под компонентом нативные \`<details>\` и \`<summary>\`: раскрытие, Enter и Space, роль
с состоянием «развёрнут» и поиск по странице внутри свёрнутого блока — всё браузерное,
состояния в React нет.

Общий \`name\` превращает набор блоков в гармошку, где открыт только один раздел.
Анатомия: \`Accordion > Accordion.Header + Accordion.Content\`, только точечная запись.`}},layout: 'padded'},
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Закрытый: Story = {
    render: args => (
        <Accordion {...args}>
            <Accordion.Header icon={<Plus/>}>Заголовок</Accordion.Header>
            <Accordion.Content>Содержимое может быть любым: текст, поля, картинки.</Accordion.Content>
        </Accordion>
    ),
};

export const Открытый: Story = {
    args: {open: true},
    render: Закрытый.render,
};

/**
 * Общий `name` делает из нескольких `details` гармошку, в которой открыт
 * только один раздел. Это платформа: ни строчки JS.
 */
export const ТолькоОдинОткрыт: Story = {
    render: () => (
        <div style={{display: 'grid', gap: '0.5rem', inlineSize: 'min(28rem, calc(100vw - 2rem))'}}>
            {['Первый', 'Второй', 'Третий'].map(title => (
                <Accordion key={title} name="faq">
                    <Accordion.Header icon={<Plus/>}>{title} раздел</Accordion.Header>
                    <Accordion.Content>Содержимое раздела «{title}».</Accordion.Content>
                </Accordion>
            ))}
        </div>
    ),
};

/** Значок приходит пропом. Он помечен aria-hidden и поворачивается при раскрытии. */
export const СвояИконка: Story = {
    render: () => (
        <Accordion>
            <Accordion.Header icon={<span aria-hidden="true">＋</span>}>Заголовок со своей иконкой</Accordion.Header>
            <Accordion.Content>Поворот считается от исходного положения.</Accordion.Content>
        </Accordion>
    ),
};

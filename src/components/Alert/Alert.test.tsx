import {createRef} from 'react';
import {render, screen} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {Dialog} from '../Dialog/Dialog';
import {Popover} from '../Popover/Popover';
import {Alert} from './Alert';

/* Демо-значок: контент задаёт потребитель, а не компонент. */
function DemoIcon({name}: {name: string}) {
    return (
        <svg data-icon={name} width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
    );
}

describe('Alert', () => {
    it('по умолчанию не является живым регионом', () => {
        render(<Alert>Сообщение</Alert>);
        // статичные алерты не должны зачитываться при монтировании
        expect(screen.queryByRole('alert')).toBeNull();
        expect(screen.queryByRole('status')).toBeNull();
        expect(screen.getByText('Сообщение')).toBeInTheDocument();
    });

    it('live + ERROR даёт assertive role="alert"', () => {
        render(<Alert live variant="ERROR" label="Ошибка.">Ошибка</Alert>);
        expect(screen.getByRole('alert')).toHaveTextContent('Ошибка');
    });

    it('live + остальные варианты дают polite role="status"', () => {
        render(<Alert live variant="SUCCESS" label="Готово.">Готово</Alert>);
        expect(screen.getByRole('status')).toHaveTextContent('Готово');
    });

    it('вариант уезжает в data-атрибут', () => {
        render(<Alert variant="WARNING" label="Предупреждение.">Внимание</Alert>);
        expect(screen.getByText('Внимание')).toHaveAttribute('data-variant', 'WARNING');
    });

    it('принимает ref и сохраняет className', () => {
        const ref = createRef<HTMLDivElement>();
        render(<Alert ref={ref} className="mine">Текст</Alert>);
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
        expect(screen.getByText('Текст')).toHaveClass('mine');
    });

    it('role можно перебить снаружи', () => {
        render(<Alert role="note">Заметка</Alert>);
        expect(screen.getByRole('note')).toBeInTheDocument();
    });
});

describe('Dialog', () => {
    it('рендерит нативный dialog и принимает ref', () => {
        const ref = createRef<HTMLDialogElement>();
        const {container} = render(<Dialog ref={ref}>Контент</Dialog>);
        expect(container.querySelector('dialog')).not.toBeNull();
        expect(ref.current?.tagName).toBe('DIALOG');
    });
});

describe('Popover', () => {
    it('ставит атрибут popover и id для связи с триггером', () => {
        const {container} = render(<Popover id="pop">Контент</Popover>);
        const popover = container.querySelector('#pop');
        expect(popover).toHaveAttribute('popover', 'auto');
    });

    it('режим popover можно поменять', () => {
        const {container} = render(<Popover id="pop" popover="manual">Контент</Popover>);
        expect(container.querySelector('#pop')).toHaveAttribute('popover', 'manual');
    });
});

describe('Alert: вариант не только цветом', () => {
    /*
     * Замерено: до появления слова варианты различались только цветом рамки
     * и фона. Цвет один смысл нести не может (WCAG 1.4.1), и в режиме высокого
     * контраста система его подменяет. Слово важности приходит пропом `label`.
     */
    it('переданное слово важности рендерится для каждого варианта', () => {
        const {rerender} = render(<Alert variant="ERROR" label="Ошибка.">Не сохранилось</Alert>);

        expect(screen.getByText('Ошибка.')).toBeInTheDocument();

        rerender(<Alert variant="WARNING" label="Предупреждение.">Скоро закончится</Alert>);
        expect(screen.getByText('Предупреждение.')).toBeInTheDocument();

        rerender(<Alert variant="SUCCESS" label="Готово.">Сохранено</Alert>);
        expect(screen.getByText('Готово.')).toBeInTheDocument();
    });

    it('слово скрыто от глаз, а значок — от озвучки', () => {
        const {container} = render(
            <Alert variant="ERROR" label="Ошибка." icon={<DemoIcon name="error"/>}>Не сохранилось</Alert>,
        );
        const icon = container.querySelector('[aria-hidden="true"]');

        expect(icon?.querySelector('svg')).not.toBeNull();
        /* Слово вынесено из потока и не занимает места: его видит только озвучка. */
        expect(screen.getByText('Ошибка.')).toHaveStyle({position: 'absolute'});
    });

    it('без варианта ни значка, ни слова', () => {
        const {container} = render(<Alert>Просто сообщение</Alert>);

        expect(container.querySelector('svg')).toBeNull();
        expect(container.querySelector('[aria-hidden="true"]')).toBeNull();
    });

    it('слово остаётся и без значка: озвучке вариант по-прежнему слышен', () => {
        const {container} = render(<Alert variant="ERROR" label="Ошибка.">Не сохранилось</Alert>);

        expect(container.querySelector('svg')).toBeNull();
        expect(screen.getByText('Ошибка.')).toBeInTheDocument();
    });
});

describe('Alert: значок', () => {
    it('по умолчанию значка нет', () => {
        const {container} = render(<Alert variant="SUCCESS" label="Готово.">Сохранено</Alert>);

        expect(container.querySelector('svg')).toBeNull();
        expect(container.querySelector('[aria-hidden="true"]')).toBeNull();
    });

    it('переданный значок показывается и скрыт от озвучки', () => {
        const {container} = render(
            <Alert variant="SUCCESS" label="Готово." icon={<DemoIcon name="ok"/>}>Сохранено</Alert>,
        );
        const icon = container.querySelector('[aria-hidden="true"]');

        expect(icon?.querySelector('svg')).not.toBeNull();
    });

    it('значок — произвольный ReactNode, не только svg', () => {
        render(
            <Alert variant="SUCCESS" label="Готово." icon={<span data-testid="mine">!</span>}>Сохранено</Alert>,
        );

        expect(screen.getByTestId('mine')).toBeInTheDocument();
    });

    it('значок работает и на нейтральной плашке', () => {
        const {container} = render(<Alert icon={<DemoIcon name="info"/>}>Просто сообщение</Alert>);

        expect(container.querySelector('[aria-hidden="true"]')?.querySelector('svg')).not.toBeNull();
    });
});

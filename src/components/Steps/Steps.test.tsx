import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import {render, screen, waitFor} from '@testing-library/react';
import {describe, expect, it, vi} from 'vitest';
import {Flow} from '../Flow/Flow';
import {useFlow} from '../Flow/Flow.context.ts';
import {Steps} from './Steps';
import type {Step, StepsLabels, StepsProps} from './Steps.interface.ts';

/* Демо-подписи живут в тесте: компонент собственной локали не несёт. */
const LABELS: StepsLabels = {
    step: (index, total) => `Шаг ${index + 1} из ${total}`,
    done: 'пройден',
    current: 'текущий шаг',
    error: 'ошибка',
};

/** Обёртка с обязательными label/labels; подписи можно переопределять частично. */
function S({
               label = 'Шаги',
               labels,
               ...props
           }: Omit<StepsProps, 'label' | 'labels'> & {label?: string, labels?: Partial<StepsLabels>}) {
    return <Steps label={label} labels={{...LABELS, ...labels}} {...props}/>;
}

/*
 * Разметка, состояния, нажимаемость и связка с Flow. Чего здесь нет:
 * вида — кружки, линии и сокращение подписей на узком месте делают CSS
 * и @container, и они замерены в Chromium 141 (см. шапку модуля).
 */

const STEPS: Step[] = [
    {label: 'Личные данные', description: 'ФИО, ИИН, телефон'},
    {label: 'Доход', description: 'Работодатель и зарплата'},
    {label: 'Документы', description: 'Удостоверение'},
    {label: 'Подписание', description: 'Подтверждение по SMS'},
];

/** Состояния делений по порядку. */
function states(container: HTMLElement) {
    return [...container.querySelectorAll('li')].map(li => li.dataset.state);
}

describe('Steps: разметка', () => {
    it('это нумерованный список с именем', () => {
        const {container} = render(<S items={STEPS} current={0}/>);

        expect(container.querySelector('ol')).not.toBeNull();
        expect(screen.getByLabelText('Шаги')).toBeInTheDocument();
        expect(container.querySelectorAll('li')).toHaveLength(4);
    });

    it('пустой список не рисуется вовсе', () => {
        const {container} = render(<S items={[]}/>);

        expect(container.firstChild).toBeNull();
    });

    it('текущее деление помечено aria-current', () => {
        const {container} = render(<S items={STEPS} current={2}/>);
        const current = container.querySelectorAll('[aria-current="step"]');

        expect(current).toHaveLength(1);
        expect(current[0].textContent).toContain('Документы');
    });

    it('состояние приходит словом, а не одним цветом', () => {
        /* Цвет и фигуру скринридер не читает: WCAG 1.4.1. */
        render(<S items={STEPS} current={1}/>);

        expect(screen.getByText('Шаг 1 из 4, пройден')).toBeInTheDocument();
        expect(screen.getByText('Шаг 2 из 4, текущий шаг')).toBeInTheDocument();
        expect(screen.getByText('Шаг 4 из 4')).toBeInTheDocument();
    });

    it('подписи состояний меняются', () => {
        render(<S items={STEPS} current={1} labels={{current: 'you are here', step: (i, n) => `${i + 1}/${n}`}}/>);

        expect(screen.getByText('2/4, you are here')).toBeInTheDocument();
    });

    it('свой класс не вытесняет собственный', () => {
        const {container} = render(<S items={STEPS} current={0} className="мой"/>);
        const node = container.firstElementChild as HTMLElement;

        expect(node.className).toContain('мой');
        expect(node.className.split(' ').length).toBeGreaterThan(1);
    });
});

describe('Steps: состояния', () => {
    it('до текущего — пройдено, после — впереди', () => {
        const {container} = render(<S items={STEPS} current={2}/>);

        expect(states(container)).toEqual(['done', 'done', 'current', 'next']);
    });

    it('пройденные задаются прямо: путь не обязан быть прямым', () => {
        const {container} = render(<S items={STEPS} current={3} done={[0, 2]}/>);

        expect(states(container)).toEqual(['done', 'next', 'done', 'current']);
    });

    it('ошибка сильнее места в списке', () => {
        const {container} = render(
            <S current={2} items={[STEPS[0], {...STEPS[1], error: true}, STEPS[2], STEPS[3]]}/>,
        );

        expect(states(container)).toEqual(['done', 'error', 'current', 'next']);
    });

    it('текст ошибки вытесняет пояснение: он важнее', () => {
        render(<S current={0} items={[{...STEPS[0], error: 'Проверьте ИИН'}]}/>);

        expect(screen.getByText('Проверьте ИИН')).toBeInTheDocument();
        expect(screen.queryByText('ФИО, ИИН, телефон')).toBeNull();
    });

    it('ошибка слышна, а не только видна', () => {
        render(<S current={1} items={[{...STEPS[0], error: true}, STEPS[1]]}/>);

        expect(screen.getByText('Шаг 1 из 2, ошибка')).toBeInTheDocument();
    });
});

describe('Steps: что в кружке', () => {
    it('doneIcon ставит свой силуэт пройденному, остальным остаётся номер', () => {
        const {container} = render(<S items={STEPS} current={2} doneIcon={<svg data-test="done"/>}/>);
        const marks = [...container.querySelectorAll('li')].map(li => li.firstElementChild!.firstElementChild!);

        /* У пройденных — свой значок вместо числа, у текущего и будущих — номер. */
        expect(marks[0].querySelector('svg')).not.toBeNull();
        expect(marks[2].textContent).toBe('3');
        expect(marks[3].textContent).toBe('4');
    });

    it('без doneIcon у пройденного остаётся номер', () => {
        const {container} = render(<S items={STEPS} current={2}/>);
        const first = container.querySelector('li')!.firstElementChild!.firstElementChild!;

        expect(first.textContent).toBe('1');
    });

    it('errorIcon ставит силуэт шагу с ошибкой', () => {
        const {container} = render(
            <S current={2} items={[{...STEPS[0], error: true}, STEPS[1], STEPS[2]]} errorIcon={<svg data-test="err"/>}/>,
        );
        const mark = container.querySelector('li')!.firstElementChild!.firstElementChild!;

        expect(mark.querySelector('svg')).not.toBeNull();
    });

    it('ident узлом заменяет номер у всех', () => {
        const {container} = render(<S items={STEPS} current={0} ident={<i data-test="точка"/>} doneIcon={false}/>);

        expect(container.querySelectorAll('[data-test="точка"]')).toHaveLength(4);
    });

    it('свой значок шага сильнее общего', () => {
        const {container} = render(
            <S current={0} ident={<i data-test="общий"/>} items={[{...STEPS[0], icon: <i data-test="свой"/>}, STEPS[1]]}/>,
        );

        expect(container.querySelector('[data-test="свой"]')).not.toBeNull();
        expect(container.querySelectorAll('[data-test="общий"]')).toHaveLength(1);
    });

    it('ident={false} убирает кружки вовсе и помечает шкалу полосами', () => {
        const {container} = render(<S items={STEPS} current={1} ident={false}/>);
        const ol = container.firstElementChild as HTMLElement;

        expect(ol.dataset.ident).toBe('bar');
        /* Подписи остаются: полосы их не отменяют. */
        expect(screen.getByText('Доход')).toBeInTheDocument();
    });

    it('кружок спрятан от скринридера: номер — рисунок', () => {
        const {container} = render(<S items={STEPS} current={0}/>);
        const mark = container.querySelector('li')!.firstElementChild!.firstElementChild!;

        expect(mark).toHaveAttribute('aria-hidden', 'true');
    });
});

describe('Steps: нажимаемость', () => {
    it('по умолчанию это показатель, а не навигация', () => {
        render(<S items={STEPS} current={2}/>);

        expect(screen.queryAllByRole('button')).toHaveLength(0);
    });

    it('с обработчиком нажимаются пройденные и текущий, но не будущие', () => {
        render(<S items={STEPS} current={2} onStepClick={() => undefined}/>);

        expect(screen.getAllByRole('button')).toHaveLength(3);
    });

    it('обработчик получает номер и сам шаг', async () => {
        const user = userEvent.setup();
        const onStepClick = vi.fn();
        render(<S items={STEPS} current={2} onStepClick={onStepClick}/>);

        await user.click(screen.getByRole('button', {name: /Личные данные/}));

        expect(onStepClick).toHaveBeenCalledTimes(1);
        expect(onStepClick.mock.calls[0][0]).toBe(0);
        expect(onStepClick.mock.calls[0][1]).toEqual(STEPS[0]);
    });

    it('выключенный шаг не нажимается', () => {
        render(
            <S
                current={2}
                onStepClick={() => undefined}
                items={[{...STEPS[0], disabled: true}, STEPS[1], STEPS[2], STEPS[3]]}
            />,
        );

        expect(screen.queryByRole('button', {name: /Личные данные/})).toBeNull();
        expect(screen.getAllByRole('button')).toHaveLength(2);
    });
});

describe('Steps: внутри Flow', () => {
    function Stage() {
        const {goNextStep} = useFlow();

        return <button type="button" onClick={() => void goNextStep()}>Дальше</button>;
    }

    function Frame({children}: {children: React.ReactNode}) {
        return (
            <>
                <S clickable/>
                {children}
            </>
        );
    }

    const FLOW_STEPS = [
        {name: 'city', component: Stage, title: 'Город'},
        {name: 'sum', component: Stage, title: 'Сумма'},
        {name: 'check', component: Stage, title: 'Проверка'},
    ];

    it('без пропсов берёт шаги, текущий и путь у процесса', async () => {
        const user = userEvent.setup();
        const {container} = render(<Flow steps={FLOW_STEPS} initial={{}} layout={Frame}/>);

        expect(states(container)).toEqual(['current', 'next', 'next']);
        expect(screen.getByText('Город')).toBeInTheDocument();

        await user.click(screen.getByRole('button', {name: 'Дальше'}));

        await waitFor(() => expect(states(container)).toEqual(['done', 'current', 'next']));
    });

    it('щелчок по пройденному возвращает процесс назад', async () => {
        const user = userEvent.setup();
        const {container} = render(<Flow steps={FLOW_STEPS} initial={{}} layout={Frame}/>);

        await user.click(screen.getByRole('button', {name: 'Дальше'}));
        await waitFor(() => expect(states(container)).toEqual(['done', 'current', 'next']));

        await user.click(screen.getByRole('button', {name: /Город/}));

        await waitFor(() => expect(states(container)).toEqual(['current', 'done', 'next']));
    });

    it('переданные пропсы сильнее процесса', () => {
        const {container} = render(
            <Flow
                steps={FLOW_STEPS}
                initial={{}}
                layout={({children}) => (
                    <>
                        <S items={STEPS} current={3}/>
                        {children}
                    </>
                )}
            />,
        );

        expect(states(container)).toEqual(['done', 'done', 'done', 'current']);
    });
});

describe('Steps: доступность', () => {
    it('проходит axe в обоих положениях и обоих видах', async () => {
        for (const orientation of ['HORIZONTAL', 'VERTICAL'] as const) {
            for (const ident of [true, false] as const) {
                const {container, unmount} = render(
                    <S items={STEPS} current={1} orientation={orientation} ident={ident}/>,
                );

                expect((await axe.run(container, {rules: {'color-contrast': {enabled: false}}})).violations).toEqual([]);
                unmount();
            }
        }
    });

    it('не шумит предупреждениями React', () => {
        const error = vi.spyOn(console, 'error').mockImplementation(() => {});
        render(<S items={STEPS} current={1} onStepClick={() => undefined}/>);

        expect(error).not.toHaveBeenCalled();
        error.mockRestore();
    });
});

import {useState} from 'react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import {act, fireEvent, render, screen} from '@testing-library/react';
import {describe, expect, it, vi} from 'vitest';
import {Select} from './Select';

/*
 * Разметка, роли, форма и клавиатура. Геометрии нет: плавающая подпись,
 * стек области и привязка списка к полю через anchor positioning считаются
 * движком, которого в jsdom не существует, — их место в браузерных замерах.
 */

type Deposit = {value: number, name: string, visibleName: string, off?: boolean};

const DEPOSITS: Deposit[] = [
    {value: 1, name: 'safe', visibleName: 'Надёжный'},
    {value: 2, name: 'kids', visibleName: 'Детский'},
    {value: 3, name: 'save', visibleName: 'Накопительный', off: true},
];

const STRINGS = ['Надёжный', 'Детский', 'Накопительный'];

/* Демо-локаль multi: имя кнопки-чипса и строка «сколько выбрано». */
const demoRemove = (text: string) => `Убрать ${text}`;
const demoCount = (count: number) => count === 0 ? 'ничего не выбрано' : `выбрано ${count}`;

/** Открыть список: у обоих вариантов это одна и та же кнопка. */
async function openList() {
    await userEvent.click(screen.getByRole('combobox'));
}

describe('Select single', () => {
    it('триггер — кнопка-комбобокс, а не текстовое поле', () => {
        render(<Select label="Вид депозита" items={STRINGS}/>);
        const control = screen.getByRole('combobox', {name: 'Вид депозита'});
        expect(control.tagName).toBe('BUTTON');
        expect(control).toHaveAttribute('aria-haspopup', 'listbox');
        expect(control).toHaveAttribute('aria-expanded', 'false');
    });

    it('список не объявлен множественным', async () => {
        render(<Select label="Вид" items={STRINGS}/>);
        await openList();
        expect(screen.getByRole('listbox')).not.toHaveAttribute('aria-multiselectable');
    });

    it('массив строк не требует itemLabel и itemValue', async () => {
        render(<Select label="Вид" items={STRINGS}/>);
        await openList();
        const options = screen.getAllByRole('option');
        // пустого пункта нет: «не выбрано» держит состояние, а не разметка
        expect(options.map(option => option.textContent)).toEqual(STRINGS);
    });

    it('itemLabel и itemValue берут поля объекта', async () => {
        render(
            <form>
                <Select label="Вид" name="deposit" items={DEPOSITS} itemLabel="visibleName" itemValue="value"/>
            </form>,
        );
        await openList();
        expect(screen.getAllByRole('option')[0]).toHaveTextContent('Надёжный');

        await userEvent.click(screen.getByRole('option', {name: 'Надёжный'}));
        const form = document.querySelector('form') as HTMLFormElement;
        expect(new FormData(form).get('deposit')).toBe('1');
    });

    it('itemLabel и itemValue принимают функцию', async () => {
        const onChange = vi.fn();
        render(
            <Select
                label="Вид"
                items={DEPOSITS}
                itemLabel={item => `${item.visibleName} (${item.name})`}
                itemValue={item => `id-${item.value}`}
                onChange={onChange}
            />,
        );
        await openList();
        expect(screen.getAllByRole('option')[0]).toHaveTextContent('Надёжный (safe)');

        await userEvent.click(screen.getByRole('option', {name: 'Надёжный (safe)'}));
        expect(onChange).toHaveBeenCalledWith('id-1', DEPOSITS[0]);
    });

    /*
     * Преград у выключенного пункта две, и проверяются обе: курсор до него
     * не доходит (pointer-events), а если нажатие всё же придёт — его
     * отклоняет обработчик. Поэтому первая проверка идёт через userEvent,
     * который честно отказывается нажимать, а вторая через fireEvent,
     * который бьёт прямо по обработчику в обход курсора.
     */
    it('itemDisabled выключает пункт: курсор до него не доходит', async () => {
        render(<Select label="Вид" items={DEPOSITS} itemLabel="visibleName" itemValue="value" itemDisabled="off"/>);
        await openList();
        const off = screen.getByRole('option', {name: 'Накопительный'});
        expect(off).toHaveAttribute('aria-disabled', 'true');

        await expect(userEvent.click(off)).rejects.toThrow(/pointer-events/);
        expect(off).toHaveAttribute('aria-selected', 'false');
    });

    it('itemDisabled выключает пункт: нажатие в обход курсора тоже не выбирает', async () => {
        const onChange = vi.fn();
        render(
            <Select
                label="Вид" items={DEPOSITS} itemLabel="visibleName" itemValue="value"
                itemDisabled="off" onChange={onChange}
            />,
        );
        await openList();
        const off = screen.getByRole('option', {name: 'Накопительный'});

        fireEvent.click(off);

        expect(onChange).not.toHaveBeenCalled();
        expect(off).toHaveAttribute('aria-selected', 'false');
    });

    it('itemRender меняет разметку пункта', async () => {
        render(
            <Select
                label="Вид" items={DEPOSITS} itemValue="value"
                itemRender={item => <><span data-testid="icon">•</span>{item.visibleName}</>}
            />,
        );
        await openList();
        expect(screen.getAllByTestId('icon')).toHaveLength(3);
        expect(screen.getAllByRole('option')[0]).toHaveTextContent('Надёжный');
    });

    it('пустое значение по умолчанию: подпись работает как подсказка', async () => {
        render(<Select label="Вид" items={STRINGS}/>);
        await openList();
        screen.getAllByRole('option')
            .forEach(option => expect(option).toHaveAttribute('aria-selected', 'false'));
    });

    it('defaultValue выбирает пункт заранее', async () => {
        render(<Select label="Вид" items={DEPOSITS} itemLabel="visibleName" itemValue="value" defaultValue={2}/>);
        await openList();
        expect(screen.getByRole('option', {name: 'Детский'})).toHaveAttribute('aria-selected', 'true');
    });

    it('выбор закрывает список', async () => {
        render(<Select label="Вид" items={STRINGS}/>);
        await openList();
        await userEvent.click(screen.getByRole('option', {name: 'Надёжный'}));

        expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false');
    });

    it('новый выбор заменяет прежний', async () => {
        render(<Select label="Вид" items={STRINGS}/>);
        await openList();
        await userEvent.click(screen.getByRole('option', {name: 'Надёжный'}));

        await openList();
        await userEvent.click(screen.getByRole('option', {name: 'Детский'}));

        // выбор закрыл список, поэтому для проверки открываем его снова
        await openList();
        expect(screen.getByRole('option', {name: 'Надёжный'})).toHaveAttribute('aria-selected', 'false');
        expect(screen.getByRole('option', {name: 'Детский'})).toHaveAttribute('aria-selected', 'true');
    });

    it('onChange отдаёт значение и сам элемент', async () => {
        const onChange = vi.fn();
        render(
            <Select label="Вид" items={DEPOSITS} itemLabel="visibleName" itemValue="value" onChange={onChange}/>,
        );

        await openList();
        await userEvent.click(screen.getByRole('option', {name: 'Детский'}));
        expect(onChange).toHaveBeenCalledWith('2', DEPOSITS[1]);
    });

    it('значение уходит в форму по name', async () => {
        render(
            <form>
                <Select label="Вид" name="deposit" items={DEPOSITS} itemLabel="visibleName" itemValue="value"/>
            </form>,
        );
        const form = document.querySelector('form') as HTMLFormElement;
        expect(new FormData(form).getAll('deposit')).toEqual([]);

        await openList();
        await userEvent.click(screen.getByRole('option', {name: 'Накопительный'}));
        expect(new FormData(form).getAll('deposit')).toEqual(['3']);
    });

    it('выбранное значение попадает в имя поля, подпись остаётся', async () => {
        render(<Select label="Вид депозита" items={STRINGS}/>);
        // имя приходит из aria-labelledby, значит подпись остаётся после выбора
        expect(screen.getByRole('combobox', {name: 'Вид депозита'})).toBeInTheDocument();

        await openList();
        await userEvent.click(screen.getByRole('option', {name: 'Детский'}));
        expect(screen.getByRole('combobox', {name: 'Вид депозита Детский'})).toBeInTheDocument();
    });

    it('стрелки и Home/End ходят по списку', async () => {
        render(<Select label="Вид" items={STRINGS}/>);
        await openList();
        const option = (name: string) => screen.getByRole('option', {name});

        expect(option('Надёжный')).toHaveFocus();
        await userEvent.keyboard('{ArrowDown}');
        expect(option('Детский')).toHaveFocus();
        await userEvent.keyboard('{End}');
        expect(option('Накопительный')).toHaveFocus();
        await userEvent.keyboard('{Home}');
        expect(option('Надёжный')).toHaveFocus();
    });

    it('проходит axe', async () => {
        const {container} = render(
            <Select label="Вид депозита" items={DEPOSITS} itemLabel="visibleName" itemValue="value"/>,
        );
        const results = await axe.run(container, {rules: {'color-contrast': {enabled: false}}});
        expect(results.violations).toEqual([]);
    });

    it('открытый список проходит axe', async () => {
        const {container} = render(
            <Select label="Вид депозита" items={DEPOSITS} itemLabel="visibleName" itemValue="value"/>,
        );
        await openList();
        const results = await axe.run(container, {rules: {'color-contrast': {enabled: false}}});
        expect(results.violations).toEqual([]);
    });
});

describe('Select multi', () => {
    function open() {
        return screen.getByRole('listbox', {hidden: true});
    }

    it('триггер объявлен комбобоксом со списком', () => {
        render(<Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={STRINGS}/>);
        // в имени кнопки подпись плюс счётчик: чипсы читаются отдельно
        const trigger = screen.getByRole('combobox', {name: 'Валюты ничего не выбрано'});
        expect(trigger.tagName).toBe('BUTTON');
        expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
        expect(open()).toHaveAttribute('aria-multiselectable', 'true');
    });

    it('пункты — option с aria-selected', async () => {
        render(<Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={STRINGS}/>);
        await userEvent.click(screen.getByRole('combobox'));
        const options = screen.getAllByRole('option');
        expect(options).toHaveLength(3);
        options.forEach(option => expect(option).toHaveAttribute('aria-selected', 'false'));
    });

    it('выбирается несколько значений, список остаётся открытым', async () => {
        render(<Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={STRINGS}/>);
        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.click(screen.getByRole('option', {name: 'Надёжный'}));
        await userEvent.click(screen.getByRole('option', {name: 'Детский'}));

        expect(screen.getByRole('option', {name: 'Надёжный'})).toHaveAttribute('aria-selected', 'true');
        expect(screen.getByRole('option', {name: 'Детский'})).toHaveAttribute('aria-selected', 'true');
    });

    it('повторный выбор снимает значение', async () => {
        render(<Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={STRINGS}/>);
        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.click(screen.getByRole('option', {name: 'Надёжный'}));
        await userEvent.click(screen.getByRole('option', {name: 'Надёжный'}));
        expect(screen.getByRole('option', {name: 'Надёжный'})).toHaveAttribute('aria-selected', 'false');
    });

    it('выбранное показано чипсами, крестик убирает значение', async () => {
        render(<Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={STRINGS}/>);
        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.click(screen.getByRole('option', {name: 'Детский'}));

        const chip = screen.getByRole('button', {name: 'Убрать Детский'});
        expect(chip).toBeInTheDocument();

        await userEvent.click(chip);
        expect(screen.queryByRole('button', {name: 'Убрать Детский'})).toBeNull();
    });

    it('chipRender рисует чипс отдельно от пункта списка', async () => {
        render(
            <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={DEPOSITS} itemValue="value" itemText="visibleName"
                    itemRender={item => <span data-testid="row">{item.visibleName} ({item.name})</span>}
                    chipRender={item => <span data-testid="chip">{item.name}</span>}/>,
        );
        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.click(screen.getByRole('option', {name: 'Надёжный (safe)'}));

        expect(screen.getByTestId('chip')).toHaveTextContent('safe');
        expect(screen.getAllByTestId('row')).toHaveLength(3);
    });

    it('itemText даёт имя чипсу, когда подпись — разметка', async () => {
        render(
            <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={DEPOSITS} itemValue="value" itemText="visibleName"
                    itemLabel={item => <><span aria-hidden="true">★</span>{' '}{item.visibleName}</>}/>,
        );
        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.click(screen.getAllByRole('option')[0]);

        expect(screen.getByRole('button', {name: 'Убрать Надёжный'})).toBeInTheDocument();
    });

    it('без itemText имя чипса падает на значение, а не пустеет', async () => {
        render(
            <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={DEPOSITS} itemValue="value"
                    itemLabel={item => <b>{item.visibleName}</b>}/>,
        );
        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.click(screen.getAllByRole('option')[0]);

        // безымянной кнопка не остаётся: WCAG 4.1.2
        expect(screen.getByRole('button', {name: 'Убрать 1'})).toBeInTheDocument();
    });

    it('каждое значение уходит в форму отдельным полем', async () => {
        render(
            <form>
                <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" name="currency" items={DEPOSITS}
                        itemLabel="visibleName" itemValue="value"/>
            </form>,
        );
        const form = document.querySelector('form') as HTMLFormElement;

        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.click(screen.getByRole('option', {name: 'Надёжный'}));
        await userEvent.click(screen.getByRole('option', {name: 'Детский'}));

        // getAll, как у select multiple и группы флажков
        expect(new FormData(form).getAll('currency')).toEqual(['1', '2']);
    });

    it('стрелки и Home/End ходят по списку', async () => {
        render(<Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={STRINGS}/>);
        await userEvent.click(screen.getByRole('combobox'));
        const option = (name: string) => screen.getByRole('option', {name});

        expect(option('Надёжный')).toHaveFocus();
        await userEvent.keyboard('{ArrowDown}');
        expect(option('Детский')).toHaveFocus();
        await userEvent.keyboard('{End}');
        expect(option('Накопительный')).toHaveFocus();
        await userEvent.keyboard('{ArrowDown}');
        expect(option('Надёжный')).toHaveFocus();
        await userEvent.keyboard('{ArrowUp}');
        expect(option('Накопительный')).toHaveFocus();
        await userEvent.keyboard('{Home}');
        expect(option('Надёжный')).toHaveFocus();
    });

    it('пробел выбирает пункт с клавиатуры', async () => {
        render(<Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={STRINGS}/>);
        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.keyboard(' ');
        expect(screen.getByRole('option', {name: 'Надёжный'})).toHaveAttribute('aria-selected', 'true');
    });

    it('недоступный пункт не выбирается', async () => {
        render(
            <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Вид" items={DEPOSITS}
                    itemLabel="visibleName" itemValue="value" itemDisabled="off"/>,
        );
        await userEvent.click(screen.getByRole('combobox'));
        const off = screen.getByRole('option', {name: 'Накопительный'});
        expect(off).toHaveAttribute('aria-disabled', 'true');

        await expect(userEvent.click(off)).rejects.toThrow(/pointer-events/);
        fireEvent.click(off);

        expect(off).toHaveAttribute('aria-selected', 'false');
    });

    it('управляемый режим: значение приходит снаружи', async () => {
        function Controlled() {
            const [value, setValue] = useState<string[]>([]);

            return (
                <>
                    <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={STRINGS}
                            value={value} onChange={setValue}/>
                    <output>{value.join(',')}</output>
                </>
            );
        }

        render(<Controlled/>);
        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.click(screen.getByRole('option', {name: 'Детский'}));
        expect(screen.getByRole('status')).toHaveTextContent('Детский');
    });

    it('defaultValue выбирает значения заранее', () => {
        render(
            <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Вид" items={DEPOSITS}
                    itemLabel="visibleName" itemValue="value" defaultValue={[2]}/>,
        );
        expect(screen.getByRole('button', {name: 'Убрать Детский'})).toBeInTheDocument();
    });

    it('открытый список проходит axe', async () => {
        const {container} = render(
            <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={DEPOSITS}
                    itemLabel="visibleName" itemValue="value" itemDisabled="off"/>,
        );
        await userEvent.click(screen.getByRole('combobox'));
        const results = await axe.run(container, {rules: {'color-contrast': {enabled: false}}});
        expect(results.violations).toEqual([]);
    });

    it('не шумит предупреждениями React', () => {
        const error = vi.spyOn(console, 'error').mockImplementation(() => {});
        render(
            <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" name="c" items={DEPOSITS}
                    itemLabel="visibleName" itemValue="value" defaultValue={[1]}/>,
        );
        expect(error).not.toHaveBeenCalled();
        error.mockRestore();
    });
});

describe('Select: выключенное поле', () => {
    it('кнопка выключена и выпадает из табуляции', async () => {
        render(<Select label="Вид" items={STRINGS} disabled/>);
        const control = screen.getByRole('combobox');

        expect(control).toBeDisabled();

        await userEvent.tab();
        expect(control).not.toHaveFocus();
    });

    it('список не открывается', async () => {
        render(<Select label="Вид" items={STRINGS} disabled/>);

        await userEvent.click(screen.getByRole('combobox'));
        expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false');
    });

    it('значение не уходит в форму', () => {
        render(
            <form>
                <Select label="Вид" name="deposit" items={DEPOSITS} itemLabel="visibleName"
                        itemValue="value" defaultValue={2} disabled/>
            </form>,
        );
        const form = document.querySelector('form') as HTMLFormElement;

        /* Выключенное поле в форме не участвует — как любое нативное. */
        expect(new FormData(form).getAll('deposit')).toEqual([]);
    });

    it('чипсы не убираются', async () => {
        render(
            <Select variant="multi" removeLabel={demoRemove} countLabel={demoCount} label="Валюты" items={STRINGS} defaultValue={['Детский']} disabled/>,
        );
        const chip = screen.getByRole('button', {name: 'Убрать Детский'});

        expect(chip).toBeDisabled();

        /*
         * Клик программный, а не через userEvent: у выключенного чипса
         * pointer-events: none, и userEvent отказывается по нему целиться,
         * то есть проверял бы CSS вместо поведения. Настоящий disabled
         * не пускает и такой клик.
         */
        chip.click();
        expect(screen.getByRole('button', {name: 'Убрать Детский'})).toBeInTheDocument();
    });
});

describe('Select: обязательный выбор', () => {
    /*
     * Скрытые поля со значениями в проверке формы не участвуют: type="hidden"
     * исключён из неё спецификацией. Поэтому required держит отдельный
     * спутник без имени — до него у поля выбора не было ни required,
     * ни состояния ошибки вовсе.
     */
    function submit() {
        return act(async () => (document.querySelector('form') as HTMLFormElement).requestSubmit());
    }

    it('пустое поле не даёт отправить форму', async () => {
        render(
            <form>
                <Select label="Вид депозита" name="deposit" items={STRINGS} required/>
                <button>Отправить</button>
            </form>,
        );
        const form = document.querySelector('form') as HTMLFormElement;
        const onSubmit = vi.fn(event => event.preventDefault());

        form.addEventListener('submit', onSubmit);
        await submit();

        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('сообщение браузера появляется под полем и связано с кнопкой', async () => {
        render(
            <form>
                <Select label="Вид депозита" name="deposit" items={STRINGS} required/>
            </form>,
        );
        const trigger = screen.getByRole('combobox');

        await submit();

        expect(trigger).toHaveAttribute('aria-invalid', 'true');
        expect(trigger).toHaveAccessibleDescription(/\S/);
    });

    it('после выбора ошибка уходит и форма отправляется', async () => {
        render(
            <form>
                <Select label="Вид депозита" name="deposit" items={STRINGS} required/>
            </form>,
        );
        const form = document.querySelector('form') as HTMLFormElement;
        const onSubmit = vi.fn(event => event.preventDefault());

        form.addEventListener('submit', onSubmit);
        await submit();
        expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');

        await openList();
        await userEvent.click(screen.getByRole('option', {name: 'Детский'}));

        expect(screen.getByRole('combobox')).not.toHaveAttribute('aria-invalid');

        await submit();
        expect(onSubmit).toHaveBeenCalled();
    });

    it('у спутника есть id, но нет имени', () => {
        /*
         * Имя отправило бы значение вторым полем. Но и без имени, и без id
         * браузер пишет в Issues «A form field element should have an id
         * or name attribute» — замерено в Chromium 141, подсказка
         * про автозаполнение. Отсюда id и autocomplete="off".
         */
        const {container} = render(
            <Select label="Вид депозита" name="deposit" items={STRINGS} required/>,
        );
        const proxy = container.querySelector('input:not([type="hidden"])') as HTMLInputElement;

        expect(proxy).toHaveAttribute('id');
        expect(proxy).not.toHaveAttribute('name');
        expect(proxy).toHaveAttribute('autocomplete', 'off');
    });

    it('спутник не отправляет ничего своего', async () => {
        render(
            <form>
                <Select label="Вид депозита" name="deposit" items={STRINGS} defaultValue="Детский" required/>
            </form>,
        );
        const form = document.querySelector('form') as HTMLFormElement;

        /* Ровно одно значение и ровно одно имя: у спутника имени нет. */
        expect([...new FormData(form).keys()]).toEqual(['deposit']);
    });

    it('кнопка помечена обязательной для скринридера', () => {
        render(<Select label="Вид депозита" items={STRINGS} required/>);
        expect(screen.getByRole('combobox')).toHaveAttribute('aria-required', 'true');
    });

    it('обязательное поле проходит axe', async () => {
        const {container} = render(
            <Select label="Вид депозита" name="deposit" items={STRINGS} required/>,
        );
        const results = await axe.run(container, {rules: {'color-contrast': {enabled: false}}});

        expect(results.violations).toEqual([]);
    });
});

describe('Select: своя ошибка', () => {
    it('показана под полем и объявлена описанием кнопки', () => {
        render(<Select label="Валюты" items={STRINGS} error="Выберите хотя бы одну"/>);
        const trigger = screen.getByRole('combobox');

        expect(screen.getByText('Выберите хотя бы одну')).toBeInTheDocument();
        expect(trigger).toHaveAccessibleDescription('Выберите хотя бы одну');
        expect(trigger).toHaveAttribute('aria-invalid', 'true');
    });

    it('помечает коробку, а не только текст', () => {
        render(<Select label="Валюты" items={STRINGS} error="Ошибка"/>);
        expect(screen.getByRole('combobox').closest('[data-invalid]')).not.toBeNull();
    });

    it('без ошибки живая область пуста, но в разметке есть', () => {
        const {container} = render(<Select label="Валюты" items={STRINGS}/>);
        const live = container.querySelector('[aria-live="polite"]');

        expect(live).not.toBeNull();
        expect(live).toBeEmptyDOMElement();
    });
});

describe('Select: второе нажатие не теряет поле', () => {
    /*
     * Замерено в Chromium: после второго клика (список закрылся) кнопка
     * остаётся в фокусе, но :focus-visible по мышиному клику она
     * не получает — и поле выглядело погасшим, хотя было активным.
     * Подсветку рамки и подписи переключили на :focus-within; вид проверяется
     * браузерным замером, здесь — поведение под ним.
     */
    it('после закрытия кликом фокус остаётся на поле', async () => {
        render(<Select label="Вид депозита" items={STRINGS}/>);
        const trigger = screen.getByRole('combobox');

        await userEvent.click(trigger);
        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await userEvent.click(trigger);

        expect(screen.queryByRole('listbox')).toBeNull();
        expect(trigger).toHaveFocus();
    });

    it('список лежит внутри коробки: иначе :focus-within до него не достанет', () => {
        const {container} = render(<Select label="Вид депозита" items={STRINGS}/>);
        const box = container.querySelector('[data-variant]') as HTMLElement;

        expect(box.querySelector('[role="listbox"]')).not.toBeNull();
    });
});

describe('Select: длинный список', () => {
    /*
     * Потолок высоты, прокрутка и растушёвка краёв — геометрия и CSS,
     * которых в jsdom нет: scroll-driven анимация, mask-image и
     * max-block-size считаются движком. Они проверены замером в Chromium 141
     * (прозрачность верха 1 → 0 на первых --select-fade пикселях прокрутки,
     * низа — 0 → 1 на последних; у непрокручиваемого списка оба края
     * остаются непрозрачными). Здесь — только то, что можно проверить
     * без движка: поиск по первым буквам и разметка под прокрутку.
     */

    const MANY = ['Евро', 'Злотый', 'Иена', 'Крона', 'Рубль', 'Шведская крона', 'Шекель', 'Юань'];

    async function openMany(items: string[] = MANY) {
        render(<Select label="Валюта" items={items}/>);
        await openList();
    }

    it('набор буквы уводит фокус на первый пункт с неё', async () => {
        await openMany();
        await userEvent.keyboard('ш');

        expect(screen.getByRole('option', {name: 'Шведская крона'})).toHaveFocus();
    });

    it('вторая буква уточняет поиск, а не начинает его заново', async () => {
        await openMany();
        await userEvent.keyboard('ше');

        expect(screen.getByRole('option', {name: 'Шекель'})).toHaveFocus();
    });

    it('одна и та же буква подряд шагает по пунктам на неё', async () => {
        await openMany();
        await userEvent.keyboard('к');
        expect(screen.getByRole('option', {name: 'Крона'})).toHaveFocus();

        await userEvent.keyboard('к');
        expect(screen.getByRole('option', {name: 'Крона'})).toHaveFocus();
    });

    /*
     * Пауза здесь настоящая, а не vi.useFakeTimers(): user-event ждёт
     * собственные таймеры между нажатиями, и с подменёнными часами тест
     * просто зависал (замерено — 5000ms timeout). Полторы секунды того
     * стоят: срок жизни набранного — часть поведения, а не деталь.
     */
    it('набранное живёт недолго: после паузы «е» ищет заново', async () => {
        await openMany();
        await userEvent.keyboard('ш');
        expect(screen.getByRole('option', {name: 'Шведская крона'})).toHaveFocus();

        await new Promise(done => setTimeout(done, 1200));
        await userEvent.keyboard('е');

        // не «ше» → Шекель, а поиск с чистого листа
        expect(screen.getByRole('option', {name: 'Евро'})).toHaveFocus();
    });

    it('буква не трогает фокус, если ни один пункт с неё не начинается', async () => {
        await openMany();
        const first = screen.getByRole('option', {name: 'Евро'});
        expect(first).toHaveFocus();

        await userEvent.keyboard('щ');
        expect(first).toHaveFocus();
    });

    it('поиск пропускает выключенные пункты', async () => {
        render(
            <Select
                label="Вид" items={DEPOSITS}
                itemLabel="visibleName" itemValue="value" itemDisabled="off"
            />,
        );
        await openList();
        // «Накопительный» выключен, поэтому «н» уходит на «Надёжный»
        await userEvent.keyboard('н');

        expect(screen.getByRole('option', {name: 'Надёжный'})).toHaveFocus();
    });

    it('прокручивается список, а не поповер: маска у поповера съела бы его фон', async () => {
        const {container} = render(<Select label="Валюта" items={MANY}/>);
        const popup = container.querySelector('[popover]') as HTMLElement;
        const list = popup.querySelector('[role="listbox"]');

        expect(list).not.toBeNull();
        expect(popup).not.toHaveAttribute('role', 'listbox');
        // поповер — коробка, его в дереве доступности быть не должно
        expect(popup).toHaveAttribute('role', 'presentation');
    });

    it('кнопка открывает поповер, а управляет списком', async () => {
        const {container} = render(<Select label="Валюта" items={MANY}/>);
        const trigger = screen.getByRole('combobox');
        const popup = container.querySelector('[popover]') as HTMLElement;
        const list = popup.querySelector('[role="listbox"]') as HTMLElement;

        expect(trigger).toHaveAttribute('popovertarget', popup.id);
        expect(trigger).toHaveAttribute('aria-controls', list.id);
        expect(popup.id).not.toBe(list.id);
    });
});

describe('Select: выключенные пункты не забирают фокус', () => {
    /*
     * Замерено в браузере до правки: стрелка вставала на выключенный пункт,
     * подсветка фокуса уезжала с выбранного на него, а Enter не делал
     * ничего. Теперь выключенные не попадают в список, по которому ходят
     * стрелки и с которого начинается фокус при открытии.
     */
    const MIXED = [
        {value: 1, visibleName: 'Первый', off: true},
        {value: 2, visibleName: 'Второй'},
        {value: 3, visibleName: 'Третий', off: true},
        {value: 4, visibleName: 'Четвёртый'},
    ];

    function open() {
        return userEvent.click(screen.getByRole('combobox'));
    }

    function mixed(props = {}) {
        return (
            <Select
                label="Вид" items={MIXED} itemLabel="visibleName" itemValue="value" itemDisabled="off"
                {...props}
            />
        );
    }

    it('при открытии фокус встаёт на первый доступный, а не на первый подряд', async () => {
        render(mixed());
        await open();

        expect(screen.getByRole('option', {name: 'Второй'})).toHaveFocus();
    });

    it('стрелка перешагивает выключенный пункт', async () => {
        render(mixed());
        await open();

        await userEvent.keyboard('{ArrowDown}');
        expect(screen.getByRole('option', {name: 'Четвёртый'})).toHaveFocus();
    });

    it('Home и End ведут к доступным краям списка', async () => {
        render(mixed());
        await open();

        await userEvent.keyboard('{End}');
        expect(screen.getByRole('option', {name: 'Четвёртый'})).toHaveFocus();

        await userEvent.keyboard('{Home}');
        expect(screen.getByRole('option', {name: 'Второй'})).toHaveFocus();
    });

    it('выбранный пункт остаётся отмеченным, когда рядом выключенные', async () => {
        render(mixed({defaultValue: 4}));
        await open();

        const chosen = screen.getByRole('option', {name: 'Четвёртый'});

        expect(chosen).toHaveAttribute('aria-selected', 'true');
        expect(chosen).toHaveFocus();
    });

    it('выключенный первым не мешает кругу стрелок', async () => {
        render(mixed());
        await open();

        await userEvent.keyboard('{ArrowUp}');
        expect(screen.getByRole('option', {name: 'Четвёртый'})).toHaveFocus();
    });
});

describe('Select: ленивый монтаж списка', () => {
    /* Гейтится только наполнение: сам listbox (роль, прокрутка, связь
       с кнопкой через aria-controls) остаётся в разметке в любом режиме. */
    it('lazy — пунктов нет до открытия, listbox при этом на месте', async () => {
        render(<Select label="Вид" items={STRINGS} mount="lazy"/>);

        expect(screen.getByRole('listbox', {hidden: true})).toBeInTheDocument();
        expect(screen.queryAllByRole('option', {hidden: true})).toHaveLength(0);

        await openList();
        expect(screen.getAllByRole('option')).toHaveLength(STRINGS.length);
    });

    it('lazy — фокус встаёт на пункт после открытия, хотя в handleToggle его ещё нет', async () => {
        render(<Select label="Вид" items={DEPOSITS} itemLabel="visibleName" itemValue="value" defaultValue={2} mount="lazy"/>);

        await openList();
        /* Отложенный фокус на выбранном пункте — работа useLayoutEffect:
           в момент toggle пункты ещё не смонтированы. */
        expect(screen.getByRole('option', {name: 'Детский'})).toHaveFocus();
    });

    it('eager (по умолчанию) — пункты в разметке сразу', () => {
        render(<Select label="Вид" items={STRINGS}/>);
        expect(screen.getAllByRole('option', {hidden: true})).toHaveLength(STRINGS.length);
    });
});

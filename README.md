# react-components

Под каждым компонентом настоящий HTML-элемент (`<button>`, `<dialog>`, `<details>`,
`<input>`, Popover API, Invoker Commands, `@property`-токены), а код добавляет
только то, чего в платформе нет. Отсюда три следствия: доступность (WCAG)
идёт по умолчанию, состояния минимум, а вес — маленький.

- **React 19+** (peer-зависимость), **ESM-only**, типы в комплекте.
- **Доступность по умолчанию:** роли, фокус, клавиатура и объявления для
  скринридера заложены в каждый компонент, а не оставлены пользователю.
- **Два режима:** `styles.css` — логика + структура с системными дефолтами
  (Mode 1, следят за `color-scheme`); `theme.css` — опциональные базовые стили
  light/dark через `light-dark()` (Mode 2). Любой токен перебивается из `:root`.
- **Единицы — rem, цвета — oklch.** Размеры в rem → интерфейс масштабируется
  сменой размера шрифта в браузере; цвета в oklch (без hsl/rgb/hex).

---

## Установка

```bash
npm install react-components
```

React и React-DOM — peer-зависимости (`>=19`), ставятся отдельно.

### Подключение стилей

Минимум — один импорт, остальное по желанию:

```ts
import 'react-components/styles.css';   // ОБЯЗАТЕЛЬНО (Mode 1): переменные + стилизация
import 'react-components/theme.css';    // ПО ЖЕЛАНИЮ (Mode 2): палитра light/dark
```

`styles.css` = `token.css` + `style.css`. При желании их можно подключать
по отдельности — например, свой скин поверх чужих переменных:

```ts
import 'react-components/token.css';    // только переменные (создаёт --<компонент>-<свойство>)
import 'react-components/style.css';    // только стилизация компонентов (читает эти переменные)
```

- **`styles.css` — Mode 1 (обязателен).** Полный набор: переменные + структура,
  позиционирование и поведение. Дефолты цветов — **системные**
  (`Canvas`/`CanvasText`), поэтому компонент работает **без темы и без `:root`**
  и сам следит за `color-scheme` (светлая/тёмная ОС).
- **`token.css`.** Только переменные: структурный скелет (размеры, шкала,
  container, тайминги, easing через `@property`), дефолты знобиков компонентов
  (`--<компонент>-<свойство>` на `:root` в `@layer components`) и пустые
  публичные ручки (`@property` без значения — существуют, но пока не заданы,
  берётся фолбэк). Подключив только его, получаешь базу переменных без вида.
- **`style.css`.** Только стилизация компонентов — вся в `@layer components`,
  поэтому любой твой **неслоёный** CSS перебивает её без гонки специфичности.
  Читает переменные из `token.css`; без него правила есть, а значений нет.
- **`theme.css` — Mode 2 (по желанию).** Оформленный вид со слоистостью,
  адаптивный к схеме через `light-dark()` (один файл — обе темы, `color-scheme:
  light dark`). Все цвета в oklch. Также задаёт дефолты `body`. Не подключать —
  остаёшься на Mode 1; любой токен перебивается своим `:root`.

Подробно про цвета и как их менять — в разделе [«Цвета и токены»](#цвета-и-токены).

```ts
import {Button} from 'react-components';

export default function App() {
    return <Button variant="DEFAULT">Сохранить</Button>;
}
```

---

## Цвета и токены

### Имя токена: `--<компонент>-<свойство>`

Всё настраиваемое в компоненте — это CSS-переменные с единым именем:
`--<компонент>-<свойство>`, свойство словом целиком.

```
--wrapper-padding      --wrapper-radius      --wrapper-background
--dialog-background    --dialog-foreground   --dialog-border
--tabs-background-hover --group-foreground-active
```

Свойство называется как в CSS: `background`, `foreground` (цвет текста),
`border`, `padding`, `margin`, `radius`, `gap`, `size`, `duration`. Сокращений
нет (`bg`/`fg` развёрнуты в `background`/`foreground`). Полный список токенов
компонента — в его JSDoc (`<Component>.interface.ts`) и в разборе ниже.

Любой токен компонента перебивается тремя способами — от точечного к общему:

```tsx
// 1. на самом элементе (только этот экземпляр)
<Wrapper style={{'--wrapper-background': 'oklch(0.22 0.03 275)'}}/>

// 2. своим классом (все элементы под классом)
.card-dark .wrapper { --wrapper-background: oklch(0.22 0.03 275); }

// 3. глобально в :root (весь проект)
:root { --wrapper-background: oklch(0.22 0.03 275); }
```

Почему все три работают, а не только `style` на элементе. Дефолт каждого
знобика лежит **не на классе компонента**, а на `:root` внутри каскадного слоя
`@layer components` (файл `component-tokens.css`, вшит в `styles.css`):

```css
/* в пакете */
@layer components { :root { --wrapper-background: var(--base-color-200); } }
.card { background-color: var(--wrapper-background); }

/* у тебя — НЕслоёное объявление бьёт любой слой, независимо от порядка импорта */
:root { --wrapper-background: oklch(0.22 0.03 275); }
```

Если бы дефолт был объявлен на самом `.wrapper`, перебить его из `:root` было
бы нельзя: прямое объявление на элементе всегда бьёт наследуемое из `:root`
значение (специфичность ни при чём — `:root` и `.class` равны). Слой это
решает: твой неслоёный `:root` сильнее слоя всегда. То есть
`--wrapper-background` — твой ключ, а `var(--base-color-200)` в слое — его
дефолт. Служебные и вычисляемые токены (позиция, drag, calc от соседей)
остаются на классах — они не знобики.

### Общие токены-поверхности

Компоненты красятся не произвольными цветами, а **общей палитрой** из
нескольких токенов. Поменяешь один из них в `:root` — перекрасятся все
компоненты, которые на него опираются. Это главный рычаг для темы целиком.

**Поверхности** `--base-color*` — фоны, от нижнего слоя к приподнятым:

**Mode 1** (без `theme.css`): дефолты системные, без слоистости (всё `Canvas`),
следят за `color-scheme`. **Mode 2** (`theme.css`): слоистость + `light-dark()`.

| Токен | Mode 1 (без темы) | Mode 2 (`theme.css`, light / dark) | Что красит |
|-------|-------------------|------------------------------------|------------|
| `--base-color`     | `Canvas`   | белый / почти чёрный | Страница; пилюля `ButtonGroup` |
| `--base-color-200` | `Canvas`   | светло-серый / приподнятый тёмный | **Карточки и слои:** `Wrapper`, `Dialog`, `Drawer`, `Popover`, `Field`, `JsonViewer`, `ButtonGroup`, `Toast`, стрелки `Scroll`, кольцо бегунка `Range` |
| `--base-color-300` | `GrayText` | серый / светлее слоя | Границы/разделители: разделитель `Accordion` |
| `--base-color-500` | `Canvas`   | светло-серый / тёмная поверхность | Фон `Tooltip` |
| `--base-color-100`, `--base-color-400` | — | крайние ступени | Только в `theme.css`, про запас |

**Текст** `--contrast-color*` — цвета поверх поверхностей:

| Токен | Что это |
|-------|---------|
| `--contrast-color`, `-100`, `-200` | Основной текст (ступени одного цвета) |
| `--contrast-color-300` | Вторичный текст (приглушён подмешиванием фона) |
| `--contrast-color-400` | Ещё приглушённее: подписи, вспомогательное |
| `--contrast-color-500` | **Тёмный** текст поверх СВЕТЛОЙ/яркой заливки (текст на акцентной кнопке), не поверх страницы |
| `--contrast-alpha-10/20/40/60` | Полупрозрачный контраст-цвет: тонкие рамки, подложки, ховеры |
| `--border-strong` | Граница элементов управления (контраст ≥ 3:1, WCAG 1.4.11) |

**Семантика** (бренд-цвета, читаются и на светлом, и на тёмном):
`--accent-color` / `-soft` / `--accent-contrast`, `--danger-color` / `-soft`,
`--warning-color` / `-soft`, `--success-color` / `-soft`.

### Как менять цвета

**Перекрасить тему целиком** — задать поверхности и текст в своём `:root`
(после импорта `styles.css`). Хочешь свет и тьму — через `light-dark()`:

```css
:root {
  color-scheme: light dark;
  --base-color:     light-dark(oklch(1 0 0),      oklch(0.17 0 0));  /* страница */
  --base-color-200: light-dark(oklch(0.97 0 0),   oklch(0.27 0.008 233)); /* карточки/слои */
  --base-color-300: light-dark(oklch(0.85 0 0),   oklch(0.4 0 0));   /* границы */
  --contrast-color: light-dark(oklch(0.22 0 0),   oklch(1 0 0));     /* текст */
  --accent-color:   oklch(0.55 0.2 275);                             /* акцент */
}
```

**Перекрасить один компонент везде** — задать его токен в `:root`:

```css
:root { --tooltip-background: oklch(0.2 0 0); --dialog-background: oklch(0.98 0 0); }
```

**Перекрасить один экземпляр** — через `style`/класс (см. три способа выше).

Приоритет (от сильного к слабому): `style` на элементе → твой `.класс` или
`:root` (неслоёные) → дефолты пакета в `@layer components` → `initial-value`
из `@property` (только семантика/easing). Твои неслоёные правила бьют слой
пакета всегда, независимо от порядка импорта. Поэтому `--base-color-200`
в `:root` перекрашивает все слои, а `--wrapper-background` на конкретном
`<Wrapper>` оставляет остальные нетронутыми.

> Нужны базовые light/dark — импортируй `theme.css` (`light-dark()` + дефолты
> `body`) и правь поверх. Нужна своя с нуля — не импортируй `theme.css`, задай
> палитру в `:root` сам; системный дефолт (`Canvas`/`CanvasText`) не даст
> компонентам остаться без цвета, пока палитра не задана. Размеры — в rem, так
> что смена размера шрифта в браузере масштабирует интерфейс.

---

## Что внутри

30 компонентов. Сгруппированы по назначению.

### Формы и ввод
| Компонент | Элемент/роль | Коротко |
|-----------|--------------|---------|
| `Form` | `<form>` | Сбор значений через `FormData`, проверка любой схемой (Zod/Yup/руками), отправка. Без перерисовок на ввод. |
| `Input` | `<input>` | Текстовое поле: плавающая подпись, маска, `format`, префикс/суффикс. |
| `Textarea` | `<textarea>` | Многострочное поле с той же коробкой. |
| `Select` | Popover + Scroll | Один или несколько вариантов, поиск, клавиатура. Дженерик по данным. |
| `Checkbox` / `Radio` / `Switch` | `<input>` | Флажок, переключатель, тумблер. |
| `Range` | `<input type=range>` | Ползунок, в т.ч. диапазон. |
| `Fieldset` | `<fieldset>` | Группа полей с легендой. |

### Навигация и действия
| Компонент | Элемент/роль | Коротко |
|-----------|--------------|---------|
| `Button` | `<button>` / `<a>` | Кнопка или ссылка одного вида. Варианты, `loading`, `active`, Invoker Commands. |
| `ButtonGroup` | группа | Ряд кнопок с прокруткой колесом. |
| `Dropdown` | Popover + Button | Меню действий/ссылок. |
| `Tabs` | `tablist` (APG) | Вкладки. Закрытые панели ищутся Ctrl+F. |
| `Pagination` | кнопки | Постраничная навигация, сжатие по ширине. |
| `Breadcrumbs` | кнопки | Хлебные крошки, сжатие по ширине. |
| `Steps` | — | Шкала шагов (сама читает `Flow`, если он рядом). |
| `Flow` | — | Многошаговый процесс: состояние, адрес (`?step=`), черновик. Вида нет — рисует текущий шаг. |

### Слои и всплывающее
| Компонент | Элемент/роль | Коротко |
|-----------|--------------|---------|
| `Dialog` | `<dialog>` | Модальное окно: top layer, `::backdrop`, ловушка фокуса, Esc. |
| `Drawer` | `<dialog>` | Выезжающая панель: ступени, жест, ручка. |
| `Popover` | Popover API | Якорное всплывающее (`position-area`). |
| `Tooltip` | `role=tooltip` | Подсказка по наведению/фокусу с задержкой. |
| `Toast` | `role=status` | Всплывающие уведомления. |

### Разметка и обратная связь
| Компонент | Элемент/роль | Коротко |
|-----------|--------------|---------|
| `Wrapper` | любой тег | Коробка: отступы, скругление, фон вместо голого `<div>`. |
| `Container` | блок | Предел ширины, центрирование, поля до краёв. |
| `Accordion` | `<details>`/`<summary>` | Раскрывающиеся секции. |
| `Scroll` | блок | Своя область прокрутки: растушёвка, стрелки, ловушка, колесо, контент за блоком. |
| `Progress` | `<progress>` | Индикатор хода. |
| `Alert` | `role=alert` | Сообщение-плашка. |
| `Typography` | `h1…h6`, `p`… | Текстовая шкала: заголовки, lead, caption и т.д. |
| `JsonViewer` | — | Просмотр JSON. |

### Хуки
| Экспорт | Коротко |
|---------|---------|
| `useFlow()` | Состояние процесса внутри `Flow`: `goNextStep`, `data`, `setData`, `status`… |
| `useTabs()` | Состояние набора внутри `Tabs`. |

Все публичные типы экспортируются из корня (`ButtonProps`, `FormValues`,
`FlowStep<T>`, `SelectProps<T>` и т.д.).

---

## Примеры

### Button — кнопка или ссылка

Один вид, два тега. Содержимое обязательно (из него собирается имя кнопки).

```tsx
<Button>Сохранить</Button>
<Button variant="OUTLINE" size="FIT">Отмена</Button>
<Button as="a" href="/pricing">Тарифы</Button>
<Button loading>Отправка…</Button>
```

Варианты: `DEFAULT` (акцент), `OUTLINE`, `CONTRAST`, `INLINE` (как текст).
`loading` гасит повторные клики и ставит `aria-busy`; кнопка `type="submit"`
подхватывает `pending` своей формы автоматически.

Открытие Dialog/Popover **разметкой**, без обработчиков — через Invoker Commands:

```tsx
<Button commandfor="confirm" command="show-modal">Удалить</Button>
<Dialog id="confirm" label="Подтверждение">…</Dialog>
```

### Form — без состояния на каждый символ

Значения живут в самих полях и собираются один раз на отправке. Проверку
подключают пропом `validate` — своего формата схемы у формы нет:

```tsx
<Form
    validate={values => {
        const parsed = schema.safeParse(values);
        if (parsed.success) return;
        return Object.fromEntries(
            parsed.error.issues.map(i => [i.path[0], i.message]),
        );
    }}
    onSubmit={async (values, {reset, setErrors}) => {
        await api.save(values);     // pending гасит повторные отправки
        reset();
    }}
>
    {({errors, pending}) => (
        <>
            <Input label="Почта" name="email" type="email" error={errors.email}/>
            <Button type="submit">Отправить</Button>
        </>
    )}
</Form>
```

Форма сама: собирает повторяющиеся имена в массив, уводит фокус на первое
негодное поле (WCAG 3.3.1), снимает ошибку при вводе, держит внешние ошибки.

### Input — маска и приписки

```tsx
<Input label="Имя" name="name"/>
<Input label="Телефон" name="phone" mask="+7 ### ##-##-##" format={/\d/}/>
<Input label="Цена" suffix="₽" format={/\d/} inputMode="numeric"/>
```

`onChange` отдаёт показанное значение и «сырое» (без литералов маски):
`onChange={(view, raw) => …}`.

### Tabs — вкладки

```tsx
<Tabs defaultValue="about">
    <Tabs.Buttons label="Раздел">
        <Tabs.Button value="about">Описание</Tabs.Button>
        <Tabs.Button value="reviews">Отзывы</Tabs.Button>
    </Tabs.Buttons>

    <Tabs.Content value="about">Текст описания</Tabs.Content>
    <Tabs.Content value="reviews" lazy>Тяжёлое содержимое</Tabs.Content>
</Tabs>
```

Клавиатура по паттерну APG (стрелки/Home/End), закрытые панели сохраняют
состояние и находятся через Ctrl+F.

### Flow — многошаговый процесс

Процесс без собственного вида: держит данные, адрес и черновик, рисует
текущий шаг. Шаги читают состояние через `useFlow()`.

```tsx
const STEPS: FlowStep<Data>[] = [
    {name: 'contact', component: Contact, title: 'Контакты'},
    {name: 'quality', component: Quality, title: 'Качество',
     onLeave: async data => { await api.save(data); }},
    {name: 'result', component: Result, result: true},
];

<Flow steps={STEPS} initial={EMPTY} draft="order" layout={Frame} onFinish={submit}/>
```

```tsx
function Frame({children}: {children: ReactNode}) {
    const {goNextStep, goPrevStep, isFirst, isLast, pending} = useFlow<Data>();
    return (
        <div>
            {children}
            {!isFirst && <Button onClick={goPrevStep}>Назад</Button>}
            <Button onClick={goNextStep} loading={pending}>
                {isLast ? 'Готово' : 'Дальше'}
            </Button>
        </div>
    );
}
```

`draft` переживает перезагрузку, `?step=` даёт работающие кнопки «назад/вперёд»
браузера и копируемые ссылки. `Steps` рядом сам покажет «шаг 2 из 5».

### Dialog — модальное окно

Всегда модальный (`showModal()`). Управляемый — через `open`; неуправляемый —
через разметку (см. Invoker Commands выше).

```tsx
<Dialog open={open} label="Настройки" closedBy="any">
    …
</Dialog>
```

### Select — выбор из списка

`role="combobox"` + `role="listbox"` по паттерну combobox из APG. Печатать в
поле нельзя (это не автодополнение) — триггер это кнопка. Нативный `<select>`
не используется намеренно: его нельзя стилизовать кросс-браузерно, а
`<select multiple>` вообще не раскрывающийся список.

**Дженерик по данным.** `items` — массив чего угодно (строки, числа,
объекты). Как достать подпись/значение из объекта — задают аксессоры: имя
ключа или функция.

```tsx
// простой массив строк — аксессоры не нужны
<Select label="Вид депозита" items={['Надёжный', 'Детский']}/>

// объекты: что показать, что отправить, как отрисовать пункт
<Select
    label="Вид депозита"
    name="deposit"
    items={deposits}
    itemLabel="visibleName"                                   // подпись
    itemValue="value"                                         // значение в форму
    itemRender={item => <><Icon name={item.icon}/> {item.visibleName}</>}
/>
```

Аксессоры (`SelectAccessor<T, R>` — имя ключа `keyof T` **или** функция `item => R`):

| Проп | Зачем |
|------|-------|
| `itemLabel` | Подпись пункта (можно разметку). Без него подпись — сам элемент. |
| `itemValue` | Что уйдёт в значение/форму. Без него значение — сам элемент. |
| `itemRender` | Разметка пункта в списке (иконка, вторая строка). Доходит и до закрытого поля у `single`. |
| `itemText` | Текстовое имя для скринридера — нужно, когда `itemLabel` это разметка. |
| `itemDisabled` | Какие пункты недоступны. |
| `chipRender` | Разметка чипса в поле у `multi` (обычно короче, чем `itemRender`). |

**Два варианта** различаются типами `value`/`onChange`:

```tsx
// single: одно значение
<Select
    label="Город" name="city" items={cities} itemLabel="name" itemValue="id"
    value={city}
    onChange={(value, item) => setCity(value)}   // value: string|null, item: T|null
/>

// multi: несколько; у multi removeLabel и countLabel ОБЯЗАТЕЛЬНЫ (своей локали нет)
<Select
    variant="multi"
    label="Валюты" name="currency" items={currencies} itemLabel="code" itemValue="id"
    value={picked}
    onChange={(values, items) => setPicked(values)}   // values: string[], items: T[]
    removeLabel={text => `Убрать ${text}`}
    countLabel={n => n === 0 ? 'ничего не выбрано' : `выбрано ${n}`}
/>
```

- В форму на **каждое** выбранное значение рендерится скрытое поле с `name`,
  поэтому `FormData.getAll(name)` даёт массив (у `single` — не больше одного).
- `required` работает (через отдельного скрытого спутника — обычный
  `type="hidden"` спецификация из проверки исключает), `error` — своя ошибка
  под полем, `disabled` — настоящий (поле выпадает из табуляции).
- Список не растёт выше потолка, дальше прокрутка с растушёвкой у краёв.
  Потолок и растушёвка — переменные `--select-list-max`, `--select-fade`;
  чипсы — `--select-chip-padding`, `--select-chip-radius`.
- Клавиатура: Enter/пробел открывают, стрелки по кругу, Home/End к краям,
  Esc закрывает с возвратом фокуса, Tab закрывает и уходит дальше. Есть поиск
  по первым буквам — как в нативном `<select>`.
- Для выбора значения в форме это **правильный** компонент (в отличие от
  `Dropdown`, у которого нет `value`/`name`).

### Dropdown — меню действий

`role="menu"` на поповере (Popover API), пункты — `menuitem`. Это меню
**действий**, а не выбора значения: ни `value`, ни `name`, ни «выбранного»
состояния здесь нет (для этого — `Select`).

```tsx
<Dropdown
    trigger="Действия"
    items={[
        {label: 'Переименовать', onSelect: rename},
        {label: 'Открыть', href: '/file/1'},                 // пункт-ссылка
        {label: 'Удалить', danger: true, separator: 'before', onSelect: remove},
    ]}
/>
```

**Пункты** (`DropdownItem`) бывают двух видов, различаются наличием `href`:

- **действие** (`DropdownAction`) — `<button role="menuitem">`, срабатывает
  `onSelect(event)`; `event.preventDefault()` оставит меню открытым;
- **ссылка** (`DropdownLink`) — `<a role="menuitem">` с `href`/`target`/`rel`/
  `download`. Узел остаётся настоящей ссылкой (средний клик, копирование
  адреса), но роль по APG — «пункт меню». Если «это ссылка» важно знать
  всем — меню не подходит, нужен обычный список ссылок.

Поля пункта: `label` (он же имя для скринридера), `startIcon`/`endIcon`
(декоративные, `aria-hidden`), `disabled` (ставит `aria-disabled` — пункт
остаётся достижим стрелками), `danger` (красит `--dropdown-danger`),
`separator: 'before' | 'after'` (линия-граница группы; лишние и крайние
скрываются сами), `id`/`className`/`style`.

**Триггер** — одним из двух способов:

```tsx
// по умолчанию: встроенный Button
<Dropdown trigger="Действия" triggerProps={{variant: 'OUTLINE'}} items={items}/>

// свой триггер целиком — дочерним элементом (обязан пробрасывать пропсы на <button>)
<Dropdown items={items}>
    <Button variant="OUTLINE"><Icon aria-hidden/> Действия</Button>
</Dropdown>
```

`placement` — с какой стороны раскрываться (`PopoverPlacement`, по умолчанию
снизу). Остальные пропсы уходят на меню-поповер (`className`, `style`,
`aria-label`).

### Ленивый монтаж содержимого — `mount`

`Popover`, `Select` и `Dropdown` принимают проп `mount: MountMode` — когда
рисовать содержимое накладного блока:

| `mount`           | Когда содержимое в DOM                                   | Для чего |
|-------------------|---------------------------------------------------------|----------|
| `'eager'` (деф.)  | всегда — в разметке и в SSR-HTML, `Ctrl+F` находит       | навигация, лёгкие меню, всё, что должно попасть в начальный HTML |
| `'lazy'`          | с первого открытия и дальше (прокрутка и ввод переживают закрытие) | тяжёлое содержимое, которое открывают часто |
| `'open'`          | только пока открыт; при закрытии размонтируется (с доживанием анимации ухода) | самое тяжёлое; состояние сбрасывается при каждом закрытии |

```tsx
<Popover id="panel" mount="open" label="Фильтры">…тяжёлая форма…</Popover>

<Select label="Валюта" items={currencies} mount="lazy"/>   {/* полсотни пунктов */}

<Dropdown trigger="Ещё" items={actions} mount="lazy"/>
```

Что важно:

- **`eager` ничего не стоит.** Состояние и слушатель `toggle` заводятся только
  при `lazy`/`open`; в `eager` открытие и навигация по-прежнему проходят без
  единой перерисовки.
- **У `Select` и `Dropdown` ленивым делается только наполнение.** Сам `listbox`/
  `menu` (роль, `id` для `aria-controls`, прокрутка) остаётся в разметке всегда,
  поэтому связь с кнопкой не ломается, а фокус при открытии встаёт как обычно.
- **Не для навигации.** `lazy` уберёт содержимое из начального HTML — для
  мегаменю со ссылками разделов это проигрыш по SEO и `Ctrl+F` ради экономии,
  которой там нет. Оставляйте `eager`.
- **`Dialog` и `Drawer` уже так работают** (через `useLinger` — поведение,
  близкое к `open`), а `Tabs.Content` и `JsonViewer` имеют собственный проп
  `lazy`; отдельный `mount` им не нужен.

### Toast — всплывающие уведомления

Область `role="region"` с `aria-live="polite"`, монтируется один раз и
ничего не рисует на месте — плашки уходят в верхний слой в свой угол.
Управление — **только** через `ref`: показать можно, а закрыть снаружи
нельзя (плашка уходит сама — по таймеру или крестику).

```tsx
const toastRef = useRef<ToastHandle>(null);

<Toast
    ref={toastRef}
    position="TOP_END"
    label="Уведомления"              // обяз.: имя региона (своей локали нет)
    closeLabel="Закрыть"             // обяз.: aria-label крестика
/>

// где угодно:
toastRef.current?.show('Сохранено');
toastRef.current?.show(`Ошибка ${res.status}: не удалось сохранить`,
                       {variant: 'ERROR'});
```

`show(content, options?)` — каждый вызов добавляет **ещё одну** плашку (четыре
ошибки = четыре сообщения, столбиком, у каждой свой таймер). `ToastOptions`:
`variant` (цвет/тон, как у `Alert`), `label` (слово важности для озвучки —
задаётся вместе с `variant`), `icon` (слева, `aria-hidden`), `duration`
(мс; `0` — не закрывать; без него берётся `duration` области).

Пропсы области: `position` (`TOP_START`…`BOTTOM_END`, логические стороны —
сами переворачиваются в RTL), `duration` (по умолчанию 3000; отсчёт замирает
под курсором/фокусом — WCAG 2.2.1), `label`, `closeLabel`, `className`.

**Что сюда класть:** то, что можно не прочитать («Сохранено», «Копия
создана»). **Что не класть:** ошибки полей формы (нужен `<Alert live
variant="ERROR">` рядом с полем — WCAG 3.3.1) и всё, что требует немедленной
реакции. И учти: при открытом модальном `<dialog>` область вне него становится
`inert` — сообщение видно, но недоступно; сообщения о событиях внутри диалога
кладите в сам диалог.

---

## Как это устроено

**Платформа сначала.** Диалог — настоящий `<dialog>` с top layer и `::backdrop`,
аккордеон — `<details>/<summary>`, всплывающее — Popover API с
`position-area`, кнопки открывают окна через Invoker Commands. Компонент
добавляет только недостающее. Поэтому роли, фокус, Esc и возврат фокуса —
не наш код, а браузер.

**Переменные и стилизация разнесены, обе — в `@layer`.** Переменные собираются
в `token.css` (`tokens.css` + `component-tokens.css`): длины в rem и цвета
поверхностей — системные, обычным `:root` в `@layer components` (не через
`@property` — он запёк бы `Canvas` и не принял бы rem); `@property` остался
для семантики-oklch, easing и пустых публичных ручек (`--button-background`
и т.п. — зарегистрированы без значения, чтобы резолвились, но брали фолбэк).
Стилизация компонентов собирается в `style.css` — тоже целиком в
`@layer components`, поэтому твой **неслоёный** CSS перебивает её без гонки
специфичности. `styles.css` = `token.css` + `style.css` (в этом порядке:
`:root`-дефолты раньше правил компонентов). `calc(var(--base-gap) * 2)` не
отваливается без темы — у токена всегда есть значение. `theme.css`
(`light-dark()`) и `:root` потребителя просто перебивают дефолт, неслоёное —
всегда сильнее слоя.

**Форма без React-состояния.** Значения не в стейте — они в DOM-полях и
собираются через `FormData` на отправке. Нет перерисовки на каждое нажатие
клавиши; цена — нет «живых» значений в стейте (это сознательный размен).

**Доступность — часть компонента.** Имена из содержимого, `aria-pressed`
vs `aria-current` по смыслу, фокус на первое негодное поле, объявления
«вкладка 1 из 3». Тесты проверяют роли и клавиатуру, в наборе axe-core.

Внутренняя карта зависимостей и соглашений — в
[`src/components/README.md`](src/components/README.md).

---

## Поддержка браузеров

Опирается на современную платформу (`@property`, Popover API, Invoker
Commands, `position-area`, `hidden="until-found"`). Базовая линия:

```
Chrome >= 121   Edge >= 121   Firefox >= 134   Safari >= 18.2   iOS Safari >= 18.2
```

---

## Разработка

```bash
npm run dev            # песочница Vite (main.tsx/App.tsx — только для разработки)
npm run storybook      # Storybook на :6006
npm test               # vitest (+ jsdom, axe-core)
npm run bench          # бенчмарки
npm run build          # сборка пакета в dist/ (ESM + token.css/style.css/styles.css + theme.css + index.d.ts)
```

**Сборка пакета** (`vite.lib.config.ts` + `scripts/split-css.mjs`): вход —
barrel `src/index.ts`, формат ESM, `cssCodeSplit:false` → стилизация в
`style.css`; `react`/`react-dom` вынесены в `external`. Переменные в JS-бандл не
импортируются — `split-css.mjs` собирает их в `token.css` из исходников и
склеивает `styles.css` = `token.css` + `style.css`. Типы сворачиваются в один
самодостаточный `dist/index.d.ts`. В пакет (`files: ["dist"]`) едут
`index.js`, `index.d.ts`, `token.css`, `style.css`, `styles.css`, `theme.css`.
Файлы `App.css`/`index.css`/`main.tsx` — песочница разработки и в сборку
не попадают.

Проверено инструментально: `publint` — чисто, `attw` — node10/node16-esm/bundler
зелёные (пакет сознательно ESM-only).

---

## Лицензия

Не указана. Уточните перед использованием.

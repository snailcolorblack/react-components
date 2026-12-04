# Миграция на react-components 0.2.0

Релиз переделывает систему цветовых токенов: единообразные имена, системный
дефолт без темы и перебивание любого токена из `:root`. Правки **ломающие** —
ниже что изменилось и что сделать в проекте-потребителе.

---

## TL;DR — что сделать

1. **Переименовать** свои оверрайды токенов: `-bg` → `-background`, `-fg` → `-foreground`
   (полный список ниже). Найти в проекте:
   ```bash
   grep -rnE -- "--[a-z-]+-(bg|fg)\b" src
   ```
2. **Проверить тему.** Без `theme.css` компоненты теперь на **системных цветах**
   (`Canvas`/`CanvasText`), а не тёмные из коробки. Нужен прежний тёмный вид —
   добавить импорт:
   ```ts
   import 'react-components/theme.css';
   ```
   …либо задать свою палитру в `:root` (`--base-color*`, `--contrast-color*`, `--accent-color`).
3. Прогнать глазами и задеплоить.

---

## Ломающее изменение 1 — переименование токенов `bg`/`fg`

Сокращения `bg`/`fg` развёрнуты в полные `background`/`foreground` (включая
составные суффиксы). Если нигде не задавал эти токены руками — тебя не касается.

| Было | Стало |
|------|-------|
| `--alert-fg` | `--alert-foreground` |
| `--button-bg` | `--button-background` |
| `--button-fg` | `--button-foreground` |
| `--control-bg` | `--control-background` |
| `--dialog-bg` | `--dialog-background` |
| `--dialog-fg` | `--dialog-foreground` |
| `--drawer-bg` | `--drawer-background` |
| `--field-bg` | `--field-background` |
| `--field-fg` | `--field-foreground` |
| `--group-bg` | `--group-background` |
| `--group-fg` | `--group-foreground` |
| `--group-fg-active` | `--group-foreground-active` |
| `--group-fg-hover` | `--group-foreground-hover` |
| `--group-pill-bg` | `--group-pill-background` |
| `--json-bg` | `--json-background` |
| `--json-fg` | `--json-foreground` |
| `--popover-bg` | `--popover-background` |
| `--popover-fg` | `--popover-foreground` |
| `--range-thumb-bg` | `--range-thumb-background` |
| `--range-track-bg` | `--range-track-background` |
| `--scroll-arrow-bg` | `--scroll-arrow-background` |
| `--scroll-arrow-fg` | `--scroll-arrow-foreground` |
| `--select-chip-bg` | `--select-chip-background` |
| `--select-chip-bg-hover` | `--select-chip-background-hover` |
| `--select-option-bg-hover` | `--select-option-background-hover` |
| `--tabs-bg-hover` | `--tabs-background-hover` |
| `--tabs-fg` | `--tabs-foreground` |
| `--tabs-fg-muted` | `--tabs-foreground-muted` |
| `--tooltip-bg` | `--tooltip-background` |
| `--tooltip-fg` | `--tooltip-foreground` |
| `--wrapper-bg` | `--wrapper-background` |

Остальные имена токенов не менялись (`--*-padding`, `--*-radius`, `--*-border`,
`--base-color*`, `--contrast-color*` и т.д.).

## Ломающее изменение 2 — дефолт без `theme.css` стал системным

Раньше у компонентов из коробки были тёмные цвета. Теперь автономный дефолт
(когда `theme.css` не импортирован и палитра не задана) — **системные цвета ОС**:
`--base-color*` → `Canvas`, текст → `CanvasText`, приглушённое → `GrayText`.
Фон адаптируется под светлую/тёмную систему, слоистости поверхностей нет.

**Последствие:** если проект полагался на тёмный вид «из коробки» и НЕ импортировал
`theme.css` — интерфейс станет светло-системным. Чинится импортом `theme.css`
(канонная тёмная тема) или собственной палитрой в `:root` (см. TL;DR п.2).

---

## Что стало лучше (не ломающее)

Любой токен компонента теперь перебивается **из `:root`**, а не только через
`style`/класс на элементе. Дефолты знобиков объявлены на `:root` в
`@layer components`, поэтому твой неслоёный `:root` бьёт их всегда:

```css
/* перекрасить ВСЕ поверхности разом — через базовую палитру */
:root { --base-color-200: #1a1a2e; --contrast-color: #e5e7eb; }

/* перекрасить один компонент везде */
:root { --dialog-background: #fbfbfd; --tooltip-background: #000; }

/* один экземпляр — как и раньше */
<Wrapper style={{'--wrapper-background': 'hotpink'}}/>
```

Приоритет: `style` на элементе → твой `:root`/`.класс` (неслоёные) →
дефолты пакета (`@layer components`) → `@property initial-value`.

Подробности — раздел «Цвета и токены» в [README](./README.md).

---

## Проверка после обновления

1. `npm ls react-components` → `0.2.0` (не `file:`).
2. Прогнать 3 состояния: только `styles.css` (системный `Canvas`) →
   `+ theme.css` (тёмная) → свой `:root`-оверрайд (должен перебить).

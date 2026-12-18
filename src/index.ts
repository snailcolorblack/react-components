// index.ts — публичный API пакета react-components.

/*
 * Дефолты токенов (tokens.css + component-tokens.css) в JS-бандл НЕ импортируются:
 * сборка собирает их в отдельный dist/token.css, а стилизацию компонентов —
 * в dist/style.css. Объединённый dist/styles.css (token + style) остаётся для
 * обратной совместимости. Подключается нужное самим потребителем:
 *   import 'react-components/styles.css';                     // всё сразу
 *   import 'react-components/token.css';                      // только переменные
 *   import 'react-components/style.css';                      // только стилизация
 *   import 'react-components/theme.css';                      // палитра (Mode 2)
 */

/* --- Компоненты ----------------------------------------------------------- */
export {Accordion} from './components/Accordion/Accordion.tsx';
export {Alert} from './components/Alert/Alert.tsx';
export {Breadcrumbs} from './components/Breadcrumbs/Breadcrumbs.tsx';
export {Button} from './components/Button/Button.tsx';
export {ButtonGroup} from './components/ButtonGroup/ButtonGroup.tsx';
export {Checkbox} from './components/Checkbox/Checkbox.tsx';
export {Container} from './components/Container/Container.tsx';
export {Dialog} from './components/Dialog/Dialog.tsx';
export {Drawer} from './components/Drawer/Drawer.tsx';
export {Dropdown} from './components/Dropdown/Dropdown.tsx';
export {Fieldset} from './components/Fieldset/Fieldset.tsx';
export {Flow} from './components/Flow/Flow.tsx';
export {Form} from './components/Form/Form.tsx';
export {Input} from './components/Input/Input.tsx';
export {JsonViewer} from './components/JsonViewer/JsonViewer.tsx';
export {Pagination} from './components/Pagination/Pagination.tsx';
export {Popover} from './components/Popover/Popover.tsx';
export {Progress} from './components/Progress/Progress.tsx';
export {Radio} from './components/Radio/Radio.tsx';
export {Range} from './components/Range/Range.tsx';
export {Scroll} from './components/Scroll/Scroll.tsx';
export {Select} from './components/Select/Select.tsx';
export {Steps} from './components/Steps/Steps.tsx';
export {Switch} from './components/Switch/Switch.tsx';
export {Tabs} from './components/Tabs/Tabs.tsx';
export {Textarea} from './components/Textarea/Textarea.tsx';
export {Toast} from './components/Toast/Toast.tsx';
export {Tooltip} from './components/Tooltip/Tooltip.tsx';
export {Typography} from './components/Typography/Typography.tsx';
export {Wrapper} from './components/Wrapper/Wrapper.tsx';

/* --- Хуки компонований ---------------------------------------------------- */
export {useFlow} from './components/Flow/Flow.context.ts';
export {useTabs} from './components/Tabs/Tabs.context.ts';

/* --- Публичные типы ------------------------------------------------------- */
/* MountMode (тип пропа mount у Popover/Select/Dropdown) экспортируется вместе
   с Popover.interface ниже — он объявлен там. */
export type * from './components/Accordion/Accordion.interface.ts';
export type * from './components/Alert/Alert.interface.ts';
export type * from './components/Breadcrumbs/Breadcrumbs.interface.ts';
export type * from './components/Button/Button.interface.ts';
export type * from './components/ButtonGroup/ButtonGroup.interface.ts';
export type * from './components/Checkbox/Checkbox.interface.ts';
export type * from './components/Container/Container.interface.ts';
export type * from './components/Dialog/Dialog.interface.ts';
export type * from './components/Drawer/Drawer.interface.ts';
export type * from './components/Dropdown/Dropdown.interface.ts';
export type * from './components/Fieldset/Fieldset.interface.ts';
export type * from './components/Flow/Flow.interface.ts';
export type * from './components/Form/Form.interface.ts';
export type * from './components/Input/Input.interface.ts';
export type * from './components/JsonViewer/JsonViewer.interface.ts';
export type * from './components/Pagination/Pagination.interface.ts';
export type * from './components/Popover/Popover.interface.ts';
export type * from './components/Progress/Progress.interface.ts';
export type * from './components/Radio/Radio.interface.ts';
export type * from './components/Range/Range.interface.ts';
export type * from './components/Scroll/Scroll.interface.ts';
export type * from './components/Select/Select.interface.ts';
export type * from './components/Steps/Steps.interface.ts';
export type * from './components/Switch/Switch.interface.ts';
export type * from './components/Tabs/Tabs.interface.ts';
export type * from './components/Textarea/Textarea.interface.ts';
export type * from './components/Toast/Toast.interface.ts';
export type * from './components/Tooltip/Tooltip.interface.ts';
export type * from './components/Typography/Typography.interface.ts';
export type * from './components/Wrapper/Wrapper.interface.ts';

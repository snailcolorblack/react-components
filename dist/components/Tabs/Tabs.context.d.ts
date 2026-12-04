import { TabsMotion, TabsOrientation, TabsVariant } from './Tabs.interface.ts';
export interface TabsState {
    /** Основа для id кнопок и панелей: из неё строятся обе связи. */
    base: string;
    /** Значение открытой вкладки. */
    active: string;
    /** Куда смотрят стрелки. */
    orientation: TabsOrientation;
    /** Вид: полоса с подчёркиванием или группа кнопок. */
    variant: TabsVariant;
    /** Чем сменяется панель: панель сама решает, считать ли ей сторону. */
    motion: TabsMotion;
    /** Открыть вкладку. */
    select: (value: string) => void;
}
export declare const TabsContext: import('react').Context<TabsState | null>;
/**
 * Состояние вкладок для внутренних блоков.
 *
 * Бросает исключение снаружи `<Tabs>`: без контекста блок не может ни
 * построить id, ни узнать, открыт он или нет, и молча отрисовал бы
 * разметку, в которой aria-связи указывают в пустоту.
 */
export declare function useTabs(who: string): TabsState;
/**
 * Значение в кусок id. Пробелы и всё, что не буква и не цифра, уходят:
 * `aria-controls` это IDREF, пробел в нём разделяет ссылки, а не входит
 * в имя.
 *
 * Буква здесь — любая буква, а не только латинская. Класс `\w` знает
 * про ASCII и ни про что больше, и русские значения превращались
 * в одни дефисы: замерено, `value="первая"` и `value="вторая"` давали
 * один и тот же id `_r_0_------tab`, то есть две кнопки с одинаковым
 * id, и `aria-controls` обеих указывал на первую панель. Юникодные
 * свойства (\p{L}, \p{N}) оставляют буквы как есть, а в id по правилам
 * HTML можно всё, кроме пробелов.
 */
export declare function slug(value: string): string;

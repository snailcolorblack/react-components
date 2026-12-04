/** Селектор для `matches` и `querySelector`: что принимает фокус от Tab. */
export declare const FOCUSABLE: string;
/**
 * Можно ли увести фокус в этот элемент прямо сейчас.
 *
 * К селектору добавляется вопрос о видимости: скрытый элемент фокус
 * не примет, и попытка оставила бы фокус на `body`, то есть в начале
 * страницы. `checkVisibility` учитывает и `display: none` у предков,
 * и `content-visibility`. Где его нет — в jsdom раскладки не существует —
 * считаем элемент видимым: хуже, чем не увести фокус совсем, не будет.
 */
export declare function isFocusable(node: Element): boolean;

import { ReactNode, SyntheticEvent } from 'react';
/** Поле, у которого есть проверка: и <input>, и <textarea>. */
type Control = HTMLInputElement | HTMLTextAreaElement;
/**
 * Состояние ошибки поля.
 *
 * `error` — сообщение снаружи (сервер, своя проверка). Если оно есть,
 * браузерное не показывается: снаружи знают больше.
 */
declare function useValidity(error?: ReactNode): {
    /** Что показать под полем. `undefined`, если показывать нечего. */
    message: string | number | bigint | boolean | import('react').ReactElement<unknown, string | import('react').JSXElementConstructor<any>> | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import('react').ReactPortal | import('react').ReactElement<unknown, string | import('react').JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | undefined;
    /** Есть ли ошибка: отсюда берётся aria-invalid и подсветка коробки. */
    invalid: boolean;
    /** На событие invalid — то есть на попытку отправить форму. */
    report: (event: SyntheticEvent<Control>) => void;
    /** На blur — тот же момент, что и у рамки :user-invalid. */
    settle: (event: SyntheticEvent<Control>) => void;
    /** На ввод — сообщение снимается, как только поле стало верным. */
    clear: (control: Control | null) => void;
    /**
     * Снять сообщение без обращения к полю. Нужно там, где о верности
     * известно раньше, чем она попадёт в DOM: у Select значение выбирают
     * в обработчике, а спутник проверки узнает об этом только
     * на следующей отрисовке.
     */
    drop: () => void;
};
export { useValidity };

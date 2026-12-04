/** Имя шага из адреса. */
export declare function stepFromUrl(param: string): string | undefined;
/** Положить шаг в адрес. `replace` — не добавляя запись в историю. */
export declare function stepToUrl(param: string, name: string, replace?: boolean): void;
/** Слушать возврат и переход вперёд в браузере. */
export declare function onUrlStep(param: string, hit: (name: string | undefined) => void): () => void;

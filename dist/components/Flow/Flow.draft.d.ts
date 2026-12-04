export interface Draft<T> {
    /** Данные процесса. */
    data: T;
    /** На каком шаге остановились. */
    step: string;
    /** Какие шаги уже пройдены: по ним решается, куда пускать по ссылке. */
    reached: string[];
}
export declare function readDraft<T>(key: string | undefined): Draft<T> | undefined;
export declare function writeDraft<T>(key: string | undefined, draft: Draft<T>): void;
export declare function dropDraft(key: string | undefined): void;

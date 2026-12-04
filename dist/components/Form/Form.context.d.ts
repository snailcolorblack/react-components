import { FormState } from './Form.interface.ts';
export declare const FormContext: import('react').Context<FormState | undefined>;
/**
 * Состояние ближайшей формы: ошибки, идёт ли отправка, пробовали ли
 * отправлять.
 *
 *     const {errors, pending} = useForm();
 *
 * Нужен там, где поле лежит глубоко и передавать ошибку пропом
 * через три уровня неудобно. Рядом с полем проще взять её
 * у детей-функции: `{({errors}) => …}`.
 *
 * Вне формы бросает: молчаливое «ошибок нет» пряталось бы до первой
 * настоящей ошибки, а это худший момент, чтобы узнать о промахе.
 */
declare function useForm(): FormState;
export { useForm };

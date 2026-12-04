import { MouseEvent } from 'react';
/**
 * Удержать фокус в поле при повторном нажатии на коробку.
 *
 * @param event  нажатие на коробке поля
 * @param control класс самого поля внутри коробки (общий `Field.control`)
 */
declare function holdFocus(event: MouseEvent<HTMLElement>, control: string): void;
export { holdFocus };

import { ButtonProps, ButtonTag } from './Button.interface.ts';
declare function Button<T extends ButtonTag = 'button'>(props: ButtonProps<T>): import('react/jsx-runtime').JSX.Element;
export { Button };

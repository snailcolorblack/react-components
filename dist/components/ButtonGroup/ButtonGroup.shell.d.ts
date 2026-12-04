import { ComponentPropsWithRef, ElementType } from 'react';
import { ButtonGroupVariant } from './ButtonGroup.interface.ts';
type ShellProps<T extends ElementType> = {
    as?: T;
    variant: ButtonGroupVariant;
    /** Имя якоря для индикатора: своё на каждый экземпляр. */
    pill: string;
} & Omit<ComponentPropsWithRef<T>, 'as'>;
declare function ButtonGroupShell<T extends ElementType = 'div'>({ as, variant, pill, className, style, children, ref, ...props }: ShellProps<T>): import('react/jsx-runtime').JSX.Element;
export { ButtonGroupShell };

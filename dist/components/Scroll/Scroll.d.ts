import { ElementType } from 'react';
import { ScrollProps } from './Scroll.interface.ts';
declare function Scroll<T extends ElementType = 'div'>({ as, axis, mode, label, trap, fade, arrows, startLabel, endLabel, bleed, bar, className, children, ref, ...props }: ScrollProps<T>): import('react/jsx-runtime').JSX.Element;
export { Scroll };

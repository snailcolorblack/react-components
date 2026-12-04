import { ElementType } from 'react';
import { WrapperProps } from './Wrapper.interface.ts';
declare function Wrapper<T extends ElementType = 'div'>(props: WrapperProps<T>): import('react/jsx-runtime').JSX.Element;
export { Wrapper };

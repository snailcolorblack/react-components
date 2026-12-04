import { ElementType } from 'react';
import { ContainerProps } from './Container.interface.ts';
declare function Container<T extends ElementType = 'div'>(props: ContainerProps<T>): import('react/jsx-runtime').JSX.Element;
export { Container };

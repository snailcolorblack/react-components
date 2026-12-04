import { TypographyProps, TypographyTag } from './Typography.interface.ts';
declare function Typography<T extends TypographyTag = 'p'>({ as, variant, className, ...props }: TypographyProps<T>): import('react/jsx-runtime').JSX.Element;
export { Typography };

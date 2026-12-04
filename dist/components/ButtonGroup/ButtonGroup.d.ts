import { ButtonGroupItemProps, ButtonGroupProps } from './ButtonGroup.interface.ts';
declare function ButtonGroup({ label, showLabel, variant, name, value, defaultValue, onChange, className, children, ...props }: ButtonGroupProps): import('react/jsx-runtime').JSX.Element;
declare namespace ButtonGroup {
    var Item: typeof ButtonGroupItem;
}
declare function ButtonGroupItem({ value, children, className, onChange, ...props }: ButtonGroupItemProps): import('react/jsx-runtime').JSX.Element;
export { ButtonGroup };

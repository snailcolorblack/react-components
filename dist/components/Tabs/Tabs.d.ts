import { TabsButtonProps, TabsButtonsProps, TabsContentProps, TabsProps } from './Tabs.interface.ts';
declare function Tabs({ value, defaultValue, onChange, variant, orientation, motion, className, ...props }: TabsProps): import('react/jsx-runtime').JSX.Element;
declare namespace Tabs {
    var Buttons: typeof TabsButtons;
    var Button: typeof TabsButton;
    var Content: typeof TabsContent;
}
declare function TabsButtons({ label, className, children, onKeyDown, ...props }: TabsButtonsProps): import('react/jsx-runtime').JSX.Element;
declare function TabsButton({ value, disabled, className, onClick, ...props }: TabsButtonProps): import('react/jsx-runtime').JSX.Element;
declare function TabsContent({ value, className, children, tabIndex, lazy, ...props }: TabsContentProps): import('react/jsx-runtime').JSX.Element;
export { Tabs };

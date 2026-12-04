import { AccordionProps, AccordionHeaderProps, AccordionContentProps } from './Accordion.interface.ts';
declare function Accordion({ className, children, ...props }: AccordionProps): import('react/jsx-runtime').JSX.Element;
declare namespace Accordion {
    var Header: typeof AccordionHeader;
    var Content: typeof AccordionContent;
}
declare function AccordionHeader({ icon, as: Title, className, children, ...props }: AccordionHeaderProps): import('react/jsx-runtime').JSX.Element;
declare function AccordionContent({ className, children, ...props }: AccordionContentProps): import('react/jsx-runtime').JSX.Element;
export { Accordion };

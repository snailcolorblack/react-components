import { RefObject } from 'react';
type Edges = {
    start: boolean;
    end: boolean;
    startLabel: string;
    endLabel: string;
};
declare function useScrollFallback(nodeRef: RefObject<HTMLElement | null>, axis: 'inline' | 'block', fade: boolean, arrows: boolean): {
    edges: Edges;
    needArrows: boolean;
};
declare function page(node: HTMLElement, axis: 'inline' | 'block', direction: 1 | -1): void;
export { page, useScrollFallback };

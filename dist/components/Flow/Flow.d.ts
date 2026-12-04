import { FlowProps } from './Flow.interface.ts';
declare function Flow<T extends object>({ steps, initial, draft, param, onFinish, onStepChange, layout: Layout, fallback, }: FlowProps<T>): import('react/jsx-runtime').JSX.Element;
export { Flow };

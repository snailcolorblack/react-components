import { FlowState } from './Flow.interface.ts';
export declare const FlowContext: import('react').Context<FlowState<object> | undefined>;
/**
 * Состояние процесса. Работает только внутри `<Flow>`.
 *
 *     const {data, setData, goNextStep} = useFlow<SurveyData>();
 *
 * Тип данных задаётся на месте вызова: контекст один на все процессы,
 * а данные у каждого свои.
 */
export declare function useFlow<T = object>(): FlowState<T>;

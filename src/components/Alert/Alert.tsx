// Alert.tsx

/* -------------------------------------------------------------------------- */
/*  СООБЩЕНИЕ                                                                 */
/*                                                                            */
/*  Коробка с текстом и признаком важности.                                   */
/*                                                                            */
/*  Контента компонент не несёт: значок приходит пропом `icon`, слово         */
/*  важности — пропом `label` (с вариантом оно обязательно). `label` скрыт    */
/*  от глаз, но не от озвучки.                                                 */
/*                                                                            */
/*  Одного цвета мало. Замерено: когда-то WARNING, SUCCESS и ERROR            */
/*  различались только цветом рамки и фона — то есть смысл нёс                */
/*  исключительно цвет (WCAG 1.4.1), а в режиме высокого контраста цвета      */
/*  подменяет система, и разница пропадала вовсе. Незрячему об этом           */
/*  говорит слово, зрячему — значок; поэтому плашка без значка в высоком      */
/*  контрасте показывает слово глазами (правило в Alert.module.css).          */
/* -------------------------------------------------------------------------- */

import type {AlertProps} from './Alert.interface.ts';
import styles from './Alert.module.css';

function Alert({
                   variant,
                   label,
                   live = false,
                   icon,
                   className = '',
                   children,
                   ...props
               }: AlertProps) {
    /*
     * Роль только у живого сообщения: у статичного она объявила бы текст
     * при первой же отрисовке страницы, хотя ничего не произошло.
     * У ошибки assertive, у остальных polite — перебивать чтение стоит
     * только тем, что сломалось.
     */
    const role = live ? (variant === 'ERROR' ? 'alert' : 'status') : undefined;
    const classes = [styles.alert, className].filter(Boolean).join(' ');

    return (
        <div
            role={role}
            {...props}
            data-variant={variant}
            className={classes}
        >
            {icon !== undefined && <span className={styles.icon} aria-hidden="true">{icon}</span>}
            {label !== undefined && <span className={styles.word}>{label} </span>}
            {children}
        </div>
    );
}

export {Alert};

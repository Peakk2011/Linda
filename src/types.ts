/**
 * CSS properties interface for inline styling
 */
export interface CSSProperties {
    [key: string]: string | number;
}

/**
 * Style configuration for Linda modal elements
 */
export interface LindaStyle {
    overlay?: CSSProperties;
    track?: CSSProperties;
    arrow?: CSSProperties;
    button?: CSSProperties;
    text?: CSSProperties;
}

/**
 * Configuration options for Linda modal
 */
export interface LindaOptions {
    accentColor?: string;
    initialHeight?: number;
    onSuccess?: () => void;
    onCancel?: () => void;
    style?: LindaStyle;
}
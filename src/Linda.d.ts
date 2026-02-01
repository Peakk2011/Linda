/**
 * Linda - Slide-to-confirm modal component
 * @module linda
 */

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
    /** Styles for the modal overlay backdrop */
    overlay: CSSProperties;
    /** Styles for the draggable track element */
    track: CSSProperties;
    /** Styles for the hint arrow indicator */
    arrow: CSSProperties;
    /** Styles for the slide button */
    button: CSSProperties;
    /** Styles for text elements */
    text: CSSProperties;
}

/**
 * Configuration options for Linda modal
 */
export interface LindaOptions {
    /** 
     * Accent color for the slider gradient
     * @default '#ff4444'
     */
    accentColor?: string;
    
    /** 
     * Initial height of the modal in pixels
     * @default 240
     */
    initialHeight?: number;
    
    /** 
     * Callback function triggered when slide action completes successfully
     */
    onSuccess?: () => void;
    
    /** 
     * Callback function triggered when modal is cancelled/dismissed
     */
    onCancel?: () => void;
    
    /** 
     * Custom inline styles for modal elements (React Native-like API)
     */
    style?: Partial<LindaStyle>;
}

/**
 * Linda - Slide-to-confirm modal component
 * 
 * @example
 * ```typescript
 * import Linda from './linda';
 * 
 * const linda = new Linda({
 *   accentColor: '#00ff88',
 *   onSuccess: () => console.log('Confirmed!')
 * });
 * ```
 */
export default class Linda {
    /**
     * Creates and displays a new Linda modal
     * @param options - Configuration options for the modal
     */
    constructor(options?: LindaOptions);
    
    /**
     * Dismisses and removes the modal from the DOM
     */
    dismiss(): void;
    
    /**
     * Checks if the modal is currently visible
     * @returns True if modal is showing, false otherwise
     */
    isShowing(): boolean;
}
import { CSSProperties } from './types';

/**
 * Applies CSS properties to an HTML element
 * Converts camelCase to kebab-case for CSS properties
 */
export function applyStyles(element: HTMLElement, styles: CSSProperties): void {
    Object.entries(styles).forEach(([key, value]) => {
        const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        element.style.setProperty(cssKey, String(value));
    });
}

/**
 * Gets the theme background color from CSS variables
 */
export function getThemeBackgroundColor(): string {
    return getComputedStyle(document.documentElement)
        .getPropertyValue('--theme-bg-1-default').trim() || '#0f0f0f';
}

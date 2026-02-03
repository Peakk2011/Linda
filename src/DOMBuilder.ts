import { LindaStyle } from './types';
import { applyStyles } from './utils';

/**
 * DOMBuilder - Responsible for creating and styling DOM elements
 */
export class DOMBuilder {
    /**
     * Creates the modal overlay element
     */
    static createOverlay(styleOverlay?: LindaStyle['overlay']): HTMLElement {
        const overlay = document.createElement('div');
        overlay.className = 'action-modal-overlay shutdown-style';
        
        if (styleOverlay) {
            applyStyles(overlay, styleOverlay);
        }

        return overlay;
    }

    /**
     * Creates the slide track element
     */
    static createTrack(styleTrack?: LindaStyle['track']): HTMLElement {
        const track = document.createElement('div');
        track.className = 'slide-track-vertical';
        
        if (styleTrack) {
            applyStyles(track, styleTrack);
        }

        return track;
    }

    /**
     * Creates the hint arrow element
     */
    static createArrow(styleArrow?: LindaStyle['arrow']): HTMLElement {
        const arrow = document.createElement('div');
        arrow.className = 'hint-arrow';
        arrow.textContent = '▼';
        
        if (styleArrow) {
            applyStyles(arrow, styleArrow);
        }

        return arrow;
    }

    /**
     * Creates the slide button element
     */
    static createButton(styleButton?: LindaStyle['button']): HTMLElement {
        const button = document.createElement('div');
        button.className = 'slide-button-vertical';
        button.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
        `;
        
        if (styleButton) {
            applyStyles(button, styleButton);
        }

        return button;
    }
}

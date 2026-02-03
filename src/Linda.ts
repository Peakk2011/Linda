import './linda.css';
import { LindaOptions, LindaStyle } from './types';
import { CONSTANTS } from './constants';
import { DOMBuilder } from './DOMBuilder';
import { AnimationController } from './AnimationController';
import { InteractionHandler } from './InteractionHandler';

/**
 * Linda - Slide-to-confirm modal component
 * A vertical slide-to-confirm UI component with smooth animations.
 * Automatically shows on instantiation.
 */
class Linda {
    private overlay: HTMLElement | null = null;
    private interactionHandler: InteractionHandler | null = null;
    private options: Required<Omit<LindaOptions, 'style'>> & { style: LindaStyle };

    /**
     * Creates and displays a new Linda modal
     * @param options - Configuration options for the modal
     */
    constructor(options: LindaOptions = {}) {
        this.options = {
            accentColor: options.accentColor || CONSTANTS.DEFAULT_ACCENT_COLOR,
            initialHeight: options.initialHeight || CONSTANTS.DEFAULT_INITIAL_HEIGHT,
            onSuccess: options.onSuccess || (() => {}),
            onCancel: options.onCancel || (() => {}),
            style: options.style || {}
        };
        
        this.show();
    }

    /**
     * Creates the modal overlay and all child elements
     * @private
     */
    private createOverlay(): HTMLElement {
        // Create DOM elements
        const overlay = DOMBuilder.createOverlay(this.options.style?.overlay);
        const track = DOMBuilder.createTrack(this.options.style?.track);
        const arrow = DOMBuilder.createArrow(this.options.style?.arrow);
        const button = DOMBuilder.createButton(this.options.style?.button);

        // Assemble DOM tree
        track.appendChild(arrow);
        track.appendChild(button);
        overlay.appendChild(track);

        // Set up animation and interaction controllers
        const animationController = new AnimationController(
            track,
            arrow,
            this.options.accentColor,
            this.options.initialHeight,
            window.innerHeight
        );

        this.interactionHandler = new InteractionHandler(
            overlay,
            track,
            button,
            animationController,
            this.options.initialHeight,
            () => {
                this.dismiss();
                this.options.onSuccess();
            },
            () => {
                this.dismiss();
                this.options.onCancel();
            }
        );

        return overlay;
    }

    /**
     * Displays the modal (called automatically in constructor)
     * @private
     */
    private show(): void {
        if (this.overlay) {
            console.warn('Linda is already showing');
            return;
        }

        this.overlay = this.createOverlay();
        document.body.appendChild(this.overlay);
        
        requestAnimationFrame(() => {
            this.overlay?.classList.add('show');
        });
    }

    /**
     * Dismisses and removes the modal from the DOM
     * Triggers onCancel callback if modal was not completed
     */
    dismiss(): void {
        if (!this.overlay) return;

        this.overlay.style.opacity = '0';
        setTimeout(() => {
            this.cleanup();
            if (this.overlay && document.body.contains(this.overlay)) {
                document.body.removeChild(this.overlay);
            }
            this.overlay = null;
        }, CONSTANTS.FADE_DURATION);
    }

    /**
     * Cleans up all resources
     * @private
     */
    private cleanup(): void {
        if (this.interactionHandler) {
            this.interactionHandler.cleanup();
            this.interactionHandler = null;
        }
    }

    /**
     * Checks if the modal is currently visible
     * @returns True if modal is showing, false otherwise
     */
    isShowing(): boolean {
        return this.overlay !== null;
    }
}

export default Linda;
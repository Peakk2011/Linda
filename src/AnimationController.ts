import { CONSTANTS } from './constants';
import { getThemeBackgroundColor } from './utils';

/**
 * AnimationController - Handles all animation and visual updates
 */
export class AnimationController {
    private rafId: number | null = null;

    constructor(
        private track: HTMLElement,
        private arrow: HTMLElement,
        private accentColor: string,
        private minHeight: number,
        private maxHeight: number
    ) {}

    /**
     * Updates the track height and visual progress
     */
    updateHeight(height: number, animate = false): number {
        const clamped = Math.max(this.minHeight, Math.min(this.maxHeight, height));
        
        if (animate) {
            this.track.style.transition = `height 0.4s ${CONSTANTS.ANIMATION_EASING}`;
        } else {
            this.track.style.transition = 'none';
        }
        
        this.track.style.height = `${clamped}px`;
        
        const progress = (clamped - this.minHeight) / (this.maxHeight - this.minHeight);
        this.updateArrow(progress);
        this.updateTrackBackground(progress);
        
        return clamped;
    }

    /**
     * Updates arrow opacity and position based on progress
     */
    private updateArrow(progress: number): void {
        this.arrow.style.opacity = `${1 - (progress * CONSTANTS.ARROW_FADE_MULTIPLIER)}`;
        this.arrow.style.transform = `translateX(-50%) translateY(${progress * CONSTANTS.ARROW_MOVEMENT}px)`;
    }

    /**
     * Updates track background gradient based on progress
     */
    private updateTrackBackground(progress: number): void {
        if (this.accentColor) {
            const bgColor = getThemeBackgroundColor();
            
            this.track.style.background = `linear-gradient(to bottom, 
                ${this.accentColor} 0%, 
                ${this.accentColor} ${progress * 100}%, 
                ${bgColor} ${progress * 100}%)`;
        }
    }

    /**
     * Animates to a target height with completion callback
     */
    animateTo(targetHeight: number, onComplete?: () => void): void {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
        }
        
        this.track.style.transition = `height 0.5s ${CONSTANTS.ANIMATION_EASING}`;
        this.track.style.height = `${targetHeight}px`;
        
        if (targetHeight === this.minHeight) {
            this.arrow.style.opacity = `${CONSTANTS.ARROW_OPACITY}`;
            this.arrow.style.transform = 'translateX(-50%) translateY(0)';
        }
        
        setTimeout(() => {
            this.track.style.transition = 'none';
            onComplete?.();
        }, 500);
    }

    /**
     * Updates max height (useful for window resize)
     */
    setMaxHeight(maxHeight: number): void {
        this.maxHeight = maxHeight;
    }

    /**
     * Gets current max height
     */
    getMaxHeight(): number {
        return this.maxHeight;
    }
}

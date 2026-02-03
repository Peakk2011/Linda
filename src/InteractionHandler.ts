import { CONSTANTS } from './constants';
import { AnimationController } from './AnimationController';

/**
 * InteractionHandler - Manages all user interactions (drag, touch, click)
 */
export class InteractionHandler {
    private isDragging = false;
    private startY = 0;
    private startHeight = 0;
    private currentHeight: number;
    private cleanupFns: Array<() => void> = [];

    constructor(
        private overlay: HTMLElement,
        private track: HTMLElement,
        private button: HTMLElement,
        private animationController: AnimationController,
        private initialHeight: number,
        private onSuccess: () => void,
        private onCancel: () => void
    ) {
        this.currentHeight = initialHeight;
        this.setupEventListeners();
    }

    /**
     * Sets up all event listeners for interactions
     */
    private setupEventListeners(): void {
        // Resize handler
        const handleResize = () => {
            const maxHeight = window.innerHeight;
            this.animationController.setMaxHeight(maxHeight);
            if (this.currentHeight > maxHeight) {
                this.currentHeight = this.animationController.updateHeight(maxHeight);
            }
        };
        window.addEventListener('resize', handleResize);
        this.cleanupFns.push(() => window.removeEventListener('resize', handleResize));

        // Mouse events
        const onMouseDown = (e: MouseEvent) => {
            e.preventDefault();
            this.handleStart(e.clientY);
        };
        const onMouseMove = (e: MouseEvent) => this.handleMove(e.clientY);
        const onMouseUp = () => this.handleEnd();

        // Touch events
        const onTouchStart = (e: TouchEvent) => {
            e.preventDefault();
            this.handleStart(e.touches[0].clientY);
        };
        const onTouchMove = (e: TouchEvent) => {
            e.preventDefault();
            this.handleMove(e.touches[0].clientY);
        };
        const onTouchEnd = () => this.handleEnd();

        // Attach listeners
        this.button.addEventListener('mousedown', onMouseDown);
        this.button.addEventListener('touchstart', onTouchStart, { passive: false });
        this.track.addEventListener('mousedown', onMouseDown);
        this.track.addEventListener('touchstart', onTouchStart, { passive: false });
        
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
        document.addEventListener('touchmove', onTouchMove, { passive: false });
        document.addEventListener('touchend', onTouchEnd);

        // Cleanup
        this.cleanupFns.push(() => {
            this.button.removeEventListener('mousedown', onMouseDown);
            this.button.removeEventListener('touchstart', onTouchStart);
            this.track.removeEventListener('mousedown', onMouseDown);
            this.track.removeEventListener('touchstart', onTouchStart);
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
            document.removeEventListener('touchmove', onTouchMove);
            document.removeEventListener('touchend', onTouchEnd);
        });

        // Click outside to dismiss
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay && this.currentHeight <= this.initialHeight + 10) {
                this.onCancel();
            }
        });

        // Initialize height
        this.currentHeight = this.animationController.updateHeight(this.initialHeight);
    }

    /**
     * Handles the start of a drag interaction
     */
    private handleStart(clientY: number): void {
        this.isDragging = true;
        this.startY = clientY;
        this.startHeight = this.currentHeight;
        this.button.classList.add('dragging');
        this.track.style.transition = 'none';
        
        document.body.style.userSelect = 'none';
        document.body.style.webkitUserSelect = 'none';
        document.body.style.overflow = 'hidden';
    }

    /**
     * Handles drag movement
     */
    private handleMove(clientY: number): void {
        if (!this.isDragging) return;
        
        const deltaY = clientY - this.startY;
        const newHeight = this.startHeight + deltaY;
        
        this.currentHeight = this.animationController.updateHeight(newHeight);
        
        const maxHeight = this.animationController.getMaxHeight();
        if (this.currentHeight >= maxHeight * CONSTANTS.THRESHOLD) {
            this.handleEnd(true);
        }
    }

    /**
     * Handles the end of a drag interaction
     */
    private handleEnd(forced = false): void {
        if (!this.isDragging && !forced) return;
        this.isDragging = false;
        
        document.body.style.userSelect = '';
        document.body.style.webkitUserSelect = '';
        document.body.style.overflow = '';
        this.button.classList.remove('dragging');
        
        const maxHeight = this.animationController.getMaxHeight();
        const progress = this.currentHeight / maxHeight;
        
        if (progress >= CONSTANTS.THRESHOLD || forced) {
            this.button.classList.add('success');
            this.animationController.animateTo(maxHeight, () => {
                this.overlay.style.opacity = '0';
                this.overlay.style.transition = `opacity ${CONSTANTS.ANIMATION_DURATION}ms ease`;
                setTimeout(() => {
                    this.onSuccess();
                }, CONSTANTS.ANIMATION_DURATION);
            });
        } else {
            this.currentHeight = this.initialHeight;
            this.animationController.animateTo(this.initialHeight);
        }
    }

    /**
     * Cleans up all event listeners
     */
    cleanup(): void {
        this.cleanupFns.forEach(fn => fn());
        this.cleanupFns = [];
    }
}

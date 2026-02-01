import './linda.css';

/**
 * CSS properties interface for inline styling
 */
interface CSSProperties {
    [key: string]: string | number;
}

/**
 * Configuration options for Linda modal
 */
interface LindaOptions {
    accentColor?: string;
    initialHeight?: number;
    onSuccess?: () => void;
    onCancel?: () => void;
    style?: Partial<LindaStyle>;
}

/**
 * Style configuration for Linda modal elements
 */
interface LindaStyle {
    overlay: CSSProperties;
    track: CSSProperties;
    arrow: CSSProperties;
    button: CSSProperties;
    text: CSSProperties;
}

/**
 * Linda - Slide-to-confirm modal component
 * A vertical slide-to-confirm UI component with smooth animations.
 * Automatically shows on instantiation.
 */
class Linda {
    private overlay: HTMLElement | null = null;
    private cleanupFns: Array<() => void> = [];
    private options: Required<Omit<LindaOptions, 'style'>> & { style: Partial<LindaStyle> };

    /**
     * Creates and displays a new Linda modal
     * @param options - Configuration options for the modal
     */
    constructor(options: LindaOptions = {}) {
        this.options = {
            accentColor: options.accentColor || '#ff4444',
            initialHeight: options.initialHeight || 240,
            onSuccess: options.onSuccess || (() => {}),
            onCancel: options.onCancel || (() => {}),
            style: options.style || {}
        };
        
        this.show();
    }

    /**
     * Adds a cleanup function to be called when modal is dismissed
     * @private
     */
    private addCleanup(fn: () => void) {
        this.cleanupFns.push(fn);
    }

    /**
     * Applies CSS properties to an HTML element
     * Converts camelCase to kebab-case for CSS properties
     * @private
     */
    private applyStyles(element: HTMLElement, styles: CSSProperties) {
        Object.entries(styles).forEach(([key, value]) => {
            const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
            element.style.setProperty(cssKey, String(value));
        });
    }

    /**
     * Creates the modal overlay and all child elements
     * @private
     */
    private createOverlay(): HTMLElement {
        const overlay = document.createElement('div');
        overlay.className = 'action-modal-overlay shutdown-style';
        
        if (this.options.style.overlay) {
            this.applyStyles(overlay, this.options.style.overlay);
        }

        const track = document.createElement('div');
        track.className = 'slide-track-vertical';
        
        if (this.options.style.track) {
            this.applyStyles(track, this.options.style.track);
        }
        
        const arrow = document.createElement('div');
        arrow.className = 'hint-arrow';
        arrow.textContent = '▼';
        
        if (this.options.style.arrow) {
            this.applyStyles(arrow, this.options.style.arrow);
        }
        
        const button = document.createElement('div');
        button.className = 'slide-button-vertical';
        button.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
        `;
        
        if (this.options.style.button) {
            this.applyStyles(button, this.options.style.button);
        }

        track.appendChild(arrow);
        track.appendChild(button);
        overlay.appendChild(track);

        this.setupInteractions(overlay, track, button, arrow);

        return overlay;
    }

    /**
     * Sets up drag interactions and event listeners for the modal
     * Handles mouse and touch events for sliding behavior
     * @private
     */
    private setupInteractions(
        overlay: HTMLElement,
        track: HTMLElement,
        button: HTMLElement,
        arrow: HTMLElement
    ) {
        let isDragging = false;
        let startY = 0;
        let startHeight = 0;
        let currentHeight = this.options.initialHeight;
        let maxHeight = window.innerHeight;
        let rafId: number | null = null;

        const MIN_HEIGHT = this.options.initialHeight;
        const THRESHOLD = 0.98;

        const updateHeight = (h: number, animate = false) => {
            const clamped = Math.max(MIN_HEIGHT, Math.min(maxHeight, h));
            currentHeight = clamped;
            
            if (animate) {
                track.style.transition = 'height 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            } else {
                track.style.transition = 'none';
            }
            
            track.style.height = `${clamped}px`;
            
            const progress = (clamped - MIN_HEIGHT) / (maxHeight - MIN_HEIGHT);
            arrow.style.opacity = `${1 - (progress * 1.5)}`;
            arrow.style.transform = `translateX(-50%) translateY(${progress * 10}px)`;
            
            if (this.options.accentColor) {
                const bgColor = getComputedStyle(document.documentElement)
                    .getPropertyValue('--theme-bg-1-default').trim() || '#0f0f0f';
                
                track.style.background = `linear-gradient(to bottom, 
                    ${this.options.accentColor} 0%, 
                    ${this.options.accentColor} ${progress * 100}%, 
                    ${bgColor} ${progress * 100}%)`;
            }
        };

        const animateTo = (targetHeight: number, onComplete?: () => void) => {
            if (rafId) cancelAnimationFrame(rafId);
            
            track.style.transition = 'height 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            track.style.height = `${targetHeight}px`;
            currentHeight = targetHeight;
            
            if (targetHeight === MIN_HEIGHT) {
                arrow.style.opacity = '0.6';
                arrow.style.transform = 'translateX(-50%) translateY(0)';
            }
            
            setTimeout(() => {
                track.style.transition = 'none';
                onComplete?.();
            }, 500);
        };

        const handleResize = () => {
            maxHeight = window.innerHeight;
            if (currentHeight > maxHeight) {
                updateHeight(maxHeight);
            }
        };
        window.addEventListener('resize', handleResize);
        this.addCleanup(() => window.removeEventListener('resize', handleResize));

        const handleStart = (clientY: number) => {
            isDragging = true;
            startY = clientY;
            startHeight = currentHeight;
            button.classList.add('dragging');
            track.style.transition = 'none';
            
            document.body.style.userSelect = 'none';
            document.body.style.webkitUserSelect = 'none';
            document.body.style.overflow = 'hidden'; 
        };

        const handleMove = (clientY: number) => {
            if (!isDragging) return;
            
            const deltaY = clientY - startY;
            const newHeight = startHeight + deltaY;
            
            updateHeight(newHeight);
            
            if (currentHeight >= maxHeight * THRESHOLD) {
                handleEnd(true);
            }
        };

        const handleEnd = (forced = false) => {
            if (!isDragging && !forced) return;
            isDragging = false;
            
            document.body.style.userSelect = '';
            document.body.style.webkitUserSelect = '';
            document.body.style.overflow = '';
            button.classList.remove('dragging');
            
            const progress = currentHeight / maxHeight;
            
            if (progress >= THRESHOLD || forced) {
                button.classList.add('success');
                animateTo(maxHeight, () => {
                    overlay.style.opacity = '0';
                    overlay.style.transition = 'opacity 0.4s ease';
                    setTimeout(() => {
                        this.dismiss();
                        this.options.onSuccess();
                    }, 400);
                });
            } else {
                animateTo(MIN_HEIGHT);
            }
        };

        const onMouseDown = (e: MouseEvent) => {
            e.preventDefault();
            handleStart(e.clientY);
        };
        const onMouseMove = (e: MouseEvent) => handleMove(e.clientY);
        const onMouseUp = () => handleEnd();

        const onTouchStart = (e: TouchEvent) => {
            e.preventDefault();
            handleStart(e.touches[0].clientY);
        };
        const onTouchMove = (e: TouchEvent) => {
            e.preventDefault();
            handleMove(e.touches[0].clientY);
        };
        const onTouchEnd = () => handleEnd();

        button.addEventListener('mousedown', onMouseDown);
        button.addEventListener('touchstart', onTouchStart, { passive: false });
        track.addEventListener('mousedown', onMouseDown);
        track.addEventListener('touchstart', onTouchStart, { passive: false });
        
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
        document.addEventListener('touchmove', onTouchMove, { passive: false });
        document.addEventListener('touchend', onTouchEnd);

        this.addCleanup(() => {
            button.removeEventListener('mousedown', onMouseDown);
            button.removeEventListener('touchstart', onTouchStart);
            track.removeEventListener('mousedown', onMouseDown);
            track.removeEventListener('touchstart', onTouchStart);
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
            document.removeEventListener('touchmove', onTouchMove);
            document.removeEventListener('touchend', onTouchEnd);
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay && currentHeight <= MIN_HEIGHT + 10) {
                this.dismiss();
                this.options.onCancel();
            }
        });

        updateHeight(MIN_HEIGHT);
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
        }, 300);
    }

    /**
     * Executes all cleanup functions and clears the cleanup queue
     * @private
     */
    private cleanup(): void {
        this.cleanupFns.forEach(fn => fn());
        this.cleanupFns = [];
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
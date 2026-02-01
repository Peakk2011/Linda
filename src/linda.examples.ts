/**
 * Linda - Detailed Usage Examples
 * 
 * This file contains examples of how to use the Linda component
 * in various scenarios and configurations.
 */
import Linda from './Linda';

// BASIC USAGE

/**
 * Example 1: Minimal usage
 * The simplest way to create a slide-to-confirm modal
 */
function example1_minimal() {
    const linda = new Linda({
        onSuccess: () => {
            console.log('Action confirmed!');
        }
    });
}

/**
 * Example 2: With custom accent color
 * Change the slider gradient color to match your brand
 */
function example2_customColor() {
    const linda = new Linda({
        accentColor: '#00ff88',
        onSuccess: () => {
            console.log('Success with green accent!');
        }
    });
}

/**
 * Example 3: With cancel callback
 * Handle when user dismisses the modal without confirming
 */
function example3_withCancel() {
    const linda = new Linda({
        accentColor: '#ff4444',
        onSuccess: () => {
            console.log('User confirmed');
        },
        onCancel: () => {
            console.log('User cancelled');
        }
    });
}

// CUSTOM STYLING

/**
 * Example 4: Custom overlay styling
 * Modify the backdrop appearance
 */
function example4_customOverlay() {
    const linda = new Linda({
        accentColor: '#0088ff',
        style: {
            overlay: {
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                backdropFilter: 'blur(10px)',
                zIndex: 99999
            }
        }
    });
}

/**
 * Example 5: Custom track styling
 * Modify the draggable track appearance
 */
function example5_customTrack() {
    const linda = new Linda({
        accentColor: '#ff6600',
        style: {
            track: {
                backgroundColor: '#1a1a1a',
                borderBottom: '2px solid #ff6600',
                borderRadius: '0 0 20px 20px',
                boxShadow: '0 4px 20px rgba(255, 102, 0, 0.3)'
            }
        }
    });
}

/**
 * Example 6: Custom arrow styling
 * Modify the hint arrow indicator
 */
function example6_customArrow() {
    const linda = new Linda({
        style: {
            arrow: {
                fontSize: '48px',
                color: '#00ff88',
                opacity: '1'
            }
        }
    });
}

/**
 * Example 7: Complete custom styling
 * Combine all style options for full customization
 */
function example7_completeCustom() {
    const linda = new Linda({
        accentColor: '#9b59b6',
        initialHeight: 300,
        style: {
            overlay: {
                backgroundColor: 'rgba(155, 89, 182, 0.1)',
                backdropFilter: 'blur(5px)'
            },
            track: {
                backgroundColor: '#2c3e50',
                borderBottom: '3px solid #9b59b6',
                borderRadius: '0 0 30px 30px'
            },
            arrow: {
                fontSize: '36px',
                color: '#9b59b6'
            }
        },
        onSuccess: () => console.log('Purple theme confirmed!')
    });
}

// REAL-WORLD SCENARIOS

/**
 * Example 8: Delete confirmation
 * Confirm before deleting important data
 */
function example8_deleteConfirmation() {
    const handleDelete = async (itemId: string) => {
        const linda = new Linda({
            accentColor: '#e74c3c',
            style: {
                track: {
                    backgroundColor: '#1a1a1a'
                }
            },
            onSuccess: async () => {
                try {
                    await deleteItem(itemId);
                    showNotification('Item deleted successfully', 'success');
                } catch (error) {
                    showNotification('Failed to delete item', 'error');
                }
            },
            onCancel: () => {
                console.log('Delete cancelled');
            }
        });
    };
}

/**
 * Example 9: Logout confirmation
 * Confirm before logging out user
 */
function example9_logoutConfirmation() {
    const handleLogout = () => {
        const linda = new Linda({
            accentColor: '#3498db',
            initialHeight: 200,
            onSuccess: () => {
                // Clear session
                localStorage.removeItem('authToken');
                sessionStorage.clear();
                
                // Redirect to login
                window.location.href = '/login';
            }
        });
    };
}

/**
 * Example 10: Payment confirmation
 * Confirm before processing payment
 */
function example10_paymentConfirmation() {
    const handlePayment = async (amount: number, currency: string) => {
        const linda = new Linda({
            accentColor: '#27ae60',
            style: {
                track: {
                    backgroundColor: '#1e1e1e',
                    borderBottom: '2px solid #27ae60'
                },
                arrow: {
                    color: '#27ae60',
                    fontSize: '32px'
                }
            },
            onSuccess: async () => {
                try {
                    const result = await processPayment(amount, currency);
                    if (result.success) {
                        showNotification(`Payment of ${amount} ${currency} successful!`, 'success');
                        redirectToReceipt(result.receiptId);
                    }
                } catch (error) {
                    showNotification('Payment failed', 'error');
                }
            },
            onCancel: () => {
                console.log('Payment cancelled by user');
            }
        });
    };
}

/**
 * Example 11: Form submission confirmation
 * Confirm before submitting important form
 */
function example11_formSubmission() {
    const handleSubmit = (formData: FormData) => {
        const linda = new Linda({
            accentColor: '#f39c12',
            initialHeight: 250,
            onSuccess: async () => {
                try {
                    const response = await fetch('/api/submit', {
                        method: 'POST',
                        body: formData
                    });
                    
                    if (response.ok) {
                        showNotification('Form submitted successfully!', 'success');
                        clearForm();
                    }
                } catch (error) {
                    showNotification('Submission failed', 'error');
                }
            }
        });
    };
}

/**
 * Example 12: Shutdown/Exit confirmation
 * Confirm before closing application or exiting session
 */
function example12_shutdownConfirmation() {
    const handleShutdown = () => {
        const linda = new Linda({
            accentColor: '#c0392b',
            initialHeight: 180,
            style: {
                overlay: {
                    backgroundColor: 'rgba(0, 0, 0, 0.95)'
                },
                track: {
                    backgroundColor: '#000000',
                    borderBottom: '1px solid #c0392b'
                }
            },
            onSuccess: () => {
                // Save any pending work
                saveCurrentWork();
                
                // Close window or exit app
                window.close();
            },
            onCancel: () => {
                console.log('Shutdown cancelled');
            }
        });
    };
}

// ADVANCED USAGE

/**
 * Example 13: Programmatic dismiss
 * Dismiss modal programmatically if needed
 */
function example13_programmaticDismiss() {
    const linda = new Linda({
        accentColor: '#16a085',
        onSuccess: () => console.log('Success!')
    });
    
    // Dismiss after 5 seconds if still showing
    setTimeout(() => {
        if (linda.isShowing()) {
            linda.dismiss();
            console.log('Modal auto-dismissed');
        }
    }, 5000);
}

/**
 * Example 14: Conditional styling
 * Apply different styles based on conditions
 */
function example14_conditionalStyling(isDarkMode: boolean) {
    const linda = new Linda({
        accentColor: isDarkMode ? '#3498db' : '#2980b9',
        style: {
            overlay: {
                backgroundColor: isDarkMode 
                    ? 'rgba(0, 0, 0, 0.9)' 
                    : 'rgba(255, 255, 255, 0.9)'
            },
            track: {
                backgroundColor: isDarkMode ? '#1a1a1a' : '#ecf0f1',
                color: isDarkMode ? '#ffffff' : '#2c3e50'
            },
            arrow: {
                color: isDarkMode ? '#3498db' : '#2980b9'
            }
        }
    });
}

/**
 * Example 15: Multiple sequential confirmations
 * Chain multiple Linda modals for multi-step confirmation
 */
function example15_sequentialConfirmations() {
    const step1 = new Linda({
        accentColor: '#e67e22',
        onSuccess: () => {
            console.log('Step 1 confirmed');
            
            // Show second confirmation
            const step2 = new Linda({
                accentColor: '#27ae60',
                onSuccess: () => {
                    console.log('Step 2 confirmed - All done!');
                    performFinalAction();
                }
            });
        }
    });
}

/**
 * Example 16: With dynamic initial height
 * Set initial height based on screen size
 */
function example16_dynamicHeight() {
    const screenHeight = window.innerHeight;
    const initialHeight = Math.min(300, screenHeight * 0.3);
    
    const linda = new Linda({
        accentColor: '#8e44ad',
        initialHeight: initialHeight,
        onSuccess: () => console.log('Confirmed!')
    });
}

// HELPER FUNCTIONS (for examples)

async function deleteItem(id: string): Promise<void> {
    // Mock delete function
    return new Promise(resolve => setTimeout(resolve, 1000));
}

function showNotification(message: string, type: 'success' | 'error'): void {
    // Mock notification function
    console.log(`[${type.toUpperCase()}] ${message}`);
}

function redirectToReceipt(receiptId: string): void {
    // Mock redirect function
    console.log(`Redirecting to receipt: ${receiptId}`);
}

async function processPayment(amount: number, currency: string): Promise<{success: boolean, receiptId: string}> {
    // Mock payment function
    return new Promise(resolve => 
        setTimeout(() => resolve({success: true, receiptId: 'RCP-' + Date.now()}), 1500)
    );
}

function clearForm(): void {
    // Mock form clear function
    console.log('Form cleared');
}

function saveCurrentWork(): void {
    // Mock save function
    console.log('Work saved');
}

function performFinalAction(): void {
    // Mock final action
    console.log('Final action performed');
}

// EXPORTS

export {
    example1_minimal,
    example2_customColor,
    example3_withCancel,
    example4_customOverlay,
    example5_customTrack,
    example6_customArrow,
    example7_completeCustom,
    example8_deleteConfirmation,
    example9_logoutConfirmation,
    example10_paymentConfirmation,
    example11_formSubmission,
    example12_shutdownConfirmation,
    example13_programmaticDismiss,
    example14_conditionalStyling,
    example15_sequentialConfirmations,
    example16_dynamicHeight
};

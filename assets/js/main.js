/**
 * Main JavaScript for AI Startup Hackathon Landing Page
 * Handles animations, interactions, and ElevenLabs ConvAI integration
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations for steps
    initStepAnimations();
    
    // Initialize ElevenLabs ConvAI widget
    initElevenLabsWidget();
});

/**
 * Initialize animations for the workshop flow steps
 */
function initStepAnimations() {
    const steps = document.querySelectorAll('.step');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    steps.forEach((step, index) => {
        // Add staggered delay for each step
        step.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(step);
    });
}

/**
 * Initialize the ElevenLabs ConvAI widget
 */
function initElevenLabsWidget() {
    // The widget is loaded via the script tag in the HTML
    // This function can be used to customize the widget behavior if needed
    
    // Example: You can add event listeners for widget events
    document.addEventListener('elevenlabs:widget:ready', (event) => {
        console.log('ElevenLabs widget is ready', event.detail);
    });
}

/**
 * Toggle the visibility of the ElevenLabs widget
 */
function toggleWidget() {
    const widget = document.querySelector('elevenlabs-convai');
    if (widget) {
        widget.style.display = widget.style.display === 'none' ? 'block' : 'none';
    }
}

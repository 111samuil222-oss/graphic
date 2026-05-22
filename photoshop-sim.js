/* ==========================================================================
   STAGE 2: PHOTOSHOP LAYERS PANEL SIMULATOR CODE
   ========================================================================== */

function togglePsLayer(layerId) {
    const checkbox = document.getElementById(`lay-check-${layerId}`);
    const canvasLayer = document.getElementById(`ps-layer-${layerId}`);
    const row = checkbox.closest('.layer-item-row');
    const eyeSpan = row.querySelector('.layer-eye');

    if (checkbox && canvasLayer) {
        // Since the row click event triggers this, we might need to manually toggle the check
        // if click was on the row itself and not directly on the checkbox.
        // We will read the current checked state and invert it if event wasn't directly on checkbox.
        
        // Wait, standard checkbox click will toggle it automatically before firing event, 
        // but if row is clicked, we toggle manually.
        // Let's make it simple: read the state of checkbox and sync layer opacity.
        const isVisible = checkbox.checked;
        
        if (isVisible) {
            canvasLayer.classList.add('active');
            eyeSpan.style.opacity = '1';
            row.style.opacity = '1';
        } else {
            canvasLayer.classList.remove('active');
            eyeSpan.style.opacity = '0.2';
            row.style.opacity = '0.6';
        }
    }
}

// Ensure layers are correctly synchronized on initial load
function initPhotoshopLayers() {
    const layerIds = ['lighting', 'subject', 'shadow', 'background'];
    layerIds.forEach(id => {
        const checkbox = document.getElementById(`lay-check-${id}`);
        const canvasLayer = document.getElementById(`ps-layer-${id}`);
        const row = checkbox.closest('.layer-item-row');
        const eyeSpan = row.querySelector('.layer-eye');
        
        if (checkbox && canvasLayer) {
            if (checkbox.checked) {
                canvasLayer.classList.add('active');
                eyeSpan.style.opacity = '1';
                row.style.opacity = '1';
            } else {
                canvasLayer.classList.remove('active');
                eyeSpan.style.opacity = '0.2';
                row.style.opacity = '0.6';
            }
        }
    });

    // Prevent direct checkbox clicks from double-toggling due to row onclick
    const checkboxes = document.querySelectorAll('.layer-item-row input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.addEventListener('click', (e) => {
            e.stopPropagation(); // Stop event bubbling so row click doesn't fire and invert it back
            const layerId = cb.id.replace('lay-check-', '');
            togglePsLayer(layerId);
        });
    });
}

// Initialise on DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
    initPhotoshopLayers();
});

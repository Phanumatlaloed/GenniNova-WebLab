
// Quote Form Interactions
document.addEventListener('DOMContentLoaded', () => {
    // Service Selection
    const serviceOptions = document.querySelectorAll('.service-option');
    const serviceInput = document.getElementById('serviceInput');

    if (serviceOptions.length > 0) {
        serviceOptions.forEach(option => {
            option.addEventListener('click', () => {
                serviceOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                if(serviceInput) serviceInput.value = option.getAttribute('data-value');
            });
        });
    }

    // Chip Selection (Budget & Timeline)
    const chipGroups = document.querySelectorAll('.chip-group');
    chipGroups.forEach(group => {
        const chips = group.querySelectorAll('.chip-option');
        // Find input: it is the previous sibling element (input type hidden)
        const input = group.previousElementSibling;
        
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                chips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                if (input && input.tagName === 'INPUT') {
                    input.value = chip.getAttribute('data-value');
                }
            });
        });
    });
});

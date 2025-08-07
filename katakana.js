document.querySelectorAll('.hiragana-char').forEach(charElem => {
    charElem.addEventListener('click', () => {
        // Remove selected class from all characters
        document.querySelectorAll('.hiragana-char').forEach(el => el.classList.remove('selected'));
        
        // Add selected class to the clicked character
        charElem.classList.add('selected');
        
        // Show the details section
        const detailsSection = document.getElementById('details');
        detailsSection.classList.remove('hidden');
        
        // Add character content to details section
        detailsSection.prepend(charElem.cloneNode(true));
    });
});

// Close button to hide the details section and deselect character
document.querySelector('#details button').addEventListener('click', () => {
    const detailsSection = document.getElementById('details');
    detailsSection.classList.add('hidden');
    
    // Remove the cloned hiragana character from details section on close
    const detailsChar = detailsSection.querySelector('.hiragana-char');
    if (detailsChar) {
        detailsChar.remove();
    }

    document.querySelectorAll('.hiragana-char').forEach(el => el.classList.remove('selected'));
});

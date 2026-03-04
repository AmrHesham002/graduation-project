document.addEventListener("DOMContentLoaded", () => {
    // Determine base path to root based on the script tag's src
    const scripts = document.getElementsByTagName('script');
    let basePath = '../'; // default for subfolder pages
    for (let script of scripts) {
        const src = script.getAttribute('src');
        if (src && src.includes('js/main.js')) {
            basePath = src.replace('js/main.js', '');
            break;
        }
    }

    // Create the floating "Back to Home" button
    const homeBtn = document.createElement('a');
    homeBtn.href = basePath + 'index.html';
    homeBtn.className = 'global-home-btn';
    homeBtn.title = 'Back to Home';
    // Use the Bootstrap Icon for home as requested
    homeBtn.innerHTML = '<i class="bi bi-house-door-fill"></i>';

    document.body.appendChild(homeBtn);
});

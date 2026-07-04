// Color Palette Data
const palettes = {
    ocean: {
        primary: '#3498db',
        secondary: '#2980b9',
        accent: '#e74c3c'
    },
    sunset: {
        primary: '#e74c3c',
        secondary: '#f39c12',
        accent: '#f1c40f'
    },
    forest: {
        primary: '#27ae60',
        secondary: '#2ecc71',
        accent: '#16a085'
    },
    berry: {
        primary: '#8e44ad',
        secondary: '#9b59b6',
        accent: '#e74c3c'
    },
    rose: {
        primary: '#e91e63',
        secondary: '#f06292',
        accent: '#ffeb3b'
    },
    midnight: {
        primary: '#2c3e50',
        secondary: '#34495e',
        accent: '#95a5a6'
    }
};

// DOM Elements
const primaryColorInput = document.getElementById('primary-color');
const secondaryColorInput = document.getElementById('secondary-color');
const accentColorInput = document.getElementById('accent-color');

const primaryCode = document.getElementById('primary-code');
const secondaryCode = document.getElementById('secondary-code');
const accentCode = document.getElementById('accent-code');

const paletteBtns = document.querySelectorAll('.palette-btn');
const mobilePreview = document.getElementById('mobilePreview');

const primarySwatch = document.getElementById('primarySwatch');
const secondarySwatch = document.getElementById('secondarySwatch');
const accentSwatch = document.getElementById('accentSwatch');

const contrastPrimary = document.getElementById('contrastPrimary');
const contrastSecondary = document.getElementById('contrastSecondary');
const contrastAccent = document.getElementById('contrastAccent');

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    updateColors();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Palette buttons
    paletteBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const paletteKey = btn.dataset.palette;
            const palette = palettes[paletteKey];
            
            // Update input values
            primaryColorInput.value = palette.primary;
            secondaryColorInput.value = palette.secondary;
            accentColorInput.value = palette.accent;
            
            // Update active button
            paletteBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update display
            updateColors();
        });
    });

    // Color input listeners
    primaryColorInput.addEventListener('input', updateColors);
    secondaryColorInput.addEventListener('input', updateColors);
    accentColorInput.addEventListener('input', updateColors);
}

// Update All Colors
function updateColors() {
    const primaryColor = primaryColorInput.value;
    const secondaryColor = secondaryColorInput.value;
    const accentColor = accentColorInput.value;

    // Update color codes
    primaryCode.textContent = primaryColor;
    secondaryCode.textContent = secondaryColor;
    accentCode.textContent = accentColor;

    // Update swatches
    primarySwatch.style.backgroundColor = primaryColor;
    secondarySwatch.style.backgroundColor = secondaryColor;
    accentSwatch.style.backgroundColor = accentColor;

    // Update mobile preview
    updateMobilePreview(primaryColor, secondaryColor, accentColor);

    // Update contrast examples
    contrastPrimary.style.backgroundColor = primaryColor;
    contrastSecondary.style.backgroundColor = secondaryColor;
    contrastAccent.style.backgroundColor = accentColor;

    // Remove active class from palette buttons (custom selection)
    paletteBtns.forEach(btn => btn.classList.remove('active'));
}

// Update Mobile Preview
function updateMobilePreview(primary, secondary, accent) {
    const mobileStyle = mobilePreview.style;
    
    // Update CSS variables
    document.documentElement.style.setProperty('--primary-color', primary);
    document.documentElement.style.setProperty('--secondary-color', secondary);
    document.documentElement.style.setProperty('--accent-color', accent);

    // Update app header background
    const appHeader = mobilePreview.querySelector('.app-header');
    const topBar = mobilePreview.querySelector('.top-bar');
    
    // Create a gradient
    appHeader.style.background = `linear-gradient(135deg, ${primary}, ${secondary})`;
    topBar.style.background = primary;

    // Update cards
    const cards = mobilePreview.querySelectorAll('.card');
    cards.forEach((card, index) => {
        const colors = [primary, secondary, accent];
        const color = colors[index % colors.length];
        card.style.borderLeftColor = color;
        card.querySelector('.card-header').style.backgroundColor = color;
    });

    // Update buttons
    const primaryBtn = mobilePreview.querySelector('.btn-primary');
    const secondaryBtn = mobilePreview.querySelector('.btn-secondary');
    const accentBtn = mobilePreview.querySelector('.btn-accent');
    
    if (primaryBtn) primaryBtn.style.backgroundColor = primary;
    if (secondaryBtn) secondaryBtn.style.backgroundColor = secondary;
    if (accentBtn) accentBtn.style.backgroundColor = accent;

    // Update bottom nav active state
    const navItems = mobilePreview.querySelectorAll('.nav-item.active');
    navItems.forEach(item => {
        item.style.backgroundColor = primary;
    });
}

// Utility: Convert RGB to Hex (for future use)
function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(x => {
        const hex = x.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    }).join('');
}

// Utility: Get contrast ratio (WCAG)
function getContrastRatio(color1, color2) {
    const lum1 = getRelativeLuminance(color1);
    const lum2 = getRelativeLuminance(color2);
    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);
    return (lighter + 0.05) / (darker + 0.05);
}

function getRelativeLuminance(hexColor) {
    const rgb = parseInt(hexColor.slice(1), 16);
    const r = (rgb >> 16) & 255;
    const g = (rgb >> 8) & 255;
    const b = rgb & 255;
    
    const [rs, gs, bs] = [r, g, b].map(x => {
        x = x / 255;
        return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    });
    
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

// Initialize with default ocean palette
window.addEventListener('DOMContentLoaded', () => {
    const oceanBtn = document.querySelector('[data-palette="ocean"]');
    if (oceanBtn) {
        oceanBtn.click();
    }
});
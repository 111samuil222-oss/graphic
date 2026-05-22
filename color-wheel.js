/* ==========================================================================
   STAGE 1: COLOR WHEEL & TYPOGRAPHY SIMULATOR CODE
   ========================================================================== */

// 1. Switch Tabs between Colors and Typography
function switchStage1Tab(tabName) {
    // Get all tab buttons
    const tabs = document.querySelectorAll('#stage1 .tab-btn');
    tabs.forEach(tab => {
        if (tab.getAttribute('onclick').includes(tabName)) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });

    // Hide all tab contents
    const contents = document.querySelectorAll('#stage1 .tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });

    // Show selected tab content
    document.getElementById(`tab-${tabName}`).classList.add('active');
}

// 2. Color Psychology Presets Data
const colorPresets = {
    corporate: {
        bg: '#171d33',
        border: 'rgba(6, 182, 212, 0.4)',
        badgeBg: 'rgba(6, 182, 212, 0.2)',
        badgeColor: '#06b6d4',
        btnBg: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
        btnTextColor: '#ffffff',
        badgeText: 'ثقة وأمان 🏢',
        title: 'بناء الثقة والاستقرار',
        desc: 'تعتمد المستشفيات والمؤسسات المالية والتقنية (مثل PayPal و Facebook) على اللون الأزرق لأنه يعزز شعور الأمان والموثوقية والمهنية المطلقة.'
    },
    food: {
        bg: '#251515',
        border: 'rgba(239, 68, 68, 0.4)',
        badgeBg: 'rgba(239, 68, 68, 0.2)',
        badgeColor: '#ef4444',
        btnBg: 'linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)',
        btnTextColor: '#ffffff',
        badgeText: 'إثارة وشهية 🍔',
        title: 'فتح الشهية وتحفيز الحركة',
        desc: 'تستخدم مطاعم الوجبات السريعة (مثل McDonald\'s و KFC) مزيج الأحمر والأصفر لأنهما يحفزان الغدة النخامية، مما يزيد من معدل ضربات القلب ويولد شعوراً بالجوع والعجلة.'
    },
    luxury: {
        bg: '#131316',
        border: 'rgba(234, 179, 8, 0.3)',
        badgeBg: 'rgba(234, 179, 8, 0.1)',
        badgeColor: '#eab308',
        btnBg: '#eab308',
        btnTextColor: '#000000',
        badgeText: 'رقي وفخامة ✨',
        title: 'الرفاهية والتفرد الفاخر',
        desc: 'العلامات التجارية الفاخرة (مثل Rolex و Gucci) تختار الذهبي والأسود ليعكسان التفرد، الثراء، الأناقة الكلاسيكية، وتبرير السعر المرتفع للمستهلك.'
    }
};

// Apply selected Color Preset
function applyColorPreset(presetKey) {
    const preset = colorPresets[presetKey];
    if (!preset) return;

    // Toggle active state in buttons
    const buttons = document.querySelectorAll('#tab-colors .preset-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(presetKey)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update preview box styles & content
    const previewBox = document.getElementById('color-preview-box');
    const badge = document.getElementById('preview-tag');
    const heading = document.getElementById('preview-heading');
    const desc = document.getElementById('preview-desc');
    const actionBtn = document.getElementById('preview-action-btn');

    if (previewBox && badge && heading && desc && actionBtn) {
        previewBox.style.backgroundColor = preset.bg;
        previewBox.style.borderColor = preset.border;
        
        badge.style.backgroundColor = preset.badgeBg;
        badge.style.color = preset.badgeColor;
        badge.innerText = preset.badgeText;
        
        heading.innerText = preset.title;
        desc.innerText = preset.desc;
        
        actionBtn.style.background = preset.btnBg;
        actionBtn.style.color = preset.btnTextColor;
        
        // Add a micro-animation zoom effect
        previewBox.style.transform = 'scale(1.02)';
        setTimeout(() => {
            previewBox.style.transform = 'scale(1)';
        }, 150);
    }
}

// 3. Typography Realtime Simulator Controls
let currentFont = 'cairo';

function changePreviewFont(fontType) {
    currentFont = fontType;
    
    // Toggle active status in buttons
    const buttons = document.querySelectorAll('#tab-typography .font-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(fontType)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    updateTypography();
}

function updateTypography() {
    const leadingSlider = document.getElementById('leading-slider');
    const trackingSlider = document.getElementById('tracking-slider');
    
    const leadingVal = document.getElementById('leading-val');
    const trackingVal = document.getElementById('tracking-val');
    
    const previewBox = document.getElementById('typo-preview-box');
    const prevTitle = document.getElementById('typo-prev-title');
    const prevBody = document.getElementById('typo-prev-body');
    
    if (leadingSlider && trackingSlider && previewBox) {
        const leading = leadingSlider.value;
        const tracking = trackingSlider.value;
        
        // Update labels
        if (leadingVal) leadingVal.innerText = leading;
        if (trackingVal) trackingVal.innerText = `${tracking}px`;
        
        // Apply typography styles to preview body text
        if (prevBody) {
            prevBody.style.lineHeight = leading;
            prevBody.style.letterSpacing = `${tracking}px`;
        }
        
        // Apply Font Family
        if (currentFont === 'serif') {
            previewBox.style.fontFamily = 'Georgia, serif';
            if (prevTitle) prevTitle.style.fontFamily = 'Georgia, serif';
            if (prevBody) prevBody.style.fontFamily = 'Georgia, serif';
        } else {
            previewBox.style.fontFamily = 'var(--font-ar)';
            if (prevTitle) prevTitle.style.fontFamily = 'var(--font-ar)';
            if (prevBody) prevBody.style.fontFamily = 'var(--font-ar)';
        }
    }
}

// Set initial preset on load
document.addEventListener('DOMContentLoaded', () => {
    applyColorPreset('corporate');
    updateTypography();
});

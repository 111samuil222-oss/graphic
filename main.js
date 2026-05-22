/* ==========================================================================
   GENERAL SITE CONTROLS, SCROLL ANIMATIONS, & STAGE 3 & 4 JS
   ========================================================================== */

// 1. Stage 3: Switch Showcase Display
function switchShowcase(mode) {
    // Get all showcase buttons
    const buttons = document.querySelectorAll('.showcase-toggle .showcase-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(mode)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Hide all showcase contents
    const contents = document.querySelectorAll('.showcase-display .showcase-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });

    // Show active showcase content
    document.getElementById(`showcase-${mode}`).classList.add('active');
}

// 2. Stage 4: Pricing Calculator
function calculatePrice() {
    const projectSelect = document.getElementById('project-type');
    const hoursSlider = document.getElementById('hours-slider');
    const rateSlider = document.getElementById('rate-slider');
    const revisionsSelect = document.getElementById('revisions-count');

    const hoursValLabel = document.getElementById('hours-val');
    const rateValLabel = document.getElementById('rate-val');
    
    const totalPriceLabel = document.getElementById('total-price');
    const breakdownLabel = document.getElementById('price-breakdown');
    const tipTextLabel = document.getElementById('tip-text');

    if (!projectSelect || !hoursSlider || !rateSlider || !revisionsSelect || !totalPriceLabel) return;

    const baseProjectValue = parseInt(projectSelect.value);
    const hours = parseInt(hoursSlider.value);
    const rate = parseInt(rateSlider.value);
    const revisionMode = parseInt(revisionsSelect.value);

    // Update slider UI labels
    if (hoursValLabel) hoursValLabel.innerText = hours;
    if (rateValLabel) rateValLabel.innerText = `$${rate}`;

    // Base Calculations
    const workCost = hours * rate;
    let totalPrice = workCost + baseProjectValue;

    // Apply risk multiplier for unlimited adjustments
    let revisionsCost = 0;
    if (revisionMode === 10) {
        revisionsCost = Math.round(totalPrice * 0.3); // 30% risk buffer cost
        totalPrice += revisionsCost;
    }

    // Render price
    totalPriceLabel.innerText = `$${totalPrice}`;

    // Render breakdown text
    let breakdownText = `سعر العمل الأساسي ($${workCost}) + قيمة قيمة ونوع التصميم ($${baseProjectValue})`;
    if (revisionMode === 10) {
        breakdownText += ` + رسوم مخاطرة تعديلات مفتوحة ($${revisionsCost})`;
    }
    if (breakdownLabel) breakdownLabel.innerText = breakdownText;

    // Render dynamic client tip depending on project type
    let tipText = '';
    const projectTypeName = projectSelect.options[projectSelect.selectedIndex].text.split('(')[0].trim();
    
    if (baseProjectValue === 15) {
        tipText = `بالنسبة لـ ${projectTypeName}، احرص على تسليم ملفات JPG عالية الجودة ومقاسات مربعة (1:1) و(4:5) للإنستقرام. حدد تعديلين فقط وتجنب إرسال الملف المفتوح (PSD) إلا بمقابل إضافي.`;
    } else if (baseProjectValue === 50) {
        tipText = `مشاريع الـ ${projectTypeName} تحتاج دقة بالغة في الدمج والمنظور. أظهر للعميل مسودة أولية بالأبيض والأسود (Sketch/Layout) لأخذ الموافقة على التوزيع قبل إضاعة الوقت في دمج الألوان والظلال والضوء.`;
    } else if (baseProjectValue === 120) {
        tipText = `الـ ${projectTypeName} هو مشروع مصيري للعميل. لا تسعّره أبداً بـ "الرخيص". قدم نسختين إلى 3 نسخ تجريبية مختلفة تماماً (Concepts)، واشرح له معاني الرمزية واختيار الألوان في كتيب الدليل البصري (Style Guide).`;
    } else {
        tipText = `مشاريع الـ ${projectTypeName} تتطلب نظام ألوان CMYK بدقة 300DPI. اطلب دائماً من العميل معلومات المطبعة (مقاسات الـ Bleed المعتمدة لديهم) قبل بدء التصميم لضمان سلامة الطباعة وتوفير الوقت.`;
    }

    if (tipTextLabel) tipTextLabel.innerText = tipText;
}

// 3. General Site Scroll Reveal Animations
function initScrollReveal() {
    const animElements = document.querySelectorAll('.scroll-anim');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once animate-in is done
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // trigger when 15% of element is visible
        rootMargin: "0px 0px -50px 0px" // offset trigger slightly to feel natural
    });

    animElements.forEach(el => observer.observe(el));
}

// 4. Smooth Nav Header on Scroll
function initHeaderScroll() {
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 0';
            header.style.height = '65px';
            header.style.background = 'rgba(7, 9, 14, 0.9)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        } else {
            header.style.padding = '0';
            header.style.height = '80px';
            header.style.background = 'rgba(7, 9, 14, 0.7)';
            header.style.boxShadow = 'none';
        }
    });
}

// Run functions on load
document.addEventListener('DOMContentLoaded', () => {
    calculatePrice();
    initScrollReveal();
    initHeaderScroll();
});

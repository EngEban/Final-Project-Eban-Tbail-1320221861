/* ==========================================================
   Constants & DOM Elements
   هذا القسم يحدد العناصر الرئيسية في الصفحة ويجهز البداية للتفاعل معها.
========================================================== */

// عند اكتمال تحميل الصفحة، يبدأ تشغيل جميع الوظائف الرئيسية.
document.addEventListener('DOMContentLoaded', initApp);

/* ==========================================================
   Initialization

   هذه الدالة هي نقطة البداية التي تشغّل جميع الميزات عند readiness للصفحة.
========================================================== */

function initApp() {
    // تشغيل كل مجموعة من الميزات عند بدء الصفحة.
    initHeaderScroll();
    initScrollFeatures();
    initProductFeatures();
    initNewsletterForm();
    initContactFormValidation();
}

/* ==========================================================
   Header
   هذا القسم يغير مظهر الرأس عند التمرير في الصفحة.
========================================================== */

function initHeaderScroll() {
    // يبحث عن عنصر header الرئيسي في الصفحة.
    const header = document.querySelector('header');
    if (!header) return;

    // يخزن آخر قيمة تمرير لمعرفة اتجاه التمرير.
    let lastScroll = 0;

    // يسمع حدث التمرير ويُحدّث مظهر الرأس عند كل تحرك.
    window.addEventListener('scroll', handleScroll, { passive: true });

    function handleScroll() {
        const currentScroll = window.pageYOffset;

        // إذا تم التمرير أكثر من 50px، نضيف class خاصة للتأثير.
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // إذا كان المستخدم يمرر لأسفل وبعيداً عن الأعلى، نُخفي الرأس.
        if (currentScroll > lastScroll && currentScroll > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    }
}

/* ==========================================================
   Forms

   هذا القسم يتعامل مع النماذج ويعطي ردود فعل عند الإرسال أو عند وجود خطأ.
========================================================== */

function initNewsletterForm() {
    // يبحث عن نموذج الاشتراك في الصفحة إن وجد.
    const form = document.querySelector('.newsletter-form');
    if (!form) return;

    // عند إرسال النموذج، يمنع الإرسال الافتراضي ويظهر رسالة نجاح.
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const emailInput = form.querySelector('input[type="email"]');
        if (!emailInput || !emailInput.value) return;

        showSuccessMessage(form.parentNode, 'Thank you for subscribing to the LUXORA Circle!');
        form.reset();
    });
}

function initContactFormValidation() {
    // يبحث عن نموذج التواصل الرئيسي.
    const form = document.querySelector('.contact-form');
    if (!form) return;

    // نمط بسيط للتحقق من صيغة البريد الإلكتروني.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // عند الإرسال، نتحقق من صحة الحقول قبل قبول النموذج.
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const groups = form.querySelectorAll('.form-group');
        for (let i = 0; i < groups.length; i++) {
            groups[i].classList.remove('error');
        }

        let isValid = true;

        const name = document.getElementById('name');
        if (name && name.value.trim() === '') {
            name.closest('.form-group').classList.add('error');
            isValid = false;
        }

        const email = document.getElementById('email');
        if (email && (email.value.trim() === '' || !emailPattern.test(email.value))) {
            email.closest('.form-group').classList.add('error');
            isValid = false;
        }

        const message = document.getElementById('message');
        if (message && message.value.trim() === '') {
            message.closest('.form-group').classList.add('error');
            isValid = false;
        }

        if (isValid) {
            showSuccessMessage(form, 'Thank you for your message! We will get back to you within 24 hours.');
            form.reset();
        }
    });

    // نضيف مستمعين لحالات الخروج والكتابة لكل حقل لإظهار الأخطاء فوراً.
    const fields = form.querySelectorAll('input, textarea');
    for (let i = 0; i < fields.length; i++) {
        const field = fields[i];

        field.addEventListener('blur', function() {
            const group = this.closest('.form-group');
            if (!group) return;

            if (this.hasAttribute('required') && this.value.trim() === '') {
                group.classList.add('error');
            } else if (this.type === 'email' && this.value.trim() !== '' && !emailPattern.test(this.value)) {
                group.classList.add('error');
            } else {
                group.classList.remove('error');
            }
        });

        field.addEventListener('input', function() {
            const group = this.closest('.form-group');
            if (group) {
                group.classList.remove('error');
            }
        });
    }
}

/* ==========================================================
   Product Features
   
   هذا القسم يتعامل مع زر المفضلة وعداد السلة.
========================================================== */

function initProductFeatures() {
    // يبحث عن جميع أزرار الإضافة إلى المفضلة.
    const wishlistButtons = document.querySelectorAll('.card-wishlist');
    for (let i = 0; i < wishlistButtons.length; i++) {
        wishlistButtons[i].addEventListener('click', function() {
            this.classList.toggle('active');
        });
    }

    // يبحث عن الأزرار الخاصة بإضافة المنتج إلى السلة.
    const addToCartButtons = document.querySelectorAll('.card-footer .btn-primary');
    const cartCounter = document.querySelector('.cart-count');
    let cartCount = 0;

    for (let i = 0; i < addToCartButtons.length; i++) {
        addToCartButtons[i].addEventListener('click', function() {
            // عند كل نقر، يزيد العداد بمقدار واحد ويُحدّث النص الظاهر.
            cartCount += 1;
            if (cartCounter) {
                cartCounter.textContent = cartCount;
            }
        });
    }
}


/* ==========================================================
   Utility Functions
   هذه الدوال المساعدة تُستخدم من قبل وظائف النماذج والتفاعل.
========================================================== */

function showSuccessMessage(container, text) {
    // ينشئ رسالة مؤقتة داخل الحاوية المعطاة ويزيلها بعد 5 ثوان.
    const message = document.createElement('div');
    message.className = 'form-success-message';
    message.textContent = text;
    container.appendChild(message);

    setTimeout(function() {
        message.remove();
    }, 5000);
}

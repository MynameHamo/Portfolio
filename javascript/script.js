
        // تنشيط القائمة المتحركة على الأجهزة الصغيرة
    const menuToggle = document.querySelector('.menu-toggle');
    const closeMenu = document.querySelector('.close-menu');
    const navLinks = document.querySelector('.nav-links');

        menuToggle.addEventListener('click', () => {
        navLinks.classList.add('show');
    document.body.style.overflow = 'hidden';
        });

        closeMenu.addEventListener('click', () => {
        navLinks.classList.remove('show');
    document.body.style.overflow = 'auto';
        });

        // إغلاق القائمة عند النقر على رابط
        document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
            document.body.style.overflow = 'auto';
        });
        });

    // إضافة تأثير التمرير لشريط التنقل
    const navbar = document.getElementById('navbar');
    // Navbar scroll effect using Intersection Observer
    const navSentinel = document.createElement('div');
    navSentinel.style.height = '100px';
    document.body.insertBefore(navSentinel, document.body.firstChild);

        const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        }, {threshold: 0 });

    navObserver.observe(navSentinel);

        // إضافة تأثير التمرير السلس لروابط التنقل
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });

            // تحديث الروابط النشطة
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        });
        });

    // تفعيل شريط المهارات عند التمرير
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    function animateSkillBars() {
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        });
        }

        // مراقبة العناصر عند التمرير
        const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                observer.unobserve(entry.target);
            }
        });
        }, {threshold: 0.3 });

    observer.observe(document.querySelector('.skills-bars'));

    // معالجة نموذج الاتصال وإرساله إلى واتساب
    const contactForm = document.getElementById('contactForm');

        contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

    // جمع بيانات النموذج
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // التحقق من الحقول المطلوبة
    if (!name || !email || !message) {
        alert("يرجى ملء الحقول المطلوبة (الاسم، البريد الإلكتروني، الرسالة)");
    return;
            }

    // تنسيق الرسالة للواتساب
    const whatsappMessage = `👋 رسالة جديدة من موقع البورتفوليو
    ──────────────
    👤 *الاسم:* ${name}
    📧 *البريد الإلكتروني:* ${email}
    📌 *الموضوع:* ${subject || "بدون موضوع"}
    ──────────────
    💬 *الرسالة:*
    ${message}
    ──────────────
    📅 *التاريخ:* ${new Date().toLocaleDateString('ar-EG')}
    ⏰ *الوقت:* ${new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}`;

    // ترميز الرسالة للرابط
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // إنشاء رابط واتساب (باستخدام رقمك)
    const whatsappURL = `https://wa.me/201066932633?text=${encodedMessage}`;

    // فتح الواتساب في نافذة جديدة
    window.open(whatsappURL, '_blank');

    // عرض رسالة تأكيد جميلة
    const successModal = document.getElementById('successModal');
    const successMessage = document.getElementById('successMessage');
    successMessage.innerHTML = `
    <div class="success-message-wrapper">
        <div class="success-icon-large">🎉</div>
        <div class="success-title">تم الإرسال بنجاح!</div>
        <div class="success-text">شكرًا <span class="name-highlight">${name}</span> على رسالتك!</div>
        <div class="success-note">سيتم فتح تطبيق واتساب لإرسال الرسالة. 📱</div>
    </div>
    `;
    successModal.classList.add('show');

    // إعادة تعيين النموذج
    contactForm.reset();
        });

    // إضافة تأثيرات الظهور التدريجي بـ Intersection Observer
    const fadeElements = document.querySelectorAll('section, .project-card, .skill-item, .contact-info, .contact-form');

        // تهيئة العناصر
        fadeElements.forEach(element => {
        element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });

        // استخدام Intersection Observer للتأثيرات عند الظهور
        const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
        }, {threshold: 0.1 });

        fadeElements.forEach(element => {
        fadeObserver.observe(element);
        });

    // خاصية تبديل الدارك مود
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // تحقق من التفضيل المحفوظ
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
        }

        // تبديل الوضع عند النقر
        themeToggle.addEventListener('click', () => {
            const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
        });

    // تحديث أيقونة الوضع
    function updateThemeIcon(theme) {
            const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
            } else {
        icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
            }
        }

    // تهيئة الأيقونة عند التحميل
    updateThemeIcon(body.getAttribute('data-theme') || 'dark');

        // معالجة إغلاق الmodal
        document.addEventListener('DOMContentLoaded', () => {
            const successModal = document.getElementById('successModal');
    const closeModal = document.getElementById('closeModal');

            closeModal.addEventListener('click', () => {
        successModal.classList.remove('show');
            });

            // إغلاق الmodal عند النقر خارج المحتوى
            successModal.addEventListener('click', (e) => {
                if (e.target === successModal) {
        successModal.classList.remove('show');
                }
            });
        });

// دیکشنری ترجمه فارسی و انگلیسی
const translations = {
    // نویگیشن
    nav_home: { fa: "خانه", en: "Home" },
    nav_about: { fa: "درباره من", en: "About Me" },
    nav_portfolio: { fa: "نمونه کارها", en: "Portfolio" },
    nav_contact: { fa: "تماس با من", en: "Contact" },
    
    // صفحه اصلی (index)
    hero_title: { fa: "کیارش خوشی", en: "Kiarash Khoshi" },
    hero_subtitle: { fa: "توسعه‌دهنده وب", en: "Web Developer" },
    hero_text2: { fa: ".NET Developer", en: ".NET Developer" },
    hero_text3: { fa: "UI/UX Designer", en: "UI/UX Designer" },
    hero_text4: { fa: "Freelancer", en: "Freelancer" },
    hero_desc: { fa: "با ۱۰ سال تجربه در توسعه وب، آماده همکاری برای پروژه‌های شما هستم.", en: "With 10 years of experience in web development, ready to collaborate on your projects." },
    btn_portfolio: { fa: "مشاهده نمونه کارها", en: "View Portfolio" },
    btn_contact: { fa: "ارتباط با من", en: "Contact Me" },
    
    // آمار
    stats_experience: { fa: "سال تجربه", en: "Years Experience" },
    stats_projects: { fa: "پروژه موفق", en: "Successful Projects" },
    stats_clients: { fa: "مشتری راضی", en: "Happy Clients" },
    stats_support: { fa: "ساعت پشتیبانی", en: "Support Hours" },
    
    // بخش مهارت‌ها
    skills_title: { fa: "چی کارا بلدم؟", en: "What I Can Do?" },
    
    // صفحه درباره من
    about_title: { fa: "درباره من", en: "About Me" },
    about_desc1: { fa: "سلام! من کیارش خوشی هستم، توسعه‌دهنده وب با 10 سال تجربه.", en: "Hi! I'm Kiarash Khoshi, a web developer with 10 years of experience." },
    about_desc2: { fa: "علاقه زیادی به ساخت وب‌سایت‌های سریع، زیبا و کاربرپسند دارم. همیشه دنبال چالش‌های جدید و یادگیری تکنولوژی‌های روز هستم.", en: "I love building fast, beautiful and user-friendly websites. Always looking for new challenges and learning new technologies." },
    skills_title_about: { fa: "مهارت‌های تخصصی:", en: "Professional Skills:" },
    experience_title: { fa: "تجربه کاری:", en: "Work Experience:" },
    exp1: { fa: "توسعه‌دهنده ارشد فرانت‌اند - شرکت فناوری نوین (۱۴۰۲ تا کنون)", en: "Senior Frontend Developer - Novin Tech (2023 - Present)" },
    exp2: { fa: "طراح رابط کاربری - استودیو خلاق آریا (۱۴۰۰ تا ۱۴۰۲)", en: "UI Designer - Aria Creative Studio (2021 - 2023)" },
    exp3: { fa: "فریلنسر حرفه‌ای وب (۱۳۹۵ تا ۱۴۰۰)", en: "Professional Web Freelancer (2016 - 2021)" },
    education_title: { fa: "تحصیلات:", en: "Education:" },
    edu1: { fa: "کارشناسی ارشد مهندسی کامپیوتر - دانشگاه صنعتی شریف(بزودی)", en: "M.Sc. Computer Engineering - Sharif University(Soon)" },
    edu2: { fa: "کارشناسی مهندسی نرم‌افزار - دانشگاه بیرجند", en: "B.Sc. Software Engineering - University of Birjand" },
    
    // صفحه نمونه کارها
    portfolio_title: { fa: "نمونه کارهای من", en: "My Portfolio" },
    project1_title: { fa: "فروشگاه آنلاین مد و لباس", en: "Online Fashion Store" },
    project1_desc: { fa: "پلتفرم کامل فروشگاهی با سیستم پرداخت، مدیریت محصولات و سبد خرید پیشرفته.", en: "Complete e-commerce platform with payment system, product management and advanced cart." },
    project2_title: { fa: "سیستم مدیریت محتوای پیشرفته", en: "Advanced CMS" },
    project2_desc: { fa: "CMS سفارشی با قابلیت مدیریت کاربران، مقالات و سئوی پیشرفته.", en: "Custom CMS with user management, articles and advanced SEO." },
    project3_title: { fa: "داشبورد مدیریت پروژه", en: "Project Management Dashboard" },
    project3_desc: { fa: "پنل مدیریت تیم و پروژه با نمودارهای تعاملی و گزارش‌گیری لحظه‌ای.", en: "Team and project management panel with interactive charts and real-time reporting." },
    project4_title: { fa: "اپلیکیشن مدیریت مالی", en: "Financial Management App" },
    project4_desc: { fa: "نرم‌افزار تحت وب برای مدیریت بودجه، هزینه‌ها و درآمدهای شخصی.", en: "Web app for managing budget, expenses and personal income." },
    project5_title: { fa: "سایت رزرواسیون هتل", en: "Hotel Booking System" },
    project5_desc: { fa: "سایت رزرو آنلاین هتل با سیستم جستجوی پیشرفته و رزرو لحظه‌ای.", en: "Online hotel booking site with advanced search and instant reservation." },
    project6_title: { fa: "پلتفرم آموزش آنلاین", en: "Online Learning Platform" },
    project6_desc: { fa: "سیستم مدیریت آموزش (LMS) با قابلیت بارگذاری ویدئو و آزمون آنلاین.", en: "LMS with video upload and online exam capabilities." },
    
    // صفحه تماس
    contact_title: { fa: "ارتباط با من", en: "Contact Me" },
    contact_email: { fa: "ایمیل", en: "Email" },
    contact_phone: { fa: "تلفن", en: "Phone" },
    contact_location: { fa: "موقعیت", en: "Location" },
    contact_social: { fa: "شبکه‌های اجتماعی", en: "Social Media" },
    form_name: { fa: "نام و نام خانوادگی", en: "Full Name" },
    form_email: { fa: "آدرس ایمیل", en: "Email Address" },
    form_subject: { fa: "موضوع پیام", en: "Subject" },
    form_message: { fa: "پیام شما", en: "Your Message" },
    form_submit: { fa: "ارسال پیام", en: "Send Message" },
    form_success: { fa: "پیام شما با موفقیت ارسال شد! به زودی با شما تماس می‌گیرم.", en: "Your message has been sent successfully! I'll get back to you soon." },
    
    // فوتر
    footer_quick_links: { fa: "لینک‌های سریع", en: "Quick Links" },
    footer_social: { fa: "شبکه‌های اجتماعی", en: "Social Media" },
    footer_copyright: { fa: "تمام حقوق محفوظ است", en: "All Rights Reserved" },
    
    // مهارت‌ها
    skill_html: { fa: "HTML5 & CSS3", en: "HTML5 & CSS3" },
    skill_js: { fa: "JavaScript", en: "JavaScript" },
    skill_react: { fa: "React.js", en: "React.js" },
    skill_dotnet: { fa: ".NET / C#", en: ".NET / C#" },
    skill_uiux: { fa: "UI/UX Design", en: "UI/UX Design" },
    skill_db: { fa: "Database", en: "Database" }
};

// زبان فعلی (پیش‌فرض فارسی)
let currentLang = localStorage.getItem('language') || 'fa';

// تابع برای ترجمه یک المنت
function translateElement(element, key) {
    if (translations[key] && translations[key][currentLang]) {
        if (element.tagName === 'INPUT' && element.placeholder !== undefined) {
            element.placeholder = translations[key][currentLang];
        } else if (element.tagName === 'BUTTON') {
            element.innerHTML = translations[key][currentLang];
        } else {
            element.innerHTML = translations[key][currentLang];
        }
    }
}

// تابع اصلی برای ترجمه کل صفحه
function translatePage() {
    // ترجمه المنت‌های با data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[key] && translations[key][currentLang]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.placeholder !== undefined) {
                    element.placeholder = translations[key][currentLang];
                } else {
                    element.value = translations[key][currentLang];
                }
            } else {
                element.innerHTML = translations[key][currentLang];
            }
        }
    });
    
    // تغییر direction بر اساس زبان
    if (currentLang === 'fa') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'fa');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'en');
    }
    
    // ذخیره در localStorage
    localStorage.setItem('language', currentLang);
    
    // آپدیت دکمه زبان
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.innerHTML = currentLang === 'fa' ? '🇬🇧 EN' : '🇮🇷 FA';
    }
}

// تعویض زبان
function toggleLanguage() {
    currentLang = currentLang === 'fa' ? 'en' : 'fa';
    translatePage();
    
    // ری‌انیمیشن کردن اعداد آمار (اگه صفحه اصلی باشه)
    if (typeof animateNumbers === 'function') {
        window.animateNumbersFlag = false;
        animateNumbers();
    }
}

// ذخیره تابع در window برای دسترسی از HTML
window.toggleLanguage = toggleLanguage;

// اجرای ترجمه بعد از لود صفحه
document.addEventListener('DOMContentLoaded', () => {
    translatePage();
});
// Mobile menu functionality
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');

    // Toggle icon between bars and times
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu on link click
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Navbar background on scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active link state on scroll
const sections = document.querySelectorAll('section, header');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinksItems.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href') === `#${current}`) {
            li.classList.add('active');
        }
    });
});

// Scroll Reveal Animations
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealCallback = function (entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Initial trigger for elements already in viewport
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);
});

// Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = themeBtn.querySelector('i');

// Check for saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

themeBtn.addEventListener('click', () => {
    let currentTheme = document.documentElement.getAttribute('data-theme');
    let targetTheme = "light";

    if (currentTheme === "dark") {
        targetTheme = "light";
    } else {
        targetTheme = "dark";
    }

    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
    updateThemeIcon(targetTheme);
});

function updateThemeIcon(theme) {
    if (theme === "dark") {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// Language Toggle & Dictionary
const translations = {
    th: {
        "nav-home": "หน้าหลัก", "nav-about": "เกี่ยวกับฉัน", "nav-edu": "การศึกษา", "nav-skills": "ทักษะ", "nav-work": "ผลงาน", "nav-contact": "ติดต่อ",
        "hero-greet": "สวัสดีครับ, ผมชื่อ", "hero-name": "ณัฐพล บุราณ", "hero-desc": "มีความสามารถรอบด้าน เรียนรู้เร็ว มีความกระตือรือร้นที่จะนำทักษะมาใช้ในบทบาททางเทคโนโลยีต่างๆ เพื่อขับเคลื่อนนวัตกรรมในสภาพแวดล้อมการทำงานทุกรูปแบบ",
        "btn-resume": "ดูเรซูเม่", "btn-contact": "ติดต่อฉัน",
        "about-title": "โปรไฟล์ & ประสบการณ์", "about-sub": "ข้อมูลส่วนตัว ประสบการณ์การทำงาน และเป้าหมายของฉัน",
        "about-me-title": "เกี่ยวกับฉัน", "about-me-desc": "ผมชื่อ นายณัฐพล บุราณ อายุ 22 ปี นักศึกษาชั้นปีที่ 3 สาขาเทคโนโลยีสารสนเทศและการสื่อสาร มหาวิทยาลัยศรีปทุม เป็นคนที่มีความสามารถรอบด้าน เรียนรู้เร็ว และมีความเชี่ยวชาญด้านการเขียนโปรแกรม มีความกระตือรือร้นที่จะนำทักษะของตนไปใช้ในบทบาททางเทคโนโลยีต่างๆ และมุ่งมั่นที่จะขับเคลื่อนนวัตกรรมในสภาพแวดล้อมการทำงานทุกรูปแบบ",
        "future-title": "เป้าหมายอนาคต", "future-desc": "ผมอยากนำทักษะที่เรียนรู้และประสบการณ์นำมาใช้ทำอาชีพ เพื่อต่อยอดความมุ่งมั่นและหลงใหลในการประยุกต์ใช้ พร้อมเรียนรู้เทคโนโลยีใหม่ๆ เพื่อความสร้างสรรค์ให้มีประสิทธิภาพในการตอบโจทย์ของเป้าหมายให้สำเร็จ",
        "exp-title": "ประสบการณ์การทำงาน", "exp-1-title": "<br>Staff ขายของ แบรนด์ Adidas", "exp-1-li1": "การขายให้ลูกค้า", "exp-1-li2": "จัดสต็อกสินค้า",
        "exp-2-title": "Staff นักศึกษาเอเชียนเกมส์", "exp-2-li1": "ดูแลอำนวยความสะดวกนักกีฬาเอเชียนเกมส์",
        "exp-3-title": "พนักงาน Texas Chicken", "exp-3-li1": "ทำอาหารให้ลูกค้าปรับประทาน", "interest-title": "ตำแหน่งงานที่สนใจ",
        "edu-title": "การศึกษา", "edu-sub": "ประวัติการศึกษาและการเรียนรู้",
        "edu-1-name": "มหาวิทยาลัยศรีปทุม (SPU)", "edu-1-desc": "คณะเทคโนโลยีสารสนเทศและการสื่อสาร (2566 – ปัจจุบัน)",
        "edu-2-name": "วิทยาลัยเทคโนโลยีสยามบริหารธุรกิจ (SBAC)", "edu-2-desc": "คณะเทคโนโลยีสารสนเทศ (2563 – 2565)",
        "skills-title": "ทักษะความสามารถ", "skills-sub": "เครื่องมือ โปรแกรม และภาษาที่ถนัด",
        "skills-comp": "<i class=\"fas fa-laptop-code\"></i> ทักษะด้านคอมพิวเตอร์", "skills-soft": "<i class=\"fas fa-code\"></i> ทักษะด้านบุคคล", "skills-lang": "<i class=\"fas fa-language\"></i> ภาษา",
        "work-title": "ผลงานต่างๆ", "work-sub": "โปรเจกต์ที่ผ่านมาและความภูมิใจ",
        "work-1": "ระบบถอดข้อความและสรุปเนื้อหา", "work-1-desc": "ระบบอัตโนมัติที่ออกแบบจากโปรแกรม N8N เพื่อถอดข้อความจากเสียงและสรุปเนื้อหา",
        "work-2": "แอป Contract Management", "work-2-desc": "แอปพลิเคชันสำหรับผู้รับเหมาก่อสร้าง สร้างบน AppSheet เพื่อบันทึกสัญญาและค่าแรง",
        "work-3": "เว็บไซต์ PAPAYA POG & POG SHOP", "work-3-desc": "พัฒนาเว็บไซต์ร้านขายเสื้อผ้าออนไลน์ โดยใช้ HTML, CSS และ JavaScript",
        "work-4": "Basic Cybersecurity", "work-4-desc": "ได้รับประกาศนียบัตรการอบรม Basic Cybersecurity จากแพลตฟอร์ม MOOC โดย NCSA Thailand",
        "contact-title": "ติดต่อ", "contact-sub": "พร้อมร่วมงานและพูดคุยเรื่องโปรเจกต์ใหม่ๆ",
        "contact-phone": "โทรศัพท์", "contact-email": "อีเมล", "contact-loc": "ที่อยู่", "contact-addr": "49 ซ.พหลโยธิน 51<br>แขวงอนุสาวรีย์ เขตบางเขน<br>กรุงเทพมหานคร 10220",
        "ss-comm": "การสื่อสาร", "ss-team": "การทำงานเป็นทีม", "ss-prob": "การแก้ไขปัญหา", "ss-adapt": "การปรับตัว"
    },
    en: {
        "nav-home": "Home", "nav-about": "About", "nav-edu": "Education", "nav-skills": "Skills", "nav-work": "Portfolio", "nav-contact": "Contact",
        "hero-greet": "Hello, my name is", "hero-name": "Natthaphon Buran", "hero-desc": "Versatile and fast learner. Enthusiastic about applying technical skills across different roles to drive innovation in any work environment.",
        "btn-resume": "View Resume", "btn-contact": "Contact Me",
        "about-title": "Profile & Experience", "about-sub": "Personal Info, Work Experience, and Goals",
        "about-me-title": "About Me", "about-me-desc": "I am Natthaphon Buran, a 22-year-old 3rd-year ICT student at Sripatum University. I am versatile, a fast learner, and skilled in programming. I am eager to apply my diverse skillsets to technology roles to aggressively foster innovation in any workplace.",
        "future-title": "Future Goals", "future-desc": "I aim to apply my academic knowledge and experience to my career, furthering my passion for practical applications. I'm always open to continuously learning new technologies to creatively and efficiently achieve my career objectives.",
        "exp-title": "Work Experience", "exp-1-title": "<br>Sales Staff at Adidas", "exp-1-li1": "Customer Service & Sales", "exp-1-li2": "Inventory & Stock Management",
        "exp-2-title": "Asian Games Student Staff", "exp-2-li1": "Provided facility support and guidance for Asian Games athletes",
        "exp-3-title": "Texas Chicken Staff", "exp-3-li1": "Food preparation and cooking operations", "interest-title": "Positions of Interest",
        "edu-title": "Education", "edu-sub": "Academic Background",
        "edu-1-name": "Sripatum University (SPU)", "edu-1-desc": "Faculty of Info. & Comm. Technology (ICT) (2023 - Present)",
        "edu-2-name": "Siam Business Administration College (SBAC)", "edu-2-desc": "Faculty of Information Technology (2020 - 2022)",
        "skills-title": "Skills & Expertise", "skills-sub": "Tools, Software, and Languages",
        "skills-comp": "<i class=\"fas fa-laptop-code\"></i> Computer Skills", "skills-soft": "<i class=\"fas fa-code\"></i> Soft Skills", "skills-lang": "<i class=\"fas fa-language\"></i> Languages",
        "work-title": "Portfolio", "work-sub": "Past Projects & Achievements",
        "work-1": "Transcription & Summary System", "work-1-desc": "Automated system built with N8N to transcribe audio and summarize content.",
        "work-2": "Contract Management App", "work-2-desc": "AppSheet-based application for construction contractors to log contracts and labor costs.",
        "work-3": "PAPAYA POG & POG SHOP", "work-3-desc": "Developed an online clothing store website using HTML, CSS, and JavaScript.",
        "work-4": "Basic Cybersecurity", "work-4-desc": "Earned a Basic Cybersecurity Certificate from the MOOC platform by NCSA Thailand.",
        "contact-title": "Contact", "contact-sub": "Ready to collaborate and discuss new projects.",
        "contact-phone": "Phone", "contact-email": "Email", "contact-loc": "Location", "contact-addr": "49 Phahonyothin 51 Alley<br>Anusawari, Bang Khen<br>Bangkok, 10220",
        "ss-comm": "COMMUNICATION", "ss-team": "TEAMWORK", "ss-prob": "PROBLEM SOLVING", "ss-adapt": "ADAPTABILITY"
    }
};

let currentLang = localStorage.getItem('lang') || 'th';
const langBtn = document.getElementById('lang-toggle');
const langText = langBtn ? langBtn.querySelector('.lang-text') : null;
let typedInstance = null;

function initTyped(lang) {
    const typedRole = document.getElementById('typed-role');
    if (!typedRole) return;
    if (typedInstance) typedInstance.destroy();

    typedInstance = new Typed('#typed-role', {
        strings: ['APPRENTICE', 'SOFTWARE DEVELOPER', 'TECH ENTHUSIAST', 'DATA ANALYST'],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 2000,
        loop: true,
        cursorChar: '|'
    });
}

function updateLanguage(lang) {
    if (langText) langText.textContent = lang === 'th' ? 'EN' : 'TH';
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('lang', lang);
    currentLang = lang;

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    initTyped(lang);
}

// Initial Call
updateLanguage(currentLang);

if (langBtn) {
    langBtn.addEventListener('click', () => {
        updateLanguage(currentLang === 'th' ? 'en' : 'th');
    });
}

// 3D Tilt Effect for premium glass cards
const cards3d = document.querySelectorAll('.card-3d');
cards3d.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate tilt
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const tiltX = ((y - centerY) / centerY) * -10; // Max tilt 10deg
        const tiltY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        card.style.transition = 'none'; // remove transition for smooth instant tracking

        // Dynamic glare effect (optional visual enhancement via border-color or box-shadow calculation if needed)
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
    });
});


// Translations
const translations = {
    en: {
        hero: {
            kanji: "開発者",
            role: "Full Stack Developer.",
            tagline: "Crafting digital tranquility through code."
        },
        about: {
            title: "The Developer",
            desc1: "I work with the entire JS ecosystem: Node.js, React, Next.js, NestJS. I have mastered the Node.js ecosystem and I always love learning and taking on challenges.",
            desc2: "My approach balances technical depth with aesthetic simplicity.",
            skillsTitle: "The Arsenal"
        },
        work: {
            title: "Selected Works",
            p1: { type: "E-Commerce", title: "Zen Market", desc: "A headless Shopify experience built for speed." },
            p2: { type: "SaaS Platform", title: "Flow State", desc: "Productivity tool for deep work sessions." },
            p3: { type: "AI Integration", title: "Mindful Bot", desc: "LLM interface with natural language processing." },
            link: "View Case ->"
        },
        contact: {
            title: "Connection",
            text: "Let's build something enduring together.",
            form: {
                name: "Name",
                email: "Email",
                message: "Description",
                submit: "Send Message",
                success: "Message sent successfully!"
            }
        }
    },
    es: {
        hero: {
            kanji: "開発者",
            role: "Desarrollador Full Stack.",
            tagline: "Creando tranquilidad digital a través del código."
        },
        about: {
            title: "El Desarrollador",
            desc1: "Trabajo con todo el ecosistema JS: Node.js, React, Next.js, NestJS. Domino el ecosistema Node.js en su totalidad y siempre me gusta aprender y asumir retos.",
            desc2: "Mi enfoque equilibra la profundidad técnica con la simplicidad estética.",
            skillsTitle: "El Arsenal"
        },
        work: {
            title: "Trabajos Seleccionados",
            p1: { type: "Comercio Electrónico", title: "Zen Market", desc: "Una experiencia Shopify headless construida para velocidad." },
            p2: { type: "Plataforma SaaS", title: "Flow State", desc: "Herramienta de productividad para sesiones de trabajo profundo." },
            p3: { type: "Integración IA", title: "Mindful Bot", desc: "Interfaz LLM con procesamiento de lenguaje natural." },
            link: "Ver Caso ->"
        },
        contact: {
            title: "Conexión",
            text: "Construyamos algo duradero juntos.",
            form: {
                name: "Nombre",
                email: "Correo",
                message: "Descripción",
                submit: "Enviar Mensaje",
                success: "¡Mensaje enviado con éxito!"
            }
        }
    }
};

let currentLang = 'en';

function updateLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = t;
        keys.forEach(k => {
            value = value[k];
        });
        if (value) element.textContent = value;
    });

    const btn = document.getElementById('lang-toggle');
    btn.textContent = lang === 'en' ? 'ES' : 'EN';
}



document.getElementById('lang-toggle').addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'es' : 'en';
    updateLanguage(newLang);
});

// Theme Logic
const themeBtn = document.getElementById('theme-toggle');
const html = document.documentElement;

// Check preference on load
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
    themeBtn.textContent = '☾';
} else {
    html.classList.remove('dark');
    themeBtn.textContent = '☀';
}

themeBtn.addEventListener('click', () => {
    html.classList.toggle('dark');
    if (html.classList.contains('dark')) {
        localStorage.theme = 'dark';
        themeBtn.textContent = '☾';
    } else {
        localStorage.theme = 'light';
        themeBtn.textContent = '☀';
    }
});

// Custom Cursor Logic
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Animate the outline with a slight delay
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Entrance
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

// Note: Tailwind classes handle layout, GSAP handles opacity/movement
tl.to(".hero-content", { duration: 0.1, opacity: 1 })
    .from(".kanji", { duration: 1.5, opacity: 0, x: -50, filter: "blur(10px)" })
    .from(".name", { duration: 1, y: 50, opacity: 0 }, "-=1")
    .from(".role", { duration: 0.8, y: 30, opacity: 0 }, "-=0.6")
    .from(".tagline", { duration: 0.8, y: 30, opacity: 0 }, "-=0.6")
    .from(".nav-links li", { duration: 0.5, x: -20, opacity: 0, stagger: 0.1 }, "-=0.5");

// Scroll Animations
// We exclude #hero since it has its own timeline
gsap.utils.toArray('section:not(#hero)').forEach(section => {
    // Select elements to animate: Section headers, text blocks, projects, etc.
    // We use a more specific selector to avoid animating the grid container itself, only children
    const elements = section.querySelectorAll('h3, .text-block, .skills-block, .project-card, .socials, .container > span');

    if (elements.length > 0) {
        gsap.from(elements, {
            scrollTrigger: {
                trigger: section,
                start: "top 75%", // Triggers when top of section hits 75% viewport height
                toggleActions: "play none none reverse" // Replays on scroll up/down
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "all" // Ensure elements remain visible after animation, preventing them from getting stuck at opacity: 0
        });
    }
});

// Update Nav Active State on Scroll
gsap.utils.toArray('section').forEach((section, i) => {
    ScrollTrigger.create({
        trigger: section,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: () => updateNav(i),
        onEnterBack: () => updateNav(i)
    });
});

function updateNav(index) {
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(l => l.classList.remove('active'));
    // Tailwind active state: text-seal-red
    links.forEach(l => {
        l.classList.remove('text-seal-red');
        l.classList.add('text-stone-gray');
    });

    if (links[index]) {
        links[index].classList.remove('text-stone-gray');
        links[index].classList.add('text-seal-red');
    }
}

console.log('Zen Portfolio Loaded with Tailwind + GSAP');

// Contact Form Handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simulate form submission
        const btn = contactForm.querySelector('button');
        const originalText = btn.querySelector('span').textContent;
        const t = translations[currentLang];

        // Show loading state
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(() => {
            alert(t.contact.form.success);
            contactForm.reset();
            btn.disabled = false;
            btn.style.opacity = '1';
        }, 1000);
    });
}

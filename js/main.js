import { data } from './data.js';
import { initParticles, updateParticlesTheme } from './particles.js';

// Helper to create elements
const createElement = (tag, className, content = '') => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.innerHTML = content;
    return el;
};

// Components
const renderNavbar = () => {
    const nav = document.getElementById('navbar');
    nav.innerHTML = `
        <div class="container nav-content">
            <div class="logo">Pradip<span style="color:var(--text-main)">.</span></div>
            <div class="nav-toggle" id="navToggle">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <div class="nav-links" id="navLinks">
                <a href="#about" class="nav-link">About</a>
                <a href="#skills" class="nav-link">Skills</a>
                <a href="#projects" class="nav-link">Projects</a>
                <a href="#experience" class="nav-link">Experience</a>
                <a href="#education" class="nav-link">Education</a>
                <a href="#contact" class="nav-link">Contact</a>
                <button id="themeToggle" class="nav-link" style="background:none; border:none; cursor:pointer; font-size:1.2rem; padding:0 10px;">
                    ☀️
                </button>
            </div>
        </div>
    `;

    // Mobile Menu Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const themeToggle = document.getElementById('themeToggle');

    // Theme Logic
    const setTheme = (theme) => {
        document.documentElement.className = theme;
        localStorage.setItem('theme', theme);
        themeToggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
        updateParticlesTheme(theme);
    };

    // Init Theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
};

const typeWriter = (element, textArray, wait = 3000) => {
    let txt = '';
    let isDeleting = false;
    let loopNum = 0;
    let typeSpeed = 100;

    const tick = () => {
        const i = loopNum % textArray.length;
        const fullTxt = textArray[i];

        if (isDeleting) {
            txt = fullTxt.substring(0, txt.length - 1);
            typeSpeed = 50; // Faster when deleting
        } else {
            txt = fullTxt.substring(0, txt.length + 1);
            typeSpeed = 100;
        }

        element.innerHTML = `<span class="txt">${txt}</span>`;

        if (!isDeleting && txt === fullTxt) {
            typeSpeed = wait; // Pause at end
            isDeleting = true;
        } else if (isDeleting && txt === '') {
            isDeleting = false;
            loopNum++;
            typeSpeed = 500; // Pause before new word
        }

        setTimeout(tick, typeSpeed);
    };

    tick();
};

const renderHero = () => {
    const hero = document.getElementById('hero');
    hero.innerHTML = `
        <div class="container hero-content">
            <span class="hero-greeting">Hi, my name is</span>
            <h1 class="hero-title">${data.hero.name}.</h1>
            <h2 class="hero-subtitle">Aspiring Data Scientist & <br><span class="txt-type" style="color:var(--primary)"></span></h2>
            <p class="hero-desc">${data.hero.oneLiner}</p>
            <a href="${data.hero.resumeLink}" target="_blank" class="btn btn-primary">${data.hero.cta}</a>
        </div>
    `;

    // Start typewriter
    const typeSpan = hero.querySelector('.txt-type');
    if (typeSpan && data.hero.roles) {
        typeWriter(typeSpan, data.hero.roles);
    }
};

const renderAbout = () => {
    const about = document.getElementById('about');
    about.innerHTML = `
        <div class="container">
            <h2 class="section-title">About Me</h2>
            <div class="card">
                <p style="color:var(--text-muted); font-size:1.1rem;">${data.about.text}</p>
            </div>
        </div>
    `;
};

const renderSkills = () => {
    const skills = document.getElementById('skills');
    const skillsHTML = data.skills.map(cat => `
        <div class="card">
            <h3 class="card-title" style="color:var(--primary)">${cat.category}</h3>
            <div class="tech-stack">
                ${cat.items.map(item => `<span class="tech-tag">${item}</span>`).join('')}
            </div>
        </div>
    `).join('');

    skills.innerHTML = `
        <div class="container">
            <h2 class="section-title">Skills</h2>
            <div class="grid-container">
                ${skillsHTML}
            </div>
        </div>
    `;
};

const renderProjects = () => {
    const projects = document.getElementById('projects');
    const projectsHTML = data.projects.map(project => `
        <div class="card">
            <img src="${project.image}" class="card-img" alt="${project.title}">
            <div class="card-content">
                <h3 class="card-title">${project.title}</h3>
                <p class="card-description">${project.desc}</p>
                <div class="card-capsules">
                    ${project.tech.map(t => `<span>${t}</span>`).join('')}
                </div>
                <a href="${project.link}" target="_blank">
                    <button class="card-button">View Project</button>
                </a>
            </div>
        </div>
    `).join('');

    projects.innerHTML = `
        <div class="container">
            <h2 class="section-title">Projects</h2>
            <div class="grid-container" id="projects-grid">
                ${projectsHTML}
            </div>
        </div>
    `;
};

const renderExperience = () => {
    const exp = document.getElementById('experience');
    const expHTML = data.experience.map(item => `
        <div class="timeline-item">
            <h3 class="exp-role">${item.role}</h3>
            <div class="exp-company">${item.company}</div>
            <span class="exp-date">${item.date}</span>
            <p class="card-desc">${item.desc}</p>
        </div>
    `).join('');

    exp.innerHTML = `
        <div class="container">
            <h2 class="section-title">Experience</h2>
            <div class="timeline">
                ${expHTML}
            </div>
        </div>
    `;
};

const renderContact = () => {
    const contact = document.getElementById('contact');
    contact.innerHTML = `
        <div class="container contact-container">
            <h2 class="section-title">Get In Touch</h2>
            <p class="hero-desc" style="margin: 0 auto 2rem auto;">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <a href="mailto:${data.contact.email}" class="btn btn-primary">Say Hello</a>
            
            <div class="social-links">
                <a href="${data.contact.github}" target="_blank" class="social-icon">GitHub</a>
                <a href="${data.contact.linkedin}" target="_blank" class="social-icon">LinkedIn</a>
            </div>
        </div>
    `;
};

const renderFooter = () => {
    const footer = document.getElementById('footer');
    footer.innerHTML = `
        <div class="container">
            <p>Designed & Built by Pradip</p>
        </div>
    `;
};

const renderEducation = () => {
    const edu = document.getElementById('education');
    const eduHTML = data.education.map(item => `
        <div class="timeline-item">
            <h3 class="exp-role">${item.degree}</h3>
            <div class="exp-company">${item.institution}</div>
            <span class="exp-date">${item.date}</span>
            <p class="card-desc">${item.desc}</p>
            ${item.certificate ? `<a href="${item.certificate}" target="_blank" class="btn btn-primary" style="font-size: 0.8rem; padding: 8px 16px; margin-top: 10px;">View Certificate</a>` : ''}
        </div>
    `).join('');

    edu.innerHTML = `
        <div class="container">
            <h2 class="section-title">Education</h2>
            <div class="timeline">
                ${eduHTML}
            </div>
        </div>
    `;
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderNavbar();
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderExperience();
    renderEducation();
    renderContact();
    renderFooter();
    initParticles();
});

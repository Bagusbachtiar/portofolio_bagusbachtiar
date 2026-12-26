document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();
});

// GSAP Initialization
gsap.registerPlugin(ScrollTrigger);

// Hero Animation
const heroTl = gsap.timeline();

heroTl.from("#hero-name", {
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
})
    .from("#hero-tagline", {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.8")
    .from("#hero-subtext", {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.8")
    .from("#hero-buttons", {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.8");

// Scroll Reveal Animations
const revealElements = document.querySelectorAll('.reveal');

revealElements.forEach((el) => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none"
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// Project Card Hover Animation (Extra Polish reach)
const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            y: -10,
            boxShadow: "0 20px 40px rgba(112, 0, 255, 0.15)",
            duration: 0.4,
            ease: "power2.out"
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            y: 0,
            boxShadow: "none",
            duration: 0.4,
            ease: "power2.out"
        });
    });
});

// Custom Cursor (Optional Premium Touch)
const cursorBlob = document.querySelector('.bg-blob');
window.addEventListener('mousemove', (e) => {
    gsap.to(cursorBlob, {
        x: e.clientX * 0.1,
        y: e.clientY * 0.1,
        duration: 2,
        ease: "power2.out"
    });
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== CAROUSEL SYSTEM =====
function getCarousel(btn) {
    return btn.closest('[data-carousel]');
}

function getCarouselState(carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = carousel.querySelectorAll('.carousel-dots button');
    const currentIndex = parseInt(carousel.dataset.currentSlide || '0');
    return { track, slides, dots, currentIndex };
}

function updateCarousel(carousel, index) {
    const { track, slides, dots } = getCarouselState(carousel);
    const total = slides.length;

    // Clamp index
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;

    // Animate slide
    gsap.to(track, {
        x: `-${index * 100}%`,
        duration: 0.5,
        ease: "power2.out"
    });

    // Update dots
    dots.forEach((dot, i) => {
        dot.className = i === index
            ? 'w-1.5 h-1.5 rounded-full bg-white transition-all duration-300'
            : 'w-1.5 h-1.5 rounded-full bg-white/40 transition-all duration-300';
    });

    // Store current index
    carousel.dataset.currentSlide = index;
}

window.carouselPrev = function (btn) {
    const carousel = getCarousel(btn);
    const { currentIndex } = getCarouselState(carousel);
    updateCarousel(carousel, currentIndex - 1);
};

window.carouselNext = function (btn) {
    const carousel = getCarousel(btn);
    const { currentIndex } = getCarouselState(carousel);
    updateCarousel(carousel, currentIndex + 1);
};

window.carouselGoTo = function (btn, index) {
    const carousel = getCarousel(btn);
    updateCarousel(carousel, index);
};

// Touch/Swipe Support
document.querySelectorAll('[data-carousel]').forEach(carousel => {
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        const { currentIndex } = getCarouselState(carousel);

        if (Math.abs(diff) > 50) { // Minimum swipe distance
            if (diff > 0) {
                updateCarousel(carousel, currentIndex + 1);
            } else {
                updateCarousel(carousel, currentIndex - 1);
            }
        }
    }, { passive: true });
});

window.copyEmail = function () {
    const emailText = document.getElementById('email-text').innerText;
    navigator.clipboard.writeText(emailText).then(() => {
        const feedback = document.getElementById('copy-feedback');

        // GSAP feedback animation
        const tl = gsap.timeline();
        tl.to(feedback, {
            opacity: 1,
            y: -5,
            duration: 0.4,
            ease: "power2.out"
        })
            .to(feedback, {
                opacity: 0,
                y: 0,
                duration: 0.4,
                delay: 1.5,
                ease: "power2.in"
            });
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
};

// ===== RESUME DOWNLOAD =====
window.downloadResume = function () {
    const a = document.createElement('a');
    a.href = 'assets/BagusBachtiar_CV.pdf';
    a.download = 'BagusBachtiar_CV.pdf';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};

// ===== PROJECT MODAL SYSTEM =====

const projectData = {
    'ar-sandbox': {
        title: 'AR Sandbox for Motor Skill Therapy',
        tags: ['Linux', 'IoT', 'Kinect', 'Projector', 'C++'],
        images: [
            { src: 'assets/ar-1.jpg', alt: 'AR Sandbox Full Overview' },
            { src: 'assets/ar-2.jpg', alt: 'AR Sandbox Sensor Setup' },
            { src: 'assets/ar-3.jpg', alt: 'AR Sandbox Therapy in Action' },
        ],
        role: 'Lead Developer & System Integrator - I was responsible for integrating the Xbox Kinect depth sensor with a projector to create real-time augmented reality topographic maps on a physical sandbox surface. I handled both the hardware integration (calibrating sensors and projector alignment) and the software logic for depth mapping and visual feedback rendering.',
        description: 'An interactive Augmented Reality sandbox designed to support soft motor skill therapy for children. The system uses an Xbox Kinect sensor to capture real-time depth data from sand, which is then processed and projected back as a dynamic topographic visualization. The colored contour lines and virtual water simulation respond instantly to hand and sand movements, creating an engaging therapeutic environment.',
        contributions: [
            'Designed and assembled the complete hardware setup including sandbox frame, Kinect sensor mount, and projector alignment',
            'Implemented real-time depth sensing and color-mapped topographic visualization using the Kinect SDK',
            'Calibrated sensor-to-projector mapping for accurate AR overlay on the physical sand surface',
            'Developed interactive visual feedback modes tailored for motor skill rehabilitation exercises',
            'Collaborated with therapy professionals to validate the system\'s effectiveness in clinical settings',
        ]
    },
    'jidoka': {
        title: 'Jidoka.id – Construction Management System',
        tags: ['Laravel', 'MySQL', 'Backend', 'REST API', 'Admin Panel'],
        images: [
            { src: 'assets/jidoka-1.jpg', alt: 'Jidoka.id Unit Management' },
            { src: 'assets/jidoka-2.png', alt: 'Jidoka.id Reports' },
        ],
        role: 'Backend Developer - I was responsible for architecting and developing the entire backend system for this construction housing management platform. My work included designing the database schema, building RESTful APIs, implementing authentication and role-based access control, and creating the admin dashboard for managing housing units, customers, and financial transactions.',
        description: 'A comprehensive backend management system built for a construction housing company. The platform streamlines the entire business workflow — from listing available housing units and managing customer data to tracking payments, generating invoices, and producing financial reports. Built with Laravel for robust performance and maintainability.',
        contributions: [
            'Architected the database schema to handle complex relationships between units, customers, payments, and contractors',
            'Built a full-featured admin panel with role-based access control for different management levels',
            'Developed automated payment tracking and installment scheduling system',
            'Implemented reporting modules for financial summaries and unit availability dashboards',
            'Created RESTful API endpoints for potential mobile app integration',
        ]
    },
    'appointmentapp': {
        title: 'Voice AI Receptionistem',
        tags: ['Node.js', 'Retell AI', 'Google Calendar API', 'REST API', 'Twilio Sip'],
        images: [
            { src: 'assets/WAappoint1.jpg', alt: 'Admin Dashboard appointment list' },
            { src: 'assets/WAappoint2.jpg', alt: 'Google Calendar booked event' },
            { src: 'assets/WAappoint3.jpg', alt: 'Terminal Logs with Live Backend hits' },
            { src: 'assets/WAappoint4.jpg', alt: 'Retell Dashboard call Transcript' },
            { src: 'assets/WAappoint5.jpg', alt: 'Pipeline' },

        ],
        role: 'Backend & AI Integration Developer — I was responsible for connecting real-time telephony with our appointment scheduling backend. My work included configuring Twilio Elastic SIP Trunking to route live calls into Retell AI powered by Claude, designing prompt workflows and custom HTTP POST tool functions for checking availability and booking appointments, and wiring the agent into a shared Node.js and Google Calendar API backend with real-time slot conflict validation.',
        description: 'A real-time Voice AI phone receptionist built to automate clinic appointment scheduling over live phone calls. The system routes inbound calls from Twilio via Elastic SIP Trunking to a Retell AI agent powered by Claude — handling natural conversation, real-time availability checks, and instant appointment booking. Built on a shared Node.js and Google Calendar API backend for reliable, conflict-free scheduling.',
        contributions: [
            'Configured Twilio Elastic SIP Trunking to route live inbound phone calls into a Retell AI voice agent powered by Claude',
            'Designed conversational prompt flows and custom HTTP POST tool functions for real-time slot availability checks and appointment booking',
            'Integrated Retell AI function payloads with a shared Node.js and Express scheduling backend with zero duplicated calendar logic',
            'Implemented Google Calendar API event creation and conflict validation to prevent double-bookings during live calls',
            'Debugged and normalized webhook argument parsing to ensure reliable end-to-end call-to-calendar execution',
        ]

    },
        'multichannel': {
        title: 'Multi-Channel AI Appointment Booking System',
        tags: ['Node.js', 'WhatsApp API', 'Retell AI', 'Twilio SIP', 'n8n', 'Google Calendar API', 'Groq Whisper'],
        images: [
            { src: 'assets/Multichannel1.jpg', alt: 'Order Management Dashboard' },
            { src: 'assets/Multichannel2.jpg', alt: 'WhatsApp Order Flow' },
            { src: 'assets/Multichannel3.jpg', alt: 'Holiday Calendar' },
        ],
        role: 'Backend & AI Integration - Developer I architected a unified Node.js and Express scheduling engine powering two independent channels: an action-taking WhatsApp chatbot and a real-time Voice AI phone receptionist. My work included building atomic Google Calendar operations, integrating Groq Whisper voice transcription and n8n workflows, configuring Twilio SIP trunking with Retell AI (powered by Claude), and managing transactional conversation states.',
        description: 'An end-to-end AI appointment booking system that moves beyond Q&A to take real actions—booking, rescheduling, and canceling clinic appointments directly in Google Calendar via WhatsApp messages, voice notes, or live phone calls. Both channels share a single backend engine with zero duplicated scheduling logic, real-time calendar conflict checks, and automated 24-hour and 2-hour patient reminders.',
        contributions: [
            'Architected a unified Node.js and Express booking backend shared by both the WhatsApp bot and Voice AI receptionist to eliminate duplicated scheduling logic',
            'Implemented atomic Google Calendar API operations (creating and deleting events) alongside real-time slot conflict checks before confirming any booking or reschedule',
            'Integrated Groq Whisper into the n8n WhatsApp pipeline to transcribe patient voice notes and feed them seamlessly into the booking flow',
            'Built transactional multi-turn conversation state handling and Redis session deduplication so the bot remembers active bookings across messages',
            'Configured automated background reminder workflows to notify patients via WhatsApp 24 hours and 2 hours before scheduled appointments',
            'Connected Twilio Elastic SIP Trunking to a Retell AI voice agent (powered by Claude) with custom HTTP POST tool functions for live phone call bookings',
        ]
    },
        'jobtracker':{
        title: 'Go Job Application Tracker & CI/CD Pipeline',
        tags: ['Go', 'PostgreSQL', 'pgx/v5', 'Docker', 'GitHub Actions', 'Vanilla JS'],
        images: [
            { src: 'assets/Jobtracker1.jpg', alt: 'Main Dashboard' },
        ],
        role: 'Backend & DevOps Developer — I designed and built this full-stack application from scratch to manage my job search without relying on external frameworks. My work included architecting the RESTful CRUD API using Go 1.22+ net/http routing, configuring Neon PostgreSQL connection pooling with pgxpool, building the dark-mode vanilla JS dashboard, and setting up multi-stage Docker builds with automated GitHub Actions CI.',
        description: 'A fast, zero-framework job application tracking system powered by Go’s standard library, Neon Serverless PostgreSQL, and a clean dark-mode HTML/CSS/JavaScript interface. Features real-time search, stage filtering, inline status updates, and production-ready DevOps automation via a ~15 MB Alpine Docker image and continuous integration checks.',
        contributions: [
            'Built a framework-free CRUD REST API (GET, POST, PUT, DELETE) using Go 1.22+ ServeMux routing and path value parsing',
            'Configured pgxpool with Neon Serverless PostgreSQL, resolving PgBouncer prepared-statement conflicts (SimpleProtocol) and handling NULL values safely with COALESCE',
            'Developed a responsive, zero-dependency dark-mode dashboard with live stage counters, search filtering, and inline status dropdown updates',
            'Packaged the compiled Go binary and static frontend into a minimal ~15 MB multi-stage Alpine Linux Docker container',
            'Automated code quality and build verification using GitHub Actions CI to run go vet, unit tests (go test), binary compilation, and Docker builds on every push',
        ],
    },

        'handbook':{
        title: 'Go Backend Fundamentals & Testing Handbook',
        tags: ['Go', 'net/http', 'testing', 'Middleware', 'Standard Library'],
        images: [
            { src: 'assets/go1.png', alt: 'Go Language' },
        ],
        role: 'Developer — I built this structured repository module by module to practice core Go mechanics, HTTP middleware design, and table-driven unit testing using only Go’s standard library. Each topic pairs runnable code examples with written technical documentation in my own words.',
        description: 'A progressive collection of runnable Go modules and technical study notes covering control flow, slices and maps, pointer vs. value receivers, implicit interfaces, sentinel error handling, net/http middleware wrappers, and table-driven unit tests.',
        contributions: [
            'Practiced Go control flow, strict static typing, block scoping, and multi-way branching through small standalone CLI programs',
            'Implemented dynamic slice filtering, map lookups with the comma-ok idiom, and value vs. pointer receiver methods on custom structs',
            'Designed decoupled components using Go’s implicit interfaces and explicit sentinel error checks (errors.New and errors.Is)',
            'Built composable net/http middleware wrappers for request latency logging and header-based API key authentication',
            'Wrote table-driven unit tests using Go’s testing package and t.Run subtests to verify business logic across multiple edge cases',
        ],
    },

        'multitenant':  {
        title: 'Multi Tenant AI Agent (RAG Service)',
        tags: ['FastAPI', 'Python', 'PostgreSQL', 'pgvector', 'Ollama', 'Redis', 'WhatsApp API'],
        images: [
            { src: 'assets/multi1.png', alt: 'Rag Documents' },
            { src: 'assets/multi2.png', alt: 'Web Chat with Tenant option' },
            { src: 'assets/multi3.png', alt: 'Wa Chat Integrated' },
        ],
        role: 'Backend & AI Developer I built this multi-tenant Retrieval-Augmented Generation (RAG) backend to explore database-level tenant isolation, vector search, and local LLM orchestration. My work included designing the FastAPI service, implementing PostgreSQL Row-Level Security (RLS) policies, setting up pgvector HNSW indexing, adding Redis rate limiting, and connecting Meta WhatsApp Cloud API webhooks.',
        description: 'A multi-tenant RAG backend service where each organization gets a strictly isolated knowledge base to upload documents and receive grounded AI answers via REST API or WhatsApp. Enforces tenant data boundaries at the PostgreSQL layer using Row-Level Security alongside local Ollama embeddings and LLM inference.',
        contributions: [
            'Enforced strict tenant data isolation at the database level using PostgreSQL Row-Level Security (RLS) and non-superuser session variables',
            'Built an async document ingestion pipeline with section-aware chunking, 768-dimensional embeddings (nomic-embed-text via Ollama), and pgvector HNSW cosine similarity search',
            'Implemented X-Api-Key tenant authentication, structured request logging, and Redis-backed rate limiting (60 requests/minute per tenant)',
            'Integrated Meta WhatsApp Cloud API webhooks to verify, parse, and answer customer messages directly from a tenant’s knowledge base',
            'Managed database schema and RLS policy migrations using Alembic with containerized PostgreSQL and Redis via Docker',
        ],
    },


    'toko': {
        title: 'Sales & Inventory Management System',
        tags: ['PHP', 'Laravel', 'Inventory', 'POS', 'MySQL'],
        images: [
            { src: 'assets/toko-1.jpg', alt: 'Sales Transaction View' },
            { src: 'assets/toko-2.jpg', alt: 'Product Management' },
        ],
        role: 'Full Stack Developer - I designed and built this complete sales and inventory management solution from the ground up. I handled everything from database design and backend API development to the frontend interface. The system was deployed for a real retail business, handling daily transactions, stock management, and supplier coordination.',
        description: 'A comprehensive shop operations management system that handles the full retail workflow. Features include point-of-sale transaction processing, product categorization with multi-level categories, real-time stock tracking, supplier management, purchase order creation, and detailed sales reporting with date-range filters and export capabilities.',
        contributions: [
            'Designed and implemented the complete database architecture for products, categories, suppliers, and transactions',
            'Built a fast point-of-sale (POS) interface optimized for quick daily transaction processing',
            'Developed real-time inventory tracking with low-stock alerts and automated reorder suggestions',
            'Created supplier management module with purchase order workflows',
            'Implemented comprehensive reporting dashboards with sales analytics, profit margins, and trend visualizations',
        ]
    }
};

let modalCurrentSlide = 0;
let modalTotalSlides = 0;

window.openProjectModal = function (projectKey) {
    const project = projectData[projectKey];
    if (!project) return;

    const modal = document.getElementById('project-modal');
    const track = document.getElementById('modal-carousel-track');
    const dotsContainer = document.getElementById('modal-carousel-dots');

    // Populate carousel slides
    track.innerHTML = project.images.map(img => `
        <div class="carousel-slide w-full h-full flex-shrink-0">
            <img src="${img.src}" alt="${img.alt}" class="w-full h-full object-contain bg-black/90">
        </div>
    `).join('');

    // Populate dots
    modalTotalSlides = project.images.length;
    modalCurrentSlide = 0;
    dotsContainer.innerHTML = project.images.map((_, i) => `
        <button class="w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-white scale-110' : 'bg-white/40'} transition-all duration-300 hover:bg-white/70" onclick="modalCarouselGoTo(${i})"></button>
    `).join('');

    // Populate text content
    document.getElementById('modal-title').textContent = project.title;

    // Tags
    document.getElementById('modal-tags').innerHTML = project.tags.map(tag => `
        <span class="px-3 py-1 bg-white/5 text-[10px] uppercase rounded-full border border-white/10 tracking-wider">${tag}</span>
    `).join('');

    // Role & Description
    document.getElementById('modal-role').textContent = project.role;
    document.getElementById('modal-description').textContent = project.description;

    // Key Contributions
    document.getElementById('modal-contributions').innerHTML = project.contributions.map(item => `
        <li class="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
            <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-blue flex-shrink-0"></span>
            <span>${item}</span>
        </li>
    `).join('');

    // Reset carousel position
    gsap.set(track, { x: '0%' });

    // Show modal
    modal.classList.remove('hidden', 'closing');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Scroll modal content to top
    const scrollContainer = modal.querySelector('.modal-scroll');
    if (scrollContainer) scrollContainer.scrollTop = 0;
};

window.closeProjectModal = function () {
    const modal = document.getElementById('project-modal');
    modal.classList.add('closing');

    setTimeout(() => {
        modal.classList.remove('active', 'closing');
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }, 250);
};

function updateModalCarousel(index) {
    if (index < 0) index = modalTotalSlides - 1;
    if (index >= modalTotalSlides) index = 0;
    modalCurrentSlide = index;

    const track = document.getElementById('modal-carousel-track');
    gsap.to(track, {
        x: `-${index * 100}%`,
        duration: 0.5,
        ease: "power2.out"
    });

    // Update dots
    const dots = document.getElementById('modal-carousel-dots').querySelectorAll('button');
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.className = 'w-2.5 h-2.5 rounded-full bg-white scale-110 transition-all duration-300 hover:bg-white/70';
        } else {
            dot.className = 'w-2.5 h-2.5 rounded-full bg-white/40 transition-all duration-300 hover:bg-white/70';
        }
    });
}

window.modalCarouselPrev = function () {
    updateModalCarousel(modalCurrentSlide - 1);
};

window.modalCarouselNext = function () {
    updateModalCarousel(modalCurrentSlide + 1);
};

window.modalCarouselGoTo = function (index) {
    updateModalCarousel(index);
};

// Escape key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('project-modal');
        if (modal.classList.contains('active')) {
            closeProjectModal();
        }
    }
});


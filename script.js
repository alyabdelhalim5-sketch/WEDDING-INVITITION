/* ==========================================================================
   1. LOADING SCREEN
   ========================================================================== */
   window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        document.body.style.overflowY = 'auto'; // Re-enable scrolling
        
        // Initialize AOS after load to prevent early triggering
        AOS.init({
            once: true,
            offset: 50,
            duration: 1000,
            easing: 'ease-out-cubic'
        });
    }, 1500); // Cinematic loading delay
});

/* ==========================================================================
   2. CUSTOM CURSOR
   ========================================================================== */
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

const interactables = document.querySelectorAll('a, button, .gallery-item, .qr-frame');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

/* ==========================================================================
   3. BACKGROUND MUSIC LOGIC
   ========================================================================== */
const music = document.getElementById('wedding-music');
const musicToggle = document.getElementById('music-toggle');
const openInvitationBtn = document.getElementById('open-invitation');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        music.pause();
        musicToggle.innerHTML = '<i class="fa-solid fa-music"></i>';
        musicToggle.style.color = "var(--gold)";
    } else {
        music.play();
        musicToggle.innerHTML = '<i class="fa-solid fa-pause"></i>';
        musicToggle.style.color = "var(--soft-pink)";
    }
    isPlaying = !isPlaying;
}

musicToggle.addEventListener('click', toggleMusic);

openInvitationBtn.addEventListener('click', () => {
    if (!isPlaying) toggleMusic();
    document.getElementById('message').scrollIntoView({ behavior: 'smooth' });
});

/* ==========================================================================
   4. COUNTDOWN TIMER
   ========================================================================== */
const weddingDate = new Date("Dec 20, 2026 19:00:00").getTime();

const countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    if (distance < 0) {
        clearInterval(countdown);
        document.querySelector(".countdown-container").innerHTML = "<h3 style='color: var(--gold); font-size: 2rem;'>Today is the Day!</h3>";
    }
}, 1000);

/* ==========================================================================
   5. GALLERY LIGHTBOX
   ========================================================================== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');
const galleryItems = document.querySelectorAll('.gallery-item img');

galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
        lightbox.style.display = 'flex';
        lightboxImg.src = e.target.src;
    });
});

closeLightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) {
        lightbox.style.display = 'none';
    }
});

/* ==========================================================================
   6. FLOATING PARTICLES GENERATOR
   ========================================================================== */
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 8 + 2; 
        const posX = Math.random() * 100; 
        const delay = Math.random() * 10; 
        const duration = Math.random() * 10 + 10; 

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}vw`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;

        container.appendChild(particle);
    }
}

createParticles();

/* ==========================================================================
   7. GSAP ADVANCED ANIMATIONS
   ========================================================================== */
gsap.registerPlugin(ScrollTrigger);

gsap.to(".hero-overlay", {
    yPercent: 50,
    ease: "none",
    scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

gsap.from(".timeline-item", {
    scrollTrigger: {
        trigger: "#details",
        start: "top 80%"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});
// 1. Loader Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

// 2. Dynamic Year
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// 3. Typing Effect
const words = ["Designer", "Developer"];
let i = 0;

function typeWriter() {
    const heading = document.getElementById("typing-text");
    if (!heading) return;
    const word = words[i];
    let j = 0;
    let isDeleting = false;

    function loop() {
        heading.innerHTML = word.substring(0, j);

        if (isDeleting) {
            j--;
            if (j < 0) {
                isDeleting = false;
                i = (i + 1) % words.length;
                setTimeout(typeWriter, 500);
                return;
            }
        } else {
            j++;
            if (j > word.length) {
                isDeleting = true;
                setTimeout(loop, 2000); // Pause at end
                return;
            }
        }
        const speed = isDeleting ? 50 : 150;
        setTimeout(loop, speed);
    }
    loop();
}
typeWriter();

// 4. Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
const html = document.documentElement;

function toggleTheme() {
    html.classList.toggle('dark');
    if (html.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}

if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
if (mobileThemeToggle) mobileThemeToggle.addEventListener('click', toggleTheme);

// Check Local Storage
if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
} else {
    html.classList.remove('dark');
}

// 5. Scroll Reveal & Navbar Style
const revealElements = document.querySelectorAll('.reveal');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            entry.target.style.opacity = 1;
        }
    });
}, { threshold: 0.1 });

revealElements.forEach((el) => {
    observer.observe(el);
});

window.addEventListener('scroll', () => {
    // Navbar Shadow
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // Active Link Highlight
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href').includes(current)) {
            li.classList.add('active');
        }
    });
});

// 6. Mobile Menu
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
let isMenuOpen = false;

function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    const icon = mobileBtn.querySelector('span');
    if (isMenuOpen) {
        mobileMenu.classList.add('open');
        icon.innerText = 'close';
    } else {
        mobileMenu.classList.remove('open');
        icon.innerText = 'menu';
    }
}

if (mobileBtn) mobileBtn.addEventListener('click', toggleMenu);

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        if (isMenuOpen) toggleMenu();
    });
});

// 7. Project Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-card');
const noProjectMsg = document.querySelector('.no-projects-message');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Active Class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');
        let visibleProjectCount = 0;

        projects.forEach(project => {
            // Cek apakah project sesuai filter
            if (filterValue === 'all' || project.getAttribute('data-category') === filterValue) {
                visibleProjectCount++;
                project.style.display = 'block';
                setTimeout(() => {
                    project.style.opacity = '1';
                    project.style.transform = 'translateY(0)';
                }, 10);
            } else {
                project.style.opacity = '0';
                project.style.transform = 'translateY(20px)';
                setTimeout(() => project.style.display = 'none', 300);
            }
        });

        // Logika Pesan Kosong
        if (noProjectMsg) {
            if (visibleProjectCount === 0) {
                setTimeout(() => {
                    noProjectMsg.style.display = 'block';
                }, 300);
            } else {
                noProjectMsg.style.display = 'none';
            }
        }
    });
});

// 8. Contact Form
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;

        btn.innerText = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerText = 'Message Sent!';
            btn.classList.add('success');
            form.reset();
            setTimeout(() => {
                btn.innerText = originalText;
                btn.classList.remove('success');
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// 9. Modal Logic (DISESUAIKAN DENGAN HTML KAMU)
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalImg = document.getElementById('modal-image');
const modalTags = document.getElementById('modal-tags');

// Database Project
const projectData = {
    'project1': {
        title: 'Article Website',
        desc: 'Semester 1 Web & Mobile Development Final Project. A website that provides various articles on food in Yogyakarta.',
        img: 'static/UTY_Art.png', // Sesuaikan path gambar
        tags: ['HTML', 'CSS', 'JavaScript'],
        gitLink: 'https://github.com/KenVer-Base/PWM_ReDesign' // GANTI LINK GITHUB
    },
    'project2': { // Sesuai HTML: onclick="openModal('project2')"
        title: 'First Personal Portfolio',
        desc: 'My first responsive portfolio built using HTML, CSS, & JavaScript. Showcasing my skills and projects.',
        img: 'static/Porto.png', // Sesuaikan path gambar
        tags: ['HTML', 'CSS', 'JavaScript'],
        gitLink: 'https://github.com/KenVer-Base/FaqihPort' // GANTI LINK GITHUB
    }
};

window.openModal = function(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    modalTitle.innerText = data.title;
    modalDesc.innerText = data.desc;
    modalImg.src = data.img;

    // Render Tags
    modalTags.innerHTML = '';
    data.tags.forEach(tag => {
        const span = document.createElement('span');
        // Styling inline agar rapi tanpa ubah CSS
        span.style.padding = '4px 12px';
        span.style.backgroundColor = '#f3f4f6';
        span.style.color = '#C27A60';
        span.style.fontSize = '12px';
        span.style.fontWeight = 'bold';
        span.style.borderRadius = '20px';
        span.style.marginRight = '8px';
        span.style.display = 'inline-block';
        
        span.innerText = tag;
        modalTags.appendChild(span);
    });

    // Handle Link GitHub pada tombol <button>
    // Kita cari tombol dengan class 'btn-primary' di dalam footer modal
    const gitBtn = modal.querySelector('.modal-footer .btn-primary');
    
    if (gitBtn) {
        if (data.gitLink) {
            gitBtn.style.display = 'inline-block';
            gitBtn.innerText = 'Download On Git'; // Atau 'View on GitHub'
            
            // Tambahkan event listener click untuk membuka link
            gitBtn.onclick = function() {
                window.open(data.gitLink, '_blank');
            };
        } else {
            gitBtn.style.display = 'none';
        }
    }

    modal.classList.remove('hidden');
    void modal.offsetWidth; // Trigger reflow untuk animasi
    modal.classList.add('show');
}

window.closeModal = function() {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}
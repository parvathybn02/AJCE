document.addEventListener('DOMContentLoaded', () => {
    // Loader Logic
    const loader = document.querySelector('.loader');
    const counter = document.querySelector('.counter');
    let count = 0;

    const updateCounter = () => {
        count += Math.floor(Math.random() * 5) + 1;
        if (count > 100) count = 100;

        counter.textContent = count + '%';

        if (count < 100) {
            requestAnimationFrame(updateCounter);
        } else {
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 500);
        }
    }

    // Start loader
    requestAnimationFrame(updateCounter);


    // Custom Cursor
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    const links = document.querySelectorAll('a, .project-item, .kinetic-text, .menu-toggle, .service-card, .skill-box');

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Immediate update for cursor
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // Smooth follower animation
    function animateCursor() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;

        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Cursor hover effects
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
            follower.style.transform = 'translate(-50%, -50%) scale(0.5)';
        });

        link.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
            follower.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // Menu Toggle Logic
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');

            if (navMenu.classList.contains('active')) {
                menuToggle.textContent = 'CLOSE';

                // Animate links
                navLinks.forEach((link, index) => {
                    link.style.setProperty('--i', index);
                });
            } else {
                menuToggle.textContent = 'MENU';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.textContent = 'MENU';
            });
        });
    }

    // Kinetic Typography Parallax
    const heroSection = document.querySelector('#hero');
    const kineticTexts = document.querySelectorAll('.kinetic-text');

    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.clientX) / 20;
            const y = (window.innerHeight / 2 - e.clientY) / 20;

            kineticTexts.forEach((text, index) => {
                const speed = (index + 1) * 0.5;
                text.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    }

    // Project Preview Hover Logic
    const projectItems = document.querySelectorAll('.project-item');

    projectItems.forEach(item => {
        const preview = item.querySelector('.project-preview');

        if (preview) {
            item.addEventListener('mousemove', (e) => {
                const rect = item.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const xOffset = (x - rect.width / 2) / 10;
                const yOffset = (y - rect.height / 2) / 10;

                preview.style.transform = `translate(calc(-50% + ${xOffset}px), calc(-50% + ${yOffset}px)) scale(1)`;
            });

            item.addEventListener('mouseleave', () => {
                preview.style.transform = `translate(-50%, -50%) scale(0.8) rotate(-5deg)`;
            });
        }
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Dynamic Title Update
    let docTitle = document.title;
    window.addEventListener('blur', () => {
        document.title = 'Come back! :(';
    });
    window.addEventListener('focus', () => {
        document.title = docTitle;
    });
});

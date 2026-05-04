/* SCROLL REVEAL */
const revealEls = document.querySelectorAll('.reveal');

const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');

            const bar = e.target.querySelector('.skill-bar-fill');
            if (bar) {
                setTimeout(() => {
                    bar.style.width = bar.dataset.width + '%';
                }, 200);
            }
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => io.observe(el));

/* TYPING EFFECT */
const roles = ['Data Analyst', 'BI Developer', 'SQL Enthusiast'];
const accentSpan = document.querySelector('h1 .line-accent');

let roleIndex = 0, charIndex = 0, deleting = false;

function typeRole() {
    const role = roles[roleIndex];

    if (!deleting) {
        accentSpan.textContent = role.slice(0, ++charIndex);
        if (charIndex === role.length) {
            deleting = true;
            setTimeout(typeRole, 1500);
            return;
        }
    } else {
        accentSpan.textContent = role.slice(0, --charIndex);
        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeRole, deleting ? 50 : 90);
}

typeRole();

/* FORM */
function handleSubmit() {
    alert("Message sent!");
}
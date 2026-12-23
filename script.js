console.log("Welcome to TAPMITRA!");
/* PREMIUM SCROLL REVEAL */

document.addEventListener("DOMContentLoaded", function () {

    const productCards = document.querySelectorAll(".product-card");

    if (!("IntersectionObserver" in window)) {
        productCards.forEach(card => {
            card.classList.add("is-visible");
        });
        return;
    }

    document.body.classList.add("reveal-ready");

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    productCards.forEach(card => {
        revealObserver.observe(card);
    });

});
// WhatsApp Welcome Popup
const whatsappWelcome = document.getElementById("whatsappWelcome");
const closeWelcome = document.getElementById("closeWelcome");

if (whatsappWelcome && closeWelcome) {

    if (!sessionStorage.getItem("whatsappPopupClosed")) {
        setTimeout(() => {
            whatsappWelcome.classList.add("show");
        }, 2000);
    }

    closeWelcome.addEventListener("click", () => {
        whatsappWelcome.classList.remove("show");
        sessionStorage.setItem("whatsappPopupClosed", "true");
    });

}
// PREMIUM SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});
// PREMIUM SECTION HEADING ANIMATION

const sectionHeadings = document.querySelectorAll(
    ".section-heading"
);

const headingObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-heading");
                headingObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.3
    }
);

sectionHeadings.forEach((heading) => {
    headingObserver.observe(heading);
});
// PREMIUM PRODUCT VISUAL REVEAL

const productVisuals = document.querySelectorAll(".product-visual");

const visualObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visual-revealed");
            visualObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

productVisuals.forEach((visual) => {
    visualObserver.observe(visual);
});
// PREMIUM STICKY NAVBAR SCROLL EFFECT

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});
// PREMIUM CUSTOM CURSOR ANIMATION

const customCursor = document.querySelector('.custom-cursor');
const cursorTrail = document.querySelector('.cursor-trail');

let mouseX = 0;
let mouseY = 0;
let trailX = 0;
let trailY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    customCursor.style.left = mouseX + 'px';
    customCursor.style.top = mouseY + 'px';
});

function animateCursorTrail() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;

    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top = trailY + 'px';

    requestAnimationFrame(animateCursorTrail);
}

if (customCursor && cursorTrail) {
    animateCursorTrail();
}
// INTERACTIVE CURSOR HOVER EFFECT

const hoverElements = document.querySelectorAll(
    'a, button, .product-card, .btn'
);

hoverElements.forEach((element) => {

    element.addEventListener('mouseenter', () => {
        customCursor.classList.add('hovering');
        cursorTrail.classList.add('hovering');
    });

    element.addEventListener('mouseleave', () => {
        customCursor.classList.remove('hovering');
        cursorTrail.classList.remove('hovering');
    });

});
// PREMIUM BUTTON CLICK RIPPLE EFFECT

document.querySelectorAll('.btn, button').forEach(button => {

    button.addEventListener('click', function(e) {

        const ripple = document.createElement('span');

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);

        ripple.classList.add('ripple-effect');

        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';

        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 650);

    });

});
// PREMIUM TEXT SCRAMBLE EFFECT

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

document.querySelectorAll('.navbar a').forEach(link => {

    link.addEventListener('mouseenter', () => {

        const originalText = link.dataset.value || link.textContent.trim();

        link.dataset.value = originalText;

        let iteration = 0;

        clearInterval(link.scrambleInterval);

        link.scrambleInterval = setInterval(() => {

            link.textContent = originalText
                .split("")
                .map((letter, index) => {

                    if (index < iteration) {
                        return originalText[index];
                    }

                    return letters[
                        Math.floor(Math.random() * letters.length)
                    ];

                })
                .join("");

            if (iteration >= originalText.length) {
                clearInterval(link.scrambleInterval);
                link.textContent = originalText;
            }

            iteration += 0.5;

        }, 30);

    });

});
/*=========================================================
    VS TECH CCTV
    HERO TIMELINE
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const tl = gsap.timeline({
        defaults: {
            duration: 0.8,
            ease: "power3.out"
        }
    });

    tl.from(".hero-badge", {
        y: 40,
        opacity: 0
    })

    .from(".hero-title", {
        y: 40,
        opacity: 0
    }, "-=0.5")

    .from(".hero-description", {
        y: 40,
        opacity: 0
    }, "-=0.5")

    .from(".hero-buttons", {
        y: 40,
        opacity: 0
    }, "-=0.5")

    .from(".hero-stats", {
        y: 40,
        opacity: 0
    }, "-=0.5")

    .from(".hero-camera", {
        scale: 0.8,
        opacity: 0,
        rotate: 5
    }, "-=0.6")

    .from(".card-one", {
        x: -80,
        opacity: 0
    }, "-=0.5")

    .from(".card-two", {
        x: 80,
        opacity: 0
    }, "-=0.5");

    /*=========================================================
        HERO COUNTERS
    =========================================================*/

    const counters = document.querySelectorAll(".counter");

    if (counters.length > 0 && typeof countUp !== "undefined") {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const element = entry.target;
                    const endValue = Number(element.dataset.target);

                    const counter = new countUp.CountUp(element, endValue, {
                        duration: 2.5,
                        separator: ","
                    });

                    if (!counter.error) {
                        counter.start();
                    } else {
                        console.error(counter.error);
                    }

                    observer.unobserve(element);
                }

            });

        }, {
            threshold: 0.5
        });

        counters.forEach((counter) => {
            observer.observe(counter);
        });

    }


    /*=========================================================
        HERO MOUSE PARALLAX
    =========================================================*/

    const hero = document.querySelector(".hero-section");
    const camera = document.querySelector(".hero-camera");
    const floatingCards = document.querySelectorAll(".floating-card");

    if (hero) {

        hero.addEventListener("mousemove", (e) => {

            const rect = hero.getBoundingClientRect();

            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const moveX = (mouseX - centerX) / 25;
            const moveY = (mouseY - centerY) / 25;

            // Camera Movement
            if (camera) {

                gsap.to(camera, {
                    x: moveX,
                    y: moveY,
                    rotationY: moveX * 0.3,
                    rotationX: -moveY * 0.3,
                    duration: 0.8,
                    ease: "power2.out"
                });

            }

            // Floating Cards
            floatingCards.forEach((card, index) => {

                const depth = (index + 1) * 12;

                gsap.to(card, {
                    x: moveX * depth * 0.25,
                    y: moveY * depth * 0.25,
                    duration: 0.8,
                    ease: "power2.out"
                });

            });

        });

        // Reset Position
        hero.addEventListener("mouseleave", () => {

            if (camera) {

                gsap.to(camera, {
                    x: 0,
                    y: 0,
                    rotationX: 0,
                    rotationY: 0,
                    duration: 1,
                    ease: "power3.out"
                });

            }

            floatingCards.forEach((card) => {

                gsap.to(card, {
                    x: 0,
                    y: 0,
                    duration: 1,
                    ease: "power3.out"
                });

            });

        });

    }

    /*=========================================================
        FLOATING ANIMATION
    =========================================================*/

    const heroCamera = document.querySelector(".hero-camera");
    const cardOne = document.querySelector(".card-one");
    const cardTwo = document.querySelector(".card-two");

    // Camera Floating
    if (heroCamera) {

        gsap.to(heroCamera, {
            filter: "drop-shadow(0 35px 60px rgba(29,78,216,0.25))",
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

    }

    // Card One Floating
    if (cardOne) {

        gsap.to(cardOne, {
            y: -12,
            x: 8,
            rotation: -2,
            duration: 2.8,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true
        });

    }

    // Card Two Floating
    if (cardTwo) {

        gsap.to(cardTwo, {
            y: 12,
            x: -8,
            rotation: 2,
            duration: 3.2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true
        });

    }

    /*=========================================================
        MAGNETIC BUTTONS
    =========================================================*/

    const buttons = document.querySelectorAll(
        ".btn-primary-custom, .btn-outline-custom"
    );

    buttons.forEach((button) => {

        button.addEventListener("mousemove", (e) => {

            const rect = button.getBoundingClientRect();

            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(button, {
                x: x * 0.18,
                y: y * 0.18,
                duration: 0.35,
                ease: "power2.out"
            });

        });

        button.addEventListener("mouseleave", () => {

            gsap.to(button, {
                x: 0,
                y: 0,
                duration: 0.45,
                ease: "elastic.out(1, 0.4)"
            });

        });

    });


    /*=========================================================
        SCROLL INDICATOR
    =========================================================*/

    const scrollIndicator = document.querySelector(".scroll-indicator");

    if (scrollIndicator) {

        // Floating Animation
        gsap.to(scrollIndicator, {
            y: 15,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Click to Scroll
        scrollIndicator.addEventListener("click", () => {

            const nextSection = document.querySelector(".trusted-section");

            if (nextSection) {

                window.scrollTo({
                    top: nextSection.offsetTop,
                    behavior: "smooth"
                });

            }

        });

        // Hide while scrolling
        window.addEventListener("scroll", () => {

            if (window.scrollY > 120) {

                gsap.to(scrollIndicator, {
                    opacity: 0,
                    y: 30,
                    duration: 0.3
                });

            } else {

                gsap.to(scrollIndicator, {
                    opacity: 1,
                    y: 0,
                    duration: 0.3
                });

            }

        });

    }

});
    /*=========================================================
        TS PARTICLES
    =========================================================*/

    if (
        typeof tsParticles !== "undefined" &&
        document.getElementById("particles-js")
    ) {

        tsParticles.load("particles-js", {

            background: {
                color: {
                value: "transparent"
                }
            },

            fpsLimit: 60,

            detectRetina: true,

            particles: {

                number: {
                    value: 45,
                    density: {
                        enable: true,
                        area: 900
                    }
                },

                color: {
                    value: [
                        "#1D4ED8",
                        "#00C2FF",
                        "#38BDF8"
                    ]
                },

                shape: {
                    type: "circle"
                },

                opacity: {
                    value: 0.35
                },

                size: {
                    value: {
                        min: 2,
                        max: 5
                    }
                },

                move: {
                    enable: true,
                    speed: 1,
                    random: true,
                    outModes: {
                        default: "out"
                    }
                },

                links: {
                    enable: true,
                    distance: 160,
                    color: "#1D4ED8",
                    opacity: 0.15,
                    width: 1
                }

            },

            interactivity: {

                events: {

                    onHover: {
                        enable: true,
                        mode: "grab"
                    },

                    onClick: {
                        enable: true,
                        mode: "push"
                    },

                    resize: true

                },

                modes: {

                    grab: {
                        distance: 180,
                        links: {
                            opacity: 0.4
                        }
                    },

                    push: {
                        quantity: 3
                    }

                }

            }

        });

    }
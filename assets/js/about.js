/*=========================================================
    VS TECH CCTV
    ABOUT SECTION
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // Check GSAP
    if (typeof gsap === "undefined") {
        console.error("GSAP not loaded.");
        return;
    }

    // Register ScrollTrigger
    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }

    /*=====================================================
        IMAGE
    =====================================================*/

    const aboutImage = document.querySelector(".about-image");

    if (aboutImage) {

        gsap.from(aboutImage, {

            x: -80,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",

            scrollTrigger: {
                trigger: aboutImage,
                start: "top 80%",
                once: true
            }

        });

    }

    /*=====================================================
        CONTENT
    =====================================================*/

    const aboutContent = document.querySelector(".about-content");

    if (aboutContent) {

        gsap.from(aboutContent, {

            x: 80,
            duration: 1,
            ease: "power3.out",

            scrollTrigger: {
                trigger: aboutContent,
                start: "top 80%",
                once: true
            }

        });

    }

    /*=====================================================
        STATISTICS
    =====================================================*/

    const statCards = document.querySelectorAll(".about-stat-card");

    if (statCards.length) {

        gsap.from(statCards, {

            y: 60,
            opacity: 0,
            duration: .9,
            stagger: .15,
            ease: "power3.out",

            scrollTrigger: {
                trigger: ".about-stats",
                start: "top 80%",
                once: true
            }

        });

    }

    /*=====================================================
        FEATURES
    =====================================================*/

    const features = document.querySelectorAll(".about-feature");

    if (features.length) {

        gsap.from(features, {

            y: 50,
            opacity: 0,
            duration: .8,
            stagger: .12,
            ease: "power3.out",

            scrollTrigger: {
                trigger: ".about-features",
                start: "top 85%",
                once: true
            }

        });

    }

    /*=====================================================
        BUTTONS
    =====================================================*/

    const buttons = document.querySelector(".about-buttons");

    if (buttons) {

        gsap.from(buttons, {

            y: 40,
            opacity: 0,
            duration: .8,

            scrollTrigger: {
                trigger: buttons,
                start: "top 90%",
                once: true
            }

        });

    }

    /*=====================================================
        FLOATING CARDS
    =====================================================*/

    const experienceCard = document.querySelector(".experience-card");

    if (experienceCard) {

        gsap.to(experienceCard, {

            y: -12,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"

        });

    }

    const customerCard = document.querySelector(".customer-card");

    if (customerCard) {

        gsap.to(customerCard, {

            y: 12,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"

        });

    }

    /*=====================================================
        GLOW
    =====================================================*/

    const glow = document.querySelector(".about-glow");

    if (glow) {

        gsap.to(glow, {

            scale: 1.12,
            opacity: .9,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"

        });

    }

});
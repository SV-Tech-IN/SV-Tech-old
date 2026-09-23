/*=========================================================
    VS TECH CCTV
    TRUSTED SECTION
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("Trusted JS Loaded");

    if (typeof gsap === "undefined") {
        console.error("GSAP Not Loaded");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);



    /*=========================================
        STAT CARDS
    =========================================*/

    gsap.utils.toArray(".stat-card").forEach((card) => {

        gsap.from(card, {

            opacity: 0,
            y: 60,
            scale: 0.9,
            duration: 0.8,
            ease: "power3.out",

            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none"
            }

        });

    });

    /*=========================================
        COUNTERS
    =========================================*/

    gsap.utils.toArray(".trusted-counter").forEach(counter => {

        const endValue = Number(counter.dataset.count);

        ScrollTrigger.create({

            trigger: counter,
            start: "top 85%",
            once: true,

            onEnter: () => {

                let obj = { value: 0 };

                gsap.to(obj, {

                    value: endValue,
                    duration: 2,
                    ease: "power2.out",

                    onUpdate: () => {
                        counter.textContent =
                            Math.floor(obj.value) + "+";
                    }

                });

            }

        });

    });

    /*=========================================
        FEATURE PILLS
    =========================================*/

    gsap.utils.toArray(".feature-pill").forEach((pill) => {

        gsap.from(pill, {

            opacity: 0,
            y: 20,
            duration: 0.5,

            scrollTrigger: {
                trigger: pill,
                start: "top 90%"
            }

        });

    });

    /*=========================================
        IMAGE TILT
    =========================================*/

    const image = document.querySelector(".trusted-image");

    if (image) {

        image.addEventListener("mousemove", (e) => {

            const rect = image.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 10;
            const rotateX = ((y / rect.height) - 0.5) * -10;

            gsap.to(image, {

                rotateX,
                rotateY,
                transformPerspective: 1000,
                duration: 0.3

            });

        });

        image.addEventListener("mouseleave", () => {

            gsap.to(image, {

                rotateX: 0,
                rotateY: 0,
                duration: 0.5

            });

        });

    }

});
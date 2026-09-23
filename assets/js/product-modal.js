(() => {
    "use strict";

    /*==========================================================
                        PRODUCT DATA
    ==========================================================*/

    const products = {

        bullet: {

            title: "Bullet Camera",

            badge: "Outdoor Security Camera",

            image: "assets/images/products/bullet-camera.png",

            description: "Professional outdoor CCTV camera with Full HD video, infrared night vision, weatherproof housing, and reliable surveillance for homes, offices, and commercial properties.",

            features: [
                "2MP Full HD Recording",
                "30m IR Night Vision",
                "IP66 Weatherproof",
                "Motion Detection",
                "Mobile Remote Viewing",
                "Easy Installation"
            ],

            specifications: [

                {
                    icon: "fa-solid fa-camera",
                    title: "Resolution",
                    value: "2MP Full HD"
                },

                {
                    icon: "fa-solid fa-eye",
                    title: "Lens",
                    value: "3.6mm Fixed"
                },

                {
                    icon: "fa-solid fa-moon",
                    title: "Night Vision",
                    value: "30m IR"
                },

                {
                    icon: "fa-solid fa-cloud-rain",
                    title: "Protection",
                    value: "IP66 Weatherproof"
                },

                {
                    icon: "fa-solid fa-bolt",
                    title: "Power",
                    value: "DC 12V"
                },

                {
                    icon: "fa-solid fa-shield-halved",
                    title: "Warranty",
                    value: "2 Years"
                }

            ]

        },

        dome: {

            title: "Dome Camera",

            badge: "Indoor Surveillance",

            image: "assets/images/products/dome-camera.png",

            description: "Compact indoor surveillance camera designed for offices, homes, retail stores and educational institutions.",

            features: [
                "Full HD Recording",
                "Wide Angle Lens",
                "Night Vision",
                "Indoor Installation",
                "Noise Reduction",
                "Mobile Monitoring"
            ],

            specifications: [

                {
                    icon: "fa-solid fa-camera",
                    title: "Resolution",
                    value: "2MP"
                },

                {
                    icon: "fa-solid fa-eye",
                    title: "Lens",
                    value: "2.8mm"
                },

                {
                    icon: "fa-solid fa-moon",
                    title: "Night Vision",
                    value: "20m"
                },

                {
                    icon: "fa-solid fa-house",
                    title: "Application",
                    value: "Indoor"
                },

                {
                    icon: "fa-solid fa-bolt",
                    title: "Power",
                    value: "12V DC"
                },

                {
                    icon: "fa-solid fa-shield-halved",
                    title: "Warranty",
                    value: "2 Years"
                }

            ]

        },

        ptz: {

            title: "PTZ Camera",

            badge: "360° Smart Surveillance",

            image: "assets/images/products/ptz-camera.png",

            description: "Motorized PTZ camera offering 360-degree rotation, optical zoom and intelligent tracking.",

            features: [
                "360° Rotation",
                "Optical Zoom",
                "Auto Tracking",
                "Night Vision",
                "Remote Control",
                "Weatherproof"
            ],

            specifications: [

                {
                    icon: "fa-solid fa-arrows-rotate",
                    title: "Rotation",
                    value: "360°"
                },

                {
                    icon: "fa-solid fa-magnifying-glass-plus",
                    title: "Zoom",
                    value: "20X Optical"
                },

                {
                    icon: "fa-solid fa-moon",
                    title: "Night Vision",
                    value: "100m"
                },

                {
                    icon: "fa-solid fa-microchip",
                    title: "AI Tracking",
                    value: "Supported"
                },

                {
                    icon: "fa-solid fa-wifi",
                    title: "Connectivity",
                    value: "LAN"
                },

                {
                    icon: "fa-solid fa-shield-halved",
                    title: "Warranty",
                    value: "2 Years"
                }

            ]

        },


        dvr: {

            title: "DVR System",

            badge: "Digital Video Recorder",

            image: "assets/images/products/dvr-system.png",

            description: "Reliable Digital Video Recorder for analog HD CCTV cameras with secure recording, playback, and remote monitoring.",

            features: [
                "HD Recording",
                "Remote Viewing",
                "Motion Detection",
                "Multi-Channel Support",
                "H.265 Compression",
                "Mobile Access"
            ],

            specifications: [
                {
                    icon: "fa-solid fa-video",
                    title: "Channels",
                    value: "8 Channel"
                },
                {
                    icon: "fa-solid fa-hard-drive",
                    title: "Storage",
                    value: "Up to 10TB"
                },
                {
                    icon: "fa-solid fa-mobile-screen",
                    title: "Mobile App",
                    value: "Supported"
                },
                {
                    icon: "fa-solid fa-compress",
                    title: "Compression",
                    value: "H.265+"
                },
                {
                    icon: "fa-solid fa-display",
                    title: "Output",
                    value: "HDMI & VGA"
                },
                {
                    icon: "fa-solid fa-shield-halved",
                    title: "Warranty",
                    value: "2 Years"
                }
            ]

        },

        nvr: {

            title: "NVR System",

            badge: "Network Video Recorder",

            image: "assets/images/products/nvr-system.png",

            description: "Professional Network Video Recorder designed for IP camera surveillance with advanced recording and playback.",

            features: [
                "IP Camera Support",
                "4K Recording",
                "Remote Monitoring",
                "Cloud Access",
                "Smart Playback",
                "High Capacity Storage"
            ],

            specifications: [
                {
                    icon: "fa-solid fa-network-wired",
                    title: "Channels",
                    value: "16 Channel"
                },
                {
                    icon: "fa-solid fa-tv",
                    title: "Resolution",
                    value: "4K"
                },
                {
                    icon: "fa-solid fa-hard-drive",
                    title: "Storage",
                    value: "Up to 16TB"
                },
                {
                    icon: "fa-solid fa-cloud",
                    title: "Cloud",
                    value: "Supported"
                },
                {
                    icon: "fa-solid fa-ethernet",
                    title: "PoE",
                    value: "Supported"
                },
                {
                    icon: "fa-solid fa-shield-halved",
                    title: "Warranty",
                    value: "2 Years"
                }
            ]

        },

        ipcamera: {

            title: "IP Camera",

            badge: "Smart Network Camera",

            image: "assets/images/products/ip-camera.png",

            description: "High-performance IP surveillance camera delivering crystal-clear images with intelligent monitoring features.",

            features: [
                "4MP Resolution",
                "PoE Support",
                "AI Detection",
                "Night Vision",
                "Remote Viewing",
                "Weatherproof"
            ],

            specifications: [
                {
                    icon: "fa-solid fa-camera",
                    title: "Resolution",
                    value: "4MP"
                },
                {
                    icon: "fa-solid fa-ethernet",
                    title: "PoE",
                    value: "Supported"
                },
                {
                    icon: "fa-solid fa-eye",
                    title: "Lens",
                    value: "3.6mm"
                },
                {
                    icon: "fa-solid fa-moon",
                    title: "Night Vision",
                    value: "30m"
                },
                {
                    icon: "fa-solid fa-brain",
                    title: "AI",
                    value: "Human Detection"
                },
                {
                    icon: "fa-solid fa-shield-halved",
                    title: "Warranty",
                    value: "2 Years"
                }
            ]

        },

        xvr: {

            title: "XVR Recorder",

            badge: "Hybrid Video Recorder",

            image: "assets/images/products/xvr-system.png",

            description: "Hybrid XVR recorder supporting Analog, AHD, TVI, CVI and IP cameras in one surveillance solution.",

            features: [
                "Hybrid Support",
                "H.265 Compression",
                "Remote Monitoring",
                "Mobile Access",
                "HD Recording",
                "Multi Format Support"
            ],

            specifications: [
                {
                    icon: "fa-solid fa-layer-group",
                    title: "Support",
                    value: "5-in-1"
                },
                {
                    icon: "fa-solid fa-video",
                    title: "Channels",
                    value: "8 Channel"
                },
                {
                    icon: "fa-solid fa-hard-drive",
                    title: "Storage",
                    value: "10TB"
                },
                {
                    icon: "fa-solid fa-mobile-screen",
                    title: "Remote View",
                    value: "Supported"
                },
                {
                    icon: "fa-solid fa-compress",
                    title: "Compression",
                    value: "H.265+"
                },
                {
                    icon: "fa-solid fa-shield-halved",
                    title: "Warranty",
                    value: "2 Years"
                }
            ]

        },

        harddisk: {

            title: "Surveillance Hard Disk",

            badge: "24×7 Recording Storage",

            image: "assets/images/products/surveillance-harddisk.png",

            description: "High-performance surveillance hard disk specially designed for continuous CCTV recording with maximum reliability and long life.",

            features: [
                "24×7 Recording",
                "Low Power Consumption",
                "High Reliability",
                "Surveillance Optimized",
                "Supports Multiple Streams",
                "Long Lifespan"
            ],

            specifications: [
                {
                    icon: "fa-solid fa-hard-drive",
                    title: "Capacity",
                    value: "1TB - 10TB"
                },
                {
                    icon: "fa-solid fa-clock",
                    title: "Operation",
                    value: "24×7"
                },
                {
                    icon: "fa-solid fa-bolt",
                    title: "Interface",
                    value: "SATA III"
                },
                {
                    icon: "fa-solid fa-gauge-high",
                    title: "RPM",
                    value: "5400 / 7200"
                },
                {
                    icon: "fa-solid fa-database",
                    title: "Cache",
                    value: "256MB"
                },
                {
                    icon: "fa-solid fa-shield-halved",
                    title: "Warranty",
                    value: "3 Years"
                }
            ]

        },

        smps: {

            title: "CCTV Power Supply (SMPS)",

            badge: "Reliable Power Solution",

            image: "assets/images/products/smps.png",

            description: "High-quality CCTV SMPS power supply ensuring stable voltage and reliable performance for all surveillance cameras.",

            features: [
                "12V Stable Output",
                "Overload Protection",
                "Short Circuit Protection",
                "Multiple Camera Support",
                "Metal Body",
                "Energy Efficient"
            ],

            specifications: [
                {
                    icon: "fa-solid fa-plug",
                    title: "Output",
                    value: "12V DC"
                },
                {
                    icon: "fa-solid fa-bolt",
                    title: "Current",
                    value: "10A"
                },
                {
                    icon: "fa-solid fa-shield",
                    title: "Protection",
                    value: "Overload"
                },
                {
                    icon: "fa-solid fa-fan",
                    title: "Cooling",
                    value: "Passive"
                },
                {
                    icon: "fa-solid fa-microchip",
                    title: "Efficiency",
                    value: "90%"
                },
                {
                    icon: "fa-solid fa-shield-halved",
                    title: "Warranty",
                    value: "1 Year"
                }
            ]

        },

        wifi: {

            title: "Wi-Fi Security Camera",

            badge: "Wireless Smart Camera",

            image: "assets/images/products/wifi-camera.png",

            description: "Smart wireless security camera with Full HD video, motion detection, mobile monitoring and cloud storage support.",

            features: [
                "Wi-Fi Connectivity",
                "1080P Full HD",
                "Motion Alerts",
                "Cloud Storage",
                "Night Vision",
                "Two-Way Audio"
            ],

            specifications: [
                {
                    icon: "fa-solid fa-wifi",
                    title: "Connectivity",
                    value: "Wi-Fi"
                },
                {
                    icon: "fa-solid fa-camera",
                    title: "Resolution",
                    value: "1080P"
                },
                {
                    icon: "fa-solid fa-cloud",
                    title: "Storage",
                    value: "Cloud + SD Card"
                },
                {
                    icon: "fa-solid fa-moon",
                    title: "Night Vision",
                    value: "15m"
                },
                {
                    icon: "fa-solid fa-volume-high",
                    title: "Audio",
                    value: "Two-Way"
                },
                {
                    icon: "fa-solid fa-mobile-screen",
                    title: "App",
                    value: "Android / iOS"
                }
            ]

        },

        accessories: {

            title: "CCTV Accessories Kit",

            badge: "Installation Accessories",

            image: "assets/images/products/accessories-kit.png",

            description: "Complete CCTV installation accessories including connectors, adapters, cables, mounting brackets and junction boxes.",

            features: [
                "BNC Connectors",
                "DC Connectors",
                "Power Adapter",
                "Junction Box",
                "Mounting Brackets",
                "Installation Kit"
            ],

            specifications: [
                {
                    icon: "fa-solid fa-box",
                    title: "Category",
                    value: "Accessories"
                },
                {
                    icon: "fa-solid fa-screwdriver-wrench",
                    title: "Installation",
                    value: "Complete Kit"
                },
                {
                    icon: "fa-solid fa-cable-car",
                    title: "Cable",
                    value: "Included"
                },
                {
                    icon: "fa-solid fa-plug",
                    title: "Connectors",
                    value: "BNC + DC"
                },
                {
                    icon: "fa-solid fa-toolbox",
                    title: "Usage",
                    value: "Professional"
                },
                {
                    icon: "fa-solid fa-award",
                    title: "Quality",
                    value: "Premium"
                }
            ]

        }

    };
    /*==========================================================
                    DOM ELEMENTS
==========================================================*/

    const productModal = document.getElementById("productModal");

    const modalImage = document.getElementById("modalProductImage");
    const modalBadge = document.getElementById("modalBadge");
    const modalTitle = document.getElementById("modalProductTitle");
    const modalDescription = document.getElementById("modalProductDescription");

    const modalFeatures = document.getElementById("modalFeatures");
    const specGrid = document.getElementById("specGrid");

    const closeModalBtn = document.getElementById("closeModal");

    const modalOverlay = productModal.querySelector(".modal-overlay");

    const productButtons = document.querySelectorAll(".view-details");

    /*==========================================================
                        OPEN MODAL
    ==========================================================*/

    function openProductModal(productKey) {

        const product = products[productKey];

        if (!product) return;

        modalImage.src = product.image;
        modalImage.alt = product.title;

        modalBadge.textContent = product.badge;

        modalTitle.textContent = product.title;

        modalDescription.textContent = product.description;

        /*=====================
            FEATURES
        =====================*/

        modalFeatures.innerHTML = "";

        product.features.forEach(feature => {

            const li = document.createElement("li");

            li.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <span>${feature}</span>
        `;

            modalFeatures.appendChild(li);

        });

        /*=====================
            SPECIFICATIONS
        =====================*/

        specGrid.innerHTML = "";

        product.specifications.forEach(spec => {

            const item = document.createElement("div");

            item.className = "spec-item";

            item.innerHTML = `
            <div class="spec-icon">
                <i class="${spec.icon}"></i>
            </div>

            <div class="spec-content">
                <h4>${spec.title}</h4>
                <p>${spec.value}</p>
            </div>
        `;

            specGrid.appendChild(item);

        });

        /*=====================
            OPEN
        =====================*/

        productModal.classList.add("active");

        document.body.style.overflow = "hidden";

    }

    /*==========================================================
                    BUTTON EVENTS
    ==========================================================*/

    productButtons.forEach(button => {

        button.addEventListener("click", function (e) {

            e.preventDefault();

            const key = this.dataset.product;

            openProductModal(key);

        });

    });

    /*==========================================================
                    CLOSE MODAL
==========================================================*/

function closeProductModal() {

    productModal.classList.remove("active");

    document.body.style.overflow = "";

}

/*==========================================================
                    CLOSE BUTTON
==========================================================*/

if (closeModalBtn) {

    closeModalBtn.addEventListener("click", closeProductModal);

}

/*==========================================================
                    OVERLAY CLICK
==========================================================*/

if (modalOverlay) {

    modalOverlay.addEventListener("click", closeProductModal);

}

/*==========================================================
                    ESC KEY
==========================================================*/

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape" && productModal.classList.contains("active")) {

        closeProductModal();

    }

});

/*==========================================================
                PRELOAD PRODUCT IMAGES
==========================================================*/

Object.values(products).forEach(product => {

    const img = new Image();

    img.src = product.image;

});

/*==========================================================
            OPTIONAL FADE-IN ANIMATION
==========================================================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll(".product-card").forEach(card => {

    observer.observe(card);

});

})();
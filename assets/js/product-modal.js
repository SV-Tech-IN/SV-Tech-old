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

        badge: "24/7 Storage",

        image: "assets/images/products/hard-disk.png",

        description: "High-performance surveillance hard drives engineered for continuous 24/7 CCTV recording.",

        features: [
            "24/7 Operation",
            "High Capacity",
            "Low Power",
            "Reliable Performance",
            "Shock Resistant",
            "Long Life"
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
                value: "24/7"
            },
            {
                icon: "fa-solid fa-gauge-high",
                title: "Speed",
                value: "7200 RPM"
            },
            {
                icon: "fa-solid fa-database",
                title: "Interface",
                value: "SATA III"
            },
            {
                icon: "fa-solid fa-temperature-half",
                title: "Reliability",
                value: "High"
            },
            {
                icon: "fa-solid fa-shield-halved",
                title: "Warranty",
                value: "3 Years"
            }
        ]
    },

    smps: {
        title: "SMPS & Cables",

        badge: "Power Solution",

        image: "assets/images/products/smps-cables.png",

        description: "Premium CCTV power supplies and high-quality cables ensuring stable and reliable surveillance operation.",

        features: [
            "Stable Output",
            "Copper Cable",
            "Long Distance",
            "Low Heat",
            "Easy Installation",
            "Reliable Performance"
        ],

        specifications: [
            {
                icon: "fa-solid fa-bolt",
                title: "Output",
                value: "12V DC"
            },
            {
                icon: "fa-solid fa-plug",
                title: "Power",
                value: "10A"
            },
            {
                icon: "fa-solid fa-cable-car",
                title: "Cable",
                value: "90m Roll"
            },
            {
                icon: "fa-solid fa-shield",
                title: "Protection",
                value: "Overload"
            },
            {
                icon: "fa-solid fa-microchip",
                title: "Efficiency",
                value: "High"
            },
            {
                icon: "fa-solid fa-shield-halved",
                title: "Warranty",
                value: "1 Year"
            }
        ]
    },

    wifi: {
        title: "Wi-Fi Camera",

        badge: "Wireless Security",

        image: "assets/images/products/wireless-camera.png",

        description: "Smart wireless CCTV camera with mobile connectivity, motion alerts and two-way audio.",

        features: [
            "Wi-Fi Connectivity",
            "Motion Detection",
            "Two-Way Audio",
            "Night Vision",
            "Mobile App",
            "Cloud Storage"
        ],

        specifications: [
            {
                icon: "fa-solid fa-camera",
                title: "Resolution",
                value: "3MP"
            },
            {
                icon: "fa-solid fa-wifi",
                title: "Connectivity",
                value: "Wi-Fi"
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
                icon: "fa-solid fa-cloud",
                title: "Storage",
                value: "Cloud + SD"
            },
            {
                icon: "fa-solid fa-shield-halved",
                title: "Warranty",
                value: "2 Years"
            }
        ]
    },

    accessories: {
        title: "CCTV Accessories",

        badge: "Installation Essentials",

        image: "assets/images/products/accessories.png",

        description: "Complete range of CCTV accessories including connectors, adapters, junction boxes, mounts and installation tools.",

        features: [
            "BNC Connectors",
            "DC Connectors",
            "Junction Boxes",
            "Mounting Brackets",
            "Power Adapters",
            "Installation Kit"
        ],

        specifications: [
            {
                icon: "fa-solid fa-box-open",
                title: "Category",
                value: "Complete Kit"
            },
            {
                icon: "fa-solid fa-plug",
                title: "Connectors",
                value: "BNC & DC"
            },
            {
                icon: "fa-solid fa-toolbox",
                title: "Installation",
                value: "Professional"
            },
            {
                icon: "fa-solid fa-screwdriver-wrench",
                title: "Accessories",
                value: "Multiple"
            },
            {
                icon: "fa-solid fa-circle-check",
                title: "Quality",
                value: "Premium"
            },
            {
                icon: "fa-solid fa-shield-halved",
                title: "Warranty",
                value: "1 Year"
            }
        ]
    }

};


/*==========================================================
                    DOM ELEMENTS
==========================================================*/

const modal = document.getElementById("productModal");

const modalImage = document.getElementById("modalProductImage");

const modalBadge = document.getElementById("modalBadge");

const modalTitle = document.getElementById("modalProductTitle");

const modalDescription = document.getElementById("modalProductDescription");

const modalFeatures = document.getElementById("modalFeatures");

const specGrid = document.getElementById("specGrid");

const closeBtn = document.getElementById("closeModal");

const overlay = document.querySelector(".modal-overlay");

const buttons = document.querySelectorAll(".view-details");


/*==========================================================
                    OPEN MODAL
==========================================================*/

buttons.forEach(button=>{

    button.addEventListener("click",function(e){

        e.preventDefault();

        const product=this.dataset.product;

        const data=products[product];

        if(!data) return;

        modalImage.src=data.image;

        modalImage.alt=data.title;

        modalBadge.textContent=data.badge;

        modalTitle.textContent=data.title;

        modalDescription.textContent=data.description;

        createFeatures(data.features);

        createSpecifications(data.specifications);

        modal.classList.add("active");

        document.body.style.overflow="hidden";

    });

});

/*==========================================================
                GENERATE FEATURES
==========================================================*/

function createFeatures(features){

    modalFeatures.innerHTML="";

    features.forEach(feature=>{

        modalFeatures.innerHTML+=`

            <li>

                <i class="fa-solid fa-circle-check"></i>

                <span>${feature}</span>

            </li>

        `;

    });

}


/*==========================================================
            GENERATE SPECIFICATIONS
==========================================================*/

function createSpecifications(specifications){

    specGrid.innerHTML="";

    specifications.forEach(spec=>{

        specGrid.innerHTML+=`

            <div class="spec-item">

                <i class="${spec.icon}"></i>

                <h4>${spec.title}</h4>

                <p>${spec.value}</p>

            </div>

        `;

    });

}

/*==========================================================
                    CLOSE MODAL
==========================================================*/

function closeModal(){

    modal.classList.remove("active");

    document.body.style.overflow="";

}


/*==========================================================
                    EVENTS
==========================================================*/

closeBtn.addEventListener("click",closeModal);

overlay.addEventListener("click",closeModal);

document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        closeModal();

    }

});
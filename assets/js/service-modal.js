const services = {

    installation:{

        title:"CCTV Installation",

        tag:"Professional Installation",

        image:"assets/images/services/cctv-installation.jpg",

        description:"Professional CCTV installation for homes, offices, apartments and commercial buildings with neat cabling and complete configuration.",

        features:[

            "HD & 4K Cameras",

            "IP Camera Installation",

            "Night Vision Setup",

            "Remote Mobile Viewing",

            "DVR / NVR Configuration"

        ]

    },

    repair:{

        title:"CCTV Repair",

        tag:"Repair Service",

        image:"assets/images/services/cctv-repair.jpg",

        description:"Fast diagnosis and repair of CCTV systems, DVRs, NVRs and surveillance accessories.",

        features:[

            "Camera Repair",

            "DVR Repair",

            "Power Issues",

            "Cable Replacement",

            "Signal Troubleshooting"

        ]

    },

    maintenance:{

        title:"CCTV Maintenance",

        tag:"Maintenance",

        image:"assets/images/services/cctv-maintenance.jpg",

        description:"Regular preventive maintenance to keep your CCTV system performing at its best.",

        features:[

            "Camera Cleaning",

            "Health Check",

            "Software Updates",

            "Storage Check",

            "Performance Testing"

        ]

    },

    dvr:{

        title:"DVR / NVR Installation",

        tag:"Recorder Setup",

        image:"assets/images/services/dvr.jpg",

        description:"Complete DVR and NVR installation with secure remote access and recording configuration.",

        features:[

            "Remote Viewing",

            "Cloud Backup",

            "Hard Disk Installation",

            "Network Setup",

            "Mobile App Setup"

        ]

    },

    wifi:{

        title:"Wi-Fi Camera Setup",

        tag:"Wireless CCTV",

        image:"assets/images/services/wifi-camera.jpg",

        description:"Wireless security camera installation with smartphone connectivity.",

        features:[

            "Wi-Fi Configuration",

            "Cloud Storage",

            "Motion Detection",

            "Mobile Alerts",

            "Live Monitoring"

        ]

    },

    amc:{

        title:"Annual Maintenance",

        tag:"AMC Service",

        image:"assets/images/services/amc.jpg",

        description:"Affordable Annual Maintenance Contracts with priority technical support.",

        features:[

            "Routine Inspection",

            "Free Servicing",

            "Priority Support",

            "Health Reports",

            "Emergency Visits"

        ]

    },

    home:{

        title:"Home Security",

        tag:"Residential",

        image:"assets/images/services/home-security.jpg",

        description:"Complete CCTV security solutions designed for homes and apartments.",

        features:[

            "Indoor Cameras",

            "Outdoor Cameras",

            "Night Vision",

            "Mobile Access",

            "Family Safety"

        ]

    },

    office:{

        title:"Office Security",

        tag:"Office Solution",

        image:"assets/images/services/office-security.jpg",

        description:"Professional office surveillance systems for employees and assets.",

        features:[

            "Employee Monitoring",

            "Entry Recording",

            "Visitor Tracking",

            "Network Cameras",

            "Remote Access"

        ]

    },

    commercial:{

        title:"Commercial Security",

        tag:"Commercial",

        image:"assets/images/services/commercial-security.jpg",

        description:"Advanced surveillance solutions for retail stores, warehouses and commercial properties.",

        features:[

            "Warehouse CCTV",

            "Retail Monitoring",

            "Parking Surveillance",

            "24/7 Recording",

            "Central Monitoring"

        ]

    }

};

const modal = document.getElementById("serviceModal");

const modalImage = document.getElementById("modalImage");

const modalTitle = document.getElementById("modalTitle");

const modalTag = document.getElementById("modalTag");

const modalDescription = document.getElementById("modalDescription");

const modalFeatures = document.getElementById("modalFeatures");

const closeBtn = document.querySelector(".modal-close");

const overlay = document.querySelector(".modal-overlay");

const buttons = document.querySelectorAll(".service-btn");


buttons.forEach(button=>{

    button.addEventListener("click",function(e){

        e.preventDefault();

        const service=this.dataset.service;

        const data=services[service];

        modalImage.src=data.image;

        modalTitle.textContent=data.title;

        modalTag.textContent=data.tag;

        modalDescription.textContent=data.description;

        modalFeatures.innerHTML="";

        data.features.forEach(feature=>{

            modalFeatures.innerHTML+=`

            <li>

                <i class="fa-solid fa-circle-check"></i>

                ${feature}

            </li>

            `;

        });

        modal.classList.add("active");

        document.body.style.overflow="hidden";

    });

});

function closeModal(){

    modal.classList.remove("active");

    document.body.style.overflow="";

}

closeBtn.addEventListener("click",closeModal);

overlay.addEventListener("click",closeModal);

document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        closeModal();

    }

});
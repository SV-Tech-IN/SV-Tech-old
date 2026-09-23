/*==========================================================
        CATEGORY NAVIGATION
==========================================================*/

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(card=>{

    card.addEventListener("click",()=>{

        const target = card.dataset.target;

        document.getElementById(target).scrollIntoView({

            behavior:"smooth",

            block:"start"

        });

    });

});

/*==========================================================
                PREMIUM LIGHTBOX
==========================================================*/

const galleryItems = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("galleryLightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxCategory = document.getElementById("lightboxCategory");

const currentImage = document.getElementById("currentImage");

const totalImages = document.getElementById("totalImages");

const prevBtn = document.querySelector(".prev");

const nextBtn = document.querySelector(".next");

const closeBtn = document.querySelector(".lightbox-close");

let currentIndex = 0;

totalImages.textContent = galleryItems.length;

function showImage(index){

    const img = galleryItems[index];

    lightboxImage.src = img.src;

    lightboxTitle.textContent = img.dataset.title || img.alt;

    lightboxCategory.textContent = img.dataset.category || "";

    currentImage.textContent = index + 1;

}

galleryItems.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        currentIndex=index;

        showImage(currentIndex);

        lightbox.classList.add("active");

    });

});

nextBtn.onclick=()=>{

    currentIndex=(currentIndex+1)%galleryItems.length;

    showImage(currentIndex);

};

prevBtn.onclick=()=>{

    currentIndex=(currentIndex-1+galleryItems.length)%galleryItems.length;

    showImage(currentIndex);

};

closeBtn.onclick=()=>{

    lightbox.classList.remove("active");

};

lightbox.addEventListener("click",(e)=>{

    if(e.target.classList.contains("lightbox-overlay")){

        lightbox.classList.remove("active");

    }

});

document.addEventListener("keydown",(e)=>{

    if(!lightbox.classList.contains("active")) return;

    if(e.key==="Escape") closeBtn.click();

    if(e.key==="ArrowRight") nextBtn.click();

    if(e.key==="ArrowLeft") prevBtn.click();

});
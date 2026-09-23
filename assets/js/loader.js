// =========================================
// VS TECH Premium Loader
// =========================================

window.addEventListener("load", () => {

    const loader = document.getElementById("preloader");

    setTimeout(() => {

        loader.classList.add("hide");

        document.body.style.overflow = "auto";

    },1800);

});
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        const isActive = item.classList.contains("active");

        faqItems.forEach(faq => {

            faq.classList.remove("active");

            faq.querySelector(".faq-answer").style.maxHeight = null;

        });

        if (!isActive) {

            item.classList.add("active");

            item.querySelector(".faq-answer").style.maxHeight =
                item.querySelector(".faq-answer").scrollHeight + "px";

        }

    });

});
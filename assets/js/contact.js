function sendToWhatsApp() {

    const name = document.querySelector('input[placeholder="Full Name"]').value.trim();

    const phone = document.querySelector('input[placeholder="Phone Number"]').value.trim();

    const email = document.querySelector('input[placeholder="Email Address"]').value.trim();

    const service = document.querySelector('.form-select').value;

    const message = document.querySelector('textarea').value.trim();

    if (name === "" || phone === "") {

        alert("Please enter your Name and Phone Number.");

        return;

    }

    const whatsappMessage =
`Hello VS Tech CCTV Solutions,

*New Enquiry*

👤 Name: ${name}

📞 Phone: ${phone}

📧 Email: ${email}

🛠 Service: ${service}

💬 Message:
${message}`;

    const whatsappNumber = "919876543210"; // Replace with your WhatsApp number

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank");

}
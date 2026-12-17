
console.log("Welcome to my Portfolio Website!");

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to: " + link.textContent);
    });
});


// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("visitorName").value;
        const email = document.getElementById("visitorEmail").value;
        const subject = document.getElementById("visitorSubject").value;
        const message = document.getElementById("visitorMessage").value;

        const emailBody =
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message;

        const mailtoLink =
            "mailto:Sapna12126162@gmail.com" +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(emailBody);

        document.getElementById("formStatus").textContent =
            "Opening your email application...";

        window.location.href = mailtoLink;

    });

}

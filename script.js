// DARK / LIGHT MODE

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeButton.innerHTML = "☾";

    } else {

        themeButton.innerHTML = "☀";

    }

});


// ABOUT ME INTERACTION

function showMessage() {

    const message = document.getElementById("message");

    message.innerHTML =
        "Thank you for visiting my portfolio! I am continuously learning and improving my technical skills.";

}


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Thank you, " +
        name +
        "! Your message has been received."
    );

    contactForm.reset();

});
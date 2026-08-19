const form = document.getElementById("newsletterForm");
const email = document.getElementById("email");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (email.value.trim() === "") {
        message.textContent = "Please enter your email.";
        return;
    }

    message.textContent = "You're subscribed! We'll keep you updated.";
    email.value = "";
});


                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    
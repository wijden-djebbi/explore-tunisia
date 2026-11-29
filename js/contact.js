const formContact = document.getElementById("form-contact");

formContact.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("contact-nom").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const sujet = document.getElementById("sujet").value.trim();
    const message = document.getElementById("message").value.trim();

    if (nom === "" || email === "" || sujet === "" || message === "") {
        alert("Veuillez remplir tous les champs du formulaire.");
        return;
    }

    const nouveauMessage = {
        nom: nom,
        email: email,
        sujet: sujet,
        message: message
    };

    const messages = JSON.parse(localStorage.getItem("exploreTunisia_messages")) || [];
    messages.push(nouveauMessage);
    localStorage.setItem("exploreTunisia_messages", JSON.stringify(messages));

    alert("Merci " + nom + ", votre message a bien été envoyé !");
    formContact.reset();
});
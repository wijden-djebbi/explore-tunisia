const form = document.getElementById("form-reservation");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const destination = document.getElementById("destination").value;
    const formule = document.getElementById("formule").value;
    const hebergement = document.getElementById("hebergement").value;
    const dateDepart = document.getElementById("date-depart").value;
    const personnes = document.getElementById("personnes").value;
    const telephone = document.getElementById("telephone").value.trim();
    const nomComplet = document.getElementById("nom-complet").value.trim();
    const email = document.getElementById("email").value.trim();
    const remarques = document.getElementById("remarques").value.trim();

    if (destination === "" || formule === "" || hebergement === "" || dateDepart === "") {
        alert("Veuillez remplir tous les champs obligatoires.");
        return;
    }

    if (nomComplet === "" || telephone === "" || email === "") {
        alert("Veuillez renseigner votre nom, téléphone et e-mail.");
        return;
    }

    const reservation = {
        destination: destination,
        formule: formule,
        hebergement: hebergement,
        dateDepart: dateDepart,
        personnes: personnes,
        telephone: telephone,
        nomComplet: nomComplet,
        email: email,
        remarques: remarques
    };

    const reservations = JSON.parse(localStorage.getItem("exploreTunisia_reservations")) || [];
    reservations.push(reservation);
    localStorage.setItem("exploreTunisia_reservations", JSON.stringify(reservations));

    alert("Merci " + nomComplet + ", votre réservation a bien été enregistrée !");
    form.reset();
});
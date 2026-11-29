const inputDestination = document.querySelector(".barre-recherche input[type='text']");
const btnRecherche = document.querySelector(".btn-recherche");

btnRecherche.addEventListener("click", function (event) {
    event.preventDefault();

    const destination = inputDestination.value.trim().toLowerCase();

    if (destination === "") {
        alert("Veuillez écrire une destination.");
        return;
    }

    if (destination === "beja" || destination === "béja") {
        window.location.href = "beja.html";
    } else if (destination === "jendouba") {
        window.location.href = "jendouba.html";
    } else if (destination === "nabeul") {
        window.location.href = "nabeul.html";
    } else if (destination === "tozeur") {
        window.location.href = "tozeur.html";
    } else if (destination === "tunis") {
        window.location.href = "tunis.html";
    } else {
        window.location.href = "circuits.html";
    }
});
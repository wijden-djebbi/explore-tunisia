// 1. Afficher ou masquer le mot de passe
const inputPassword = document.getElementById("login-password");
const btnToggle = document.getElementById("toggle-password");

btnToggle.addEventListener("click", function () {
    if (inputPassword.type === "password") {
        inputPassword.type = "text";
    } else {
        inputPassword.type = "password";
    }
});

// 2. Inscription (Sign up)
const formRegister = document.getElementById("form-register");

formRegister.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("register-nom").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value.trim();

    if (nom === "" || email === "" || password === "") {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    const compte = {
        nom: nom,
        email: email,
        password: password
    };

    localStorage.setItem("exploreTunisia_compte", JSON.stringify(compte));

    alert("Compte créé avec succès ! Vous pouvez maintenant vous connecter.");
    formRegister.reset();
});

// 3. Connexion (Sign in)
const formLogin = document.getElementById("form-login");

formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = inputPassword.value.trim();

    if (email === "" || password === "") {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    const compteEnregistre = JSON.parse(localStorage.getItem("exploreTunisia_compte"));

    if (compteEnregistre !== null && compteEnregistre.email === email && compteEnregistre.password === password) {
        alert("Connexion réussie ! Bienvenue " + compteEnregistre.nom);
        formLogin.reset();
    } else {
        alert("E-mail ou mot de passe incorrect.");
    }
});
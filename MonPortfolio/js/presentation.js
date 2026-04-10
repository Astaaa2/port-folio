// Fichier : js/presentation.js

// Fonction pour faire apparaître les éléments au scroll
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150; // Distance avant que l'élément apparaisse

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Écoute de l'événement scroll
window.addEventListener("scroll", reveal);

// Lancer une fois au chargement pour afficher les éléments déjà visibles
reveal();
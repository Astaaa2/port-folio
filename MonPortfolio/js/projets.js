// Fichier : js/projets.js

document.addEventListener('DOMContentLoaded', () => {
    
    // On sélectionne tous les éléments qui ont la classe "reveal"
    const reveals = document.querySelectorAll('.reveal');

    // On crée un "Observateur" (C'est une API moderne du navigateur)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Si l'élément est visible dans l'écran
            if (entry.isIntersecting) {
                // On ajoute la classe "active" qui déclenche le CSS
                entry.target.classList.add('active');
                
                // (Optionnel) On arrête d'observer une fois apparu pour économiser des ressources
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // L'animation se lance quand 10% de l'élément est visible
    });

    // On lance l'observation sur chaque projet
    reveals.forEach(element => {
        observer.observe(element);
    });
});
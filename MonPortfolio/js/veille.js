// REMPLACE TOUT LE CONTENU DE TON FICHIER veille.js PAR CECI

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. APPARITION DES ÉLÉMENTS AU SCROLL ---
    // On cible toutes les balises qui ont la classe "reveal"
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Si la carte entre dans l'écran, on lance l'animation d'apparition
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.15 }); // Se déclenche quand 15% de l'élément est visible
    
    reveals.forEach(element => observer.observe(element));

    // --- 2. CORRECTION DU MENU NAV (SCROLLSPY BUG FIX) ---
    // On cible les grandes sections et les liens du menu
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.side-nav ul li a');

    // On écoute la molette de la souris
    window.addEventListener('scroll', () => {
        let current = '';
        
        // On vérifie sur quelle section on se trouve actuellement
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Ajustement pour déclencher le changement un peu avant le milieu de l'écran
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });
        
        // On retire la surbrillance de tous les liens...
        navLinks.forEach(link => {
            link.classList.remove('active');
            // ...et on ajoute la surbrillance uniquement au lien de la section active
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

});
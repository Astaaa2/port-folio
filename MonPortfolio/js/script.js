// On attend que toute la page HTML soit chargée avant de lancer le script
document.addEventListener('DOMContentLoaded', () => {
    
    // On cible l'élément HTML où le texte va s'écrire
    const textElement = document.getElementById('typewriter');
    
    // Le texte qu'on veut animer
    const textToType = "PIERRE MACUH"; 
    
    // Un compteur pour savoir à quelle lettre on est
    let index = 0;

    // Fonction qui écrit le texte lettre par lettre
    function typeText() {
        // Tant qu'on n'a pas atteint la fin du mot
        if (index < textToType.length) {
            // On ajoute la lettre actuelle à l'élément
            textElement.innerHTML += textToType.charAt(index);
            index++;
            // On rappelle la fonction après 150 millisecondes (vitesse de frappe)
            setTimeout(typeText, 150);
        }
    }

    // On vérifie que l'élément existe bien sur la page, puis on lance l'animation
    if(textElement) {
        typeText();
    }
});
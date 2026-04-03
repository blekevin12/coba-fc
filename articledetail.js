document.addEventListener("DOMContentLoaded", function() {
    // Récupère l'ID dans l'URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    // Cherche l'article correspondant
    const article = articles.find(a => a.id == id);

    // Récupère le container
    const container = document.getElementById("article-detail");

    if(container) { // Vérifie que le container existe
        if(article) {
            // Affiche le contenu de l'article
            container.innerHTML = `
                <h2>${article.titre}</h2>
                <img src="${article.image}" class="img-fluid mb-3" alt="${article.titre}">
                <p><strong>${article.categorie}</strong> | ${article.date}</p>
                <div>${article.contenu}</div>
                <a href="actualite.html" class="btn btn-secondary mt-3">Retour à toutes les actualités</a>
            `;
        } else {
            // Message si l'article n'existe pas
            container.innerHTML = "<p>Article introuvable.</p>";
        }
    }

    // Gestion du scroll pour la navbar
    window.addEventListener("scroll", function() {
        const navbar = document.getElementById("navbar");
        if(navbar) {
            if(window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        }
    });
});
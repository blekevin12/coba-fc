window.addEventListener("scroll", function() {

  let navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

});


const articles = [
  {
    id: 0,
    image: "article.jpeg",
    categorie: "ÉQUIPE U17",
    date: "2026-03-12",
    titre: "La présence d’un pensionnaire de l’académie U17 en sélection ivoirienne U17 🇨🇮⚽",
    contenu: `
    La présence d’un pensionnaire de l’académie U17 en sélection ivoirienne U17 &#x1F1E8;&#x1F1EE;⚽

Le club est fier d’annoncer la sélection de <u>KONE MOHAMED</u> en équipe nationale ivoirienne U17. Cette convocation représente une grande reconnaissance du travail accompli par le joueur, mais aussi par l’ensemble de l’académie.

Grâce à sa détermination, son talent et son sérieux lors des entraînements et des compétitions, ce jeune joueur a su attirer l’attention des recruteurs de la sélection nationale. Sa convocation est une étape importante dans son parcours sportif et une opportunité exceptionnelle de représenter son pays.

Cette sélection est également une source de fierté pour l’académie, qui travaille chaque jour pour former des jeunes talents capables d’évoluer au plus haut niveau. Elle démontre que le travail de formation, la discipline et l’encadrement portent leurs fruits.

Pour le club, voir l’un de ses jeunes représenter la Côte d’Ivoire au niveau U17 est un honneur et une motivation supplémentaire pour continuer à accompagner les jeunes joueurs dans leur développement sportif et personnel.

Nous adressons nos félicitations à ce jeune talent et lui souhaitons beaucoup de succès sous les couleurs de la sélection ivoirienne.

Le club continuera à soutenir et à encourager ses jeunes talents dans leur progression vers l’excellence. 🇨🇮🔥⚽
    `
  },
  {
    id: 1,
    image: "image/uuu.jpeg",
    categorie: "ÉQUIPE PRO",
    date: "2026-03-01",
    titre: "COBA FC vs IVOIRE CLUB, LES STATISTIQUES",
    contenu: "Un résumé complet des stats et performances de chaque joueur."
  },
  {
    id: 2,
    image: "image/effectif.png",
    categorie: "ÉQUIPE U17",
    date: "2026-03-01",
    titre: "U17 : COMPOSITION ÉQUIPE",
    contenu: "Les jeunes joueurs alignés pour le match à venir."
  },
  {
    id: 3,
    image: "image/uuu.jpeg",
    categorie: "FORMATION",
    date: "2026-03-10",
    titre: "NOUVEL ARTICLE IMPORTANT",
    contenu: "Description détaillée du nouvel article avec HTML autorisé."
  }
];
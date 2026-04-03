/*NAVIGATION BARRE*/
window.addEventListener("scroll", function() {

  let navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

});

/*base de dnner des joueur*/
const joueurs = {

lossl: {
nom: "Jonas Lössl",
numero: 1,
naissance: "01.02.1989",
nationalite: "Danemark",
taille: "195 cm",
poste: "Gardien",
matchs: 263,
minutes: 23683,
buts: 0,
assists: 0,
jaunes: 15,
rouges: 0,
photo: "imageeffectif/portrait2.png"
},

kounde: {
nom: "DIALLO KARIM",
numero: 23,
naissance: "12.11.2006",
nationalite: "IVOIRIENNE",
taille: "178 cm",
poste: "Défenseur",
matchs: 12,
minutes: 980,
buts: 5,
assists: 7,
jaunes: 10,
rouges: 1,
photo: "imageeffectif/portrait12.png"
}

};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const joueur = joueurs[id];

document.getElementById("nom").textContent = "#" +joueur.numero + " " + joueur.nom;
document.getElementById("photo").src = joueur.photo;

document.getElementById("naissance").textContent = joueur.naissance;
document.getElementById("nationalite").textContent = joueur.nationalite;
document.getElementById("taille").textContent = joueur.taille;
document.getElementById("poste").textContent = joueur.poste;

document.getElementById("matchs").textContent = joueur.matchs;
document.getElementById("minutes").textContent = joueur.minutes;
document.getElementById("buts").textContent = joueur.buts;
document.getElementById("assists").textContent = joueur.assists;
document.getElementById("jaunes").textContent = joueur.jaunes;
document.getElementById("rouges").textContent = joueur.rouges;
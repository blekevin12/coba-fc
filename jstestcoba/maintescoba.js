

window.addEventListener("scroll", function() {

  let navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

});

var matchDate = new Date("March 15, 2026 16:00:00").getTime();

setInterval(function(){

var now = new Date().getTime();
var distance = matchDate - now;

var days = Math.floor(distance/(1000*60*60*24));
var hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
var minutes = Math.floor((distance%(1000*60*60))/(1000*60));
var seconds = Math.floor((distance%(1000*60))/1000);

document.getElementById("days").innerHTML = days + "" + "j";
document.getElementById("hours").innerHTML = hours +"" + "h";
document.getElementById("minutes").innerHTML = minutes + "" + "m";
document.getElementById("seconds").innerHTML = seconds + "" +"s";

},1000);


/*resutat*/

/* ===== DONNEES MATCHS ===== */
const resultats = [
  {
    competition:"CHAMPIONNAT REGIONAL",
    journee:"J6",
    equipeA:"COBA FC",
    logoA:"image/logo.png",
    scoreA:2,
    scoreB:1,
    equipeB:"ASSEC",
    logoB:"image/equipe5.png",
    date:"2026-07-20",
    heure:"16h"
  },
  {
    competition:"CHAMPIONNAT REGIONAL",
    journee:"J5",
    equipeA:"COBA FC",
    logoA:"image/logo.png",
    scoreA:0,
    scoreB:0,
    equipeB:"AFAD",
    logoB:"image/equipe5.png",
    date:"2026-07-15",
    heure:"18h"
  },
  {
    competition:"CHAMPIONNAT REGIONAL",
    journee:"J4",
    equipeA:"SOA",
    logoA:"image/logo.png",
    scoreA:3,
    scoreB:2,
    equipeB:"SAN PEDRO",
    logoB:"image/equipe5.png",
    date:"2026-07-10",
    heure:"16h"
  },
  {
    competition:"CHAMPIONNAT REGIONAL",
    journee:"J4",
    equipeA:"SOA",
    logoA:"image/equipe5.png",
    scoreA:3,
    scoreB:2,
    equipeB:"SAN PEDRO",
    logoB:"image/logo.png",
    date:"2026-07-10",
    heure:"16h"
  },

];

/* ===== TRI : PLUS RECENT EN PREMIER ===== */
resultats.sort((a,b)=> new Date(b.date) - new Date(a.date));

/* ===== AFFICHAGE ===== */
const slider = document.getElementById("resultsSliders");

resultats.forEach((match,index)=>{
  const card = document.createElement("div");
  card.className="boxprochainmatch text-center";

  card.innerHTML=`
    <h4>${match.competition}</h4>
    <h6>${match.journee}</h6>

    ${index===0 ? '<span style="background:#28a745;color:white;padding:4px 10px;border-radius:20px;font-size:12px;">MATCH RÉCENT</span>' : ''}

    <div class="match-teams">
      <div class="team">
        <img src="${match.logoA}">
        <p>${match.equipeA}</p>
      </div>

      <span class="score">${match.scoreA} - ${match.scoreB}</span>

      <div class="team">
        <img src="${match.logoB}">
        <p>${match.equipeB}</p>
      </div>
    </div>

    <h6>${formatDate(match.date)}</h6>
    <h6>${match.heure}</h6>
  `;

  slider.appendChild(card);
});

/* ===== FORMAT DATE ===== */
function formatDate(dateStr){
  const d = new Date(dateStr);
  return d.toLocaleDateString("fr-FR",{
    day:"2-digit",
    month:"long",
    year:"numeric"
  });
}

/* ===== CONTROLES SLIDER ===== */
document.querySelector(".results-next").onclick=()=>{
  slider.scrollBy({left:320,behavior:"smooth"});
};

document.querySelector(".results-prev").onclick=()=>{
  slider.scrollBy({left:-320,behavior:"smooth"});
};




/*TABLEAU CLASSEMENT*/

const equipes = [
  { club: "COBA FC", logo: "image/logo.png", j: 24, pts: 78, diff: 33 },
  { club: "PSG A", logo: "image/equipe5.png", j: 24, pts: 70, diff: 38 },
  { club: "PSG B", logo: "image/equpe.png", j: 24, pts: 59, diff: 39 },
  { club: "PSG C", logo: "image/equipe5.png", j: 24, pts: 70, diff: 38 },
  { club: "PSG D", logo: "image/equipe9.png", j: 24, pts: 70, diff: 38 },
  { club: "PSG E", logo: "image/equipe8.png", j: 24, pts: 70, diff: 38 },
  { club: "PSG F", logo: "image/equipe7.png", j: 24, pts: 70, diff: 38 },
  { club: "PSG G", logo: "image/equipe6.png", j: 24, pts: 70, diff: 38 },
  { club: "PSG H", logo: "image/equipe10.png", j: 24, pts: 70, diff: 38 },
  { club: "PSG I", logo: "image/equipe2.png", j: 24, pts: 70, diff: 38 },
  { club: "PSG J", logo: "image/equipe3.png", j: 24, pts: 70, diff: 38 },
  { club: "PSG K", logo: "image/equipe5.png", j: 24, pts: 70, diff: 38 }
];

// 🔽 Trier automatiquement par points puis différence de buts
equipes.sort((a, b) => {
  if (b.pts !== a.pts) return b.pts - a.pts;
  return b.diff - a.diff;
});

const tbody = document.getElementById("classement-body");

equipes.forEach((equipe, index) => {
  const row = document.createElement("tr");

  // 🟦 Ligne bleue si COBA FC
  if (equipe.club.toLowerCase() === "coba fc") {
  row.classList.add("table-primary");
}

  row.innerHTML = `
    <td>${index + 1}</td>
    <td class="d-flex align-items-center gap-2">
      <img src="${equipe.logo}" width="35">
      ${equipe.club}
    </td>
    <td>${equipe.j}</td>
    <td>${equipe.pts}</td>
    <td>${equipe.diff > 0 ? '+' : ''}${equipe.diff}</td>
  `;

  tbody.appendChild(row);
});


/* ACTUALITE */
document.addEventListener("DOMContentLoaded", function() {
    const containerAccueil = document.getElementById("actu-accueil");

    if(containerAccueil && typeof articles !== "undefined") {
        const articlesRecents = articles.sort((a,b) => new Date(b.date) - new Date(a.date));

        articlesRecents.slice(0,6).forEach(article => {
            containerAccueil.innerHTML += `
                <div class="col-md-6 col-lg-4">
                    <a href="article.html?id=${article.id}" class="card-link">
                        <div class="card w-100 h-100">
                            <img src="${article.image}" class="card-img-top">
                            <div class="card-body text-center">
                                <span class="badge bg-success">${article.categorie}</span>
                                <p class="text-muted">${article.date}</p>
                                <h6>${article.titre}</h6>
                            </div>
                        </div>
                    </a>
                </div>
            `;
        });
    }
});
 
/*BOUTIQUE*/

(function(){
  const shopSlider = document.getElementById("shopSlider");
  const next = document.querySelector(".shop-next");
  const prev = document.querySelector(".shop-prev");

  next.onclick = () => {
    shopSlider.scrollBy({left:240, behavior:"smooth"});
  };

  prev.onclick = () => {
    shopSlider.scrollBy({left:-240, behavior:"smooth"});
  };
})();





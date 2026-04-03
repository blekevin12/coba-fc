/*NAVIGATION BARRE*/
window.addEventListener("scroll", function() {

  let navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

});



const matchs = [
  {
    competition:"CHAMPIONNAT REGIONAL",
    journee:"J7",
    equipeA:"COBA FC",
    logoA:"image/logo.png",
    equipeB:"AFAD",
    logoB:"image/equipe5.png",
    date:"2026-07-28",
    heure:"16h",
    joue:false
  },
  {
    competition:"CHAMPIONNAT REGIONAL",
    journee:"J7",
    equipeA:"COBA FC",
    logoA:"image/logo.png",
    equipeB:"AFAD",
    logoB:"image/equipe5.png",
    date:"2026-07-28",
    heure:"16h",
    joue:false
  },
  {
    competition:"CHAMPIONNAT REGIONAL",
    journee:"J7",
    equipeA:"COBA FC",
    logoA:"image/logo.png",
    equipeB:"AFAD",
    logoB:"image/equipe5.png",
    date:"2026-07-28",
    heure:"16h",
    joue:false
  },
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
    heure:"16h",
    joue:true
  },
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
    heure:"16h",
    joue:true
  },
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
    heure:"16h",
    joue:true
  },
];

const boxAVenir = document.getElementById("matchsAVenir");
const boxJoues  = document.getElementById("matchsJoues");

matchs.forEach(match=>{
  const card = document.createElement("div");
  card.className="col-12 col-md-6 col-lg-4";

  if(match.joue){
    card.innerHTML = `
      <div class="boxprochainmatch text-center">
        <h4>${match.competition}</h4>
        <h6>${match.journee}</h6>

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

        <h6>${match.date}</h6>
        <h6>${match.heure}</h6>
      </div>
    `;
    boxJoues.appendChild(card);
  } else {
    card.innerHTML = `
      <div class="boxprochainmatch text-center">
        <h4>${match.competition}</h4>
        <h6>${match.journee}</h6>

        <div class="match-teams">
          <div class="team">
            <img src="${match.logoA}">
            <p>${match.equipeA}</p>
          </div>

          <span>VS</span>

          <div class="team">
            <img src="${match.logoB}">
            <p>${match.equipeB}</p>
          </div>
        </div>

        <h6>${match.date}</h6>
        <h6>${match.heure}</h6>
      </div>
    `;
    boxAVenir.appendChild(card);
  }
});
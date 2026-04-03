const containerPage = document.getElementById("actu-page");

articles
  .sort((a,b) => new Date(b.date) - new Date(a.date))
  .forEach(article => {

    const extrait = article.contenu.replace(/<[^>]*>?/gm, '').slice(0,100) + "...";

    containerPage.innerHTML += `
  <div class="col-md-6 col-lg-4 mb-4">
    <a href="article.html?id=${article.id}" class="card-link">
      <div class="card h-100">
        <img src="${article.image}" class="card-img-top">
        <div class="card-body">
          <span class="badge bg-success">${article.categorie}</span>
          <p class="text-muted">${article.date}</p>
          <h6>${article.titre}</h6>
          <p class="article-content">${extrait}</p>
          <span class="btn btn-sm btn-primary">
            Lire la suite
          </span>
        </div>
      </div>
    </a>
  </div>
`;
  });
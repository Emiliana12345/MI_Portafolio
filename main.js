const usuario = "Emiliana12345"; 
const perfil = document.getElementById("perfil");
const reposContainer = document.getElementById("repos");
const followersContainer = document.getElementById("followers");


fetch(`https://api.github.com/users/${usuario}`)
  .then(res => res.json())
  .then(data => {
    perfil.innerHTML = `
      <img src="${data.avatar_url}">
      <h1>${data.name || data.login}</h1>
      <p>${data.bio || ""}</p>
      <p>📍 ${data.location || "Sin ubicación"}</p>
    `;
  })
.catch(error => console.error('Error perfil:', error));


const repoURL = `https://api.github.com/users/${usuario}/repos?sort=updated&direction=desc&per_page=10&type=owner`;

  fetch(repoURL)
    .then(response => response.json())
    .then(repos => {
      reposContainer.innerHTML = '';
      repos.forEach(repo => {
        reposContainer.innerHTML += `
          <article class="repo-card">
            <h3>${repo.name}</h3>
            <p>${repo.description || 'Sin descripción'}</p>
            <div class="repo-info">
              ⭐ ${repo.stargazers_count}
            </div>
            <a href="${repo.html_url}" target="_blank">Ver repositorio</a>
          </article>
        `;
      });
    })
.catch(error => console.error('Error repos:', error));


fetch(`https://api.github.com/users/${usuario}/followers?per_page=5`)
  .then(res => res.json())
  .then(followers => {
    followers.forEach(user => {
      const img = document.createElement("img");
      img.src = user.avatar_url;
      followersContainer.appendChild(img);
    });
  })
.catch(error => console.error('Error followers:', error));
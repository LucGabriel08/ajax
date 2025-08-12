document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.querySelector('#name');
    const usernameElement = document.querySelector('#username');
    const avatarElement = document.querySelector('#avatar');
    const reposElement = document.querySelector('#repos');
    const followersElement = document.querySelector('#followers');
    const followingElement = document.querySelector('#following');
    const linkElement = document.querySelector('#link'); 

    fetch('https://api.github.com/users/LucGabriel08')
    .then(function(res) {
        if (!res.ok) throw new Error("Erro na API");
        return res.json();
    })
    .then(function(json) {
        nameElement.textContent = json.name || "Não informado"; 
        usernameElement.textContent = `@${json.login}`;
        avatarElement.src = json.avatar_url; 
        reposElement.textContent = json.public_repos; 
        followersElement.textContent = json.followers;
        followingElement.textContent = json.following;
        linkElement.href = json.html_url; 
        linkElement.textContent = "Ver perfil no GitHub";
    })
    .catch(function(error) {
        console.error("Erro:", error);
        
    });
});
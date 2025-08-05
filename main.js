document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.querySelectorAll('#name');
    const usernameElement = document.querySelectorAll('#username');
    const avatarELement = document.querySelectorAll('#avatar');
    const reposiElement = document.querySelectorAll('#reposi');
    const followersElement = document.querySelectorAll('#followers');
    const followingElement = document.querySelectorAll('#following')
    const linksElement = document.querySelectorAll('#links');

    fetch('https://api.github.com/users/LucGabriel08')
    .then(function(res) {
        return res.json();
    })
    .then(function(json) {
        nameElement.innerText = json.name;
        usernameElement.innerText = json.login;
        avatarELement.innerText = json.avatar_url;
        followersElement.innerText = json.followers;
        followingElement.innerText = json.following;
        reposiElement.innerText = json.public_reposi
        linksElement.innerText = json.html_url;
    })
})
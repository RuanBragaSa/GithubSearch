const digitarParaPesquisar = document.getElementById('campo-digitar')
const butaozinho = document.getElementById('pesquisar-btn')
const fotoPerfil = document.getElementById('foto-perfil')
const nomeMaior = document.getElementById('nomeuser')
const loginUser = document.getElementById('user')
const repor = document.getElementById('repositorio')
const temSeguidores = document.getElementById('follower')
const estaSeguindo = document.getElementById('followings')
const toGithub = document.getElementById('ir-para-github')
const divPerfil = document.querySelector(".perfil")
const naoEncontrado = document.querySelector(".naoachou")


butaozinho.addEventListener("click", async() => {

    const usuario = digitarParaPesquisar.value
    console.log(usuario);
    const response = await fetch(`https://api.github.com/users/${usuario}`);
    if (!response.ok) {
        naoEncontrado.style.display = "block"
    } else {
        const data = await response.json();
        fotoPerfil.src = data.avatar_url
        nomeMaior.innerText = data.name
        loginUser.innerText = data.login
        repor.innerText = data.public_repos
        temSeguidores.innerText = data.followers
        estaSeguindo.innerText  = data.following
        toGithub.href = data.html_url
        digitarParaPesquisar.value = ""
        butaozinho.style.display = "none"
        divPerfil.style.display = "block"
        // digitarParaPesquisar.style.background = "purple"
        // digitarParaPesquisar.style.color = "white"
        }
    
})

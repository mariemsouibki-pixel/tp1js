alert("Bienvenue dans notre site web !");

let nom = prompt("Donnez votre nom !");
let ok = confirm("Voulez-vous afficher votre nom sur la page ?");

if (ok === true) {                    
    document.body.innerHTML += `<h1>Bonjour ${nom} !</h1>`;
}
const form = document.querySelector('#form-livre');
const liste = document.querySelector('#liste-livres');
const formMessage = document.querySelector('#form-message');
const listeMessage = document.querySelector("#liste-message");
const champTitre = document.querySelector("#titre");

async function afficherLivres() {
    liste.innerHTML="";
    listeMessage.innerHTML = "";
    const res = await fetch("/api/livres");
    const livres = await res.json();
    if (livres.length === 0) {
        listeMessage.textContent = "Aucun livre enregistré"
    } else {
        for (const l of livres) {
            const li = document.createElement("p");
            li.textContent = l.titre;
            liste.appendChild(li);
        } 
    }
}

async function ajouterLivre(evenement) {
    evenement.preventDefault();
    formMessage.innerHTML = "";
    try {
        const titre = champTitre.value;
        const req = await fetch("/api/livres", {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({titre: titre}),
        })
        if (req.ok) {
            form.reset();
            champTitre.focus();
            formMessage.textContent= "Livre ajouté !"
            afficherLivres();
        } else {
            const erreur = await req.json();
            formMessage.textContent = erreur.message;
        }
    } catch (err) {
        formMessage.textContent = "Erreur interne du serveur"
    }
}

afficherLivres();
form.addEventListener('submit', ajouterLivre);

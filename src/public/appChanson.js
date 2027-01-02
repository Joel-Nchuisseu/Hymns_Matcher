const form = document.querySelector("#form-chanson");
const tab = document.querySelector("#tab-livre");
const tabMessage = document.querySelector("#tab-message");
const formMessage = document.querySelector("#form-message");
const champTitreChanson = document.querySelector("#titre-chanson");
const champNumero = document.querySelector("#numero");

async function afficherLivres() {
    tab.innerHTML = "";
    tabMessage.innerHTML = "";
    try {
        const res = await fetch("/api/livres");
        if (res.ok) {
            const livres = await res.json();
            if (livres.length === 0) { 
                tabMessage.textContent = "Aucun livre enregistré";
            } else {
                for (const l of livres) {
                    const tr = document.createElement("tr");
                    const tdChoix = document.createElement("td");
                    const tdLivre = document.createElement("td");
                    const input = document.createElement("input");
                    input.type = "radio";
                    input.name = "titre-livre";
                    input.value = l.titre;
                    tdChoix.appendChild(input);
                    tdLivre.textContent = l.titre;
                    tr.appendChild(tdChoix);
                    tr.appendChild(tdLivre);
                    tab.appendChild(tr);
                }
            }
        }
    } catch (err) {
        tabMessage.textContent = "Erreur interne du serveur"
    }
}

async function ajouterChanson(event) {
    event.preventDefault();
    formMessage.innerHTML = "";
    try {
        const titreLivre = document.querySelector('input[name="titre-livre"]:checked');
        const titreChanson = champTitreChanson.value.trim();
        const numero = champNumero.value;
        if (titreLivre === null) return alert("Veillez choisir un livre");
        const req = await fetch("/api/chansons", {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({titreLivre: titreLivre.value.trim(), numero: numero, titreChanson: titreChanson}),
        })
        if (req.ok) {
            titreLivre.checked = false;
            form.reset();
            champNumero.focus();
            champTitreChanson.focus();
            formMessage.textContent = "Chanson ajouté !"
        } else {
            const erreur = await req.json();
            formMessage.textContent = erreur.message;
        }
    } catch (err) {
        formMessage.textContent = "Erreur interne du serveur";
        console.log(err);
    }
}

afficherLivres();
form.addEventListener('submit', ajouterChanson);


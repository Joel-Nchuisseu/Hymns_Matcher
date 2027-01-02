const db = require('./database.js');
const simplifierTitre = require('./simplifierTitre.js');

function trouverOuCreerChanson(titre) {
    const titre_simplifie = simplifierTitre(titre);
    const req = db.prepare('SELECT * FROM Chanson WHERE titre_simplifie = ?').get(titre_simplifie);
    if (!req) return db.prepare('INSERT INTO Chanson (titre, titre_simplifie) VALUES (?,?) RETURNING *').get(titre, titre_simplifie);
    return req;
}

function ajouterChanson(idLivre, numero, titre) {
    return transaction(idLivre, numero, titre);
}

const transaction = db.transaction((idLivre, numero, titre) => {
    const idChanson =  trouverOuCreerChanson(titre).id_chanson;
    return db.prepare('INSERT INTO Entree (id_livre, num_chanson, id_chanson) VALUES (?,?,?) RETURNING *').get(idLivre, numero, idChanson);
});

module.exports = ajouterChanson;
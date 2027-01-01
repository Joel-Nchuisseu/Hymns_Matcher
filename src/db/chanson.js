const db = require('./database.js');
const simplifierTitre = require('./simplifierTitre.js');

function trouverOuCreerChanson(titre) {
    const titre_simplifie = simplifierTitre(titre);
    const req = db.prepare('SELECT * FROM Chanson WHERE titre_simplifie = ?').get(titre_simplifie);
    if (!req) return db.prepare('INSERT INTO Chanson (titre, titre_simplifie) VALUES (?) RETURNING id_chanson').get(titre, titre_simplifie);
    return req;
}

function ajouterChanson(idLivre, numero, titre) {
    const transaction = db.transaction((idLivre, numero, titre) => {
        const id_Chanson =  trouverOuCreerChanson(titre);
        return db.prepare('INSERT INTO Entree (id_livre, id_chanson, num_chanson) VALUES (?,?,?) RETURNING *').get(idLivre, id_Chanson, numero);
    });
    transaction(idLivre, numero, titre);
}

module.exports = ajouterChanson;
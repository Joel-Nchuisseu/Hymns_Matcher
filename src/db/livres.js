const db = require('./database.js');

function ajouterLivre(titre) {
    return db.prepare('INSERT INTO Livre (titre) VALUES (?) RETURNING *').get(titre);
}

function getLivres() {
    return db.prepare('SELECT * FROM Livre').all();
}

function getLivre(titre) {
    return db.prepare('SELECT id_livre FROM livre WHERE titre = ?').get(titre);
}

module.exports = {ajouterLivre, getLivres, getLivre};
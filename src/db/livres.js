const db = require('./database.js');

function ajouterLivre(titre) {
    return db.prepare('INSERT INTO Livre (titre) VALUES (?) RETURNING *').get(titre);
}

function getLivres() {
    return db.prepare('SELECT * FROM Livre').all();
}

module.exports = {ajouterLivre, getLivres};
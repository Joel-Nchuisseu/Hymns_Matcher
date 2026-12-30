const { ajouterLivre, getLivres } = require('../db/livres.js');
const express = require('express');
const getDate = require('../db/date.js');
const router = express.Router();

router.get('/', (req,res) => {
    try {
        const resultat = getLivres();
        console.log(`[${getDate()}] Récupération des livres`);
        res.json(resultat);
    } catch (err) {
        res.status(500).json({message: "Erreur lors de la récupération des livres"});
        console.error(`[${getDate()}] Erreur lors de la récupération des livres : ${err}`);
    }
});

router.post('/', (req,res) => {
    const titre = (req.body?.titre || "").trim();
    if (titre === "") return res.status(400).json({message: "Le titre est vide"});
    const resultat = ajouterLivre(titre);
    console.log(`[${getDate()}] Ajout d'un livre : { id_livre: ${resultat.id_livre}, titre: "${resultat.titre}" }`);
    res.status(201).json(resultat);
});

module.exports = router;
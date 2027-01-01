const { ajouterLivre, getLivres } = require('../db/livres.js');
const express = require('express');
const getDate = require('../utils/date.js');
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
    const titre = (req.body?.titre || "");
    if ( typeof titre !== "string" || titre.trim().length > 100 || titre.trim() === "") return res.status(400).json({message: "Le titre est invalide"});
    try {
        const resultat = ajouterLivre(titre.trim());
        console.log(`[${getDate()}] Ajout d'un livre : { id_livre: ${resultat.id_livre}, titre: "${resultat.titre}" }`);
        res.status(201).json(resultat); 
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({message: "Un livre possède déjà ce titre"});
        console.log(`[${getDate()}] Erreur ajout d'un livre : ${err}`);
        return res.status(500).json({message: "Erreur interne du serveur"});
    } 
});

module.exports = router;
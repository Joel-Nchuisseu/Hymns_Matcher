const ajouterChanson = require('../db/chanson.js');
const { getLivre } = require('../db/livres.js');
const express = require('express');
const getDate = require('../utils/date.js');
const router = express.Router();

router.post('/', (req,res) => {
    const titreLivre = (req.body?.titreLivre || "").trim();
    const numero = (parseInt(req.body?.numero) || 0);
    const titreChanson = (req.body?.titreChanson).trim();
    if (typeof titreLivre !== "string" || titreLivre.length > 100 || titreLivre === "") 
        return res.status(400).json({message: "le titre du livre est invalide"});
    if (Number.isNaN(numero) || numero < 1)
        return res.status(400).json({message: "le numéro est invalide"});
    if (typeof titreChanson !== "string" || titreChanson.length > 100 || titreChanson === "") 
        return res.status(400).json({message: "le titre de la chanson est invalide"});
    try {
        const idLivre = getLivre(titreLivre).id_livre;
        if (!idLivre) return res.status().json({message: "ce livre n'existe pas"});
        const resultat = ajouterChanson(idLivre, numero, titreChanson);
        console.log(`[${getDate()}] Ajout d'une chanson : { id_livre: ${resultat.id_livre}, numéro: ${resultat.num_chanson}, id_chanson: ${resultat.id_chanson} }`);
        res.status(201).json(resultat); 
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({message: `La chanson "${titreChanson}" est déjà dans le livre "${titreLivre}"`});
        if (err.code === 'SQLITE_CONSTRAINT_PRIMARYKEY') return res.status(409).json({message: `Une chanson avec le numero ${numero} existe déjà dans le livre "${titreLivre}"`});
        console.log(`[${getDate()}] Erreur ajout d'une chanson : ${err}`);
        return res.status(500).json({message: "Erreur interne du serveur"});
    }
});

module.exports = router;
function simplifierTitre(titre) {
    if (typeof titre !== "string" || titre.trim().length === 0)
        throw new Error("Titre invalide");
    else 
        return titre.trim()
                .replace(/\s+/g, " ")
                .toLowerCase()
                .normalize('NFD')
                .replace(/\p{Diacritic}/gu, '')
                .replaceAll("’", "'")
                .replaceAll("œ", "oe");
}
module.exports = simplifierTitre;

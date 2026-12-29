function simplifierTitre(titre) {
    if (typeof titre !== "string" || titre.trim().length === 0)
        throw new Error("Titre invalide");
    else 
        return titre.replace(/\s+/g, " ")
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/\p{Diacritic}/gu, '')
                    .replaceAll("’", "'")
                    .replaceAll("œ", "oe")
                    .replaceAll(",", '')
                    .replaceAll(".", '')
                    .replaceAll("?", '')
                    .replaceAll("!", '')
                    .trim();
}
module.exports = simplifierTitre;
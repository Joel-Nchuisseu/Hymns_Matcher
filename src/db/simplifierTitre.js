function simplifierTitre(titre) {
    if (typeof titre !== "string" || titre.trim().length === 0)
        throw new Error("Titre invalide");
    else 
        return titre.toLowerCase()
                    .replaceAll("’", "'")
                    .replaceAll("œ", "oe")
                    .replaceAll(",", '')
                    .replaceAll(".", '')
                    .replaceAll("?", '')
                    .replaceAll("!", '')
                    .replace(/\s+/g, " ")
                    .normalize('NFD')
                    .replace(/\p{Diacritic}/gu, '')
                    .trim();
}

module.exports = simplifierTitre;
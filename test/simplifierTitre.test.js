const simplifierTitre = require('../src/db/simplifierTitre.js');

test('Supprimer les espaces au début, a la fin et les doubles espaces', () => {
    expect(simplifierTitre(" Le titre  de la    chanson ")).toBe("le titre de la chanson");
});

test("supprimer les accents", () => {
    expect(simplifierTitre("Un été froid")).toBe("un ete froid");
});

test("Remplacer l'apostrophe", () => {
    expect(simplifierTitre("Un titre avec l’apostrophe")).toBe("un titre avec l'apostrophe");
});

test("Remplacer œ", () => {
    expect(simplifierTitre("Une œuvre parfaite")).toBe("une oeuvre parfaite");
});

test("Supprimer virgule", () => {
    expect(simplifierTitre("Bob, merci beaucoup")).toBe("bob merci beaucoup");
});

test("Supprimer point", () => {
    expect(simplifierTitre("Le titre du livre.")).toBe("le titre du livre");
});

test("Supprimer point d'exclamation", () => {
    expect(simplifierTitre("Je suis content !")).toBe("je suis content");
});

test("Supprimer point d'interogation", () => {
    expect(simplifierTitre("Est-ce que ceci est un titre ?")).toBe("est-ce que ceci est un titre");
});

//ERREUR

test("titre vide", () => {
    expect(() => simplifierTitre("")).toThrow("Titre invalide");
});

test("titre null", () => {
    expect(() => simplifierTitre(null)).toThrow("Titre invalide");
});

test("titre undefined", () => {
    expect(() => simplifierTitre(undefined)).toThrow("Titre invalide");
});

test("titre avec des espaces", () => {
    expect(() => simplifierTitre("       ")).toThrow("Titre invalide");
});
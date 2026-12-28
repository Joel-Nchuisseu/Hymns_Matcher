DROP TABLE IF EXISTS Entree;
DROP TABLE IF EXISTS Livre;
DROP TABLE IF EXISTS Chanson;

CREATE TABLE Livre (
    id_livre        INTEGER PRIMARY KEY,
    titre           TEXT NOT NULL CHECK (length(titre) <= 100)
) STRICT;

CREATE TABLE Chanson (
    id_chanson      INTEGER PRIMARY KEY,
    titre           TEXT NOT NULL CHECK  (length(titre) <= 100),
    titre_simplifie TEXT NOT NULL CHECK  (length(titre_simplifie) <= 100)
) STRICT;

CREATE TABLE Entree (
    id_livre        INTEGER NOT NULL,
    id_chanson      INTEGER NOT NULL,
    num_chanson     INTEGER NOT NULL CHECK (num_chanson > 0),

    CONSTRAINT fk_entree_id_livre FOREIGN KEY (id_livre) REFERENCES Livre,
    CONSTRAINT fk_entree_id_chanson FOREIGN KEY (id_chanson) REFERENCES Chanson,
    CONSTRAINT uq_entree UNIQUE (id_livre, id_chanson),
    CONSTRAINT pk_entree PRIMARY KEY (id_livre, num_chanson)
) STRICT;
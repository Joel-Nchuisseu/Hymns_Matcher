# Hymns Matcher : cadrage

## Problème
J'ai à la maison plusieurs livres de chansons. Une même chanson peut se
trouver dans plusieurs livres, sous des numéros différents. Hymns Matcher
permet de retrouver rapidement son numéro dans chaque livre.

## Utilisation prévue
Usage personnel, à partir d'un navigateur (ordinateur ou téléphone).

## Fonctionnalités de la v1
- Chercher une chanson par son titre, complet ou partiel, sans tenir compte
  des majuscules ni des accents
- Afficher le numéro de la chanson dans chaque livre où elle se trouve
- Chercher une chanson par livre et numéro, puis afficher ses correspondances
- Lister les chansons d'un livre, en ordre de numéro

## Hors de la v1
- Paroles des chansons
- Comptes utilisateurs
- Ajout ou modification de chansons à partir de l'interface
- Chansons dans une autre langue que le français

## Données
- Deux livres au départ; d'autres pourront être ajoutés
- Un fichier CSV par livre : numéro et titre
- Les numéros sont des entiers, uniques à l'intérieur d'un livre
- Une chanson n'est pas nécessairement présente dans tous les livres

## Règles d'écriture des titres
Une même chanson a exactement le même titre dans tous les fichiers.
- Majuscule au premier mot et aux noms propres seulement
- Accents toujours écrits, y compris sur les majuscules (É, À, Ô)
- Apostrophe droite (') partout
- Virgules conservées, pas de point à la fin
- Aucun espace au début, à la fin ou en double

## Critères de réussite
- Les deux livres sont importés sans erreur
- Chacune des recherches de la v1 donne le bon résultat
- L'outil est utilisable sur un téléphone
- Le README permet d'installer et de lancer le projet
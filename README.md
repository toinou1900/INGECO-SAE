# INGECO TERRITOIRES – Site vitrine (SAE 05-06)

Site présentant la structure, ses actions, formations et offres.
**Équipe :** Eduardo, Titouan, Antoine, Tran, Lucas.

> Version de démonstration : équipe (hors fondatrice), partenaires, actions, offres, coordonnées (hors e-mail du site) et liens sont **fictifs**, en attente des contenus de la cliente.

## Pages (`WEB-PAGE/INGECO/`)
| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil |
| `presentation.html` | Domaines d’action, ateliers et événements, équipe, partenaires |
| `offres.html` | Formations et offres |
| `contact.html` | Coordonnées et formulaire |
| `informations.html` | Mentions légales, confidentialité, assistance |
| `404.html` | Page introuvable |

## Technique
HTML, CSS et JavaScript, sans backend ni base de données. `css/style.css` importe les autres feuilles. `js/script.js` crée les cartes à partir de `js/data.js`.

## Lancer le site
Ouvrir `index.html` (à la racine) dans un navigateur récent.

## Mettre à jour les contenus (documentation utilisateur)
1. Faire une copie de `js/data.js` par précaution.
2. Ouvrir `js/data.js` avec un éditeur de texte (Bloc-notes, par exemple).
3. Modifier le texte entre guillemets. Les listes sont `actions`, `formations`, `offres`, `equipe` et `partenaires`.
4. Pour ajouter un élément, copier une ligne `{ ... }` ; pour en retirer un, supprimer la ligne. Les lignes sont séparées par des virgules.
5. Les images vont dans `assets/` ; indiquer leur chemin dans `photo` ou `logo`.
6. Enregistrer puis actualiser la page. Si les cartes disparaissent, vérifier les virgules et guillemets.

Pour un site en ligne, le fichier modifié doit être renvoyé sur l’hébergement.

## Limites actuelles
- Le formulaire de contact n’envoie pas encore de message (bouton désactivé).
- Les couleurs du CSS diffèrent de la charte du cahier des charges.

// Fonctions utilitaires
function ouvrirLienNouvelOnglet(url) {
	window.open(url, "_blank", "noopener,noreferrer");
}

function toggles(idPremier, ...idsSecondaires) {
	const premier = document.getElementById(idPremier);

	if (!premier) return;

	const premierEstVisible = !premier.hidden;
	premier.hidden = !premierEstVisible;

	idsSecondaires.forEach((id) => {
		if (!id) return;

		const element = document.getElementById(id);
		if (element) element.hidden = true;
	});
}

// ---------- Affichage des contenus de data.js ----------

// Crée un élément HTML avec un texte et une classe facultatifs.
// textContent évite qu’un texte saisi soit interprété comme du HTML.
function creer(balise, texte, classe) {
  const element = document.createElement(balise);
  if (texte) element.textContent = texte;
  if (classe) element.className = classe;
  return element;
}

function creerImage(source, texteAlternatif) {
  const image = creer("img");
  image.src = source;
  image.alt = texteAlternatif;
  return image;
}

// Remplit le conteneur #id s’il existe sur la page courante.
function afficher(id, liste, construire) {
  const conteneur = document.getElementById(id);
  if (conteneur) conteneur.replaceChildren(...liste.map(construire));
}

// Carte commune aux actions, formations et offres.
function carte(classe, titre, textes, lien, libelle) {
  const article = creer("article", "", "card " + classe);
  const contenu = creer("div");
  contenu.append(creer("h3", titre), ...textes);
  article.append(contenu);
  if (lien) {
    const bouton = creer("a", libelle, "bouton");
    bouton.href = lien;
    article.append(bouton);
  }
  return article;
}

if (typeof DONNEES !== "undefined") {
  afficher("liste-actions", DONNEES.actions, (a) =>
    carte("offre-card", a.titre, [creer("p", a.date + " – " + a.lieu, "petite-info"), creer("p", a.description)]));

  afficher("liste-formations", DONNEES.formations, (f) =>
    carte("formation-card", f.titre, [creer("p", f.description), creer("p", f.info, "petite-info")], f.lien, "S’inscrire"));

  afficher("liste-offres", DONNEES.offres, (o) =>
    carte("offre-card", o.titre, [creer("p", o.type + " – " + o.lieu, "petite-info"), creer("p", o.description)], o.lien, "Candidater"));

  afficher("liste-equipe", DONNEES.equipe, (m) => {
    const article = creer("article", "", "card equipe-card");
    const contenu = creer("div", "", "equipe-card-contenu");
    contenu.append(creer("h3", m.nom), creer("p", m.fonction, "fonction"), creer("p", m.description));
    article.append(creerImage(m.photo, "Portrait de " + m.nom), contenu);
    return article;
  });

  afficher("liste-partenaires", DONNEES.partenaires, (p) => {
    const lien = creer("a");
    lien.href = p.lien;
    const article = creer("article", "", "card partenaire-card");
    article.append(creerImage(p.logo, ""), creer("h3", p.nom), creer("p", p.description));
    lien.append(article);
    return lien;
  });
}

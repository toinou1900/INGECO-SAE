/* =========================================================
   CONTENUS MODIFIABLES DU SITE
   - Modifiez uniquement le texte entre guillemets " ".
   - Pour ajouter un élément : copiez une ligne { ... },
     et séparez les lignes par une virgule.
   - N’utilisez pas de guillemet droit " dans un texte.
   - Contenus FICTIFS (sauf la fondatrice), à remplacer.
   ========================================================= */
const DONNEES = {
  actions: [
    { titre: "Atelier CV et lettre de motivation", date: "Chaque mardi", lieu: "Maison de quartier", description: "Un accompagnement en petit groupe pour valoriser son parcours." },
    { titre: "Forum de l’emploi local", date: "18 mars 2027", lieu: "Salle municipale", description: "Rencontre entre habitants, employeurs et organismes de formation." },
    { titre: "Café numérique", date: "Un vendredi sur deux", lieu: "Local INGECO", description: "Aide aux démarches en ligne, sans rendez-vous." }
  ],
  
  equipe: [
    { nom: "Chantale Pierre-Louis", fonction: "Fondatrice", description: "Fondatrice d’INGECO TERRITOIRES, elle s’engage dans l’accompagnement des personnes vers davantage d’autonomie.", photo: "assets/illustrations/fondatrice.svg" },
    { nom: "Camille Martin", fonction: "Conseillère en insertion", description: "Elle suit les parcours individuels et anime les ateliers emploi.", photo: "assets/illustrations/membre1.svg" },
    { nom: "Yanis Benali", fonction: "Formateur numérique", description: "Il accompagne les débutants vers l’autonomie informatique.", photo: "assets/illustrations/membre2.svg" },
    { nom: "Sophie Laurent", fonction: "Chargée de projets", description: "Elle coordonne les actions menées avec les partenaires.", photo: "assets/illustrations/membre3.svg" },
    { nom: "David Nguyen", fonction: "Intervenant", description: "Il prépare les candidats aux entretiens d’embauche.", photo: "assets/illustrations/membre4.svg" }
  ],

  partenaires: [
    { nom: "Tremplin Local", description: "Accès aux offres d’emploi.", logo: "assets/illustrations/partenaire1.svg", lien: "https://example.org/partenaire1" },
    { nom: "Maison de la Formation", description: "Parcours qualifiants.", logo: "assets/illustrations/partenaire2.svg", lien: "https://example.org/partenaire2" },
    { nom: "Asso Entraide", description: "Aide aux démarches sociales.", logo: "assets/illustrations/partenaire3.svg", lien: "https://example.org/partenaire3" },
    { nom: "Réseau Ville", description: "Événements de territoire.", logo: "assets/illustrations/partenaire4.svg", lien: "https://example.org/partenaire4" }
  ],

  formations: [
    { titre: "Bureautique", description: "Maîtriser le traitement de texte, le tableur et la messagerie.", info: "À distance – Tout public", lien: "https://example.org/formations/bureautique" },
    { titre: "Insertion professionnelle", description: "Construire son projet, préparer ses entretiens et cibler les employeurs.", info: "En présentiel – Demandeurs d’emploi", lien: "https://example.org/formations/insertion" },
    { titre: "Développement durable", description: "Découvrir les métiers et les pratiques de la transition écologique.", info: "En présentiel – Tout public", lien: "https://example.org/formations/developpement-durable" }
  ],

  offres: [
    { titre: "Agent d’accueil (H/F)", type: "Emploi", lieu: "Villiers-le-Bel", description: "Accueil, orientation et accompagnement du public.", lien: "mailto:contact@ingeco-territoires.fr?subject=Candidature%20agent%20accueil" },
    { titre: "Assistant administratif (H/F)", type: "Stage", lieu: "Sarcelles", description: "Appui à la gestion administrative et au suivi des dossiers.", lien: "mailto:contact@ingeco-territoires.fr?subject=Candidature%20assistant" },
    { titre: "Chargé de projet (H/F)", type: "Emploi", lieu: "Gonesse", description: "Participer au développement des actions territoriales.", lien: "mailto:contact@ingeco-territoires.fr?subject=Candidature%20projet" }
  ],


};

// Nouveautés des versions : une fenêtre montrée une fois, après la mise à jour, à qui utilisait déjà
// Cahutin (un nouvel utilisateur a des bulles d'aide). Rouvrable depuis le menu Aide, où l'on retrouve aussi
// les nouveautés des versions précédentes. Pour une nouvelle version : l'ajouter en tête de RELEASES, ses
// captures dans `assets/nouveautes/<version>/`. Une capture n'est pas obligatoire : une nouveauté qui ne change
// rien de visible (un fichier mieux relu, par exemple) n'en a pas, et se range après celles qui en ont.

export interface Novelty {
  title: string;
  text: string;
  /** Capture d'écran, servie depuis `assets/nouveautes/<version>` ; aucune quand rien ne se voit. */
  image?: string;
}

export interface Release {
  version: string;
  items: Novelty[];
}

/** De la plus récente à la plus ancienne. */
export const RELEASES: Release[] = [
  {
    version: "0.21",
    items: [
      {
        title: "Des colonnes de la taille voulue",
        text: "Glissez un trait d'un tableau : les deux colonnes (ou lignes) qui le bordent changent de taille, le tableau garde la sienne. « Colonnes égales » et « Lignes égales », dans la barre sous le tableau, remettent tout d'aplomb. Au survol, une poignée au-dessus d'une colonne la choisit en entier, et un « + » au-dessus d'un trait en ajoute une à cet endroit.",
        image: "/nouveautes/0.21/tableau.webp",
      },
      {
        title: "Plusieurs cases d'un coup",
        text: "Glissez d'une case à l'autre pour en choisir plusieurs : un fond, une police ou une taille s'appliquent à toutes, « Fusionner » les réunit, Suppr les vide. Maj+clic étend le choix jusqu'à la case cliquée.",
        image: "/nouveautes/0.21/tableau-cases.webp",
      },
      {
        title: "Un tableau, un seul objet",
        text: "Un clic dans une case la choisit tout de suite, même à côté de son pictogramme ; double-cliquez pour écrire. La poignée du coin, en haut à gauche, choisit tout le tableau ou le déplace. Un tableau ne se dissocie plus en formes. La barre du tableau se pose sous lui et ne passe plus sous la barre du texte ; avec la préférence « icônes seules », elle aussi ne montre que ses icônes.",
      },
    ],
  },
  {
    version: "0.20",
    items: [
      {
        title: "Un cahier de vie rangé en chapitres",
        text: "Clic droit sur une miniature, en bas : « Commencer un chapitre à cette page », puis tapez son nom (« Septembre », « Sortie à la ferme »). Chaque chapitre a son onglet de couleur dans la bande des pages : seul celui de la page affichée montre ses pages, un clic sur un autre onglet y mène. Attention : un carnet avec des chapitres ne s'ouvre pas dans une version plus ancienne de Cahutin ; mettez à jour vos autres ordinateurs.",
        image: "/nouveautes/0.20/chapitres.webp",
      },
      {
        title: "Toutes les pages d'un coup",
        text: "« Toutes les pages », en bas de la colonne de gauche, montre le carnet en grand, rangé par chapitre. Cliquez des pages pour les choisir, puis rangez-les dans un chapitre, faites-en un nouveau chapitre, dupliquez-les ou supprimez-les. Cliquez le titre d'un chapitre pour le renommer.",
        image: "/nouveautes/0.20/toutes-pages.webp",
      },
      {
        title: "Imprimer un seul chapitre",
        text: "Sur une page d'un chapitre, « Imprimer / Exporter » propose de l'imprimer seul : pratique pour envoyer un mois du cahier de vie aux familles. Sous Windows, il s'enregistre aussi seul en PDF, et le PDF du carnet a un signet par chapitre.",
        image: "/nouveautes/0.20/imprimer.webp",
      },
      {
        title: "Plus de place pour les pages",
        text: "La molette tourne les pages : une page zoomée défile d'abord, puis la molette passe à la suivante. La bande des pages, en bas, montre plus de miniatures : le format, l'orientation, le fond et le vis-à-vis sont dans Réglages, quand rien n'est sélectionné. Un gros fichier importé (Word, PDF) n'est plus arrêté au bout de 2 minutes.",
      },
    ],
  },
  {
    version: "0.19",
    items: [
      {
        title: "Des flèches qui suivent",
        text: "Tirez le bout d'un trait ou d'une flèche pour l'amener où vous voulez. « Début » et « Fin » choisissent ce qui termine chaque bout : une flèche, un rond, un carré, ou rien. Lâché près d'une étiquette, d'une forme ou d'une image, le bout s'y accroche : quand vous la déplacez, la flèche suit. Idéal pour un schéma ou une carte mentale.",
        image: "/nouveautes/0.19/fleches.webp",
      },
      {
        title: "Des chemins, des courbes et un crayon",
        text: "« Prolonger » ajoute un coude à chaque clic sur la page ; tirer le milieu d'un trait le plie aussi. « Courbe » adoucit les angles, « Fermer » referme le chemin pour le remplir d'une couleur. Dans le tiroir Formes, la tuile « Crayon » dessine à main levée, à la souris ou au doigt.",
        image: "/nouveautes/0.19/chemins.webp",
      },
      {
        title: "Des bulles qui visent celui qui parle",
        text: "Sélectionnez une bulle de parole : faites glisser le losange jaune pour diriger sa pointe. Le tiroir Formes a aussi une bulle de pensée, et le nuage est redessiné, comme à la main.",
        image: "/nouveautes/0.19/bulles.webp",
      },
      {
        title: "Des exemples refaits",
        text: "Les onze exemples de l'accueil sont plus jolis, et chacun montre une autre façon de faire : photos façon Polaroid, guirlande de fanions, carte mentale, étiquettes de couleur. Ouvrez-en un, changez les photos et les textes, et imprimez.",
        image: "/nouveautes/0.19/exemples.webp",
      },
      {
        title: "Régler la page",
        text: "Quand rien n'est sélectionné, le panneau Réglages, à droite, règle la page affichée : son format (A5, A4, A3), portrait ou paysage, son fond et le vis-à-vis.",
        image: "/nouveautes/0.19/reglages.webp",
      },
      {
        title: "Plus simple au quotidien",
        text: "Sur un texte sélectionné, tapez directement au clavier : plus besoin de double-cliquer. Un modèle choisi sur une page vide la remplace, sans laisser de page blanche. Dans le tiroir Décors, les cadres s'appliquent aussi autour d'une photo, d'un texte ou d'un groupe. Au premier lancement, de petites bulles d'aide viennent au bon moment ; la visite guidée est dans le menu Aide.",
      },
    ],
  },
  {
    version: "0.18",
    items: [
      {
        title: "Des listes à puces, et le texte sur les lignes",
        text: "Le bouton « Puces » met un point devant chaque ligne ; Entrée ajoute une ligne à la liste. Dans un cadre à lignes Seyès (bouton « Cadre »), le texte se pose sur les lignes ; la case « Écrire sur les lignes » le règle. Pour écarter les lignes d'un texte : Réglages > Mise en forme > Interligne.",
        image: "/nouveautes/0.18/puces.webp",
      },
      {
        title: "Un texte trop long, corrigé d'un clic",
        text: "Un texte qui dépasse de son cadre est signalé : « Agrandir le cadre » ou « Réduire le texte » le corrige d'un clic. La taille se tape librement, jusqu'à 400 pt, pour une lettre géante sur une affiche. Pendant l'écriture, le bouton É écrit les lettres difficiles à taper (É, À, Ç…) et les guillemets « ».",
        image: "/nouveautes/0.18/texte.webp",
      },
      {
        title: "Changer l'ordre des pages",
        text: "Glissez la miniature d'une page dans la bande des pages, en bas : un trait montre où elle va tomber. Les flèches à côté de « Supprimer » la déplacent d'une place. Ctrl+Z la remet où elle était.",
        image: "/nouveautes/0.18/pages.webp",
      },
      {
        title: "Un document qui s'enregistre tout seul",
        text: "Cochez la case « Automatique », à côté du bouton « Enregistrer » (ou Préférences > Enregistrement). Un document qui a déjà un fichier s'enregistre alors tout seul, quelques secondes après chaque changement. Fichier > « Revenir à la version du début de séance » le rend tel qu'il était à l'ouverture.",
        image: "/nouveautes/0.18/enregistrement.webp",
      },
      {
        title: "Un avis avant d'imprimer",
        text: "Beaucoup d'imprimantes n'impriment pas jusqu'au bord de la feuille. Quand un texte, une photo ou une image est à moins de 5 mm du bord, Cahutin vous prévient, sans rien changer ; « Montrer » va à la page en cause.",
        image: "/nouveautes/0.18/impression.webp",
      },
      {
        title: "Avec vos autres logiciels",
        text: "Une image ou un texte copié ailleurs (une page web, Word, une capture d'écran) se colle sur la page avec Ctrl+V, et des photos se glissent depuis vos dossiers. Après « Imprimer / Exporter » > « Exporter pour LibreOffice », un tableau s'ouvre comme un vrai tableau dans LibreOffice Draw. Retouché dans LibreOffice, le document revient dans Cahutin avec ses groupes, ses champs et ses pictogrammes.",
      },
    ],
  },
  {
    version: "0.17",
    items: [
      {
        title: "Des fiches de graphisme à votre mesure",
        text: "Tiroir Formes > Graphisme : réglez les « Pointillés » (toute la ligne, la moitié, quelques-uns, aucun, ou de moins en moins, ligne après ligne), les « Lignes guides » et la « Flèche de départ », qui montre dans quel sens commencer. Les ronds se tracent dans le sens de l'écriture.",
        image: "/nouveautes/0.17/graphisme.webp",
      },
      {
        title: "Changer des lignes déjà posées",
        text: "Cliquez sur une ligne de graphisme, puis « Régler les lignes » (dans « ⋯ Plus ») : le motif, les pointillés, les lignes guides ou la flèche changent d'un coup, pour une ligne ou plusieurs. Tirez un côté pour allonger une ligne : les motifs gardent leur taille. Les motifs vides se voient en gris clair, jamais à l'impression.",
        image: "/nouveautes/0.17/regler.webp",
      },
    ],
  },
  {
    version: "0.16",
    items: [
      {
        title: "Un nouveau visage",
        text: "Des icônes livrées avec Cahutin, les mêmes sur tous les ordinateurs. L'accueil se range en deux colonnes : « Commencer » un document, ou « Reprendre » un document récent. En bas de la fenêtre, toutes les commandes de la page restent visibles sur une seule ligne.",
        image: "/nouveautes/0.16/look.webp",
      },
      {
        title: "Des thèmes, dont un thème sombre",
        text: "Préférences > Affichage : Papier (les couleurs d'origine), Craie, Crayon, ou Nuit pour travailler le soir. La page, elle, reste toujours blanche, comme sur papier.",
        image: "/nouveautes/0.16/themes.webp",
      },
      {
        title: "Des préférences mieux rangées",
        text: "Les réglages se rangent par catégories, à gauche de la fenêtre. « Chercher un réglage » trouve le bon en tapant un mot : « contraste », « sombre », « A4 »… Les Préférences s'ouvrent aussi depuis l'accueil.",
        image: "/nouveautes/0.16/preferences.webp",
      },
      {
        title: "Choisir ses élèves",
        text: "Sur la page Ma classe, cochez des élèves pour leur donner le même niveau ou le même groupe d'un coup. « Remplir avec ma classe » permet aussi de choisir les élèves un par un.",
        image: "/nouveautes/0.16/eleves.webp",
      },
    ],
  },
  {
    version: "0.13",
    items: [
      {
        title: "Un assistant IA, si vous le voulez",
        text: "Facultatif et désactivé au départ (Préférences > Assistant de mise en page). Écrivez ce que vous voulez, « mets le titre en rouge », « aligne les images », et l'assistant propose : rien ne change avant « Accepter ». Cahutin ne fournit pas l'IA, il se branche sur votre propre service, et ne lui envoie ni vos textes, ni vos photos, ni les prénoms. Le guide « L'assistant IA » montre tout.",
        image: "/nouveautes/0.13/assistant.webp",
      },
      {
        title: "Des champs qui se remplissent seuls",
        text: "Le tiroir Champs pose le prénom de chaque enfant, son âge, la date, la saison, le nom de la classe ou de l'école. Ils se remplissent à la création de la page, ou avec la classe ; un champ pas encore rempli s'imprime en blanc.",
        image: "/nouveautes/0.13/champs.webp",
      },
      {
        title: "Une copie de secours",
        text: "Toutes les deux minutes, un document pas encore enregistré est copié. Si Cahutin s'arrête (panne, coupure de courant), il propose au lancement suivant de reprendre ce travail.",
        image: "/nouveautes/0.13/secours.webp",
      },
      {
        title: "Une barre plus courte",
        text: "Les outils moins utilisés (miroir, quarts de tour, répéter, repères de découpe) sont rangés dans « ⋯ Plus ». Pour tout voir d'un coup d'œil, décochez ce réglage dans les Préférences.",
        image: "/nouveautes/0.13/plus.webp",
      },
    ],
  },
  {
    version: "0.12",
    items: [
      {
        title: "Rogner une photo",
        text: "Double-cliquez sur une photo : en plus de la glisser et de l'agrandir à la molette, tirez les poignées orange pour couper ses bords. La partie coupée reste visible en transparence. Agrandie ensuite par un coin, la photo garde son recadrage (Maj pour la déformer).",
        image: "/nouveautes/0.12/rogner.webp",
      },
      {
        title: "Des réglages bien rangés",
        text: "Le panneau Réglages se range en sections qui se replient d'un clic. Pour une photo, « Recadrage » règle au millimètre ce que coupe chaque bord, l'agrandissement et la position ; « Photo entière » la remontre en entier.",
        image: "/nouveautes/0.12/reglages.webp",
      },
      {
        title: "Modifier une frise",
        text: "Cliquez sur une frise : « Modifier la frise » change la taille des images, leur espacement, la marge avec le bord, ou les images elles-mêmes. « Supprimer la frise » la retire, en gardant ce qu'elle entoure.",
        image: "/nouveautes/0.12/frise.webp",
      },
      {
        title: "Enregistrer en un clic",
        text: "Le bouton « Enregistrer » est à côté du titre, et le titre devient le nom du fichier. Sous Windows, un double-clic sur un document .carnet ouvre Cahutin.",
        image: "/nouveautes/0.12/enregistrer.webp",
      },
      {
        title: "Plus confortable",
        text: "Des Préférences plus larges, sur deux colonnes. La molette fait défiler les pages en bas, Ctrl et la molette zooment, et un texte copié garde sa police et sa taille quand on le colle dans une autre zone.",
        image: "/nouveautes/0.12/preferences.webp",
      },
    ],
  },
  {
    version: "0.11",
    items: [
      {
        title: "Des guides, pas à pas",
        text: "Accueil > « Guides », ou « ? Comment faire » là où vous travaillez : créer un modèle, remplir avec sa classe, flouter un visage, faire des étiquettes à découper… À la fin, « Me guider » montre chaque bouton sur l'écran.",
        image: "/nouveautes/0.11/guides.webp",
      },
      {
        title: "Cahutin à votre vue",
        text: "Le bouton « Préférences », en haut : une interface plus grande, une police très lisible ou pour les lecteurs dyslexiques, un contraste élevé, de grandes poignées pour un écran tactile, et le format d'une nouvelle page.",
        image: "/nouveautes/0.11/preferences.webp",
      },
      {
        title: "Pensé pour les daltoniens",
        text: "Chaque couleur dit son nom, ce qui ne se voyait qu'à la couleur a aussi un signe, et des couleurs que tous les élèves distinguent. Le bouton « Vision daltonienne » montre la page comme la voit un enfant daltonien.",
        image: "/nouveautes/0.11/daltonisme.webp",
      },
      {
        title: "Tous les outils sous la main",
        text: "La barre au-dessus de l'élément montre tous ses outils, avec leur nom. Un seul outil « Miroir » retourne photos, images, formes et groupes ; la rotation se fait par crans de 15° ou par quarts de tour.",
        image: "/nouveautes/0.11/barre.webp",
      },
      {
        title: "Un modèle plus simple à faire",
        text: "En mode modèle, chaque texte et chaque image est « À remplir » (vidé à chaque utilisation) ou « Fixe » (un titre, le logo de l'école). Ce qui n'est ni l'un ni l'autre n'est pas gardé.",
        image: "/nouveautes/0.11/modele.webp",
      },
    ],
  },
  {
    version: "0.10",
    items: [
      {
        title: "Graphisme, labyrinthes, symétrie",
        text: "Tiroir Formes : des lignes de graphisme à repasser (ponts, vagues, boucles…) à la taille de la section, un labyrinthe différent à chaque clic, des dessins à compléter par symétrie et des repères pour écrire.",
        image: "/nouveautes/0.10/graphisme.webp",
      },
      {
        title: "Des images à colorier",
        text: "Tiroir Images > Pictogrammes : cochez « À colorier » pour poser les images en contour noir seul, à colorier ou à repasser.",
        image: "/nouveautes/0.10/colorier.webp",
      },
      {
        title: "Toutes les images au même endroit",
        text: "Le tiroir Photos devient Images : vos photos, votre collection et les pictogrammes. Vos propres dessins y restent pour tous vos documents ; une image posée s'y ajoute avec « Ajouter à ma collection ».",
        image: "/nouveautes/0.10/images.webp",
      },
      {
        title: "Votre collection, rangée par thème",
        text: "Accueil > « Ma collection » : choisissez des images et rangez-les dans un thème (« Automne », « Animaux »), renommez-les, remettez celles retirées. Les thèmes se retrouvent dans le tiroir Images.",
        image: "/nouveautes/0.10/collection.webp",
      },
      {
        title: "Des frises à votre goût",
        text: "Une frise peut mêler pictogrammes et images de votre collection. Réglez la taille et l'espacement dans Décors, ou après coup : sélectionnez la frise, puis « Frise » dans sa barre.",
        image: "/nouveautes/0.10/frise.webp",
      },
    ],
  },
  {
    version: "0.9",
    items: [
      {
        title: "La photothèque de la classe",
        text: "Toutes les photos de l'année au même endroit, rangées par jour. Indiquez qui est sur chaque photo et l'activité, retrouvez les photos d'un enfant ou d'une sortie, et un bandeau vous signale les enfants peu photographiés. « Ma classe » > Photothèque.",
        image: "/nouveautes/0.9/phototheque.webp",
      },
      {
        title: "Trier vite, même à 40",
        text: "Double-cliquez sur une photo pour la voir en grand et cocher les prénoms, les flèches passent à la suivante. Ou « Marquer un enfant » : choisissez un prénom, puis cliquez sur ses photos.",
        image: "/nouveautes/0.9/trier.webp",
      },
      {
        title: "Une grande classe en quelques clics",
        text: "« Tout cocher » pour l'autorisation photo, « Symboles pour tous » pour donner un symbole différent à chaque enfant. Dans un document de 40 pages, tapez un numéro ou un prénom pour aller à la bonne page.",
        image: "/nouveautes/0.9/classe.webp",
      },
      {
        title: "Vos anciennes fiches, reprises fidèlement",
        text: "Une fiche PDF garde ses tracés (graphisme, cadres), une police absente est remplacée sans déborder, les listes gardent leurs puces, et un fichier LibreOffice Draw revient tel quel.",
        image: "/nouveautes/0.9/import.webp",
      },
      {
        title: "Toutes les couleurs de peau",
        text: "Tiroir Décors : les pastilles « Peau » donnent aux personnes et aux mains la couleur de peau choisie.",
        image: "/nouveautes/0.9/peau.webp",
      },
    ],
  },
  {
    version: "0.8",
    items: [
      {
        title: "Des modèles pour la classe",
        text: "« Partir d'un modèle » > « Pour la classe » : memory et loto des prénoms, lettres mobiles, J'écris mon prénom, tableau des présences, affiche des anniversaires. Remplissez-les d'un clic avec votre classe.",
        image: "/nouveautes/0.8/modeles-classe.webp",
      },
      {
        title: "Lignes d'écriture et styles de texte",
        text: "Tiroir Texte : des lignes Seyès, simples ou à petits carreaux, pour écrire sous un modèle à repasser. Le bouton « Style » donne l'allure Titre, Consigne ou Prénom, et la change partout d'un coup.",
        image: "/nouveautes/0.8/lignes.webp",
      },
      {
        title: "Répéter un bloc, formats A5 et A3",
        text: "Sélectionnez une étiquette, puis « Répéter » : la page se remplit d'exemplaires prêts pour la classe. La page passe en A5 ou A3 avec son contenu, et une affiche A3 s'imprime sur deux A4.",
        image: "/nouveautes/0.8/repeter.webp",
      },
      {
        title: "Votre classe, plus complète",
        text: "Dates de naissance, champs {âge} et {anniversaire}, et la liste importée d'un tableur ou d'un export ONDE.",
        image: "/nouveautes/0.8/classe.webp",
      },
      {
        title: "Onze exemples",
        text: "Emploi du temps, loto des émotions, règles de la classe en A3, cinq sens, porte-manteaux : des pages prêtes à modifier, depuis l'accueil.",
        image: "/nouveautes/0.8/exemples.webp",
      },
    ],
  },
  {
    version: "0.7",
    items: [
      {
        title: "Un accueil plus clair",
        text: "Le nouveau logo, le nom et la version de Cahutin en tête, les choix sur toute la largeur, et vos documents récents avec l'aperçu de leur première page : on retrouve le bon d'un coup d'œil.",
        image: "/nouveautes/0.7/accueil.webp",
      },
      {
        title: "Créer votre propre modèle",
        text: "« Partir d'un modèle », puis « Créer un modèle » : choisissez une grille, fusionnez des cases, et enregistrez. Votre modèle rejoint la liste, prêt à resservir.",
        image: "/nouveautes/0.7/modele.webp",
      },
    ],
  },
  {
    version: "0.6",
    items: [
      {
        title: "Votre classe",
        text: "Sur l'accueil, « Ma classe » : collez la liste des prénoms, c'est tout. Si vous le souhaitez, ajoutez les photos d'un coup et cochez l'autorisation des familles, enfant par enfant. La classe reste sur votre ordinateur.",
        image: "/nouveautes/0.6/classe.webp",
      },
      {
        title: "Des étiquettes remplies en un clic",
        text: "Sur une page qui attend des prénoms, le bandeau bleu la remplit avec votre classe : un enfant par étiquette, dans toutes ses écritures. Essayez le nouveau modèle « Étiquettes 3 écritures ».",
        image: "/nouveautes/0.6/etiquettes.webp",
      },
      {
        title: "Flouter des visages",
        text: "Pour les enfants sans autorisation photo : sélectionnez une photo, puis « Flouter ». Cliquez sur les visages à cacher, ou tracez une zone à la main. Le repérage automatique se fait sur l'ordinateur, avec votre accord.",
        image: "/nouveautes/0.6/flou.webp",
      },
      {
        title: "Des tableaux",
        text: "Tiroir Texte, « Ajouter un tableau » : emploi du temps, tableau de présence, loto. Une case reçoit un texte, un pictogramme ou une photo ; on fusionne les cases et on ajoute des lignes d'un clic.",
        image: "/nouveautes/0.6/tableau.webp",
      },
      {
        title: "Repères de découpe et lettres à repasser",
        text: "« Découpe » trace des traits aux coins ou des pointillés autour des étiquettes. Dans le tiroir Texte, les styles « À repasser » et « Lettres creuses » préparent l'écriture du prénom.",
        image: "/nouveautes/0.6/decoupe.webp",
      },
    ],
  },
];

/** La version la plus récente, celle que la fenêtre montre d'abord. */
export const WHATS_NEW = RELEASES[0];

/** À montrer une fois par version, à qui avait déjà fait (ou passé) la visite guidée. */
export function shouldShowWhatsNew(seen: string | null, returningUser: boolean): boolean {
  return returningUser && seen !== WHATS_NEW.version;
}

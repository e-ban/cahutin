# Journal des versions


## 0.21.0

- Tableaux, tailles des colonnes et des lignes : glisser un trait intérieur change la taille des deux colonnes (ou lignes) qui le bordent, le tableau garde la sienne ; une case ne descend pas sous 5 mm, deux voisines presque égales le deviennent, et Ctrl+Z annule le geste d'un coup. « Colonnes égales » et « Lignes égales », dans la barre du tableau, égalisent les colonnes choisies (toutes, si une seule l'est). Les nouvelles colonnes prennent la taille de celle qu'on a choisie.
- Tableaux, plusieurs cases : glisser d'une case à l'autre (ou Maj+clic) choisit le rectangle de cases qui va de l'une à l'autre, teinté ; un fond, une police, une taille ou un alignement s'appliquent à toutes, « Fusionner » les réunit, Suppr les vide sans toucher à la grille, et la barre retire d'un coup les lignes ou colonnes choisies.
- Tableaux, un seul objet : un clic dans une case la choisit tout de suite, même à côté du pictogramme d'une case fusionnée ; la poignée du coin haut gauche choisit tout le tableau, ou le déplace si on la glisse ; Échap remonte de la case au tableau. Un tableau ne se dissocie plus en formes (« Dissocier » n'est plus proposé pour un tableau), et Dupliquer ou Grouper ne s'appliquent plus à des cases.
- Tableaux, poignées : au survol d'une colonne (d'une ligne), une poignée paraît au-dessus (à gauche) et la choisit en entier ; au-dessus d'un trait, un seul « + » ajoute une colonne (une ligne) à cet endroit, avec un repère en pointillé.
- Barre du tableau : posée sous le tableau, elle ne cache plus les cases voisines, et la barre du texte ne la recouvre jamais. Chaque outil a son icône ; elle suit la préférence « icônes seules » de la barre principale, le nom de l'outil paraissant au survol, et passe d'elle-même en icônes quand elle ne tient pas sur une ligne.
- Sécurité : la bibliothèque cookie (apportée par Tauri) passe en 0.18.3, qui corrige la répétition possible des nonces des cookies chiffrés dans un processus qui se dédouble (RUSTSEC-2026-0594) ; Cahutin n'utilise pas de cookies chiffrés.

## 0.20.0

- Chapitres : un long carnet (cahier de vie) se range en chapitres, chacun avec un nom et une couleur. Pour en commencer un : clic droit sur une miniature de la bande des pages, « Commencer un chapitre à cette page », puis tapez son nom ; ou Réglages de la page (sans rien de sélectionné) > Chapitre. Dans la bande, un onglet de couleur devant chaque chapitre : seul le chapitre de la page affichée montre ses pages, les autres sont repliés sur leur onglet, qui y mène d'un clic. Un chapitre change de place avec toutes ses pages (« Avant le chapitre précédent », « Après le chapitre suivant ») ; le champ du numéro de page mène aussi à un chapitre par son nom. Un autre carnet importé avec ses chapitres arrive à la fin du chapitre en cours, sans le couper en deux. Un carnet avec des chapitres s'ouvre seulement dans cette version de Cahutin ou une plus récente.
- Imprimer un chapitre seul : « Imprimer / Exporter » > « Imprimer « Septembre » » quand la page affichée est dans un chapitre, ou clic droit sur une miniature > « Imprimer ce chapitre » ; sous Windows, « PDF de « Septembre » » enregistre le chapitre seul. Le PDF du carnet porte un signet par chapitre, que le lecteur PDF montre dans son panneau. Dans l'export pour LibreOffice, chaque page porte le nom de son chapitre (« Septembre 2 »).
- Assistant de mise en page : il peut commencer, renommer, recolorer ou retirer un chapitre. Il voit le numéro du chapitre de chaque page, jamais son titre.
- Toutes les pages : en bas de la colonne de gauche, le carnet en grande grille, rangé par chapitre, avec la liste des chapitres pour s'y rendre. On choisit des pages d'un clic, puis on les met dans un chapitre, on en fait un « Nouveau chapitre », on les duplique ou on les supprime d'un coup (Ctrl+Z annule). Le titre d'un chapitre se renomme sur place ; « Ouvrir » mène à la page.
- Bande des pages plus large : le format, l'orientation, le fond et le vis-à-vis de la page sont dans Réglages (sans rien de sélectionné), et plus en bas de l'écran. La bande montre ainsi plus de pages et les onglets des chapitres. Clic droit sur une miniature : commencer ou renommer un chapitre, dupliquer ou supprimer la page. Une page A3 n'agrandit plus la bande.
- Molette : dans la vue de la page, elle tourne les pages. Une page zoomée défile d'abord ; arrivé en bas, un nouveau coup de molette passe à la page suivante (en haut, à la précédente).
- Import de fichiers : un gros fichier (Word, PDF, Publisher) n'est plus arrêté au bout de 2 minutes ; la conversion va jusqu'au bout, et « Annuler » l'arrête quand on veut.
- Sécurité : la bibliothèque url passe en 2.5.9, qui corrige un dépassement de pile sur des adresses `blob:` imbriquées (RUSTSEC-2026-0592).

## 0.19.0

- Premier lancement : la visite guidée ne s'impose plus à la fermeture de l'accueil. Des bulles d'aide viennent au bon moment : à la première sélection (la barre et Réglages), au premier tiroir ouvert (cliquer pour ajouter), et pour dire où retrouver la visite (menu Aide). La question « Être prévenu quand une nouvelle version sort ? » attend le lancement suivant.
- Barre de l'élément : Échap ferme le menu ouvert (« Plus », couleur, police…) ; la sélection reste.
- Aides : « Pour écrire, tapez au clavier ou double-cliquez dans le texte » (bulle d'aide et panneau Réglages).
- Accueil : au premier lancement, la colonne « Reprendre », encore vide, propose trois exemples à ouvrir. L'icône des Guides est un livre ouvert.
- Pictogrammes : « Toutes » commence par les images de la classe (rituels, matériel, émotions, soins) au lieu d'une grille de smileys. La recherche d'images tient dans sa case (« Chercher : renard, gâteau… »).
- Barre du haut : sans nom, le document invite à « Nommer le document… », en clair, avec une bulle qui le dit.
- Fiches de graphisme : le réglage « Section » s'appelle « Niveau des fiches » (PS, MS, GS).
- Préférences > Enregistrement : l'explication tient en une phrase ; le détail s'ouvre avec « En savoir plus ».
- Miniatures (modèles, bande des pages) : une case photo vide y montre un petit dessin de photo, pour voir d'un coup d'œil où iront les photos.
- Panneau Réglages : quand rien n'est sélectionné, il règle la page affichée (format A5, A4 ou A3, portrait ou paysage, fond, vis-à-vis) au lieu de rester vide. Les mêmes boutons restent dans la barre du bas.
- Barre d'un texte : plus courte. « Puces » et « Lettres creuses » passent dans « Plus » (et restent dans Réglages) ; la case de la taille est plus étroite. Avec la préférence qui met tous les outils dans la barre, rien ne change.
- Barre de l'élément : quand elle passerait sur deux lignes (écran étroit, tiroir et Réglages ouverts), elle se met d'elle-même en icônes seules ; le nom de chaque outil s'affiche au survol, comme avec la préférence « icônes seules ».
- Groupes : la barre d'un groupe qui contient un texte (une bulle de parole et son texte) propose d'abord « Écrire », qui ouvre le texte. « Dissocier » passe dans « Plus » (toujours aussi au clic droit et avec Ctrl+Maj+G).
- Barre de l'élément : elle se place sous la sélection quand, au-dessus, elle cacherait un autre élément (les légendes des photos au-dessus d'une bulle, par exemple). Un fond ou un cadre de page autour de la sélection ne compte pas.
- Modèles : un modèle choisi dans le tiroir alors que la page affichée est vide prend sa place, au lieu de laisser une page blanche en trop au début du document. Sur une page déjà commencée, il s'ajoute après, comme avant. Ctrl+Z revient en arrière.
- Texte : sur un texte sélectionné, on tape directement, sans double-clic : la première lettre ouvre l'écriture et s'y écrit. Entrée (ou F2) ouvre l'écriture sans rien écrire. Sur une bulle de parole (bulle et texte groupés), la frappe va dans le texte de la bulle.
- Traits et flèches : un trait ou une flèche sélectionné montre une poignée ronde à chaque bout ; on tire un bout pour l'amener où l'on veut, l'autre reste en place. Le bout s'accroche aux bords et aux centres des autres éléments ; près de l'horizontale ou de la verticale, le trait s'y cale ; avec Maj, il ne prend que des angles de 45°. Échap pendant le geste le défait, Ctrl+Z après.
- Traits et flèches : « Début » et « Fin », dans la barre de l'élément et dans Réglages, choisissent ce qui termine chaque bout : rien, une flèche pleine, une flèche ouverte, un rond ou un carré, en trois tailles (petite, moyenne, grande). « Inverser » échange les deux bouts. Plusieurs traits sélectionnés se règlent ensemble. Dans Réglages, un trait se règle par son début, sa longueur et son angle, et son contour s'appelle « Épaisseur ».
- Tiroir Formes : une tuile « Double flèche ». Chaque forme se pose au centre d'un clic, ou se glisse jusqu'à l'endroit voulu de la page.
- LibreOffice Draw : les pointes choisies voyagent dans le fichier exporté et reviennent à leur bout quand on le rouvre, aussi après l'avoir enregistré dans LibreOffice. Une pointe dessinée au début d'un trait dans LibreOffice reste au début (le trait n'est plus retourné). Les flèches des documents existants ne changent pas. Un document où l'on a choisi des pointes ne s'ouvre pas dans une version plus ancienne de Cahutin (qui les perdrait), qui demande alors la mise à jour.
- Assistant : il peut choisir les pointes d'un trait, et un trait qu'il pose sans épaisseur n'est plus invisible.
- Chemins : un trait se plie. Un « + » à chaque bout, ou le bouton « Prolonger », le prolonge clic après clic : chaque clic sur la page ajoute un coude, un trait fin montre le prochain segment ; Échap, Entrée, un double-clic ou un clic sur le dernier point terminent, et un seul Ctrl+Z défait tout le tracé. Tirer la petite poignée au milieu d'un segment ajoute un coude ; chaque coude se tire comme un bout (même accroche, aussi sur les autres points du chemin) ; un double-clic sur un point le retire. Pratique pour un parcours, un chemin à suivre ou le bon chemin d'un labyrinthe.
- Chemins : « Courbe », dans la barre et dans Réglages, adoucit les angles : la courbe passe par les points posés. Les pointes suivent la direction du dernier segment ou de la courbe.
- LibreOffice Draw : un chemin à coudes ou courbe voyage dans le fichier exporté avec ses pointes, et revient modifiable point par point ; une polyligne ouverte dessinée dans LibreOffice devient elle aussi un chemin. Un document qui contient un chemin ne s'ouvre pas dans une version plus ancienne de Cahutin, qui demande alors la mise à jour.
- Chemins fermés : pendant qu'on prolonge un chemin, un clic sur son premier point le ferme ; « Fermer » (barre et Réglages) le ferme aussi, « Ouvrir » le rouvre. Fermé, il n'a plus de pointes et se remplit d'une couleur comme un rectangle ; « Courbe » adoucit aussi le raccord. Il voyage dans LibreOffice Draw en polygone et revient modifiable ; un polygone dessiné dans LibreOffice devient lui aussi un chemin fermé.
- Chemins : « En forme » (barre et Réglages) fait d'un chemin une forme qu'on agrandit, rétrécit et tourne par ses poignées comme un rectangle ; ses points ne se tirent plus (Ctrl+Z pour revenir). Un chemin fermé garde son fond, un chemin ouvert perd ses pointes. « En chemin » fait le contraire : une forme tracée (un chemin passé « En forme », ou une polyligne d'un document importé) redevient un chemin dont on tire, prolonge et plie les points, à la même place, même agrandie ou tournée. Les tracés des exercices et les courbes quelconques restent des formes.
- Connecteurs : on tire le bout d'un trait, d'une flèche ou d'un chemin près d'une étiquette, d'une forme, d'une image ou d'un tableau ; l'élément s'entoure d'un liseré et montre 5 points (le milieu de chaque côté et le centre), et le bout s'accroche au plus proche. Quand on déplace, agrandit ou tourne l'élément, la flèche le suit, en direct pendant le geste, et Ctrl+Z défait les deux ensemble. Tirer le bout ailleurs ou déplacer la flèche seule la décroche (appuyer près d'un bout d'un trait, même non sélectionné, tire ce bout et non tout le trait) ; supprimer l'élément la laisse en place. Dupliquer une étiquette avec sa flèche accroche la copie de la flèche à la copie de l'étiquette. Idéal pour un schéma qu'on réarrange. Dans LibreOffice, la flèche part comme un trait ordinaire. Un document avec une flèche accrochée ne s'ouvre pas dans une version plus ancienne de Cahutin.
- Cadres autour d'un élément : dans le tiroir Décors, les cadres de la page (fin, épais, arrondi, double) s'appliquent aussi à ce qui est choisi sur la page (une photo, un texte, un groupe). Le cadre se déplace avec l'élément, et tourne avec lui. L'assistant sait aussi en poser.
- Les exemples, vitrine de Cahutin, sont refaits, et chacun montre une autre façon de faire :
  - « Sortie à la ferme » : photos façon Polaroid, bulle qui vise la chèvre, date du jour, animaux dans le pré.
  - « Joyeux anniversaire » : guirlande de fanions, ballons aux ficelles courbes, gâteau à colorier, prénom en lettres creuses.
  - « La météo de la semaine » : une carte de couleur par jour, flèche courbe « Aujourd'hui », bulle de pensée.
  - « J'écris mon prénom » : photo dans un rond, modèle en lettres creuses, étoile « Bravo ».
  - « Les saisons » : quatre panneaux de couleur autour de l'arbre.
  - « Le loto des émotions » : cartes de couleur à découper.
  - « J'écris les jours » : étiquettes de couleur et mots modèles en lettres creuses.
  - « Les règles de la classe » : bandeau, règles numérotées, place pour les signatures.
  - « Mes cinq sens » : une carte mentale dont les flèches suivent les cartes quand on les déplace.
  - « Étiquettes de porte-manteau » : photo ronde et un animal par enfant.
- Une bulle de parole ou de pensée exportée vers LibreOffice revient avec sa pointe réglable.
- Bulle de parole : sa pointe se dirige vers qui parle. Une fois la bulle sélectionnée, un losange jaune est posé sur la pointe : on le fait glisser où l'on veut, autour de la bulle ; Ctrl+Z le remet. La bulle a des coins bien ronds, quelle que soit sa taille, et une pointe courbe. Une bulle d'un ancien document se règle de la même façon : au premier geste, son cadre se réduit au corps de la bulle.
- Bulle de pensée : une nouvelle tuile du tiroir Formes, un nuage relié par trois petits ronds à celui qui pense ; son losange jaune les dirige.
- Nuage redessiné : des bosses rondes de tailles inégales, comme dessiné à la main. Les documents déjà faits prennent le nouveau dessin ; un fichier LibreOffice exporté avant revient toujours en bulle et en nuage.
- Dessin à main levée : la tuile « Crayon » du tiroir Formes prend le crayon ; chaque tracé sur la page, à la souris ou au doigt, devient un chemin lissé en courbe, qu'on modifie ensuite comme les autres (tirer ses points, prolonger, fermer et remplir, accrocher, « En forme »). Chaque tracé s'annule d'un Ctrl+Z ; Échap, ou un nouveau clic sur la tuile, range le crayon.
- Assistant : il peut tracer un chemin en donnant ses points, droit, en courbe ou fermé, et relier deux éléments par une flèche accrochée.
- Un chemin ne se sélectionne plus par le vide qui l'entoure : un clic à côté de son tracé atteint l'élément en dessous.

## 0.18.2

- Barre du haut : l'étiquette « Enregistré » ou « Non enregistré » à côté du titre est retirée. Comme avant, un point sur le bouton « Enregistrer » montre qu'il reste des changements à enregistrer ; un document neuf et vide n'en a pas, et la bulle du bouton dit où en est l'enregistrement.
- Une case « Automatique », à côté du bouton « Enregistrer », règle l'enregistrement automatique sans ouvrir les Préférences (c'est le même réglage que Préférences > Enregistrement, toujours décoché au départ). Dans une fenêtre étroite, le champ du titre se fait plus petit pour que la barre du haut reste entière.
- Barre du haut : quand la fenêtre est étroite ou la taille de l'interface grande, la barre se resserre au lieu de sortir de l'écran. Les écarts se réduisent, puis le nom « Cahutin », « Préférences » et « Modèle » ne gardent que leur image, « Imprimer / Exporter » devient « Imprimer » puis une imprimante, puis la case « Automatique » perd son mot, et tout au bout « Enregistrer » ne garde que son image. Aucune commande ne disparaît : chacune garde sa bulle d'aide, et la barre reste la même quand la place suffit.

## 0.18.1

- Aide > Nouveautés : les nouveautés des versions 0.17 et 0.18 y sont, et la fenêtre s'ouvre une fois après la mise à jour.
- Tiroir Formes > Graphisme : les choix « Pointillés » et « Lignes guides » se voient en entier, sans barre de défilement, même avec une grande taille d'interface.
- Textes : le tiroir des photos est partout appelé par son nom, « tiroir Images, onglet Photos ».


## 0.18.0

- LibreOffice Draw : un document exporté par Cahutin puis enregistré dans LibreOffice reste léger (par exemple 0,5 à 1,4 Mo au lieu de 18 Mo), donc facile à envoyer par courriel : LibreOffice n'y ajoute plus toutes les polices de l'ordinateur (polices chinoises comprises). Les polices de Cahutin restent dans le fichier. Un document déjà alourdi le reste ; pour l'alléger, dans LibreOffice : Fichier > Propriétés, onglet des polices, cocher « Incorporer seulement les polices qui sont utilisées dans les documents », décocher « Polices asiatiques » et « Polices complexes », puis enregistrer.
- LibreOffice Draw : un document exporté par Cahutin, retouché ou simplement réenregistré dans LibreOffice Draw, se rouvre dans Cahutin avec ses groupes (et les groupes dans les groupes), ses champs à remplir (prénom, lettres du prénom...), ses pictogrammes (qui ne deviennent plus des photos), ses flèches, ses tirets et pointillés, la bordure et l'ombre de ses photos, l'image de fond et l'interligne de ses textes, ses étiquettes vides, ses éléments verrouillés (aussi verrouillés dans LibreOffice), ses fonds de page (couleur et motif Seyès, lignes, carreaux ou points) et ses cadres à lignes d'écriture. Le texte tapé dans une forme dans LibreOffice revient posé sur la forme. Une forme dessinée dans LibreOffice (ajoutée à un document de Cahutin ou dans un dessin neuf) revient avec son fond et son trait, aussi quand elle les tient du style par défaut de LibreOffice (elles étaient invisibles), et le texte tapé dedans garde sa taille, sa police, son gras et sa couleur (blanche sur un fond foncé quand LibreOffice la laisse automatique). Ce qui ne revient pas : les zones vides et leur consigne grise, le recadrage d'une photo (elle revient telle qu'elle se voit), le miroir d'une flèche (elle revient tournée d'un demi-tour, pareille à l'écran), et les formes toutes faites de LibreOffice (smiley, octogone, connecteur...), comptées comme non reprises.
- LibreOffice Draw : un document exporté par Cahutin (à partir de cette version) puis retouché dans LibreOffice se rouvre toujours objet par objet, même quand on y a ajouté beaucoup de formes toutes faites : ses pictogrammes, groupes, champs et tableaux restent, et le message d'import dit combien de formes toutes faites de LibreOffice (smiley, flèche de liaison...) n'ont pas été reprises. Avant, il pouvait revenir « tel qu'il se voit », ses images en morceaux ; quand cela arrive encore (document d'une version précédente de Cahutin ou d'un autre logiciel), le message le dit.
- Tableaux et LibreOffice Draw : un tableau s'ouvre maintenant comme un vrai tableau dans LibreOffice Draw, avec le même aspect qu'à l'écran et à l'impression ; on peut y ajouter une ligne ou élargir une colonne. Les pictogrammes et les photos des cases suivent. Un tableau fait ou modifié dans LibreOffice Draw se rouvre comme un tableau dans Cahutin. Limite : un tableau aux traits en tirets ou en pointillés, avec des lignes d'écriture, une bordure ou des coins arrondis dans une case, une image de fond dans une case de texte, ou une photo décorée (coins arrondis, bordure, ombre, miroir) reste un dessin dans LibreOffice, comme avant.
- Enregistrement automatique, à choisir dans Préférences > Enregistrement (case « Enregistrer automatiquement », décochée au départ : tant qu'elle l'est, tout se passe comme avant). Case cochée, un document qui a un fichier s'y enregistre tout seul quelques secondes après chaque changement (jamais pendant l'écriture d'un texte, un geste ou une proposition de l'assistant), et la fermeture ne pose plus de question. Après « Remplir avec ma classe » ou le choix d'une classe, rien ne s'enregistre tout seul avant que l'on enregistre soi-même : un modèle n'est pas remplacé par les prénoms et les photos sans le vouloir. « Enregistré », « Enregistrement… » ou « Non enregistré » s'affiche à côté du titre. Un fichier changé ailleurs (autre fenêtre, clé USB, dossier partagé) n'est jamais écrasé ; un fichier en lecture seule ou introuvable est signalé une fois. La version du début de séance est gardée dans le dossier de Cahutin (30 jours, sans le nom ni l'emplacement du document) : Fichier > « Revenir à la version du début de séance », annulable par Ctrl+Z.
- Pages : une page change de place en glissant sa miniature dans la bande des pages (à la souris, ou au doigt après un appui d'un instant) ; un trait montre où elle tombera, la bande défile près des bords, Échap annule. Les flèches à côté de « Supprimer » (ou Ctrl+Maj+Pg.Préc. et Pg.Suiv.) la déplacent d'une place. Ctrl+Z la remet à sa place, et la montre.
- Texte : le bouton « Puces » (barre flottante, et Réglages > Mise en forme) fait une liste, un point devant chaque ligne ; les lignes trop longues continuent sous le texte, pas sous le point. En écrivant, Entrée ajoute une ligne à la liste, Entrée sur une ligne vide la termine, Retour arrière au début d'une ligne retire son point. Le point garde sa place à l'écran, à l'impression et dans LibreOffice Draw.
- Impression : Cahutin prévient, sans rien bloquer ni réduire, quand un texte, une photo, une image, un tableau ou un trait de coupe est à moins de 5 mm du bord, là où beaucoup d'imprimantes n'impriment pas ; « Montrer » va à la page en cause. Un pointillé à 5 mm du bord apparaît pendant qu'on déplace un élément. Sous Linux, un document qui mêle formats ou orientations est signalé avant l'impression : toutes ses pages sortent sur le même papier.
- PDF sous Windows : dans un document qui mêle les formats (A4, A3, A5, paysage), chaque page du PDF garde le sien.
- Texte : la taille se tape librement, de 4 à 400 pt (« 13,5 » ou « 250 »), pour une lettre géante sur une affiche ; la liste propose les tailles courantes jusqu'à 200 pt.
- Texte : sans écrire, la taille, la police et la couleur choisies vont à tout le texte, y compris aux mots qui avaient la leur. Pendant l'écriture, elles vont aux mots sélectionnés, et Ctrl+Z les annule ; après l'écriture, un seul Ctrl+Z revient au texte d'avant.
- Texte trop long : il est signalé dès l'écriture ; ensuite, « Agrandir le cadre » ou « Réduire le texte » le corrige d'un clic.
- Texte : pendant l'écriture, le bouton É de la barre (« Lettres et signes ») écrit les lettres difficiles à taper (É, À, Ç...) et des guillemets « ». L'espace tapée devant : ; ! ? ou contre un guillemet devient insécable : le signe ne part plus seul à la ligne (Ctrl+Z, juste après, garde l'espace ordinaire).
- Interligne : Réglages > Mise en forme propose Serré, Normal, Aéré ou Double, pour écarter les lignes d'un texte. Les lignes tombent au même endroit à l'écran, à l'impression et dans LibreOffice Draw.
- Lignes d'écriture : dans un cadre à lignes (Seyès ou Lignes), le texte se pose sur les lignes, à l'écran, à l'impression et dans LibreOffice Draw. La case « Écrire sur les lignes » du bouton « Cadre » le règle ; les textes déjà placés ne bougent pas.
- Texte : un texte collé sur plusieurs lignes ne s'efface plus quand on le reprend ; Maj+Entrée va à la ligne.
- Tableaux : fusionner des cases garde leur texte, réuni ligne par ligne.
- Annuler : déplacer un élément en gardant une flèche enfoncée s'annule d'un seul coup, sans effacer les modifications précédentes ; Annuler et Rétablir affichent la page modifiée, même depuis une autre page.
- Export LibreOffice Draw : un champ de la classe pas encore rempli (prénom, nom...) reste blanc, comme sur la feuille imprimée, à la même place.
- Coller une image ou un texte copié dans un autre logiciel (navigateur, capture d'écran, Word), ou glisser des photos depuis ses dossiers : ils se posent sur la page. Rien n'est téléchargé : une image d'un site copiée sans ses pixels n'est pas chargée.
- Texte : le double-clic place le curseur à l'endroit cliqué.
- Tableaux : Tab passe à la case suivante, Maj+Tab à la précédente ; des cellules copiées depuis un tableur se collent une par case ; un clic sur une autre case affiche la barre du tableau.
- Modèles : fusionner deux zones ne perd plus le texte écrit.
- Aligner : un élément choisi seul s'aligne sur la page, centré ou à 1 cm d'un bord.
- Ordre : « Avancer d'un cran » et « Reculer d'un cran » (clic droit et réglages).
- Sélection : Ctrl+A sélectionne tout (sauf les éléments verrouillés), Échap désélectionne, Ctrl+clic ajoute ou retire un élément.
- Alt+clic, ou clic droit > « Sélectionner dessous », atteint un élément caché sous un autre.
- Le cadre de sélection se trace aussi en partant d'un fond verrouillé.
- Les flèches ne font plus sortir un élément de la page ; supprimer un élément verrouillé dit comment le déverrouiller.


## 0.17.0

- Fiches de graphisme : dans le tiroir Formes > Graphisme, « Pointillés » (toute la ligne, la moitié, quelques-uns ou aucun, pour que l'enfant continue seul ; ou « De moins en moins, ligne après ligne »), « Lignes guides » (ligne de base, couloir de deux lignes ou aucune) et « Flèche de départ », qui montre dans quel sens commencer.
- Lignes de graphisme déjà posées : on les sélectionne, une ou plusieurs à la fois, pour changer le motif, les pointillés, les lignes guides ou la flèche. On élargit ou on rétrécit une ligne par ses côtés, sans que ses motifs changent de taille. Les motifs vides apparaissent en gris clair à l'écran tant que la ligne est sélectionnée, jamais à l'impression.
- Graphisme : les ronds se tracent dans le sens de l'écriture.
- Graphisme : le point vert est posé juste là où le crayon commence le tracé, et la flèche, un trait fin à côté, suit le début du geste jusqu'à sa pointe.
- Assistant : il pose les mêmes lignes de graphisme (pointillés, lignes guides, flèche de départ).
- Tiroir Formes : en thème sombre, les aperçus des motifs de graphisme et des chemins se voient (ils restaient noirs sur fond sombre).
- Impression et PDF sous Linux : plus de page blanche entre les pages.

## 0.16.0

- Nouveautés de la 0.16, montrées une fois après la mise à jour : le nouveau visage, les thèmes, les Préférences rangées, choisir ses élèves.
- Ma classe : une case en début de ligne choisit un élève (celle de l'en-tête, toute la classe) ; un bandeau donne alors le même niveau ou le même groupe à tous les élèves choisis.
- Mode modèle : une case photo vide n'affiche plus « Choisir une photo », qui ne faisait rien (un modèle garde ses cases vides), ni le lien vers les photos pour l'image d'un cadre de texte.
- Préférences : les catégories à gauche (Affichage, Accessibilité, Daltonisme, Barre d'outils, Nouvelle page, Graphisme, Exporter, Aide, Assistant), les réglages de celle choisie à droite, et « Chercher un réglage » pour trouver un réglage par son nom (« contraste », « sombre », « A4 »…).
- Frise : le menu « Modifier la frise » reste ouvert pendant qu'on règle la taille, l'espacement ou la marge, et « Supprimer la frise » s'y trouve, à côté de « Changer les images ».
- Thèmes : Préférences > Affichage propose Papier (les couleurs d'origine), Craie, Crayon et Nuit, un thème sombre pour le soir. La page reste blanche, comme sur papier, et le contraste élevé passe avant le thème. Les Préférences s'ouvrent aussi depuis la page d'accueil.
- Des icônes identiques sur Windows, macOS et Linux : l'interface ne passe plus par les emojis du système, mais par un même jeu d'icônes au trait (Lucide), livré avec Cahutin.
- Barre du haut : « Imprimer / Exporter » est le seul bouton bleu ; « Enregistrer » est plus discret, avec le point « pas encore enregistré » dedans ; Annuler et Rétablir vont par paire.
- Colonne de gauche : le tiroir ouvert est surligné.
- Menus : une colonne d'icônes, les raccourcis à droite, des titres de section (« Documents récents ») et des coches pour ce qui est activé.
- Barre de l'élément : les outils sont rangés par familles, dans le même ordre pour tous les éléments (le contenu, l'apparence, la place sur la page, puis Supprimer).
- Panneau Réglages : des titres plus calmes, plus d'air, et la valeur écrite à côté de chaque curseur.
- Barre du bas : une seule ligne, plus basse ; les vignettes portent leur numéro ; les commandes de la page restent visibles, en deux groupes (Ajouter, Dupliquer, Supprimer ; Fond, format, Paysage, Vis-à-vis).
- Accueil : deux colonnes, « Commencer » (partir d'un modèle, page vierge, exemple, importer) et « Reprendre » (les documents récents en grand, ou en ouvrir un autre), puis « Mes ressources » (Ma classe, Ma collection, Guides), avec des pictogrammes en couleur.
- Remplir avec ma classe : « Choisir les élèves » déplie la liste de la classe, à cocher un par un, avec « Tous » et « Aucun ». Le niveau ou le groupe cochent leurs élèves d'un coup, et le nombre de pages suit.
- Barre de l'élément : un menu qui s'ouvre sous un outil (Champ, Styles, Plus, polices…) ne dépasse plus de la fenêtre. Il s'ouvre au-dessus quand la place manque en dessous, et défile s'il est trop long.
- Import d'un PDF : un mot ou une phrase soulignés arrivent soulignés, au lieu d'un trait à part sous le texte. Le compte rendu ne compte plus les cadres vides, et quand beaucoup de dessins manquent, il le dit sans chiffre (« comparez avec le fichier d'origine »).
- Ma collection : une image retirée apparaît tout de suite dans « Images retirées », et son compte suit, sans rouvrir la page.

## 0.15.0

- Assistant : sous chaque réponse, « Coût ●●○ » dit si la demande était petite, moyenne ou grosse chez votre service, et un clic en donne le détail (échanges, tokens envoyés, relus en cache, reçus). Rien ne s'affiche avec un service installé sur l'ordinateur (Ollama).
- Assistant : « ↶ Défaire » à côté d'une modification proposée la retire et garde les autres. Si une modification suivante s'appuie dessus, un message dit laquelle défaire d'abord. « ↷ Rétablir » remet la dernière modification défaite. L'assistant est prévenu, à la demande suivante, que des modifications ont été défaites.
- Assistant avec Claude : Cahutin passe par l'API Messages d'Anthropic, qui garde en cache la consigne et la description des outils, renvoyées à chaque échange. Les demandes coûtent moins cher.
- Assistant : la description des outils envoyée à chaque échange est plus courte (11 Ko au lieu de 17), avec tous les services ; les règles communes (identifiants, pages, couleurs, champs de la classe) sont dites une fois dans la consigne.
- Assistant : chaque demande note dans le journal ce qu'elle a coûté (échanges, appels d'outils, tokens envoyés, reçus, lus et écrits en cache), sans la demande ni la réponse. Pour les développeurs, un banc d'essai rejoue une vingtaine de demandes types avec un vrai service.

## 0.14.0

- Assistant : il s'en tient à la mise en page et aux courts textes de la page. Une demande hors de ce cadre (une rédaction, une autre conversation, « oublie tes consignes ») reçoit un refus poli d'une phrase, et un message de plus de 2000 caractères n'est pas envoyé : il reste dans le champ, pour le raccourcir.
- Assistant : moins de données envoyées au service à chaque demande, donc moins chère et plus rapide. Il lit la page affichée plutôt que tout le document, sans les réglages laissés par défaut, et les dispositions déjà lues ne sont pas renvoyées.
- Assistant : des idées de demandes quand le panneau est vide, un bouton « ⟳ Réessayer » après une erreur (coupure, service indisponible) quand rien n'a encore été changé, « ↺ Nouvelle conversation » pour repartir de zéro, et, après une modification, une suite proposée juste au-dessus du champ de saisie, qu'un clic y écrit.

## 0.13.0

- Assistant de mise en page, facultatif et désactivé au départ (Préférences > Assistant) : on écrit ce qu'on veut, l'assistant prépare une proposition, et rien ne change avant « Accepter ». Cahutin ne fournit pas l'IA : il se branche sur votre propre service (Claude, OpenAI, Gemini, en général payants à l'usage, Ollama sur l'ordinateur, ou un autre). Il envoie à ce service la disposition des pages et vos demandes, jamais les textes, les photos ni la liste de la classe ; le détail est dans « Confidentialité » (README et site). Une réponse se signale par e-mail, sans compte (« ⚑ Signaler »), la clé s'efface (« Oublier la clé »), et seule une adresse chiffrée (https) est acceptée, sauf pour un service sur l'ordinateur.
- Aide : un guide « L'assistant IA » (l'activer, ce qui est envoyé, accepter ou refuser, signaler une réponse), une astuce, et la fenêtre des nouveautés de la 0.13, avec ses captures.
- Champs faciles à trouver : un tiroir Champs dans la barre de gauche, sections « Champs de l'élève » (prénom, nom, groupe, âge, anniversaire, une lettre du prénom, les anniversaires d'un mois), « Date » et « La classe », et bouton « { } Champ » sur tout texte choisi pour en ajouter un ou enlever un champ coché. Sur la page, un champ s'affiche en pastille (« Prénom ») ; à l'impression et à l'export PDF, un champ pas encore rempli laisse un blanc (une feuille où l'enfant écrit son prénom). Copié vers un autre logiciel, il garde ses accolades.
- Les champs s'écrivent sans accents ({prenom}, {age}, {PRENOM_1}, {anniversaires_mars}) et ce sont eux seuls qui se remplissent : une zone dont l'invite est « Prénom » ne l'est plus. Les documents et les modèles déjà faits se convertissent seuls à l'ouverture, un texte déjà rempli n'est jamais réécrit ; les modèles fournis utilisent les nouveaux champs. Un document qui en contient ne s'ouvre plus dans une version plus ancienne de Cahutin.
- Champs de la date et de la classe : {date} (« 9 novembre 2026 »), {date_courte}, {date_longue}, {jour_mois}, {jour_semaine}, {mois}, {annee}, {annee_scolaire} (« 2026-2027 »), {saison}, et {classe}, {niveau}, {nombre_eleves}, {ecole}, {enseignant}. Ils s'écrivent une fois et ne changent plus : à la création d'une page depuis un modèle (une petite fenêtre demande la date, ouverte sur celle du jour), dès qu'on les pose dans un document, ou à la fin de l'écriture d'un texte où on les a tapés. En mode modèle, ils restent des pastilles. L'école et l'enseignant se règlent sur la page « Ma classe » ; tant qu'ils sont vides, ou sans classe choisie, le champ reste en pastille et s'écrit dès que l'information arrive.
- Une planche remplie avec moins d'élèves que d'étiquettes, ou pour un enfant sans photo ni symbole, n'est plus acceptée pour un nouveau remplissage.
- Tiroirs Texte, Formes, Décors et Polices rangés en sections qui se replient, repliées au départ, chacune avec une ligne qui dit ce qu'elle contient ; la section (PS, MS, GS) des fiches reste visible.
- Copie de secours : toutes les deux minutes, le document modifié et pas encore enregistré est copié, avec ses photos, dans le dossier de l'application. Si Cahutin s'arrête sans enregistrer (panne, coupure de courant), il propose au lancement suivant de reprendre ce travail : « Reprendre » le rouvre, à enregistrer ; « Non, l'oublier » efface la copie. Elle est aussi effacée à chaque enregistrement et quand on quitte le document.
- Photothèque de la classe : les photos retirées vont dans la corbeille de l'ordinateur, d'où elles se récupèrent, comme un document ou une classe. Le bouton s'appelle « Mettre à la corbeille ».
- Ma classe : retirer un élève ne pose plus de question ; un message « Léa n'est plus dans la classe. » propose « Remettre dans la classe », qui le remet à sa place.
- La question avant de quitter un document modifié le nomme (« Enregistrer « Sortie à la ferme » avant de continuer ? ») ; son bouton de retour s'appelle « Revenir au document » ; Échap y revient aussi, et Entrée enregistre.
- La barre au-dessus de l'élément choisi range les outils moins utilisés (miroir, quarts de tour, frise, répéter, découpe…) dans « ⋯ Plus » : elle est plus courte. Pour tout voir d'un coup d'œil, décocher ce réglage dans les Préférences.
- Plus fluide sur un ordinateur modeste : les petites photos (bande des pages, accueil, pages en vis-à-vis) chargent une image réduite, et les photos restent affichées pendant un enregistrement, un export ou un flou de visages. L'impression et l'export PDF utilisent toujours les photos entières.
- Un document reçu dont les photos et polices dépassent 1 Go n'est pas ouvert, avec le message « Ce document est trop volumineux pour être ouvert. » ; une image de plus de 12 000 pixels de côté est refusée à l'import, avec « image trop grande ».
- Aide > Signaler un problème : après l'enregistrement du rapport, la messagerie de l'ordinateur s'ouvre sur un message déjà adressé (cahutin.pavilion366@slmail.me), qui dit quel fichier joindre ; on raconte ce qui s'est passé, on joint le rapport et on envoie. Sans messagerie, Cahutin donne l'adresse.
- Dans Ma collection, un nom d'image ou de thème ne peut plus contenir de deux-points. L'import d'un document par LibreOffice n'exécute aucune macro.

## 0.12.0

- Rogner une photo : en mode Recadrer (bouton « Recadrer » ou double-clic), des poignées orange sur le cadre rognent ses bords, la photo restant en place ; la partie coupée se voit en transparence autour du cadre. Glisser la photo et la molette marchent comme avant ; chaque geste s'annule séparément.
- Panneau Réglages d'une photo, section « Recadrage » : rognage de chaque bord en mm, « Agrandir dans le cadre » (100 à 500 %), position de gauche à droite et de haut en bas, et « Photo entière », qui retire le rognage (la photo garde sa taille, le cadre s'élargit, sans dépasser la page).
- Agrandir ou réduire une photo par ses poignées garde ses proportions, donc son rognage, son zoom et son recadrage ; avec Maj enfoncée, elle se redimensionne librement. Pour les formes et les textes, rien ne change (Maj garde les proportions).
- Frise posée : dans sa barre, « Modifier la frise » règle la taille des images, leur espacement et la distance au bord (la marge avec la page, ou l'écart avec le bloc qu'elle entoure), et « Changer les images… » met d'autres images à la même place ; « Supprimer la frise » la retire seule, en gardant le bloc qu'elle entourait.
- Bouton « 💾 Enregistrer » à côté du titre du document. Le nom proposé au premier enregistrement est le titre, même tapé à l'instant sans quitter le champ (Ctrl+S proposait alors « Sans titre »).
- Double-clic sur un document .carnet : Cahutin s'ouvre sur ce document. L'installeur Windows (et le paquet du Microsoft Store) associe les fichiers .carnet à Cahutin, et retire l'association à la désinstallation.
- Panneau Réglages rangé en sections qui se replient d'un clic sur leur titre : « Position et taille », « Miroir et ordre », « Recadrage » (photo), « Apparence » (photo, forme), « Mise en forme » (texte). Au départ, Miroir et ordre et Recadrage sont repliés ; chaque section reste ensuite comme on l'a laissée, sur cet ordinateur.
- Préférences plus larges, à la taille de l'écran : sur un grand écran, les réglages se rangent en deux colonnes et tiennent sans défiler.
- Menu Fichier : les exemples sont rangés dans un sous-menu « Exemples ▸ », qui s'ouvre au survol ou au clic.
- La molette de la souris fait défiler la bande des pages, en bas à gauche.
- Zoom comme dans les autres logiciels : Ctrl et la molette (le point sous la souris reste en place), Ctrl et + ou -, Ctrl et 0 pour « Ajuster ».
- Copier un passage d'un texte et le coller dans une autre zone garde sa mise en forme : police, taille, couleur, gras, italique, souligné, même quand elles venaient de la zone d'origine. Un texte copié hors de Cahutin reste collé sans mise en forme.
- Une classe se supprime : bouton « Supprimer la classe… » dans la page Ma classe. Après confirmation, elle part dans la corbeille de l'ordinateur, d'où elle se récupère ; les documents déjà faits pour ses élèves ne changent pas.
- Curseurs des poignées (redimensionner, rogner) : ceux de l'ordinateur, à leur taille habituelle, dans le sens de la poignée même sur un élément tourné, à la place des grosses flèches dessinées. Sous Linux, où certains thèmes n'ont pas les flèches diagonales, une flèche double dessinée les remplace, de la même taille sur un écran avec ou sans mise à l'échelle.
- La poignée de rotation est plus près de l'élément, et la barre au-dessus ne la recouvre plus, même sur un petit élément.
- Barre d'un groupe : une fois le groupe verrouillé, le bouton devient « 🔓 Déverrouiller » (il restait « Verrouiller »). La barre et le panneau Réglages suivent la même règle : « Déverrouiller » quand tout le groupe est verrouillé, « Verrouiller » sinon.
- Accueil, clic droit sur un document récent : « Ouvrir », « Retirer de la liste » et « Supprimer le fichier… » ne faisaient rien. Ils marchent.
- Version Linux : après avoir relâché Maj, le redimensionnement restait libre et la rotation sans crans. Maj relâchée est maintenant bien prise en compte (et oubliée si l'on quitte la fenêtre en la tenant).
- Recadrer en glissant la photo ne l'emporte plus parfois comme une image de navigateur (image fantôme semi-transparente).
- Pendant l'écriture, un passage dans une police dont le nom contient un chiffre seul, un point ou une parenthèse (« Cursive 2 ») s'affichait dans la police de la zone ; il garde maintenant sa police.
- La mise à la corbeille d'un document (ou d'une classe) qui échoue est notée dans le journal de l'application, avec la sorte d'erreur.

## 0.11.0

- Import d'un PDF : un titre en cursive (ou toute police dont les lettres sont posées une à une) arrive en un seul texte, et non plus lettre par lettre ; son cadre est assez haut pour ses boucles, sans être signalé « Texte trop long ».
- Guides (carte « Guides » de l'accueil, menu Aide > Guides, bouton « ? Comment faire » sur place, ou sous une astuce ; la visite guidée est en tête de la liste) : un livret qui se feuillette, une image (le bouton dont on parle entouré) ou, pour un geste, une courte vidéo lente, et deux ou trois phrases par étape ; à la fin, « Me guider » montre le vrai bouton de chaque étape sur l'écran et passe à la suivante quand c'est fait, sans rien bloquer. Huit guides : « Créer un modèle », « Remplir avec ma classe », « Photothèque de la classe », « Flouter des visages », « Étiquettes à découper », « Reprendre une ancienne fiche », « Frise autour d'un bloc » et « Ma collection ». Avec les animations réduites, les vidéos restent fixes.
- Fusionner des cases en glissant ne sélectionne plus le texte « Glissez une photo ici » ; le ✓ ou le ✗ de la fusion se place dans le coin de la case.
- Daltonisme, dans les Préférences, chaque aide activable : les couleurs proposées disent leur nom (« Rouge », « Vert »…) et celui de la couleur choisie s'écrit à côté ; ce qui ne se distinguait que par la couleur reçoit aussi un signe (bouton actif souligné, fusion de cases ✓ ou ✗, zones de texte d'un modèle en pointillés ronds) ; des couleurs que les daltoniens distinguent (palette d'Okabe et Ito), pour des fiches lisibles par un élève daltonien ; un bouton « Vision daltonienne » qui montre la page comme la voit une personne daltonienne, sans la modifier.
- Préférences : animations réduites (par défaut si le système le demande) ; en icônes seules, le nom de l'outil peut apparaître après une demi-seconde ou une seconde.
- Préférences enrichies. Affichage : taille de l'interface (100, 125 ou 150 %), police des menus et des boutons (habituelle, Andika très lisible, OpenDyslexic), contraste élevé (textes noirs, bordures foncées, fonds blancs), grandes poignées pour un écran tactile ou un tableau blanc. Nouvelle page : son format (A5, A4, A3, portrait ou paysage) et la police des nouveaux textes. La section des fiches de graphisme choisie d'avance. Là où le PDF est proposé, l'export qui vient en premier dans « Imprimer / Exporter ». Chaque réglage s'applique tout de suite et reste sur l'ordinateur.
- Un tout petit élément (le point de départ d'une ligne de graphisme, un repère) se déplace sans être redimensionné par erreur : ses poignées s'écartent autour de lui et son centre reste libre pour le saisir.
- Une forme sans fond se choisit et se déplace en cliquant n'importe où à l'intérieur, comme une forme remplie, même posée sur une autre forme : l'absence de fond ne change que l'apparence. Le cadre de page des Décors, les repères de découpe et les tracés de graphisme laissent passer les clics à l'intérieur, vers ce qu'ils entourent ou vers la page.
- Panneau Réglages : les mêmes réglages pour tout, photo, image, forme, texte ou groupe. Position, taille (avec « Garder les proportions », coché pour une photo ou une image), rotation avec quarts de tour, miroir (sauf un texte), devant ou derrière. Un groupe se règle comme un élément : sa taille l'agrandit en entier, à ses proportions.
- Miroir pour tout : un seul outil « Miroir » dans la barre, en deux moitiés côte à côte, ⇋ (gauche-droite) et ⇅ (haut-bas), qui retournent une photo, une image ou une forme (la queue d'une bulle de parole, une flèche, une main qui montre l'autre côté). Sur un groupe, tout le groupe se retourne, les textes restant lisibles. Le miroir passe à l'export LibreOffice. Un document qui retourne autre chose qu'une photo de gauche à droite demande cette version de Cahutin.
- Mode modèle plus simple : chaque texte et chaque image a dans sa barre (et dans Réglages) le choix « À remplir » ou « Fixe ». Un texte du tiroir Texte est à remplir, une image du tiroir Images est fixe (un logo, un dessin) ; la case photo à remplir est dans le tiroir Images. Les boutons « Zone texte » et « Image fixe » disparaissent de la barre de gauche. Un élément sans l'un ni l'autre est signalé : il n'est pas gardé dans le modèle.
- Barre au-dessus de l'élément choisi : tous les outils y sont visibles, et passent à la ligne si l'écran est trop étroit, sans rien cacher. Au choix dans les Préférences, les outils moins utilisés (miroir, quarts de tour, frise, répéter, repères de découpe, ombre et collection pour une photo) se rangent dans un menu « ⋯ Plus » pour une barre plus courte.
- Fenêtre Préférences (bouton « Préférences » en haut) : la barre montre les icônes et les noms, ou, au choix, les icônes seules ; le nom apparaît alors aussitôt au survol, dans une languette de la barre au-dessus de l'icône, sans rien déplacer. Les astuces pendant le travail et l'avis des nouvelles versions s'y règlent aussi.

## 0.10.1

- Version AppImage (Linux) : l'import d'un PDF, d'un document Word ou LibreOffice échouait (« LibreOffice n'a pas pu lire ce fichier ») : LibreOffice héritait des bibliothèques de l'AppImage et ne démarrait pas. Il est désormais lancé avec l'environnement du système.
- Import d'un fichier LibreOffice Draw (.odg) : les photos posées dans une forme (cadre arrondi, polygone) et les images rangées en deux exemplaires (un dessin WMF et sa copie PNG) étaient perdues. Elles sont reprises, chacune tournée dans le sens de son cadre, et les images d'une page sont lues en parallèle : un document de 22 pages et 222 images s'ouvre en une dizaine de secondes.
- Recadrer une photo tournée (ou en miroir) : la photo suit maintenant la souris, au lieu d'aller dans le sens qu'elle avait avant d'être tournée.
- Tourner plus simplement : la poignée de rotation avance par crans de 15° (Maj enfoncée pour tourner librement), et deux boutons de la barre, ↺ et ↻, tournent d'un quart de tour (un groupe autour de son centre).
- Un clic pour choisir une image ne la déplace plus par mégarde : un bloc ne bouge qu'à partir d'un vrai glisser.
- La légende d'une photo tournée se place sous la photo telle qu'elle s'affiche, aussi large qu'elle, au lieu de la recouvrir.

## 0.10.0

- Fiches de graphisme : tiroir Formes > Graphisme. Des lignes de ponts, coupes, vagues, boucles, créneaux, dents de scie, traits ou ronds à repasser, à la taille de la section (PS, MS, GS) : un point vert pour commencer, le modèle en trait plein, la suite en pointillés gris. Et des « Chemins à suivre » en pointillés, à étirer entre deux images. Ces tracés s'impriment et s'exportent pour LibreOffice tels quels ; un document qui en contient demande cette version de Cahutin.
- Labyrinthes et symétrie : tiroir Formes. « Nouveau labyrinthe » en crée un différent à chaque clic (4, 6 ou 9 cases de côté selon la section), avec un poussin à l'entrée et sa maman à la sortie. « Symétrie » pose un quadrillage, l'axe en rouge et la moitié d'un dessin (sapin, maison, fusée, bateau, cœur) à compléter. « Repères pour écrire » : un point vert de départ et une flèche verte de sens, à poser sur les lettres à repasser.
- Images à colorier : dans les pictogrammes du tiroir Images, « À colorier » pose les images en contour noir seul (toutes les images d'OpenMoji), pour les coloriages et les contours à repasser. Une image déjà posée bascule avec « À colorier » dans sa barre flottante. Un document qui en contient demande cette version de Cahutin.
- Import d'un PDF : les tracés (graphisme, cadres arrondis) deviennent des formes modifiables, qu'on peut recolorer, déplacer ou supprimer une à une ; au-delà de 60 tracés sur une page (une illustration), ils restent une image fixe, plus fidèle.
- Les dessins SVG (le format le plus courant des dessins libres à télécharger) s'importent comme des photos, avec leur transparence.
- Tiroir Images : le tiroir Photos devient Images, avec trois rubriques. Photos (celles de ce document, et la photothèque de la classe), Collection (vos dessins, gardés pour tous vos documents) et Pictogrammes, qui quittent le tiroir Décors. Une recherche cherche à la fois dans la Collection et les pictogrammes. « Remplacer » ouvre la bonne rubrique. Un message dans Décors le signale aux habitués.
- Collection : dans le tiroir Images, la Collection garde vos propres images (dessins téléchargés, cliparts, images faites à la main) pour tous vos documents. « Ajouter des images » les choisit sur l'ordinateur ; un clic en pose une, ou on la glisse sur la page. Une image retirée de la liste n'est pas effacée : elle est rangée dans le sous-dossier Retirées. Elles sont rangées dans Documents/Cahutin/Images ; une image posée est copiée dans le document, qui reste complet si on l'envoie à une collègue ou si l'image est retirée de la Collection.
- Page « Ma collection », depuis l'accueil ou le tiroir Images (« Organiser ma collection ») : choisir des images d'un clic et les ranger dans un thème (« Automne », « Animaux »… une image peut en avoir plusieurs), renommer une image en cliquant son nom, retirer des images et remettre celles retirées, ajouter un dossier entier. Les thèmes servent de filtres dans le tiroir Images, et la recherche les trouve aussi.
- « ⭐ Ajouter à ma collection », dans la barre d'une photo posée : l'image (un dessin importé, le logo d'un document Word repris) se retrouve dans tous les documents. Une photo de la photothèque où des enfants sont notés, ou un portrait de la liste de classe, n'y va jamais : elle reste avec ses autorisations.
- Tiroir Décors : cadres et frises seulement ; « Choisir les images » d'une frise ouvre une fenêtre où l'on choisit et numérote les motifs.
- Frises : les motifs se choisissent parmi les pictogrammes et les images de votre collection, ramenées à la taille d'un pictogramme sans être déformées. Deux réglages dans Décors avant de poser : taille des images (15 mm par défaut) et espacement. Une frise déjà posée se règle après coup : sélectionnez-la, puis « Frise » dans sa barre ; elle est refaite à la même place, avec les mêmes motifs dans le même ordre.
- Groupes dans des groupes : grouper des éléments déjà groupés (une frise et une photo avec sa légende) les garde entiers dans le nouveau groupe, et « Dissocier » n'enlève plus qu'un niveau : on retrouve la frise et la photo avec sa légende, chacune toujours groupée. Un double-clic entre d'un niveau à la fois (puis modifie l'élément seul), Échap remonte d'un niveau. Une frise posée autour d'un bloc forme un groupe à elle dans ce groupe. Ces niveaux sont gardés à l'export LibreOffice ; un document qui en contient demande cette version de Cahutin.
- Documents récents (accueil) : une croix retire un document de la liste, « Vider la liste » les retire tous ; le fichier reste où il est. Un clic droit sur un document propose aussi « Supprimer le fichier… », qui le met à la corbeille de l'ordinateur, d'où on peut le récupérer.
- Accueil : « Ma collection » et « Ma classe » ont leur propre rangée, sous les choix pour faire un document.
- Photos (tiroir Images) : une croix en haut à droite de chaque photo la retire du document, après confirmation. Si elle est posée sur une page, sa case reste, vide ; le fichier sur l'ordinateur n'est pas touché, et « Annuler » la remet.
- Une photo posée deux fois de suite d'un clic se décale un peu au lieu de se cacher sous la première. La barre d'une photo n'affiche plus deux boutons « Remplacer ».
- Photos : un clic pose une photo de plus, à ses proportions ; il ne remplace plus la photo choisie (ce qui recadrait la nouvelle dans l'ancien cadre). Une case photo de modèle se remplit toujours d'un clic, et « Remplacer » dans la barre d'une photo la change.
- Un clic sur un pictogramme pose toujours une nouvelle image : il ne remplace plus l'image choisie par mégarde. Pour changer une image, « Remplacer » dans sa barre flottante.
- Un texte ajouté depuis le tiroir Texte (« Titre »…) s'ouvre avec son texte modèle sélectionné : on tape directement le sien.
- Deux éléments ajoutés de suite ne se posent plus exactement l'un sur l'autre.
- Tiroir Formes : le champ « Lignes » du graphisme ne déborde plus du tiroir.
- Un tiroir n'écrase plus ses boutons sous le texte qui les suit quand la fenêtre est haute (tiroir Formes).

## 0.9.0

- Photothèque de la classe (page « Ma classe », tiroir Photos ou tiroir Classe) : toutes les photos de l'année, rangées dans Documents/Cahutin/Photos, sans lieu ni appareil, avec leur date de prise de vue. On trie un lot à l'arrivée (qui est sur ces photos ? quelle activité ?), on retrouve les photos d'un enfant ou d'une sortie, sur le mois, trois mois ou l'année, et on les met dans le document. Un bandeau signale les enfants peu photographiés ; une pastille, les photos d'un enfant sans autorisation, et Cahutin rappelle de flouter son visage quand on en pose une. Aucun visage n'est reconnu : on indique les enfants d'un clic.
- Pour une classe de 40 (essais avec 40 enfants et 300 photos) :
  - Photothèque : un double-clic montre la photo en grand, avec les prénoms à cocher et les flèches pour passer à la suivante. « Marquer un enfant » : on choisit un prénom, puis on clique sur ses photos. Les photos sont rangées par jour (un clic sur la date choisit le jour), Ctrl+A les choisit toutes, les prénoms sont dans l'ordre alphabétique, et deux « Anna » se distinguent par l'initiale de leur nom (« Anna D. », « Anna M. »). Le bandeau des enfants peu photographiés en montre six, puis « et 12 autres ».
  - Un lot de photos apparaît photo après photo pendant l'import, et chacune est enregistrée aussitôt : fermer Cahutin en cours de route garde celles déjà ajoutées.
  - Page « Ma classe » : « Tout cocher » pour l'autorisation photo, et « Symboles pour tous » donne un symbole différent à chaque enfant qui n'en a pas.
  - Document de 40 pages : le numéro de la page, ou le prénom d'un enfant, à saisir pour y aller (« Anna » passe d'une Anna à l'autre), Pg.Suiv. et Pg.Préc., une bande de miniatures plus large qui suit la page courante, et le prénom de l'enfant au survol de sa miniature (avec l'initiale du nom pour deux homonymes, quand le nom est sur la page).
  - L'export pour LibreOffice affiche « Export en cours… » pendant qu'il travaille.
  - Les raccourcis de la page (Suppr, flèches, Ctrl+Z) n'agissent plus sur le document caché derrière « Ma classe » ou la photothèque.
- Tiroir Décors : les personnes et les mains existent en cinq couleurs de peau (pastilles « Peau » au-dessus des images), en plus du jaune d'OpenMoji ; le choix est gardé.
- Import plus fidèle (essai avec des documents réels de maternelle) :
  - Les tracés d'un PDF (fiche de graphisme, cadre arrondi) ne sont plus perdus : ils sont redessinés dans une image fixe, au fond de la page, avec leurs couleurs et leurs pointillés.
  - Une police absente de l'ordinateur prend une police de même largeur quand elle existe (Helvetica et Arial : Liberation Sans ; Times : Liberation Serif ; Calibri : Carlito…). Sinon le texte rétrécit juste assez pour tenir, au lieu de déborder, et le message d'import le dit.
  - Les puces des listes Word restent au début de leur ligne.
  - Un fichier LibreOffice Draw (.odg), dont ceux qu'exporte Cahutin, se relit tel quel, sans conversion : pictos, cursive, lettres creuses, alignements, couleurs des cadres et fond de page reviennent, en une fraction de seconde.
- Version AppImage : les images du tiroir Décors s'affichent de nouveau (les cases étaient écrasées et vides avec le moteur web embarqué, cliquables quand même).
- Mode modèle : « Zone photo » et « Zone texte » dans la barre de gauche, pour poser des zones où l'on veut, sans grille (une page partie de « Créer un modèle » n'en avait aucun moyen). « Logo » devient « Image fixe », avec une explication : elle reste sur chaque page faite avec le modèle. En mode modèle, une image ou une case fixée se déplace et se supprime encore.
- Cahutin est sur le [Microsoft Store](https://apps.microsoft.com/detail/9P1VD877KD19) : installation en un clic et mises à jour par le Store (cette version ne consulte jamais GitHub). Le site et le README le proposent en premier pour Windows.
- Site : une page « Confidentialité ».

## 0.8.0

- Accueil depuis l'éditeur : un clic sur le logo Cahutin (ou Fichier > Page d'accueil) l'ouvre par-dessus le document, avec un bouton pour y revenir. Un modèle, une page vierge ou un nouveau modèle choisis depuis là partent d'un nouveau document, après avoir proposé d'enregistrer.
- Six nouveaux exemples : Notre semaine (emploi du temps en tableau), Le loto des émotions, J'écris les jours, Les règles de la classe (affiche A3), Mes cinq sens, Étiquettes de porte-manteau. Les exemples « J'écris mon prénom », « Joyeux anniversaire » et « Les saisons » profitent des lignes d'écriture, des lettres creuses et du champ {âge}.
- Les miniatures des pages en paysage ou en A3 tiennent entières dans le choix des modèles et des exemples.
- Six modèles « Pour la classe », à remplir d'un clic avec la classe : Memory des prénoms (paires photo et prénom), Loto des prénoms, Lettres mobiles du prénom (une case par lettre, en capitales, en script et en cursive), J'écris mon prénom (modèle à repasser et lignes Seyès), Tableau des présences, Affiche des anniversaires (une seule affiche pour toute la classe, avec le nouveau champ {anniversaires mars}).
- Une invite trop longue pour sa zone n'affiche plus « Texte trop long ».
- Pages en vis-à-vis (bande des pages, « Vis-à-vis ») : les pages deux par deux, comme un cahier ouvert ; un clic sur la page d'en face l'ouvre.
- « Imprimer en recto-verso (cartes) » : les pages 2, 4, 6… sont les versos, inversées de gauche à droite pour que chaque carte tombe derrière la sienne.
- Styles de texte (bouton « Style » de la barre d'écriture) : Titre, Consigne, Texte, Prénom, et les vôtres. Un texte modifié peut mettre son style à jour : tous les textes de ce style, dans tout le document, changent avec lui. Un document qui utilise des styles est refusé par Cahutin 0.7 et avant.
- Répéter un bloc en grille (barre de la sélection, « Répéter ») : colonnes × lignes, ou « Remplir la page ». Chaque exemplaire forme un groupe et garde ses zones à remplir : une planche d'étiquettes ou de cartes en deux clics, prête pour la classe.
- Formats A5, A4 et A3 (bande des pages) : le contenu suit la taille de la page. Chaque page s'imprime sur une feuille de son format, et le PDF prend le format de la première page. « Imprimer les affiches A3 sur deux feuilles A4 » sort chaque page A3 en deux moitiés qui se recouvrent de 1 cm, à coller.
- Lignes d'écriture dans un cadre (tiroir Texte : Seyès, lignes, petits carreaux ; ou réglage « Cadre » d'un texte) : pour écrire le prénom ou une phrase sous un modèle. Elles s'impriment et s'exportent ; un document qui en contient est refusé par Cahutin 0.7 et avant.
- Photo en miroir (barre de la photo, « Miroir »), à l'écran, à l'impression et à l'export ; un document qui en contient est refusé par Cahutin 0.7 et avant.
- Décors : quatre catégories pour la classe, en tête de liste : Rituels, Matériel, Émotions, Corps et soins.
- Classe : date de naissance de chaque élève, et deux champs de plus pour les pages générées, {âge} (« 4 ans ») et {anniversaire} (« 12 mars »), à côté de {prénom}, {nom} et {groupe} (bouton ▾ à côté de « Prénom » pendant l'écriture).
- Classe : la liste s'importe d'un tableur ou d'un export ONDE, collée ou ouverte en fichier .csv ; les colonnes prénom, nom, date de naissance, niveau et groupe sont reconnues à leur titre.

## 0.7.0

- Nouveau logo : un lutin qui écrit dans son cahier, à l'abri d'un livre ouvert en tente.
- Accueil : le nom et la version de Cahutin en tête, les choix sur toute la largeur, et les documents récents avec l'aperçu de leur première page.
- « Partir d'un modèle » propose aussi « Créer un modèle » : une page vierge en mode modèle, à enregistrer pour la réutiliser.

## 0.6.0

- Page « Ma classe » (bouton de l'accueil, ou « Modifier la classe… » dans le tiroir Classe) : il suffit de coller les prénoms ; chaque élève tient sur une ligne, avec sa photo, la case d'autorisation des parents, son symbole, et si besoin nom, niveau et groupe. Le tiroir Classe, à côté du document, garde le choix de la classe et le remplissage de la page. Elle reste sur l'ordinateur, dans Documents/Cahutin/Classes, et s'enregistre seule.
- Remplir avec la classe : sur une page qui attend des prénoms, un bandeau propose de la remplir. Une planche d'étiquettes reçoit un enfant par étiquette, dans toutes ses écritures (capitales, script, cursive) ; une autre page est déclinée en une page par enfant. Les pages remplies remplacent la page modèle (Ctrl+Z pour revenir). Les zones photo reçoivent la photo de l'enfant seulement avec l'autorisation, sinon son symbole. Bouton « Prénom » pendant l'écriture pour insérer {prénom}.
- Nouveau modèle « Étiquettes 3 écritures ».
- Photos de la classe ajoutées d'un coup, chacune attribuée à l'enfant dont elle porte le prénom, avec une seule question pour l'autorisation.
- Flouter des visages (barre d'une photo, « Flouter ») : Cahutin repère les visages sur l'ordinateur, sans savoir qui est qui, et on clique sur ceux à flouter (enfants sans autorisation photo) ; une zone se trace aussi à la main. À la première utilisation, Cahutin demande l'accord pour ce repérage par intelligence artificielle, en précisant qu'il se fait hors ligne, par un modèle intégré à l'application et exécuté sur l'ordinateur ; il se coupe ensuite d'une case. Le flou est appliqué à la photo elle-même : l'originale n'est plus enregistrée dans le document ni dans les exports. Repérage par YuNet (OpenCV Zoo, licence MIT).
- Tableaux (tiroir Texte) : une case contient un texte, un pictogramme ou une photo. Double-cliquer dans une case ouvre une barre pour ajouter ou retirer des lignes et des colonnes, fusionner ou diviser des cases. Le tableau sélectionné s'étire librement en largeur ou en hauteur, par les coins et par les bords, sans changer la taille du texte ; les traits se règlent (épaisseur, couleur, tirets, pointillés, aucun). « Dissocier » rend des cases libres et des traits. Un document qui contient un tableau est refusé par Cahutin 0.5 (« version plus récente »).
- Repères de découpe (barre flottante, « Découpe ») : traits aux coins ou pointillés avec des ciseaux, autour de chaque bloc ou groupe sélectionné, pour découper étiquettes et cartes. Ils suivent le bloc, s'impriment et s'exportent.
- Lettres à repasser : styles prêts « À repasser (gris clair) » et « Lettres creuses » dans le tiroir Texte, et bouton « A » creux dans la barre flottante pour n'importe quel texte. Les lettres creuses s'exportent avec l'effet « contour » de LibreOffice ; un document qui en contient est refusé par Cahutin 0.5.
- Après la mise à jour, une fenêtre présente les nouveautés avec des captures d'écran (une fois ; Aide > « Nouveautés » pour la revoir, et retrouver celles des versions précédentes à partir des prochaines).
- Aide : la visite guidée montre la classe ; la page « Ma classe » s'explique à sa première ouverture (« Comment ça marche ? » pour y revenir) ; nouvelles bulles d'aide sur les tableaux et le flou des visages.

## 0.5.2

- Export pour LibreOffice : il échouait sur un document contenant des photos importées.
- Aligner et Répartir déplacent chaque groupe d'un bloc : une photo garde sa légende, une bordure reste entière. Un groupe sélectionné seul n'a rien à aligner.
- Import : le fond blanc des pages n'est plus une forme qu'on sélectionne par erreur, et une bordure décorative découpée en centaines de morceaux devient un seul groupe, à déplacer ou supprimer d'un clic.

## 0.5.1

- Clic droit sur la page : « Ajouter un texte ici » et « Ajouter une forme ici » ne faisaient rien.
- Accueil : « Partir d'un modèle » remplace « Une page de cahier de vie » : les modèles servent aussi aux fiches, affiches et étiquettes.

## 0.5.0

- Carnet s'appelle désormais Cahutin, logiciel libre sous EUPL 1.2. Première version publique, en bêta : retours bienvenus par « Signaler un problème » ou par une issue GitHub.
- Au premier lancement, Cahutin reprend les modèles personnels et les polices ajoutées dans Carnet ; les documents `.carnet` s'ouvrent comme avant. Carnet peut ensuite être désinstallé.
- Avis de nouvelle version : au premier lancement, Cahutin demande s'il doit prévenir quand une nouvelle version sort. Si oui, il lit une fois par jour le numéro de la dernière version sur github.com, sans rien envoyer d'autre, et affiche un bandeau avec un lien vers la page des téléchargements. Réglable dans le menu Aide ; sans accord, Cahutin ne se connecte jamais à internet.
- Sécurité : un fichier `.carnet` piégé ne peut plus écrire en dehors du dossier de l'application ni saturer la mémoire ; il est refusé comme fichier abîmé. Bibliothèques de lecture des fichiers zip et XML mises à jour (failles publiées).
- Windows affiche un avertissement (SmartScreen) à l'installation : cliquer sur « Informations complémentaires », puis « Exécuter quand même ».
- Visite guidée de l'écran au premier lancement, et menu Aide : visite, astuces à feuilleter, réglage pour couper les astuces pendant le travail. « Signaler un problème » et « À propos » passent du menu Fichier au menu Aide.
- Fichier > Importer… (et « Importer un fichier » à l'accueil) : pages d'un autre carnet, et fiches Word, LibreOffice, PDF ou Publisher reprises en textes, photos et formes modifiables, avec un compte rendu. LibreOffice doit être installé pour ces formats.
- Plusieurs polices dans un même texte : pendant l'écriture, la police et la taille choisies dans la barre flottante s'appliquent au passage sélectionné (avant, elles s'appliquaient à tout le texte et terminaient l'écriture). La barre affiche la police du passage sous le curseur.
- Cinq nouveaux modèles : Étiquettes (12 prénoms encadrés à découper), Étiquettes photo (photo et prénom), Photos et textes, Photos légendées, Affiche paysage.
- Frises : « Choisir les images » compose une suite de motifs sans rien poser sur la page ; la frise répète la suite, tout autour en une boucle continue.
- Frise autour d'une photo, d'une forme ou d'un texte, groupée avec lui.
- Texte : alignement vertical (haut, milieu, bas), marge intérieure réglable, cadre (fond, bordure, coins arrondis) et image de fond, pour des étiquettes par exemple.
- Bordures pleines, en tirets ou en pointillés pour les photos, les formes et les cadres de texte.
- Icônes d'alignement à la manière des traitements de texte.
- Un bloc déplacé s'accroche par son centre au milieu de la page et au centre des autres blocs, avec la ligne bleue de guidage ; un bloc accroché se pose exactement sur la ligne (il restait à 0,1 mm).
- Les groupes et les sélections de plusieurs blocs s'accrochent aussi aux lignes, aux autres blocs et à la grille.
- Les menus de la barre flottante restent ouverts pendant un réglage.
- Un document qui utilise ces nouveautés est refusé par Carnet 0.4 (« version plus récente ») au lieu de les perdre.

## 0.4.1

- Version Linux : AppImage pour toutes les distributions et paquet .deb pour Debian et Ubuntu.

## 0.4.0

Première version publiée.

- Pages de cahier de vie en A4 portrait ou paysage, modèles fournis (Grille de photos, Récit, Page à compléter) et modèles personnels.
- Cinq exemples à ouvrir depuis l'écran d'accueil ou Fichier > Exemples.
- Photos : import d'un dossier, photothèque du document, recadrage, coins arrondis, bordure, ombre et légende groupée avec la photo.
- Textes enrichis ; polices fournies, polices ajoutées et polices de l'ordinateur, avec une recherche ; une police intégrable voyage dans le document.
- Formes : rectangle, ellipse, trait, flèche, étoile, cœur, bulle de parole, nuage.
- Images OpenMoji avec recherche en français, cadres de page et frises.
- Fonds de page : couleur, Seyès, petits carreaux, lignes, pointillés, papier kraft.
- Groupes, sélection au cadre (aussi depuis la vue autour de la page), alignement, verrouillage.
- Impression, export PDF et export ODG pour LibreOffice Draw.

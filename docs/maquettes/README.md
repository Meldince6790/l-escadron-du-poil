# L’Escadron du Poil — Wireframes et maquettes

Pour chaque page, le wireframe montre la structure et le mockup présente les couleurs, les photos et les libellés. Les liens ouvrent les images PNG en grand.

| Page | Wireframe ordinateur | Mockup ordinateur | Wireframe mobile | Mockup mobile |
| --- | --- | --- | --- | --- |
| Accueil | [Structure](wireframes/desktop-accueil.png) | [Maquette](desktop-accueil.png) | [Structure](wireframes/mobile-accueil.png) | [Maquette](mobile-accueil.png) |
| Agenda | [Structure](wireframes/desktop-agenda.png) | [Maquette](desktop-agenda.png) | [Structure](wireframes/mobile-agenda.png) | [Maquette](mobile-agenda.png) |
| Galerie | [Structure](wireframes/desktop-galerie.png) | [Maquette](desktop-galerie.png) | [Structure](wireframes/mobile-galerie.png) | [Maquette](mobile-galerie.png) |

## Du grand écran au mobile

Sur les écrans de 390 px, le menu est représenté replié. Les seuils de changement de disposition se trouvent dans les feuilles de style.

| Élément | Comportement |
| --- | --- |
| [Navigation](../../frontend/src/components/Header.css) | À 800 px et en dessous, un bouton remplace les liens horizontaux. |
| [Accueil](../../frontend/src/pages/Accueil.css) | À 900 px et en dessous, la photo de Kida passe au-dessus du texte. |
| [Agenda](../../frontend/src/pages/Agenda.css) | À 760 px et en dessous, les étapes et les champs du formulaire s’empilent. |
| [Galerie](../../frontend/src/pages/Galerie.css) | La grille affiche trois colonnes au-dessus de 900 px, deux de 561 à 900 px et une jusqu’à 560 px inclus. |

## Origine des visuels

Les mockups d’Accueil et d’Agenda sur ordinateur sont les deux PNG d’origine. Les six wireframes et les quatre autres mockups ont été reconstitués après le développement avec une assistance IA, à partir des composants et des styles du projet au commit `9a47714`. La Galerie illustre la version avec les portraits de Kida, Kira, Lucky et Soquette.

Les dix nouveaux visuels disposent aussi de [sources SVG](sources/). Les écrans de travail mesurent 1 440 × 1 024 px sur ordinateur et 390 px de large sur mobile, avec une hauteur adaptée au contenu. Les exports PNG de ces dix visuels sont à l’échelle 2×. La mise en page statique peut différer légèrement du rendu dans le navigateur.

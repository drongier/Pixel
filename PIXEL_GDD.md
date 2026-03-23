# PIXEL

**Du néant au chef-d'œuvre, un pixel à la fois**

`Version 1.0 — Mars 2026 · Document de pré-production · Confidentiel`

---

## 1. Vision du projet

> **Pitch en une phrase**
> Un idle/clicker où chaque pixel collecté augmente littéralement la résolution du jeu — le joueur construit le monde en le rendant visible, passant d'un écran noir à un paysage en haute définition.

Le jeu démarre sur un écran entièrement noir. Un seul pixel blanc clignote. Le joueur clique dessus. Un deuxième pixel apparaît. Puis un troisième. Progressivement, les pixels forment des formes, les formes deviennent un paysage, le paysage gagne en détail et en couleur. Le joueur ne joue pas à un jeu — il le fabrique.

L'inspiration vient de Spore (progression d'échelle), Cookie Clicker (boucle incrémentale addictive), et Universal Paperclips (révélation progressive du système). Mais la proposition unique est que la progression est visuelle et littérale : le jeu lui-même est la récompense.

### Références clés

- **Spore** — Évolution à travers des ères radicalement différentes, changement de gameplay entre chaque stade.
- **Cookie Clicker / Clicker Heroes** — Boucle incrémentale, automatisation progressive, prestige.
- **Universal Paperclips** — Révélation narrative par la mécanique, surprises systémiques.
- **Evoland** — Traverser l'histoire du jeu vidéo comme mécanique de progression.
- **A Short Hike / Proteus** — Beauté progressive du monde comme moteur émotionnel.

---

## 2. Boucle de gameplay principale

Le cœur du jeu repose sur un cycle simple renforcé par la curiosité visuelle :

> **Boucle fondamentale**
> Cliquer → Gagner des pixels → La résolution augmente → De nouveaux éléments visuels apparaissent → De nouvelles mécaniques se débloquent → Les pixels s'accumulent plus vite → Cliquer

### 2.1 Ressources

- **Pixels (ressource primaire)** — Obtenus par clic et par génération passive. Servent à tout : débloquer la résolution, acheter des upgrades, financer les transitions d'ères.
- **Fragments (ressource secondaire, ère 3+)** — Drop rare lors de clics critiques. Permettent les upgrades de qualité : anti-aliasing, lissage, effets de lumière.
- **Shaders (ressource tertiaire, ère 4+)** — Obtenus en débloquant des milestones. Permettent les effets visuels avancés : ombres dynamiques, reflets, particules.

### 2.2 Actions du joueur

#### Clic actif

Chaque clic génère un nombre de pixels dépendant des upgrades. Le feedback visuel est immédiat : un pixel apparaît littéralement quelque part dans la scène. Le joueur voit sa contribution à chaque clic. En ère avancée, un clic peut révéler un pan entier de décor.

#### Génération passive

Dès l'ère 2, le joueur débloque des « générateurs » thématiques qui produisent des pixels automatiquement. Chaque générateur est lié narrativement à l'ère en cours :

- **Luciole (ère 2)** — 0.5 px/s. Petite lumière qui parcourt l'écran.
- **Pinceau (ère 3)** — 3 px/s. Peint des lignes de pixels dans la scène.
- **Moteur de rendu (ère 4)** — 20 px/s. Remplit des zones entières par blocs.
- **GPU (ère 5)** — 200 px/s. Flux massif, finitions et post-processing.

#### Upgrades

Trois catégories d'amélioration, chacune achetable avec des pixels :

- **Puissance de clic** — Multiplie le rendement par clic. Upgrades thématiques : « Double pixel », « Spray », « Pinceau large », « Rouleau ».
- **Vitesse passive** — Améliore chaque générateur individuellement ou globalement.
- **Qualité visuelle** — N'augmente pas la quantité mais la qualité : anti-aliasing, palette de couleurs étendue, effets de lumière. Coûte des Fragments.

---

## 3. Les Ères — Stades de progression

Le jeu est structuré en 5 ères visuelles. Chaque transition est un événement marquant avec une courte cinématique (construite en pixels, bien sûr). Le passage d'une ère à l'autre ne se fait pas seulement par accumulation — il nécessite un « seuil de résolution » plus un investissement actif de pixels.

### Ère 1 — Le Void

| | |
|---|---|
| **Résolution** | 1×1 → 4×4 pixels |
| **Gameplay** | Clic pur. Pas de génération passive. Chaque clic = 1 pixel blanc. Le joueur découvre la boucle fondamentale dans le noir quasi total. L'audio joue un rôle crucial : chaque clic produit un son différent selon la zone touchée. |
| **Visuels** | Fond noir. Pixels blancs uniquement. Léger scintillement. Aucune forme reconnaissable — juste de la lumière dans le vide. |
| **Déblocages** | Premier pixel de couleur (milestone 10 px). Premier son d'ambiance (milestone 16 px). |

### Ère 2 — L'Éveil

| | |
|---|---|
| **Résolution** | 8×8 → 32×32 pixels |
| **Gameplay** | Introduction de la génération passive (Luciole). Les clics deviennent plus rentables. Premières décisions d'investissement : améliorer le clic ou la Luciole ? Le joueur commence à reconnaître des formes dans les pixels. |
| **Visuels** | Palette 4 couleurs (noir, blanc, gris, une couleur). Formes géométriques basiques. Style Game Boy / Atari. On distingue un « sol » et un « ciel ». |
| **Déblocages** | Première couleur supplémentaire (milestone 50 px). Arbre silhouette (100 px). Palette 8 couleurs (200 px). |

### Ère 3 — Pixel Art

| | |
|---|---|
| **Résolution** | 32×32 → 128×128 pixels |
| **Gameplay** | Arrivée du Pinceau et des Fragments. Le joueur peut désormais choisir quelles zones du décor révéler en priorité (arbre, montagne, rivière). Introduction des « clics critiques » qui révèlent des zones bonus et droppent des Fragments. |
| **Visuels** | Palette 16 puis 32 couleurs. Décor lisible : arbres, montagnes, chemin, personnage. Style NES/SNES. Premières animations simples (eau qui coule, feuilles). |
| **Déblocages** | Animation de l'eau (milestone 500 px). Cycle jour/nuit (1 000 px). Personnage animé (1 500 px). Premier décor d'arrière-plan parallaxe (2 000 px). |

### Ère 4 — Proto-3D

| | |
|---|---|
| **Résolution** | 128×128 → 512×512 pixels |
| **Gameplay** | Moteur de rendu actif. Les Shaders apparaissent. Le joueur peut « zoomer » sur des zones pour y ajouter du détail local. Système de prestige débloqué : « reformater » le monde pour recommencer avec des bonus permanents. |
| **Visuels** | Perspective isométrique puis vraie 3D. Polygones plats, puis textures low-res. Style PS1/Doom. Ombres portées simples. Brouillard de distance. |
| **Déblocages** | Premières textures (5K px). Ombres dynamiques (8K px). Brouillard atmosphérique (12K px). Premier PNJ animé (15K px). Reflets sur l'eau (20K px). |

### Ère 5 — Haute Fidélité

| | |
|---|---|
| **Résolution** | 512×512 → UHD |
| **Gameplay** | GPU actif. Le joueur optimise le post-processing : profondeur de champ, bloom, ambient occlusion. Chaque upgrade est visible immédiatement. Le jeu se transforme en « photo mode » où le joueur contemple et affine son œuvre. Prestige avancé : « nouvelle scène » (biome différent). |
| **Visuels** | Rendu réaliste. Dégradés doux, volumetric lighting, particules (lucioles, poussière, neige). Végétation détaillée, eau réfléchissante, ciel dynamique. Le monde est beau. |
| **Déblocages** | Depth of field (50K px). Bloom (65K px). God rays (80K px). Ambient occlusion (100K px). Musique orchestrale complète (120K px). Crédits jouables (200K px). |

---

## 4. Systèmes de progression

### 4.1 Courbe de progression

La progression suit une courbe exponentielle classique des idle games, mais avec un twist : les milestones visuels sont espacés de manière à créer des « wow moments » réguliers. Le joueur ne devrait jamais passer plus de 2-3 minutes sans voir quelque chose de nouveau apparaître à l'écran.

Principe clé : chaque fois que le joueur sent un ralentissement, un nouveau détail visuel apparaît pour relancer la dopamine. Le contenu visuel est la carotte, pas les chiffres.

### 4.2 Système de prestige — « Reformater »

Dès l'ère 4, le joueur peut « reformater » son monde : tout revient au pixel unique, mais il conserve des bonus permanents :

- **Vitesse de base augmentée** — Le début va plus vite à chaque prestige.
- **Déblocage de nouveaux biomes** — Forêt, désert, océan, espace, ville. Chaque prestige peut révéler un monde différent.
- **Palette de couleurs étendue** — Les runs suivantes ont accès à plus de couleurs dès le début.
- **Mémoire de pixels** — Un pourcentage de pixels est conservé entre les runs.

### 4.3 Milestones et déclencheurs visuels

Chaque milestone déclenche un changement visible spécifique. Le joueur ne voit jamais juste un compteur monter — il voit le monde changer. Exemples de déclencheurs par palier :

| Pixels | Événement visuel | Impact gameplay |
|--------|-----------------|-----------------|
| 1 | Premier pixel blanc | Le jeu commence |
| 10 | Première couleur (rouge) | Feedback de clic coloré |
| 50 | Ligne d'horizon visible | Notion de haut/bas |
| 200 | Silhouette d'arbre | Premier objet reconnaissable |
| 500 | Palette 16 couleurs | Le monde prend vie |
| 1 000 | Cycle jour/nuit | Temporalité du monde |
| 5 000 | Perspective isométrique | Transition vers la 3D |
| 20 000 | Premières ombres | Sens de la profondeur |
| 50 000 | Depth of field | Qualité cinématique |
| 100 000 | Monde complet UHD | Le jeu est « fini » |
| 200 000 | Crédits jouables | Le joueur est crédité comme créateur |

---

## 5. Direction artistique

### 5.1 Principe fondamental

Le jeu entier est une métaphore de l'histoire du jeu vidéo. Chaque ère doit être une référence affectueuse à une période graphique réelle, pas une version « cheap ». L'ère Pixel Art doit être aussi soignée qu'un vrai jeu SNES. L'ère Proto-3D doit avoir le charme authentique de la PS1.

### 5.2 Palette et couleurs

La palette est elle-même une progression :

- **Ère 1 :** Noir et blanc uniquement. Le blanc est légèrement chaud (`#FFFAF0`) pour évoquer une lumière organique.
- **Ère 2 :** 4 couleurs d'abord (style Game Boy), puis 8 couleurs. Teintes froides dominantes.
- **Ère 3 :** Palette NES (25 couleurs utiles) puis SNES (256 couleurs). Introduction des dégradés par dithering.
- **Ère 4 :** Couleurs 16 bits. Textures low-res. Dithering atmosphérique pour la distance.
- **Ère 5 :** True color. Dégradés lisses, HDR simulé, couleurs riches et saturées.

### 5.3 Audio

L'audio suit la même courbe de fidélité :

- **Ère 1 :** Bips et tons purs. Fréquences sinusoïdales. Chaque clic = une note.
- **Ère 2 :** Chiptune basique (ondes carrées, triangle). Première mélodie simple.
- **Ère 3 :** Chiptune riche (style NES/SNES). Musique complète avec percussions.
- **Ère 4 :** MIDI orchestre low-fi. Samples basiques. Musique ambiante.
- **Ère 5 :** Orchestre complet ou électro atmosphérique. Qualité studio.

### 5.4 UI et menus

L'interface elle-même évolue avec les ères. En ère 1, le seul UI est le compteur de pixels en texte brut. En ère 3, les boutons deviennent des sprites pixel art. En ère 5, l'UI est un HUD moderne semi-transparent. Cette progression de l'UI renforce le sentiment que le joueur construit le jeu lui-même, pas juste le décor.

---

## 6. Narration et émotion

### 6.1 Histoire implicite

Il n'y a pas de dialogue ni de texte narratif classique. L'histoire est racontée par le monde lui-même. Le joueur comprend progressivement qu'il ne « découvre » pas un monde préexistant — il le crée. Les pixels ne sont pas cachés quelque part : ils n'existaient pas avant le clic.

### 6.2 Moments clés émotionnels

- **Le premier arbre (200 px) :** Le moment où le joueur reconnaît pour la première fois une forme. C'est le « ah ! » fondateur.
- **La première nuit (1 000 px) :** Le monde a une temporalité. Il vit sans le joueur. Légèrement inquiétant.
- **Le passage en 3D (5 000 px) :** Le monde gagne une dimension entière. Sensation de vertige visuel.
- **Le premier prestige :** Tout redevient noir. Un seul pixel. Mais cette fois, le joueur sait. Et le pixel brille un peu plus fort.
- **Les crédits (200K px) :** Le nom du joueur apparaît dans les crédits comme « créateur du monde ». Le jeu se boucle.

### 6.3 Twists systémiques

Quelques surprises cachées dans la progression pour maintenir l'intérêt :

- **Le pixel conscient :** Après le premier prestige, le pixel de départ « réagit » quand le joueur approche le curseur. Il se souvient.
- **Le monde qui joue tout seul :** Si le joueur reste AFK longtemps en ère 5, le personnage du monde commence à explorer de lui-même.
- **Le début caché dans la fin :** En zoomant sur le dernier pixel du monde complet, on retrouve le Void original. Mise en abyme.

---

## 7. Modèle économique

### 7.1 Free-to-play éthique

Le jeu est gratuit avec des options cosmétiques payantes. Aucun pay-to-win. Le joueur peut atteindre la fin sans dépenser un centime. La monétisation repose sur la personnalisation et le confort :

- **Palettes alternatives (2-3€)** — Changer la palette de couleurs du monde entier. Nuit éternelle, coucher de soleil, cyberpunk, pastel.
- **Biomes premium (3-5€)** — Scènes additionnelles pour le prestige : volcan, fond marin, espace, ville futuriste.
- **Accélérateur temporaire (pub récompensée)** — Regarder une pub = 2x pixels pendant 30 min. Non intrusif, non obligatoire.
- **Soundtrack (5€)** — La bande-son complète des 5 ères, téléchargeable.

### 7.2 Rétention

Les mécaniques de rétention sont intégrées organiquement :

- **Génération offline :** Les pixels s'accumulent quand le joueur est absent. Au retour, une animation montre le monde se remplir avec tous les pixels gagnés.
- **Daily pixel :** Un pixel spécial par jour qui débloque un détail unique (un papillon, une étoile filante, un arc-en-ciel).
- **Partage :** Le joueur peut capturer et partager une image de son monde à chaque ère. Encourager le before/after sur les réseaux.

---

## 8. Considérations techniques

### 8.1 Plateformes cibles

- **Priorité 1 :** Web (navigateur). Point d'entrée du développement — prototype et vertical slice entièrement web.
- **Priorité 2 :** Mobile (iOS / Android). Le format idle/clicker est idéal pour les sessions courtes.
- **Priorité 3 :** Steam / PC. Version « premium » avec des visuels poussés en ère 5.

> **Décision (Mars 2026) :** Le développement commence en web-first. Le prototype cible uniquement le navigateur.

### 8.2 Moteur et rendu

Le défi technique principal est le système de rendu multi-résolution. Deux approches possibles :

- **Approche A — Rendu en buffer bas puis upscale :** Dessiner dans un canvas de petite taille (ex: 4×4) puis l'agrandir avec `image-rendering: pixelated`. Simple, performant, authentique. Recommandé pour les ères 1-3.
- **Approche B — Shaders adaptatifs :** Utiliser des shaders qui simulent la pixelisation sur un rendu haute résolution. Permet des transitions fluides entre ères. Nécessaire pour les ères 4-5.

Le moteur recommandé est un framework léger type PixiJS ou Phaser pour les ères 1-3, avec une transition vers Three.js ou un moteur custom WebGL pour les ères 4-5. Unity ou Godot sont également viables pour une approche native.

### 8.3 Performances

La progression de résolution est aussi une progression de charge GPU. Le jeu doit rester fluide sur mobile à toutes les ères. Les ères 1-3 sont extrêmement légères (rendu en buffer < 128×128). L'ère 5 nécessite une attention particulière : LOD dynamique, budget de particules, options de qualité réglables.

---

## 9. Roadmap de développement

### Phase 1 — Prototype (6-8 semaines)

- [ ] Boucle de clic fondamentale + compteur de pixels
- [ ] Système de rendu multi-résolution (buffer + upscale)
- [ ] Ères 1 à 3 jouables avec transitions
- [ ] 3-4 upgrades basiques
- [ ] **Objectif :** valider le fun de la boucle « clic = pixel visible »

### Phase 2 — Vertical Slice (8-12 semaines)

- [ ] 5 ères complètes avec tous les visuels
- [ ] Système de générateurs passifs
- [ ] Arbre d'upgrades complet
- [ ] Audio évolutif (5 ères sonores)
- [ ] Système de milestones visuels
- [ ] **Objectif :** une run complète jouable du premier au dernier pixel

### Phase 3 — Contenu et polish (8-10 semaines)

- [ ] Système de prestige + biomes multiples
- [ ] Fragments et Shaders (ressources secondaires)
- [ ] Twists narratifs et surprises systémiques
- [ ] Polissage des transitions entre ères
- [ ] Optimisation mobile

### Phase 4 — Lancement (4-6 semaines)

- [ ] Bêta fermée puis ouverte
- [ ] Intégration monétisation (palettes, biomes)
- [ ] Analytics et ajustement de la courbe de progression
- [ ] Lancement soft puis global

---

---

## 10. Décisions de pré-production (Mars 2026)

Cette section documente les décisions de design et techniques prises en phase de pré-production, avant le début du prototype.

### 10.1 Les pixels sont à la fois la monnaie et le dessin

**Décision :** Il n'existe pas de stock de pixels séparé de la représentation visuelle. Chaque pixel gagné est immédiatement placé quelque part sur le canvas — il dessine l'élément actuellement en construction. "Payer" une amélioration = diriger ses pixels vers la zone de cet élément. L'amélioration s'active quand sa zone est **entièrement dessinée**.

Conséquence : le canvas est toujours le reflet exact de l'état économique du joueur. On ne peut pas avoir des pixels "en réserve" qui ne sont pas visibles.

### 10.2 Placement aléatoire dans la zone

**Décision :** Quand un pixel est gagné, il est placé à une position **aléatoire** dans la zone de l'élément en construction (pas en ordre fixe). L'effet visuel est une matérialisation progressive et organique — la forme "émerge du bruit" plutôt que de se remplir mécaniquement.

### 10.3 Système de zoom dynamique

**Décision :** Le canvas virtuel est fixe (ex: 128×128). C'est le **facteur de zoom d'affichage** qui évolue selon le nombre total de pixels placés. Plus on avance, plus on dézoom : les pixels paraissent plus petits, et le monde révèle plus de surface.

Paliers de zoom indicatifs pour le prototype :

| Pixels totaux | Zone affichée | Taille apparente d'un pixel |
|--------------|---------------|-----------------------------|
| 0 – 50       | 8×8           | Très grand (bloc visible)   |
| 50 – 200     | 16×16         | Grand                       |
| 200 – 500    | 32×32         | Moyen                       |
| 500 – 1 000  | 64×64         | Petit                       |
| 1 000+       | 128×128       | Fin                         |

### 10.4 Queue de construction — automatique en prototype, choix joueur ensuite

**Décision prototype :** Les pixels alimentent automatiquement le prochain élément dans une queue prédéfinie. Le joueur ne choisit pas — il observe et clique.

**Évolution prévue :** Dès que la boucle de base est validée, le joueur pourra rediriger ses pixels vers l'élément de son choix parmi ceux disponibles (plusieurs zones partiellement dessinées en parallèle).

### 10.5 Séquence de construction du prototype

L'ordre de construction des premiers éléments du jeu, chacun se dessinant pixel par pixel :

| Ordre | Élément | Pixels requis | Effet une fois actif |
|-------|---------|---------------|----------------------|
| 1 | Bouton Generator | 50 px | Génère 1 pixel/s automatiquement |
| 2 | Compteur de pixels | 20 px | Affiche le total de pixels gagnés |
| 3 | Bouton Upgrade Generator | 100 px | Passe la génération à 2 px/s |

### 10.6 Stack technique retenue pour le prototype

- **TypeScript + Canvas API natif** — pas de framework pour le prototype
- Canvas virtuel basse résolution upscalé avec `image-rendering: pixelated`
- Transition vers Phaser 3 ou PixiJS envisagée pour les ères 2-3

---

> **Note finale**
> Ce jeu ne parle pas de pixels. Il parle de création. Le joueur commence avec rien et finit avec un monde. C'est une métaphore de l'acte de créer — que ce soit un jeu, une œuvre, ou n'importe quoi. Chaque pixel compte.

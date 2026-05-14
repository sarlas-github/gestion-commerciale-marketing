# Guide d'Expérience Visuelle & Production Vidéo (PilotCommerce)

Ce guide regroupe les apprentissages, les règles de design et les considérations techniques établis lors de la création de la vidéo de présentation PilotCommerce. L'objectif est de capitaliser sur ces ~30 versions d'itération pour les futurs projets visuels.

## 1. Identité Visuelle & Personnages ("Le Bonhomme")

### Style des Personnages
- **Abstraction Premium** : Utiliser des personnages 3D humanoïdes simplifiés (style argile/clay ou lisse).
- **Anonymat Professionnel** : Pas de traits de visage (yeux, bouche) pour rester universel et tech-focus.
- **Cohérence Narrative** : Pour montrer une évolution, utiliser le **même modèle** de personnage.
    - *Exemple* : Passer d'une posture "Stressed" (tête sur le bureau, environnement rouge/sombre) à une posture "Relieved" (adossé, détendu, environnement vert/clair).
- **Symbolisme** : Un bureau vide (zéro papier) renforce l'idée de transformation digitale et d'efficacité.

### Palette de Couleurs & Lumière
- **Thème Maître** : Indigo profond, Navy et Violet (Radial gradient).
- **Accents de Succès** : Utiliser l'Émeraude (Green-500) pour tout ce qui touche à la réussite, au profit ou à la sérénité.
- **Accents de Stress** : Utiliser le Rouge/Ambre de manière très ponctuelle pour souligner les problèmes (pain points).
- **Lumière** : Privilégier des éclairages doux "studio" avec des effets de lueur (glow) sur les éléments interactifs.

---

## 2. Composition & UI pour la Vidéo

### Protection & Branding (Watermark)
- **Universalité** : Utiliser `mix-blend-difference` pour que le filigrane soit visible sur fond noir COMME sur fond blanc (captures d'écran).
- **Hiérarchie** : Le logo/nom doit être subtil mais lisible (70-80% d'opacité).
- **Mentions** : Toujours inclure la signature `@BySarlaa.ai` ou `@BySara` pour l'attribution.

### Zones de Sécurité (Safe Zones)
- **Format 9:16** : Toujours centrer les éléments critiques pour éviter qu'ils soient coupés par les interfaces des réseaux sociaux (TikTok, Reels, Shorts).
- **Marges Haut/Bas** : Laisser au moins 15-20% d'espace libre en haut et en bas pour les boutons de partage et descriptions d'applications.

---

## 3. Dynamisme & "Vivacité"

### Fonds de Scène (Backgrounds)
- **Arrière-plan Global** : Un fond abstrait "Tech" (nœuds, réseaux) à faible opacité (25-30%) ajoute de la valeur perçue sans distraire.
- **Micro-Animations** : Appliquer un zoom lent et continu (ex: `scale 1.0` vers `1.15`) sur les images de fond pour que l'écran ne soit jamais "mort".
- **Flou de Profondeur** : Utiliser un léger `blur` sur les arrière-plans pour faire ressortir les éléments de premier plan (texte, logo).

### Synchronisation Audio-Visuelle
- **Snaps & Pops** : Chaque apparition d'icône ou transition de capture d'écran doit être accompagnée d'un effet sonore (Web Audio API) pour renforcer l'impact.
- **Timing** : Utiliser une structure de constantes (`T.CTA`, `T.PILOT_TRANSITION`) pour gérer les séquences de manière précise.

---

## 4. Mode Export & Qualité

### Préparation à l'Enregistrement
- **Mode Export Dédié** : Créer un mode sans contrôles UI (boutons play/pause masqués) pour permettre un enregistrement "propre" via OBS ou Screen Recorder.
- **Résolution** : Forcer les dimensions (ex: 360x640 ou 1080x1920) pour garantir la netteté du texte.

---

## 5. Workflow Créatif (Lessons Learned)
- **Itérer par couches** : D'abord le mouvement, puis les assets, puis le son, enfin le polissage (glow, ombres).
- **Le Contexte est Roi** : Une image de personnage n'est "soulagée" que si l'environnement (couleurs, propreté du bureau) le confirme.
- **Moins c'est Plus** : Sur fond de texte, une opacité de 30% pour l'image de fond est souvent le "sweet spot" entre richesse visuelle et lisibilité.

---

## 6. Évolution Future : Remotion.dev

Pour des projets encore plus ambitieux ou automatisés, la prochaine étape logique est d'utiliser **Remotion**, un framework qui permet de transformer du code React en véritable fichier vidéo (.mp4).

### Pourquoi passer à Remotion ?
- **Rendu Natif** : Au lieu d'enregistrer votre écran (OBS), Remotion génère un MP4 image par image avec une netteté parfaite.
- **Timeline UI** : Offre une interface de montage dans le navigateur pour ajuster les timings visuellement.
- **Frame-Perfect** : Garantit que le son et l'image sont synchronisés à la milliseconde près, peu importe la puissance de l'ordinateur.

### Comment l'utiliser ultérieurement ?
1. **Installation** : Lancez `npx create-video@latest` dans un nouveau dossier.
2. **Migration du code** : 
    - Remplacez `currentTime` par `useCurrentFrame()` (fourni par Remotion).
    - Remplacez vos `useEffect` d'animation par des fonctions `interpolate()` qui sont beaucoup plus fluides.
3. **Compositions** : Utilisez les composants `<Composition>` pour définir la durée et la résolution (ex: 1080x1920 pour mobile).
4. **Export** : Utilisez la commande `npx remotion render` pour obtenir votre fichier final sans passer par un logiciel d'enregistrement externe.

> [!TIP]
> La structure que nous avons construite dans `IntroVideo.tsx` (constantes de temps, couches de background, gestion des assets) est **90% identique** à la logique de Remotion. Le passage de l'un à l'autre sera très naturel.

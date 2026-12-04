# CVCraft Pro — Générateur de CV Multi-modèles

Application web moderne et interactive de création de CV professionnels, conçue en HTML5, CSS3, Tailwind CSS et JavaScript pur.

## 🚀 Démo en ligne

Essayez l'application directement : **[https://akroucheamir.github.io/cv-generator/](https://akroucheamir.github.io/cv-generator/)**

## 🛠️ Fonctionnalités

1. **Formulaire interactif intuitif à gauche** :
   - Informations personnelles (avec support photo par URL ou import de fichier local).
   - Résumé professionnel & objectifs.
   - Expériences professionnelles (ajout, édition, suppression dynamiques).
   - Formations & diplômes.
   - Compétences et langues.
   - **Nouveau : Accomplissements & Projets** (section dédiée avec ajout illimité).

2. **Aperçu en temps réel au format A4 à droite** :
   - Rendu instantané et fidèle à l'impression.
   - Navigation par onglets pour changer de section visible.

3. **6 Modèles visuels professionnels** :
   - **Moderne** : En-tête épuré et mise en page en double colonne.
   - **Exécutif** : Style sobre, formel et typographie élégante (police Playfair Display).
   - **Minimaliste** : Design épuré, grands espaces et lignes fines.
   - **Créatif** : Bande latérale/en-tête colorée avec badges de compétences.
   - **Classique** : 1 seule colonne fluide.
   - **Timeline** : 1 colonne avec fil conducteur vertical et connecteurs.

4. **Palette de couleurs d'accentuation** :
   - Personnalisation instantanée (Bleu, Sombre, Émeraude, Violet, Rose, Ambre).

5. **Export PDF propre** :
   - Téléchargement direct d'un PDF au format A4 sans coupure grâce à `html2pdf.js`.

6. **Sauvegarde automatique (`localStorage`)** :
   - Vos données ne sont jamais perdues en cas de fermeture du navigateur.
   - Bouton de remplissage automatique par données d'exemple et bouton de réinitialisation.

7. **Section Accomplissements & Projets** :
   - Onglet dédié dans le formulaire.
   - Rendu dans toutes les 6 templates avec formatage adapté (grille, badges, timeline-item, cv-item, etc.).
   - Données d'exemple préchargées à la première utilisation.

## 📦 Technologies utilisées

- **HTML5 / CSS3 / JavaScript (ES6+)**
- **Tailwind CSS** (via CDN)
- **FontAwesome 6** (icônes)
- **Google Fonts** (Inter, Playfair Display, Fira Code)
- **html2pdf.js** (génération PDF côté client)

## 🔒 Sécurité & Confidentialité des données

**100 % local — Aucune donnée ne quitte votre ordinateur :**

- **Aucun serveur** : L'application tourne entirely dans votre navigateur.
- **Aucune base de données** : Toutes les données sont stockées en `localStorage` dans votre navigateur.
- **Export PDF local** : Le PDF est généré localement via `html2pdf.js`, aucune donnée n'est envoyée à un serveur distant.
- **Code source public** : Le code est disponible sur GitHub — vous pouvez le vérifier vous-même.
- **Sur un PC partagé** : Utilisez le bouton "Effacer" (Reset) pour supprimer toutes vos données du localStorage avant de quitter.

⚠️ **Conseil important** : Sur un ordinateur partagé, pensez à cliquer sur le bouton "Effacer" (Reset) pour nettoyer le localStorage après utilisation.

## 💻 Déployer et utiliser le générateur sur son PC (en local)

### Option 1 : Télécharger le ZIP depuis GitHub
1. Allez sur le dépôt GitHub → **Code** → **Download ZIP**.
2. Extrayez l'archive dans le dossier de votre choix.
3. Double-cliquez sur `index.html` pour l'ouvrir dans votre navigateur par défaut.

### Option 2 (recommandée) : Lancer un serveur local
Cette option est recommandée car l'utilisation de `file://` peut bloquer le chargement des ressources CDN (Tailwind CSS, FontAwesome, html2pdf.js) selon les paramètres de sécurité du navigateur.

1. Ouvrez un terminal (invite de commandes) dans le dossier extrait.
2. Lancez le serveur Python inclus : `python -m http.server 8000`
3. Ouvrez votre navigateur et allez à l'adresse : **http://localhost:8000**
4. L'application chargera correctement avec toutes les dépendances externes.

⚠️ **Connectique internet** : Une connexion internet reste nécessaire au chargement initial pour télécharger Tailwind CSS depuis le CDN, FontAwesome et html2pdf.js. Une fois ces ressources mises en cache par le navigateur, l'application fonctionne hors-ligne.

---

**Crafted with ❤️ by Akrouche**  
Version 1.0 — GitHub: [akroucheamir/cv-generator](https://github.com/akroucheamir/cv-generator)
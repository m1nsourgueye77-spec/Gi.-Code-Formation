# Gi.Code Formation — V2 Ultra Pro

Cette version fournit la structure complète frontend de la plateforme Gi.Code Formation.

## Ce qui est déjà intégré

- Site vitrine professionnel
- Catalogue de formations
- Espace cours
- Quiz
- Espace élève
- Génération de certificat PDF
- Dashboard administratif frontend
- Responsive desktop/tablette/mobile
- Boutons d'inscription reliés au formulaire existant :
  https://gi-code-formation-formulaire-d.onrender.com/
- Plateforme de cours en ligne : https://les-cours-de-gi-code.onrender.com/cours.html
- Contact : gmansour1977@gmail.com

## Important

Le formulaire d'inscription existant n'est pas remplacé.

La plateforme utilise actuellement `localStorage` pour la démonstration de l'espace élève. Ce mécanisme n'est PAS une authentification sécurisée pour une mise en production.

Le paiement Wave / Orange Money est préparé comme module d'intégration mais nécessite les accès marchands/API et un backend sécurisé.

## Logo officiel

Copier le logo officiel Gi.Code dans :

`assets/logo-gicode-officiel.jpg`

Le site affiche automatiquement un logo texte de secours si le fichier n'est pas présent.

## Déploiement Render

Pour un Static Site Render :

- Build Command : laisser vide
- Publish Directory : `.`
- Root Directory : `gi-code-formation` si le dépôt contient le dossier à la racine du projet

## Étape production recommandée

Pour une vraie plateforme multi-utilisateurs :

Frontend → API Laravel/Node/Flask → PostgreSQL

Le backend devra gérer :
- utilisateurs
- rôles
- formations
- inscriptions
- paiements
- progression
- quiz
- certificats
- sécurité
- sessions
- administration

Google Sheets peut rester connecté au formulaire d'inscription existant et servir de source d'import/synchronisation.


## Accès aux cours en ligne
Le menu principal, le bouton d’accueil et le pied de page proposent un accès direct à la plateforme externe des cours. L’inscription reste dirigée vers le formulaire existant.

## À propos
Le lien « À propos » renvoie à la section de présentation/méthode de la page d’accueil. Pour intégrer une vidéo YouTube, remplacer `ID_DE_TA_VIDEO` dans `js/app.js` par l’identifiant réel de la vidéo.

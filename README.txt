LINK MESSENGER — BASE PWA

Contenu :
- index.html : structure de l'application
- style.css : interface responsive vert émeraude
- js/app.js : interactions de navigation et invitation d'installation
- manifest.webmanifest : identité installable de la PWA
- service-worker.js : cache du shell pour le mode hors ligne
- assets/icon.svg : icône de l'application
- firebase-config.example.js : modèle de configuration Web Firebase

IMPORTANT :
Cette première livraison est le socle visuel et PWA. Elle ne prétend pas encore envoyer de vrais messages.
Les modules de messagerie, appels, contacts, groupes, statuts, notifications et Link AI doivent être branchés à ton vrai projet Firebase et à un backend IA sécurisé.

Pour continuer, il faut connaître :
1) Firestore ou Realtime Database ?
2) Les méthodes de connexion activées (e-mail/mot de passe, Google, téléphone, etc.) ?
3) La configuration Firebase WEB (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId).
Ne partage jamais une clé privée de compte de service ni un mot de passe.

Déploiement :
- Extraire le ZIP.
- Déposer le contenu du dossier à la racine du dépôt GitHub Pages.
- GitHub Pages doit servir index.html en HTTPS.

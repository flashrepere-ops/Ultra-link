# À-Vers Chat

Messagerie web installable (PWA) : comptes, contacts, discussions en temps réel. Interface en français, fidèle aux maquettes.

## Déjà fonctionnel
- Inscription / connexion (e-mail + mot de passe, Google), mot de passe oublié
- Nom d'utilisateur unique, profil (nom, bio), présence en ligne / dernière connexion
- Recherche de personnes, ajout de contacts, discussions en temps réel, messages non lus, accusés de lecture (✓ / ✓✓)
- Thème sombre / clair, installation sur le téléphone

## Pas encore (étapes suivantes)
Appels audio/vidéo, groupes, messages vocaux, photos et fichiers, invitations, Découvrir, connexion Apple, numéro de téléphone.

## 1. Configurer Firebase (console.firebase.google.com)
1. Ouvre ton projet > **Paramètres du projet** > **Tes applications** > icône **Web (</>)** > enregistre l'app. Copie l'objet `firebaseConfig`.
2. Colle ces valeurs dans **firebase-config.js**.
3. **Authentication** > *Sign-in method* : active **E-mail/Mot de passe** et **Google**.
4. **Authentication** > *Settings* > *Authorized domains* : ajoute `TON-PSEUDO.github.io`.
5. **Firestore Database** > *Créer une base* (mode production). Onglet **Règles** : colle le contenu de **firestore.rules** puis **Publier**.

La clé `apiKey` n'est pas un secret : la sécurité vient des règles Firestore.

## 2. Mettre en ligne (GitHub Pages)
1. github.com > **New repository** (public), nom `avers-chat`.
2. **Add file > Upload files** : envoie tous les fichiers de ce dossier, puis **Commit changes**.
3. **Settings > Pages** : *Deploy from a branch*, branche `main`, dossier `/ (root)`, **Save**.
4. Après 1 à 2 minutes : `https://TON-PSEUDO.github.io/avers-chat/`

## Installer sur le téléphone
Android (Chrome) : menu ⋮ > *Installer l'application*. iPhone (Safari) : Partager > *Sur l'écran d'accueil*.

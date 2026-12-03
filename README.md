# LINK-Messenger

Prototype (étape 1 : design) de LINK-Messenger, application web installable (PWA).

## Fichiers
- `index.html` : l'application
- `manifest.webmanifest` : permet d'installer l'app sur le téléphone
- `sw.js` : service worker (fonctionnement hors ligne de base)
- `icon.svg` : icône
- `.nojekyll` : demande à GitHub Pages de servir les fichiers tels quels

## Déployer sur GitHub Pages
1. Sur github.com : **New repository**, nom `link-messenger`, public, **Create**.
2. **Add file > Upload files** : glisse tous les fichiers de ce dossier, puis **Commit changes**.
3. **Settings > Pages** : Source = *Deploy from a branch*, Branch = `main`, dossier `/ (root)`, **Save**.
4. Après 1 à 2 minutes : `https://TON-PSEUDO.github.io/link-messenger/`

## Installer sur le téléphone
- Android (Chrome) : menu ⋮ > *Installer l'application*
- iPhone (Safari) : Partager > *Sur l'écran d'accueil*

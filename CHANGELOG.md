# Changelog

Toutes les modifications notables de ce projet sont documentées dans ce fichier.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet utilise le [versionnage sémantique](https://semver.org/lang/fr/).

## [1.0.0] - 2026-11-28

### Ajouté
- API REST Express : lecture (liste et détail), création, modification et suppression de tâches
- Interface web : affichage, ajout et suppression de tâches, avec message d'erreur
- Affichage adapté aux petits écrans (CSS responsive)
- Schéma MySQL : base `todo` et table `todos`
- Documentation : README (installation, API, exemples), guide de compilation, capture d'écran
- Licence MIT

### Limites connues
- Pas de validation du titre côté API
- Pas de 404 sur `GET` et `PUT` pour un id inexistant
- Modification non disponible dans l'interface
- Pas de statut « fait / à faire »
- Pas d'authentification

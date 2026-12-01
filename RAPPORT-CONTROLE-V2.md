# Contrôle du dossier V2 — 1 décembre 2026

## Conclusion

Le dossier est une base V1 clonée, prête pour un travail V2, mais aucune amélioration V2 n’est encore présente. `HEAD` vaut `f345c22`, identique au tag `v1.0.1-reference` ; la comparaison Git ne montre aucune différence. Aucun commit, push ou déploiement n’a été effectué pendant cet audit.

## Contrôles réalisés

| Contrôle | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| État Git initial | Travail identifiable | Branche `atelier/v2`, état propre avant le rapport | RÉUSSI |
| Intégrité Git | Aucune corruption | `git fsck --full` sans anomalie signalée | RÉUSSI |
| Capture source | Empreintes et tailles conformes | Tous les enregistrements de provenance correspondent | RÉUSSI |
| Build | Distribution générée | `node tools/build.mjs`, révision `382b415ca7216e9d` | RÉUSSI |
| Contenus extraits | Trois langues complètes dans la capture | 6 vues et 30 prompts par langue FR/EN/AR, soit 18 vues et 90 prompts | RÉUSSI |
| Ressources HTML | Chemins locaux résolus | Scripts, styles, favicon et manifeste présents dans `dist/` | RÉUSSI |
| Icônes | Dimensions annoncées | PNG 192×192 et 512×512 vérifiés | RÉUSSI |
| Liste de cache | Ressources existantes | 10 chemins de cache présents | RÉUSSI |
| HTTP local | Fichiers servis identiques au build | 11 fichiers HTTP 200 et octets identiques sur `127.0.0.1:8093` | RÉUSSI |
| Correction V2 | Changement ciblé et motif | Aucun changement depuis V1 de référence | ÉCHEC |
| Navigation, langues, RTL, clavier, mobile | Usage à vérifier | L’outil navigateur a expiré ; aucune observation visuelle obtenue | NON TESTÉ |
| Installation, worker actif, hors connexion, mise à jour | Essais réels | Configuration lue seulement ; pas d’essai navigateur abouti | NON TESTÉ |
| Essai lecteur V1/V2 | Deux observations comparables | Aucune preuve fournie dans ce dossier | NON TESTÉ |

## Points à traiter

1. `origin` désigne le dossier V1 local, pas GitHub. Ne pas pousser vers cette origine. Une destination distincte devra être identifiée pour V2.
2. Le README, le titre HTML et le manifeste portent encore V1. C’est cohérent avec l’application actuelle, mais ils devront suivre la véritable production V2.
3. Les sources React originales ne sont pas présentes. Le JSON et le Markdown sont des extractions documentaires ; le build copie les bundles compilés. Modifier ce JSON seul ne change pas l’application.
4. Les URL GitHub et cPanel sont vides dans `deployment.json` et aucun workflow Pages n’est présent dans ce clone. La configuration de publication réalisée dans V1 ne s’y reporte pas automatiquement.
5. Le worker utilise le réseau en priorité, puis le cache uniquement sur erreur réseau. Une réponse HTTP 404/500 est retournée telle quelle ; les ressources consultées ne sont pas réactualisées dans le cache par le gestionnaire fetch. Une mise à jour doit donc être vérifiée par un véritable essai de nouvelle version.
6. Le README annonce les journées disponibles hors ligne, mais ce résultat n’a pas été démontré pendant ce contrôle. Conserver ce point comme essai à effectuer.

## Reprise

Choisir une tâche et recueillir une observation V1, puis définir une correction précise avant de modifier l’application. Préserver les tags et l’archive originale de ce clone. Rejouer la même tâche sur V2 et documenter les limites, notamment l’apprentissage si le lecteur est le même.

```powershell
node tools/build.mjs
python -m http.server 8093 --bind 127.0.0.1 --directory dist
```

Ouvrir `http://127.0.0.1:8093/`. Les preuves techniques ci-dessus ne constituent ni une preuve lecteur ni une validation pédagogique. Le rapport est le seul fichier documentaire ajouté par cet audit ; aucun changement applicatif n’est proposé comme déjà réalisé.

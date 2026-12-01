# APP-S2O-LN — publication et mise à jour contrôlée

## Publication du 2 décembre 2026

- Dépôt : `elhisse-CLPrepas/atelier-entrepreneur-ln-ia-v2` ; branche distante `main`, branche locale `app-s2o-ln`.
- [Application publique](https://elhisse-clprepas.github.io/atelier-entrepreneur-ln-ia-v2/).
- Commit applicatif final : `12bd928` ; version du cache `23f17d5e1fc8cdde`.
- [Premier déploiement réussi](https://github.com/elhisse-CLPrepas/atelier-entrepreneur-ln-ia-v2/actions/runs/46780242990) : `2c49fd3`, cache `f274379b1011675f`.
- [Déploiement correctif réussi](https://github.com/elhisse-CLPrepas/atelier-entrepreneur-ln-ia-v2/actions/runs/46780432062) : `12bd928`.
- GitHub Pages utilise Actions et HTTPS ; seul `dist/` est publié. Workflow manuel, aucune publication automatique au push.

## Fonctionnement des versions

Le build calcule une empreinte des fichiers et du modèle de worker. Chaque modification produit ainsi une nouvelle version du cache. L’enregistrement utilise `updateViaCache: none` ; la recherche de worker ne s’appuie pas sur le cache HTTP du navigateur. Les ressources de la nouvelle version sont téléchargées avec `cache: reload`.

Le worker prépare les fichiers dans un cache distinct. En cas de réponse HTTP en erreur ou d’échec réseau, il supprime ce cache incomplet et laisse la version active en place. Une version complète attend l’action « Appliquer et recharger ». L’application recharge ensuite ses onglets contrôlés lors du changement de worker. Les anciens caches de cette portée sont supprimés à l’activation ; les autres applications sont préservées. Le stockage local des utilisateurs n’est pas effacé.

Les ressources connues sont servies depuis le cache de la version active, même en ligne, afin d’éviter de mélanger les fichiers de deux versions. La navigation utilise l’HTML de cette même version. Les services IA externes restent en ligne. Les mises à jour peuvent être téléchargées lors de la détection par le navigateur ou avec « Rechercher une mise à jour » ; le compteur indique le nombre de fichiers téléchargés. Le cache reste soumis aux quotas et à l’éviction éventuelle par le navigateur.

## Recette

| Contexte / contrôle | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| Build local puis Actions | Distribution et tests valides | Build et quatre tests Node réussis | RÉUSSI |
| Tests isolés du worker | Téléchargement complet, activation explicite, échec sans perdre l’ancienne version, ressources hors connexion, nettoyage limité à la portée | Quatre tests de comportement réussis, dont une erreur réseau simulée | RÉUSSI |
| URL publique finale | Fichiers identiques au build | 16 fichiers HTTP 200, SHA-256 conformes | RÉUSSI |
| Archive source | Non publiée | `00-SOURCE-ORIGINALE/LISEZ-MOI.md` : HTTP 404 | RÉUSSI |
| Edge Windows, affichage | Nom et identité LN-IA | Logo, bandeau, titre APP-S2O-LN, bleu marine et or visibles | RÉUSSI |
| Edge Windows, langues | Changement de langue | Accueil FR, EN et AR affiché ; disposition arabe visible | RÉUSSI |
| Edge Windows, préparation du cache | Version et préparation terminée | Version active et message de disponibilité hors connexion affichés | RÉUSSI |
| Edge Windows, mise à jour réelle | Ancienne version jusqu’à action explicite | Recherche depuis `f274379b1011675f`, notification « Nouvelle version téléchargée », action Appliquer, rechargement vers `23f17d5e1fc8cdde` | RÉUSSI |
| Correctif observé | Bouton Appliquer uniquement si une version attend | Bouton initialement trop tôt ; correctif publié, bouton absent après activation finale | RÉUSSI |
| Edge Windows, installation proposée | Détection par le navigateur | Bouton Installer et proposition « Installer APP-S2O-LN » visibles | RÉUSSI |
| Installation réelle sur appareil | Application lancée en fenêtre autonome | Aucune installation système effectuée pendant la recette | NON TESTÉ |
| Hors connexion réel dans le navigateur | Rechargement et navigation sans réseau | Simulation Node réussie ; réseau du poste non coupé | NON TESTÉ |
| Téléphone, petite largeur, clavier et toutes les journées | Parcours complets | Non parcourus pendant cette recette | NON TESTÉ |

## Procédure utilisateur

1. Ouvrir l’URL publique. Attendre « Application prête pour une consultation hors connexion ».
2. Installer avec le bouton ou le menu du navigateur. Sur iPhone/iPad : Safari, Partager, Sur l’écran d’accueil.
3. Tester une journée en ligne, puis hors connexion. Les liens externes exigent Internet.
4. Pour actualiser : se reconnecter, Rechercher une mise à jour, attendre la fin du téléchargement, puis Appliquer et recharger. Comparer la version active affichée. Aucune suppression manuelle des données du site n’est nécessaire dans le parcours normal.

## Reprise de production

```powershell
node tools/build.mjs
node --test tools/pwa.test.mjs
git status
# Relire puis versionner les sources et le worker généré.
git push origin app-s2o-ln:main
gh workflow run deploy.yml --repo elhisse-CLPrepas/atelier-entrepreneur-ln-ia-v2 --ref main
```

Conserver le commit et le lien d’exécution, attendre le succès, contrôler la vraie URL et rejouer une mise à jour. Ne pas modifier uniquement `dist/`. Le modèle du worker est `tools/service-worker-template.js`, son interface `assets/pwa-manager.js`. Ne pas pousser les anciens tags V1 ni l’archive source. La preuve technique ne constitue pas un essai lecteur ni une validation pédagogique.

Références : [GitHub Pages — workflow personnalisé](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [MDN — updateViaCache](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/updateViaCache), [MDN — skipWaiting](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerGlobalScope/skipWaiting).

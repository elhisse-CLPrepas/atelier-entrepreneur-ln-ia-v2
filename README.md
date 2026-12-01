# APP-S2O-LN ? V2 LN-IA

Application progressive trilingue d'entrepreneuriat, adapt?e au style LN-IA : bleu marine, or, logo et ic?nes du Laboratoire Num?rique IA. Nom demand? conserv? exactement : APP-S2O-LN (lettre O dans S2O).

## D?marrer

```powershell
node tools/build.mjs
python -m http.server 8093 --bind 127.0.0.1 --directory dist
```

Ouvrir http://127.0.0.1:8093/ . Le menu du navigateur permet l'installation lorsqu'elle est disponible ; le bouton Installer appara?t seulement si le navigateur ?met l'?v?nement correspondant. Les services IA externes n?cessitent Internet.

## Sources et style

Le guide provient de https://guide-entrepreneurship-ai.vercel.app/ . Les bundles React compil?s et les contenus FR/EN/AR sont conserv?s. Le d?p?t source React original n'est pas fourni. Les extractions documentaires dans CONTENU-EDITABLE ne pilotent pas le rendu du bundle.

Le bandeau est dans index.html, les adaptations dans assets/ln-ia.css et assets/ln-ia.js. assets/ln-ia-palette.css conserve les s?lecteurs du CSS original et adapte sa palette cuivre en or. Le logo fourni est assets/logo-LN-IA.png ; les ic?nes 192/512 en sont d?riv?es avec une marge de s?curit?. Modifier les sources puis reconstruire ; ne pas modifier seulement dist.

## Versionnement ind?pendant

D?p?t : https://github.com/elhisse-CLPrepas/atelier-entrepreneur-ln-ia-v2
Branche locale de livraison : app-s2o-ln ; branche distante : main.

Un historique neuf, sans parent V1, conserve une base et des commits cibl?s. Les branches et tags V1 restent locaux ; ne pas les pousser dans ce d?p?t. Le distant source-v1 conserve le chemin du d?p?t V1 local pour r?f?rence : ne pas y pousser.

L'archive 00-SOURCE-ORIGINALE, y compris LISEZ-MOI.md, est conserv?e localement et ignor?e. Elle est absente de tous les commits de cette nouvelle branche et du build. L'attribution ne transf?re pas les droits sur le contenu source.

## Recette et limites

Build et comparaison HTTP de tous les fichiers : R?USSI. Le bundle applicatif est identique ? V1 (SHA-256 compar?). Manifeste standalone, ic?nes et g?n?ration du cache : configur?s. Installation r?elle, rendu mobile, clavier, RTL, activation du worker et rechargement hors connexion : NON TEST? lors de cette adaptation. Aucun essai lecteur ni validation p?dagogique n'est invent?. Le rapport de contr?le pr?c?dent d?crit l'?tat avant adaptation.

Application publi?e sur https://elhisse-clprepas.github.io/atelier-entrepreneur-ln-ia-v2/ . Voir [la preuve Pages et PWA](PREUVE-PAGES-PWA.md) pour les commits, les contr?les et les limites. Le workflow Pages est manuel : un push seul ne publie pas la nouvelle version.

## Actualiser et installer

Ouvrir le site public, attendre la fin de la preparation du cache, puis utiliser Installer ou le menu du navigateur. Pour les changements : Rechercher une mise a jour, attendre le telechargement complet, puis Appliquer et recharger. La version active est affichee. Les donnees locales ne sont pas effacees.

Le worker est genere depuis `tools/service-worker-template.js` ; son interface est `assets/pwa-manager.js`. Apres modification : `node tools/build.mjs`, puis `node --test tools/pwa.test.mjs`, commit, push et lancement manuel du workflow. La mise a jour entre deux versions publiques a ete verifiee dans Edge. Installation reelle et rechargement hors connexion sur appareil restent a tester ; voir la preuve detaillee.

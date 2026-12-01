# Point 3.3 : scripts de recalcul des chiffres de la perte de bière (mousse et tirage)

Les valeurs des annexes 6 et 7 et de l’annexe finale de la proposition sont des lectures des pages scannées, contrôlées par quantité × prix ou par total. Les pièces publiées sont les fichiers fournis ; ces scripts recalculent les chiffres des tableaux 122, 122 bis et 125 à 127 et les figures ; le tableau 122 ter est reproduit en formules par l’annexe 177.

## Entrées
- Annexes C-1 à C-3 du service (annexes n° 17, 18 et 19), détail des tickets des trois exercices : `public/documents/caisse-enregistreuse/ANNEXE-C1_detail-tickets_2022-2023.xls`, `ANNEXE-C2_detail-tickets_2023-2024.xls` et `ANNEXE-C3_detail-tickets_2024-2025.xls` (mêmes SHA-256 que ceux de l’onglet « Methode » de l’annexe n° 177).
- Pour `C_biere_reconstitution_entiere.py` : valeurs des annexes 6, 7 et de l’annexe finale de la proposition, saisies dans le script (pages citées en commentaire).

## Ordre d’exécution (depuis la racine du dépôt)
1. `c_raw_beer.py` : lecture des articles de bière pression dans les annexes C-1 à C-3 ; écrit le cache `scripts/lot-3.3-perte-de-biere/cache/beer_raw.pkl` (ignoré par git).
2. `beer_calendar.py` : bière des articles enregistrés aux doses de la page 50 et à la convention de calcul de 4 et 8 cl, calendrier jour par jour (tableaux 122 et 127).
3. `C_biere_reconstitution_entiere.py` : bière contenue dans l’ensemble des articles que la reconstitution valorise (tableau 122 bis) ; euros pour l’exercice 2022-2023 seulement, aux doses de la page 50.
4. `B_FINAL_figures.py` : figures 45 et 46 ; écrit `public/documents/pieces-lot-3.3/figures/figure-45.png` et `figure-46.png`.

## Sorties
- Les scripts 1 à 3 impriment leurs résultats à l’écran.
- Le script 4 écrit les deux figures de la page.

Dépendances : Python 3, `xlrd`, `pandas`, `numpy`, `matplotlib`.

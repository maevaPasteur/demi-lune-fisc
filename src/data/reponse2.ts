// =============================================================================
// RÉPONSE 2 - Contre-analyse des propositions de rectification PERSONNELLES
//             du 19 octobre 2026 (M. Thierry PASTEUR et Mme Ghislaine BEHEM).
// -----------------------------------------------------------------------------
// Chaque page est AUTO-SUFFISANTE : la position du service y est exposée, puis
// réfutée avec ses pièces et ses calculs, sans renvoi à un autre onglet.
// Le contenu vit dans src/data/reponse2/<slug>.json (chargé par import.meta.glob).
// =============================================================================

import type { Section } from './analyses'

export type BlocId = 'offensive' | 'rejet' | 'reconstitution' | 'taxation'

export interface Bloc {
  id: BlocId
  numero: number
  titre: string
  sousTitre: string
}

export const blocs: Bloc[] = [
  {
    id: 'offensive',
    numero: 1,
    titre: 'La nouvelle offensive du 19 octobre 2026',
    sousTitre:
      'Deux propositions de rectification personnelles notifiées à M. PASTEUR et à Mme BEHEM, qui recopient les griefs et la reconstitution du 18/05/2026 et imposent les distributions entre leurs mains.',
  },
  {
    id: 'rejet',
    numero: 2,
    titre: 'Le rejet de comptabilité',
    sousTitre:
      'Les griefs de rejet, repris à l’identique, sont réfutés un par un, dans l’ordre du courrier, pièces et calculs à l’appui.',
  },
  {
    id: 'reconstitution',
    numero: 3,
    titre: 'La méthode de reconstitution',
    sousTitre:
      'Le coefficient circulaire, les doses figées et les pertes ignorées : chaque poste est repris et corrigé sur les données réelles de la caisse et des factures.',
  },
  {
    id: 'taxation',
    numero: 4,
    titre: 'La taxation personnelle de Thierry et Ghislaine',
    sousTitre:
      'Distributions (art. 109), désignation (art. 117) et maître de l’affaire, majoration d’assiette de 25 %, majoration de 40 %, chiffrage de chaque associé : le cœur du nouveau, démonté avec la jurisprudence vérifiée.',
  },
]

export type Statut = 'demonte' | 'partiel' | 'a-etayer'

export interface Point {
  slug: string
  bloc: BlocId
  numero?: string
  parent?: string
  refCourrier: string
  titre: string
  positionService: string
  reponseCourte: string
  enjeu?: string
  statut: Statut
}

const C19 = 'Proposition personnelle du 19/10/2026'

export const points: Point[] = [
  // ----------------------------------------------------------- BLOC 1 --
  {
    slug: 'cadre-19-octobre', bloc: 'offensive',
    refCourrier: C19 + ' (PASTEUR & BEHEM)',
    titre: 'Deux propositions personnelles, une liquidation nouvelle sur la même reconstitution',
    positionService: '',
    reponseCourte:
      'Les deux propositions du 19/10/2026 recopient la reconstitution société et y greffent une liquidation personnelle (× 1,25, barème annoncé au PFU, prélèvements sociaux, 1727, 1729 recopié de la société) de 369 648 € sans prouver aucune appréhension : l\'exposition réelle est de 582 796 €, et chaque euro retranché à la reconstitution en retire mécaniquement aux trois contribuables.',
    enjeu: 'Exposition réelle 582 796 € (société 213 148 € + associés 369 648 €)',
    statut: 'partiel',
  },
  // ----------------------------------------------------------- BLOC 2 --
  {
    slug: 'inventaire-de-stocks', bloc: 'rejet',
    refCourrier: C19 + ' - Inventaire de stocks', titre: 'Inventaire de stocks jugé non conforme',
    positionService: '',
    reponseCourte:
      'La contenance qu’on reproche n’est exigée par aucun texte : l’inventaire doit porter la quantité et la valeur de chaque élément (plan comptable général, art. 912-3), et les états de la société les portent, à quelques lignes près où la quantité est implicite ou coupée au scan. La contenance absente se lit, pour la quasi-totalité des lignes, sur les factures du fournisseur, et le service a attribué une contenance à chaque article de ses annexes 6 et 7. Les états existaient avant la proposition ; les imperfections qu’on y relève, en valeur comme en quantité, représentent en net, en valeur absolue, de 0,2 % à 2,2 % du stock inventorié selon la clôture et la lecture retenue (au plus 4,5 % en valeur brute au 31 mars 2023) et sont sans lien avec les achats ni avec les ventes : elles sont vénielles au sens de la doctrine administrative, et la gravité exigée pour écarter une comptabilité fait défaut.',
    statut: 'partiel',
  },
  {
    slug: 'suppressions-de-notes', bloc: 'rejet',
    refCourrier: C19 + ' - Suppressions « DEL »', titre: 'Les suppressions de notes (« DEL »)',
    positionService: '',
    reponseCourte:
      'Le chiffre de 430 763,15 € n’est pas une mesure de recettes : ce sont 21 302 lignes d’articles retirés un par un, dont 32,0 % tiennent dans quatre lignes à quantité aberrante. La société assume le procédé montré au vérificateur (ressaisie sur une autre note, puis table d’origine vidée) et expose la population entière des tables vidées (2 359 tables, 180 003,94 €), ce que les annexes du service en rattachent à des notes encaissées et ce qu’elles laissent indéterminé. Au titre de ce motif, les courriers ne désignent ni vente encaissée et non déclarée, ni canal, ni montant ; les 37 tickets à 0,00 € porteurs de règlements sont exposés par la société elle-même (réponse, point 2.2.5 c).',
    enjeu: 'Pilier n° 1 du rejet', statut: 'partiel',
  },
  {
    slug: 'quantites-inferieures-a-un', bloc: 'rejet',
    refCourrier: C19 + ' - Quantités < 1', titre: 'Les quantités inférieures à 1',
    positionService: '',
    reponseCourte:
      'Sur les fichiers du service, 5 012 des 5 062 articles fractionnés (99,0 %) se referment sur un entier, contre 67,9 % au plus pour des notes regroupées au hasard ; les 1 913 notes à fraction concordent au centime dans les annexes C, H, G et F ; pour les 7 146 lignes dont la quantité diffère, l’annexe B porte, pour l’essentiel sur la note d’origine (6 355 lignes), la quantité commandée pour toute la table, ce qu’une règle indépendante vérifie sur 7 037 d’entre elles (6 272 selon la règle stricte des quinze minutes), 109 restant sans explication ; « l’autre moitié » de la table 13 est imprimée p. 21 de la proposition ; le chiffrage de 62 487,87 € compte le prix entier d’articles payés une fois. Seul subsiste un résidu que la société expose elle-même : 63 partages non aboutis, annulés et tracés, au plus 2 944,71 € HT sur trois exercices, soit 0,26 % du chiffre d’affaires HT.',
    statut: 'demonte',
  },
  {
    slug: 'articles-a-zero-euro', bloc: 'rejet',
    refCourrier: C19 + ' - Articles à 0 €', titre: 'Les articles à prix 0 €',
    positionService: '',
    reponseCourte:
      'Le grief n’est assorti d’aucun montant : 272 lignes de vente à prix nul sur 97 769 (0,28 %), dont 259 dans 136 notes réglées pour leur montant exact, valant 2 100,05 € sur trois exercices au prix le plus proche (0,165 % du chiffre d’affaires). Le service écrit que « le nombre d’articles à 0 € n’est pas significatif », tout en le jugeant « de nature à conforter le motif de rejet ». La non-saisie de l’offert n’affecte pas l’enregistrement des recettes, et le service l’a prise en compte par son forfait.',
    statut: 'partiel',
  },
  {
    slug: 'erreurs-de-tva', bloc: 'rejet',
    refCourrier: C19 + ' - TVA', titre: 'Les erreurs de TVA',
    positionService: '',
    reponseCourte:
      'Les bases négatives de la page 26 viennent de la colonne VAT_base, qui vaut sur chaque ligne le TTC du palier de taux moins le taux lu comme un montant en euros ; le « Total TVA » est un compteur lu sur la dernière ligne du fichier. La colonne « taux » des annexes C porte, sur chaque ligne, le taux de l’article de la ligne précédente : ce décalage explique 30 364 des 32 047 lignes que le service signale et l’hypothèse d’une « manipulation ». Il n’explique pas cinq articles liquidés, sur la période, à un taux inexact et constant, ce qui désigne le paramétrage de leur fiche ; la société les expose elle-même : 649,63 € de TVA sur trois ans (0,48 %), dont l’écart avec le compte 445710 est englobé par la minoration de TVA retenue. Le grief ne porte aucun rappel chiffré.',
    statut: 'partiel',
  },
  {
    slug: 'fichiers-evenement-reglement', bloc: 'rejet',
    refCourrier: C19 + ' - Fichiers E et F', titre: 'Les fichiers Événement et Règlement',
    positionService: '',
    reponseCourte:
      'Les quatre montants que le service oppose sont quatre grandeurs lues dans les fichiers de la caisse, qui se déduisent l’une de l’autre au centime sur les trois exercices ; aucune ligne de l’annexe B ne manque à l’annexe C, et la quantité qui diffère sur 7 146 lignes est, pour l’essentiel, la quantité commandée pour la table ; les quantités de l’annexe C restituent son chiffre d’affaires à 0,04 / 44,58 / 131,08 € près contre 17 561 / 20 011 / 20 115 € pour l’annexe B ; les colonnes de TVA invoquées sont celles du service et procèdent, pour 94,75 % des lignes signalées, d’un champ des annexes C décalé d’une ligne (point 2.5.6 b) ; l’écart des modes de règlement de la partie X, dont un excédent de 5 355,78 € des encaissements comptables sur le chiffre d’affaires en 2023-2024 (1,2 % de l’exercice), n’établit aucune vente omise, et sa contrepartie figure nécessairement au FEC que le service détient ; le service, qui déclare ne pas contester la certification, ne peut fonder le rejet sur un défaut d’inaltérabilité du logiciel ; et le motif du format Excel (p. 46) ne repose sur aucun texte applicable aux exercices vérifiés, la loi n’attachant au format d’une copie de contrôle que l’amende de l’article 1729 H, non appliquée.',
    statut: 'demonte',
  },
  {
    slug: 'tables-virtuelles', bloc: 'rejet',
    refCourrier: C19 + ' - Tables virtuelles', titre: 'Les tables « virtuelles »',
    positionService: '',
    reponseCourte:
      'Le numéro porté par l’export de caisse est un rang d’addition quotidien et non un numéro de table (659 journées sur 659, 16 624 additions, aucun numéro de terrasse 101 à 126) ; la table « virtuelle » sert d’abord à établir des notes séparées, procédé que la gérante a montré au vérificateur et dont le service écrit que la suppression des articles « paraît logique pour créer une nouvelle note » ; chaque table vidée laisse des lignes « DEL » datées et un ticket refermé à 0,00 € dans une seconde série, sans le libellé des articles retirés ; le double service est compté dans les notes encaissées : 36 368,5 couverts sur 1 269 services selon la définition retenue, soit 61,0 % des places de l’espace ouvert (de 50,7 % à 63,9 % selon la définition). Le service ne rattache aucun montant à ce grief. La société expose elle-même ce que les fichiers ne permettent pas d’établir : 160 tables vidées avant toute note encaissée du jour (7 978,70 €) et 37 tickets à 0,00 € porteurs de règlements (point 2.2.5 c).',
    statut: 'demonte',
  },
  {
    slug: 'consommation-superieure-achats', bloc: 'rejet',
    refCourrier: C19 + ' - Conso > achats', titre: 'La consommation vendue supérieure aux achats',
    positionService: '',
    reponseCourte:
      'La partie I réunit deux motifs. Motif XV (vente supérieure aux achats) : une fois corrigées les erreurs établies du service, cinq dépassements de cellule restent sans explication sur pièce (12,7 L en trois ans, dont 3,5 L d’eau), une cellule a une cause non établie, 6 pichets de vin blanc dépassent les achats faits sous leur code (2,25 L), et deux produits dépassent leurs achats : l’eau-de-vie de poire (1,24 L) et le Calvados (21,6 L), pour lequel le paramètre de 4 cl appliqué à chaque plat que retient le service est incompatible avec les livraisons facturées et les inventaires, sans que la cause soit établie ; aucune pièce ne désigne un fournisseur, une livraison ou un paiement hors des factures. Motif XIV (volumes disparus) : la société ne conteste pas l’écart de son bilan matière (3 650 L, 31,7 % des achats, point 3.1.3) ; cet écart, dont la cause n’est pas établie, ne fixe à lui seul ni l’existence ni le montant de recettes non déclarées, et la preuve des graves irrégularités invoquées incombe à l’administration.',
    enjeu: 'Le grief le plus factuel', statut: 'partiel',
  },
  {
    slug: 'instabilite-prix-menus', bloc: 'rejet',
    refCourrier: C19 + ' - Prix des menus', titre: 'L’instabilité des prix des menus',
    positionService: '',
    reponseCourte:
      'Le grief J repose sur deux tableaux tirés de l\'annexe D-2 (exercice 2023-2024) et sur la lecture des cartes de l\'exercice clos le 31 mars 2025. Le Menu Demi Lune est vendu au prix unitaire de 45,00 €, le prix que le service lit sur la carte, pour 507,5 unités sur 839,5 (60,5 %), 231 jours sur 303. Pour chacune des 171 additions à un autre prix, le montant enregistré est celui de ses règlements et du journal de TVA de la caisse ; 61 d\'entre elles reprennent la somme d\'une suite de suppressions. Les glaces suivent un changement de tarif daté. Tous menus et formules confondus, 91,0 % des unités sont vendues à un prix qui revient au moins 20 jours dans l\'exercice. Le service ne dit pas en quoi cette diversité de prix établirait une recette non enregistrée, et il ne rattache à ce grief aucun montant.',
    statut: 'demonte',
  },
  {
    slug: 'coefficient-de-revente', bloc: 'rejet',
    refCourrier: C19 + ' - Coefficient', titre: 'Le coefficient de revente jugé trop bas',
    positionService: '',
    reponseCourte:
      'Le coefficient jugé « manifestement très bas » n’est rapporté à aucun référentiel et ne suffit pas, seul, au rejet. L’opération 3,85 × (1 − 0,15) = 3,2725 est exacte et concédée (la reconstitution reste 42 179 € sous ce repère sur trois ans), mais le facteur 0,85 tient pour vendue la part des achats d’alcool que le forfait ne couvre pas, ce qui suppose résolue la question en litige ; les coefficients reconstitués ne diffèrent de ceux de la caisse que par les liquides retenus.',
    statut: 'partiel',
  },
  // ----------------------------------------------------------- BLOC 3 --
  {
    slug: 'reconstitution-cadre', bloc: 'reconstitution',
    refCourrier: C19 + ' - Méthode', titre: 'La méthode de reconstitution',
    positionService: '',
    reponseCourte:
      'La méthode du service répartit le volume d’alcool disponible entre les articles de la caisse, à la dose de la carte et au prix moyen de caisse, sous un forfait de 15 %, puis en tire la cuisine par le rapport liquides/solides : 354 921 € du rehaussement (75,2 %) suivent les liquides retenus. Le bilan matière de la société, refait sur 11 513 L d’achats d’alcool lus ligne à ligne sur les factures et sur les stocks du service, laisse un écart non expliqué de 3 650 L (31,7 % des achats), qu’elle ne qualifie ni de perte ni de vente ; ce bilan n’est pas un aveu de recettes. La société ne soutient pas que la méthode soit viciée dans son principe : elle demande la prise en compte des corrections chiffrées aux points 3.2 à 3.4 (environ 36 915 € de chiffre d’affaires total reconstitué, point 3.11) et conteste que le repère de 3,2725 confirme le montant.',
    statut: 'partiel',
  },
  {
    slug: 'sur-versement', bloc: 'reconstitution',
    refCourrier: C19 + ' - Sur-versement', titre: 'Le sur-versement au verre',
    positionService: '',
    reponseCourte:
      'Le service divise le volume de vin par la dose de la carte comme si chaque verre servi contenait exactement 15 cl ; pour les vins nommés servis à partir de la bouteille, la gérante déclare (pièce n° 147, non datée ni signée dans sa version actuelle) que le client reçoit « la totalité » de ses 15 cl. La société retient pour ce seul verre la seule mesure publiée (18,28 cl, une estimation) et rien sur les autres régimes. Elle demande que la dose soit corrigée dans la méthode du service elle-même, sur ses annexes et à ses prix, hors du volume de la dégustation et dans la limite du stock : 399,4 verres et 141,4 pichets et bouteilles, 7 204 € de CA liquides (1 776 € sur 2022-2023) et 24 669 € de CA total reconstitué dans la méthode, au lieu des 720,5 L du mémoire du 10 juillet 2026, face à un service qui n’oppose aucune mesure.',
    statut: 'partiel',
  },
  {
    slug: 'perte-de-biere', bloc: 'reconstitution',
    refCourrier: C19 + ' - Perte de bière', titre: 'La perte de bière (mousse et tirage)',
    positionService: '',
    reponseCourte:
      'Le service oppose un taux de 30 % ; ses deux abattements se composent à 27,75 %. À ses propres doses, sa reconstitution de 2022-2023 valorise plus de bière (976,15 L) que les fûts n\'en contenaient (888,00 L), ses blocs Picon et limonade revendant la totalité du premier abattement. Pour ce seul exercice, la société demande de ramener la bière valorisée aux quantités nettes du service, et à titre subsidiaire au volume des fûts : 2 962,06 € et 913,45 € de chiffre d\'affaires liquides TTC avant forfaits, plus bas des montants calculés aux doses de Picon avancées au dossier. Elle ne demande rien au titre de la freinte, estimée à 121,3 L.',
    statut: 'partiel',
  },
  {
    slug: 'perte-de-cremant', bloc: 'reconstitution',
    refCourrier: C19 + ' - Perte de crémant', titre: 'La perte de crémant',
    positionService: '',
    reponseCourte:
      'Le fond de bouteille du crémant est une perte couverte par le forfait de 15 % : aucune modification n’est demandée à son titre. Les arguments chiffrés du service (« Consommation > Disponible », 45,18 %) ne portent que sur le cumul du 10 juillet 2026, abandonné. Le bilan matière retient un fond de 20,1 L (conservation de trois jours au plus) ; l’écart restant n’a pas de cause établie. Seule correction demandée : la facture n° 507607, portée pour 18 bouteilles au lieu de 6 (− 9 L en 2023-2024, environ 567 € HT de chiffre d’affaires liquides).',
    statut: 'partiel',
  },
  {
    slug: 'degustation-offerte', bloc: 'reconstitution',
    refCourrier: C19 + ' - Dégustation', titre: 'La dégustation offerte',
    positionService: '',
    reponseCourte:
      'Dans la méthode du service, la larme de dégustation est un vin offert, que la tranche « offerts » du forfait de 15 % couvre : la société n’y demande rien. Au bilan matière, la dégustation est un poste calculé de 86,22 L : 4 851 couples note × vin nommé lus dans les ventes de caisse, une seule larme étant comptée pour les additions partagées d’une même table, à raison d’une larme de l’ordre de 2 cl déclarée par la gérante dans une pièce non datée ni signée dans sa version actuelle, bornés vin par vin et exercice par exercice par l’écart de stock calculé sur les achats facturés. La caisse établit les ventes, non la larme.',
    statut: 'partiel',
  },
  {
    slug: 'alcool-de-cuisine', bloc: 'reconstitution',
    refCourrier: C19 + ' - Alcool de cuisine', titre: 'L’alcool de cuisine',
    positionService: '',
    reponseCourte:
      'Aucune demande. Le service retranche lui-même, au titre de la cuisine, les six volumes qu’il invoque aux pages 65 à 69 de sa réponse (973,95 L sur trois exercices) ; nous les prenons tels qu’il les impute, sans en affirmer l’exactitude matérielle, et retirons les demandes de la réponse du 10 juillet 2026. Nous ne proposons aucune autre dose que celles du courriel des dirigeants et abandonnons l’hypothèse de 2 cl formulée pour le Calvados.',
    statut: 'partiel',
  },
  {
    slug: 'alcool-plats-menus', bloc: 'reconstitution',
    refCourrier: C19 + ' - Alcool des menus', titre: 'L’alcool cuit dans les plats des menus',
    positionService: '',
    reponseCourte:
      'Aucune demande. Le service écarte déjà de sa reconstitution, au titre des plats et des desserts, carte et menus confondus, 1 019,25 L tels qu’il les imprime (973,95 L pour les six volumes qu’il invoque aux pages 65 à 69 de sa réponse, 21,10 L pour les coupes glacées de son tableau (C), 24,20 L d’absinthe qu’il affecte à la confection de desserts) ; nous les prenons tels qu’il les impute, sans en affirmer l’exactitude matérielle, et retirons la demande de la réponse du 10 juillet 2026 au titre des menus (228,31 L), établie sur un tableau de calcul et non sur les cartes.',
    statut: 'partiel',
  },
  {
    slug: 'variation-de-stock', bloc: 'reconstitution',
    refCourrier: C19 + ' - Variation de stock', titre: 'La variation de stock',
    positionService: '',
    reponseCourte:
      'Le point 9 est retiré (gain 0 €) : l’objection d’unité du service est exacte quant au mécanisme, le volume disponible de ses annexes 6 et 7 étant compté en quantités sans que la variation du stock en euros y entre, et les « environ 2 162 € » du mémoire du 10 juillet 2026 reposaient sur une convention de signe inversée. La variation de 2023-2024 (− 1 029,67 €) est égale, au centime, à la différence des récapitulatifs datés. Selon le service, les quantités de son disponible viennent des inventaires de la société, et le stock de boissons est stable au regard des achats (variation cumulée de 1,10 % à 1,48 % des achats). La société ne demande rien au titre de ce point.',
    statut: 'partiel',
  },
  {
    slug: 'ventes-sans-achat', bloc: 'reconstitution',
    refCourrier: C19 + ' - Ventes sans achat', titre: 'Les « ventes sans achat »',
    positionService: '',
    reponseCourte:
      'Pour les vins, le point 10 ne porte aucun euro (le service l’écrit p. 74). Les 12 950 cl de « Beaune blanc » additionnent, sous un code de caisse réaffecté le 05/05/2023, 3 pichets de blanc et 256 pichets de rosé maison acheté en BIB, que le service a tous comptés comme des pichets de blanc ; les tableaux de la page 75 impriment sous l’exercice 1 les volumes de 2024-2025 et répètent 2023-2024 sous l’exercice 3 ; le Bordeaux et le Nuits blanc ont leurs achats dans les annexes du service. Restent, et la société les expose : 9 pichets de blanc vendus pour une bouteille achetée sous le même code, dont 3 en avril 2023 sans achat ni stock identifié, et deux bouteilles de Bordeaux sorties sans vente enregistrée.',
    statut: 'partiel',
  },
  {
    slug: 'abattements-et-pertes', bloc: 'reconstitution',
    refCourrier: C19 + ' - Abattements', titre: 'Les abattements et pertes forfaitaires',
    positionService: '',
    reponseCourte:
      'Nous ne contestons pas le niveau du forfait de 15 % fixé par le service et ne demandons pas qu’il soit relevé ; ce forfait unique, appliqué une fois, ne peut être opposé qu’une fois à l’ensemble des postes qu’il couvre. Les chiffres de juillet 2026 (planchers, 1 505 L, 28,7 %, 8 010 €, 39 319 €) sont retirés, et aucune consommation du personnel n’est décomptée.',
    statut: 'partiel',
  },
  {
    slug: 'extrapolation-cuisine', bloc: 'reconstitution',
    refCourrier: C19 + ' - Extrapolation', titre: 'L’extrapolation cuisine (coefficient liquide → solide)',
    positionService: '',
    reponseCourte:
      'Le service ne mesure pas la cuisine : il multiplie le CA liquides retenu par le rapport lu au bas de ses annexes D (2,94 / 3,02 / 3,10) ; les 354 921 € de cuisine extrapolée au-delà de la cuisine enregistrée (75,2 % du rehaussement de 471 826 €) en sont, par construction, le produit et suivent toute correction des liquides. Les réductions demandées aux points 3.2, 3.3 et 3.4 (10 847 € de liquides avant abattements) en retirent 27 695 € de cuisine extrapolée et 36 915 € de total, sans cumul avec ces points. La société ne demande pas la substitution de la cuisine enregistrée et ne reprend pas l’affirmation de juillet 2026 selon laquelle les volumes corrigés ramèneraient le total sous le chiffre d’affaires déclaré.',
    statut: 'partiel',
  },
  // ----------------------------------------------------------- BLOC 4 --
  {
    slug: 'distributions-principe', bloc: 'taxation', numero: '4.1',
    refCourrier: C19 + ', « En matière de distributions »',
    titre: '4.1 - Le principe : des distributions sans existence propre',
    positionService: '',
    reponseCourte:
      'La distribution n\'a d\'autre mesure que la reconstitution : la base notifiée à chaque co-gérant (235 913 € sur trois ans, p. 62) est, à l\'euro près, la moitié des discordances TTC, sans compte courant, flux bancaire vers les associés ni enrichissement invoqués ; elle tombe si le rejet de la comptabilité est abandonné (partie 2), se réduit à défaut de 18 457,60 € par co-gérant (moitié des 36 915,19 € demandés dans la méthode du service, point 3.11), et la part fondée sur le 2° de l\'article 109 (10 210 / 7 427 / 7 326 € par co-gérant) exige une preuve de mise à disposition que le service ne rapporte pas (CE n° 491690).',
    enjeu: 'Base des RCM notifiée (235 913 € par co-gérant sur trois ans, p. 62)', statut: 'partiel',
  },
  {
    slug: 'designation-117-maitre-affaire', bloc: 'taxation', numero: '4.2',
    refCourrier: C19 + ' ; désignation du 16/06/2026',
    titre: '4.2 - La désignation (art. 117) et le « maître de l’affaire »',
    positionService: '',
    reponseCourte:
      'La désignation du 16/06/2026 (par avocat, 29 jours après la demande) prive l\'amende de 100 % de son fait générateur (471 826 €), sans fixer aucune proportion ; les propositions du 19/10/2026 répartissent ensuite 235 913 € par foyer d\'après le seul capital et attribuent « toute latitude » aux deux co-gérants, ce qui exclut la présomption réservée au « seul maître de l\'affaire » (CE n° 388887) et laisse au service une preuve d\'appréhension par foyer qu\'il n\'apporte pas, la part TVA (24 963 € par foyer, art. 109-1-2°) exigeant de surcroît la preuve d\'une mise à disposition (CE n° 433827).',
    statut: 'partiel',
  },
  {
    slug: 'majoration-25-pourcent', bloc: 'taxation', numero: '4.3',
    refCourrier: C19 + ', art. 158-7-2° du CGI',
    titre: '4.3 - La majoration d’assiette de 25 %',
    positionService: '',
    reponseCourte:
      'Le coefficient 1,25 est une règle d\'assiette légale (art. 158-7-2°, CC 2019-793 QPC), que le service a correctement tenue hors des prélèvements sociaux (vérifié sur les six foyers-années) et exactement liquidée (barème reproduit à l\'euro) : il ne dégage aucune réduction propre, et coûte 64 122 € aux deux foyers (45 802 € d\'impôt + 18 320 € de majoration) qui tombent avec la reconstitution qu\'il multiplie ; seul reste à vérifier le nombre de parts 2025 de M. PASTEUR (1,9 annoncé, 1,5 liquidé : 2 023 €).',
    statut: 'partiel',
  },
  {
    slug: 'manquement-delibere-personnel', bloc: 'taxation', numero: '4.4',
    refCourrier: C19 + ', art. 1729 et 1727 du CGI',
    titre: '4.4 - La majoration de 40 % et les intérêts',
    positionService: '',
    reponseCourte:
      'La majoration de 40 % (162 532 € : 58 823 € société, 54 914 € PASTEUR, 48 795 € BEHEM) repose sur une motivation copiée trois fois qui vise l\'IS et la TVA alors qu\'elle sanctionne l\'IR de chaque foyer, et sur une « latitude de dissimuler » qui n\'est pas un acte : la preuve du manquement délibéré de chaque intéressé (art. 1729 a CGI, L. 195 A LPF) n\'est pas rapportée ; les intérêts (16 143 €) suivent les droits.',
    statut: 'partiel',
  },
  {
    slug: 'pasteur-chiffrage', bloc: 'taxation', numero: '4.5',
    refCourrier: 'Proposition personnelle PASTEUR du 19/10/2026',
    titre: '4.5 - Le chiffrage de M. Thierry PASTEUR',
    positionService: '',
    reponseCourte:
      'Le supplément de 196 945 € se recalcule à l\'euro près à partir de la reconstitution société (base 235 913 € = TTC ÷ 2, × 1,25, barème avec quotient plafonné, PS sans le 1,25, intérêts 0,20 %, 40 %) : il n\'a aucune autonomie et tombe avec elle (0 / 39 056 / 85 683 / 138 735 € selon que la reconstitution est annulée ou réduite de 75 / 50 / 25 %) ; la majoration de 40 % du foyer, 54 914 € (IR 38 292 € + PS 16 622 €), est motivée par un texte écrit pour l\'IS et la TVA de la société et doit être déchargée.',
    enjeu: '196 945 €', statut: 'partiel',
  },
  {
    slug: 'behem-chiffrage', bloc: 'taxation', numero: '4.6',
    refCourrier: 'Proposition personnelle BEHEM du 19/10/2026',
    titre: '4.6 - Le chiffrage de Mme Ghislaine BEHEM',
    positionService: '',
    reponseCourte:
      'Le supplément de 172 703 € notifié à Mme BEHEM est recalculé et reproduit à l\'euro près (42 lignes, 0 écart) ; il n\'a aucune base propre (discordance TTC de la reconstitution ÷ 2), il est liquidé sur la seule part HT (210 950 €) contre 235 913 € annoncés, il porte deux totaux pour 2024 (48 124 / 50 334 €), et sa majoration de 40 % (48 795 €) est motivée par renvoi à l\'IS et à la TVA de la société pour des exercices « 2022 et 2023 ».',
    enjeu: '172 703 €', statut: 'partiel',
  },
  {
    slug: 'synthese-et-demande', bloc: 'taxation', numero: '4.7',
    refCourrier: 'Synthèse de la Réponse 2',
    titre: '4.7 - Exposition réelle et demandes',
    positionService: '',
    reponseCourte:
      'Les dix motifs du rejet ne désignent aucune recette occultée et la reconstitution extrapole 75,2 % de son rehaussement : nous demandons l\'abandon des 582 796 € (société 213 148 €, foyers 369 648 €), la constatation de l\'abandon de l\'amende de 100 % (471 826 €), subsidiairement la réduction poste par poste répercutée sur la base de chaque foyer (176 935 / 117 957 / 58 978 € à 25 / 50 / 75 %), en tout état de cause la décharge des majorations de 40 % (162 532 €) et le retrait de la part TVA (49 926 €) de la base distribuée, avec saisine de la commission sur les seules questions de fait.',
    enjeu: 'Total en jeu 582 796 €', statut: 'partiel',
  },
]

// --- Chargement du contenu rédigé : src/data/reponse2/<slug>.json ------------
interface PageDoc {
  meta?: Record<string, unknown>
  entete?: { positionService?: string; reponseCourte?: string; enjeu?: string; statut?: Statut }
  sections?: Section[]
}

const modules = import.meta.glob('./reponse2/*.json', { eager: true }) as Record<
  string,
  { default: PageDoc }
>
const docs: Record<string, PageDoc> = {}
for (const [chemin, mod] of Object.entries(modules)) {
  const slug = chemin.replace('./reponse2/', '').replace('.json', '')
  docs[slug] = mod.default
}

export const sectionsDuPoint = (slug: string): Section[] => docs[slug]?.sections ?? []

const enrichi = (pt: Point): Point => {
  const e = docs[pt.slug]?.entete
  return e ? { ...pt, ...e } : pt
}

export const pointParSlug = (slug: string): Point | undefined => {
  const pt = points.find((x) => x.slug === slug)
  return pt ? enrichi(pt) : undefined
}

export const pointsParBloc = (bloc: BlocId): Point[] =>
  points.filter((pt) => pt.bloc === bloc).map(enrichi)

export const sousPages = (slug: string): Point[] => points.filter((pt) => pt.parent === slug)

export const numeroDuPoint = (slug: string): string => {
  const pt = points.find((x) => x.slug === slug)
  if (!pt) return ''
  if (pt.numero) return pt.numero
  const bloc = blocs.find((b) => b.id === pt.bloc)
  if (!bloc) return ''
  let n = 0
  for (const x of pointsParBloc(pt.bloc)) {
    if (x.numero) continue
    n += 1
    if (x.slug === slug) return `${bloc.numero}.${n}`
  }
  return ''
}

export const voisins = (slug: string): { prec?: Point; suiv?: Point } => {
  const i = points.findIndex((pt) => pt.slug === slug)
  if (i < 0) return {}
  return { prec: points[i - 1], suiv: points[i + 1] }
}

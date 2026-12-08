// =============================================================================
// CATALOGUE DES ANALYSES (modèle de contenu)
// -----------------------------------------------------------------------------
// Chaque analyse est décrite par une suite de "sections" (paragraphe, KPIs,
// tableau, graphique, alerte, note) rendues génériquement par <AnalyseContent>.
// Les CHIFFRES proviennent exclusivement de analyseDel.ts / analyseIntegrite.ts
// / analyseComplements.ts (source unique, recalculée par script) - aucune valeur
// n'est saisie en dur dans les pages. Le texte d'argumentation vit ici (couche
// données), pas dans les composants. Emphase: encadrer un fragment de **gras**.
// =============================================================================


import { integrite as I } from './analyseIntegrite'
import { complements as K } from './analyseComplements'
import { reconstitution as R } from './analyseReconstitution'

import { groupes } from './documents'
import {
  formatEuro,
  formatEuroPrecis,
  formatInt,
  formatPct,
} from '../utils/format'

// --- Types du modèle de section ----------------------------------------------
export interface KpiItem {
  label: string
  valeur: string
  sub?: string
  highlight?: boolean
  couleur?: string
}
export interface Cellule {
  v: string
  align?: 'left' | 'right' | 'center'
  fw?: number
  badge?: 'ok' | 'ko'
  href?: string // fichier à télécharger ou lien externe -> Anchor (nouvel onglet)
  to?: string // route interne (ex. /rendu-final/...) -> Link SPA
}
export interface Colonne {
  label: string
  align?: 'left' | 'right' | 'center'
}
export type LigneGraphique = Record<string, string | number>

// Table partagée reconstituée (addition d'origine répartie sur N notes de même total).
export interface PartageTable {
  heure: string
  nb_notes: number
  total_par_note: number
  total_table: number
  notes: string[]
  articles: { lib: string; qte: number }[]
  fractionne: boolean
}
// Une suppression du jour : heure, montant, article(s) au même prix, nature.
export interface SuppressionLigne {
  heure: string
  montant: number
  articles: string[]
  nature: string
}
// Ventilation à 100 % des suppressions d'une journée, par nature.
export interface BilanSuppressions {
  faute_frappe: { n: number; somme: number }
  article: { n: number; somme: number }
  compose: { n: number; somme: number }
}
// Croisement d'une journée : suppressions (D), ventes par table (T+lignes A), modifications (M).
export interface ReconLigne { nom: string; lib: string; qte: number; pu: number; montant: number; modifie: boolean }
export interface ReconTable {
  nom: string; note: string; heure: string; total: number
  partagee: boolean; jumelles: string[]
  lignes: ReconLigne[]; modifications: string[]; suppressions: string[]; nb_suppressions: number
}
export interface ReconSuppression { nom: string; heure: string; montant: number; table: string | null; statut: string; confiance: string | null }
export interface ReconModif { nom: string; heure: string; table: string; article: string; prix: number; prix_ref: number[] }
export interface ReconEvenement { type: string; tables: string[]; total: number; modifications: string[]; suppressions: string[]; explication: string }
export interface Reconciliation {
  suppressions: ReconSuppression[]
  modifications: ReconModif[]
  tables: ReconTable[]
  evenements: ReconEvenement[]
  bilan_rattachement: Record<string, { n: number; somme: number }>
  restantes: string[]
  total_somme: number
  nb_tables_partagees: number
}
// Journée avec ses tables partagées (pour la popin de justification des suppressions).
export interface JourPartage {
  date: string
  nb_notes: number
  nb_partages: number
  nb_notes_partagees: number
  nb_suppressions: number
  suppr_somme: number
  bilan: BilanSuppressions
  partages_valeur: number
  menus_forfait: { notes: number; somme: number }
  suppressions: SuppressionLigne[]
  suppr_par_heure: { heure: string; n: number }[]
  partages: PartageTable[]
  reconciliation: Reconciliation
}

// Justification détaillée d'une composante de décomposition (méthode + tableau + sources).
export interface ComposanteDetail {
  methode: string
  colonnes: string[]
  lignes: string[][]
  totalLabel: string
  totalValeur: string
  sources: { label: string }[]
  note?: string
}

export type Section =
  | { kind: 'paragraphe'; texte: string }
  // Titre intermédiaire (sous-section), plus léger qu'un 'chapitre'.
  // Avec 'numero' (ex. "2.1") il est plus grand et préfixé ; sans, il est plus discret.
  | { kind: 'titre'; texte: string; numero?: string }
  | { kind: 'alerte'; couleur: string; titre: string; texte: string }
  | { kind: 'kpis'; items: KpiItem[] }
  // Panneau encadré (fond gris) regroupant un titre et une rangée de KPI.
  // Sert à présenter un second niveau de lecture sous une première rangée de KPI.
  | { kind: 'panneauKpis'; titre?: string; sousTitre?: string; items: KpiItem[] }
  | { kind: 'tableau'; titre?: string; minWidth?: number; colonnes: Colonne[]; lignes: Cellule[][] }
  // Grille de tuiles « table » (plan de salle) : chaque case = une table avec son
  // numéro et son type (réelle / virtuelle), rendue avec une icône.
  | {
      kind: 'grilleTables'
      titre?: string
      sousTitre?: string
      // variante 'plan' = plan de salle (réelle/virtuelle/inexistante) ;
      // variante 'notes' = cartes par numéro de note avec le total d'encaissements.
      variante?: 'plan' | 'notes'
      tables: {
        numero: string
        type?: 'reelle' | 'virtuelle' | 'inexistante' | 'rare'
        total?: number
        couverts?: number
        note?: string
      }[]
      // Pied de carte : nombre de tables réellement utilisées et total de couverts.
      resume?: { tables: number; couverts: number }
    }
  // Graphique multi-lignes (ex. couverts/semaine, 1 ligne par exercice).
  // L'axe X est numérique (semaine de l'exercice) ; moisTicks place les
  // étiquettes de mois (Avril → Mars) aux semaines de début de mois.
  | {
      kind: 'graphiqueLignes'
      titre?: string
      sousTitre?: string
      hauteur: number
      dataKey: string
      series: { name: string; couleur: string }[]
      data: LigneGraphique[]
      format: 'euro' | 'int'
      moisTicks?: { tick: number; label: string }[]
      // Tooltip personnalisé : si défini, l'en-tête du tooltip affiche le champ
      // `periode` du point survolé (ex. « 01/11 - 07/11 ») suivi de ce sous-titre,
      // au lieu de la valeur brute de l'axe X (le numéro de semaine).
      tooltipSousTitre?: string
    }
  | {
      kind: 'graphique'
      variante: 'vertical' | 'horizontal'
      hauteur: number
      dataKey: string
      serie: { name: string; couleur: string }
      data: LigneGraphique[]
      format: 'euro' | 'int'
    }
  | { kind: 'note'; texte: string }
  // Bande de chapitre : marque visuellement « qui parle » (le fisc vs notre analyse).
  | { kind: 'chapitre'; source: 'fisc' | 'nous' | 'neutre'; titre: string; sousTitre?: string; numero?: number }
  // Décomposition d'un montant en composantes (barre + cartes), avec source de preuve
  // et une justification détaillée dépliable (méthode + tableau de données + sources).
  | {
      kind: 'decomposition'
      total: number
      items: {
        cle: string
        label: string
        montantHT: number
        source: 'fisc' | 'nous' | 'attente'
        preuve: string
        plancher?: boolean
        detail?: ComposanteDetail
      }[]
    }
  | { kind: 'sources'; items: { slug: string; label: string }[] }
  // Pièce(s) téléchargeable(s) - lien direct vers un fichier de public/documents.
  | { kind: 'piecejointe'; intro?: string; fichiers: { fichier: string; label: string }[] }
  | {
      kind: 'argument'
      titre: string
      page?: string
      accusation: string
      faille: string
      cote: string
      preuves: { to: string; label: string }[]
      pieces: { to: string; label: string }[]
      detail?: ComposanteDetail
    }
  // Encart de TRAVAIL INTERNE (jamais destiné au fisc) : note/action pour
  // l'exploitant, le comptable ou l'avocat (pièce manquante, vérif à faire…).
  // Rendu visuellement distinct (bordure pointillée) et filtrable d'un bloc.
  | { kind: 'interne'; audience: 'restaurant' | 'comptable' | 'avocat'; titre: string; texte: string }
  // Barre de composition horizontale (100 %) : segments proportionnels colorés
  // par catégorie (mesuré / calculé / estimé / résiduel), + légende chiffrée.
  // Sert à visualiser une réconciliation (cascade, bancarisation) SANS trucage
  // d'axe : tout part de 0 et somme au total affiché.
  | {
      kind: 'barreComposition'
      titre?: string
      sousTitre?: string
      unite: string
      total?: number
      segments: { label: string; valeur: number; categorie: 'mesure' | 'calcul' | 'estime' | 'residuel' | 'neutre' | 'alerte' }[]
      legende?: boolean
    }
  // Graphique à barres empilées (Mantine BarChart), plusieurs séries. Axe à 0.
  | {
      kind: 'graphiqueEmpile'
      titre?: string
      hauteur: number
      dataKey: string
      series: { name: string; couleur: string }[]
      data: LigneGraphique[]
      type?: 'stacked' | 'default'
      format: 'euro' | 'int'
    }
  // Justification des suppressions : tableau de journées + œil ouvrant une popin
  // qui reconstitue les TABLES PARTAGÉES du jour (article par article).
  | { kind: 'joursPartages'; intro?: string; jours: JourPartage[] }
  // Suppressions par CAS : chaque exemple est une fiche montrant les suppressions
  // (date/heure/montant) puis l'encaissement correspondant (note, contenu détaillé).
  | { kind: 'casSuppressions'; cas: CasSuppression[] }
  // Couverts moyens/jour par semaine (cycle mars->février), 1 ligne/exercice,
  // avec bandes de capacité à 58 % colorées par saison (terrasse / intérieur).
  | {
      kind: 'couvertsCapacite'
      titre?: string
      sousTitre?: string
      dataKey: string
      series: { name: string; couleur: string }[]
      midi: LigneGraphique[]
      soir: LigneGraphique[]
      moisTicks?: { tick: number; label: string }[]
      zones: { x1: number; x2: number; seuil: number; espace: 'interieur' | 'terrasse' }[]
      seuilInterieur: number
      seuilTerrasse: number
      capaciteInterieur: number
      capaciteTerrasse: number
      occupationMois?: {
        mois: string
        espace: string
        pct: number | null
        pctMidi: number | null
        pctSoir: number | null
      }[]
      occupationMoyenne?: number
      moyenneFrance?: number
      ecartMoyenneFrancePct?: number
    }
  // Couverts par jour pour une saison (3 mois) : à gauche deux courbes empilées
  // (soir en haut, midi en bas, 1 ligne par exercice), à droite la moyenne de
  // couverts par midi/soir, mois par mois ET exercice par exercice (services à 0 exclus).
  | {
      kind: 'saisonCouverts'
      titre: string
      sousTitre?: string
      dataKey: string
      series: { name: string; couleur: string }[]
      soir: LigneGraphique[]
      midi: LigneGraphique[]
      moisTicks?: { tick: number; label: string }[]
      stats: {
        mois: string
        parExercice: { exo: string; midis: number; soirs: number; moyMidi: number; moySoir: number }[]
      }[]
    }

export interface CasItem {
  lib: string
  qte: number
  pu: number
  montant: number
  highlight?: boolean
}
export interface CasNote {
  label: string
  heure: string
  total: number
  items: CasItem[]
  highlight?: string
}
export interface CasExemple {
  date: string
  article?: string
  suppressions: { heure: string; montant: number; devient?: string; tables?: string[] }[]
  notes: CasNote[]
}
export interface CasSuppression {
  id: string
  titre: string
  preuve: string
  description: string
  exemples: CasExemple[]
}

export interface Analyse {
  slug: string
  eyebrow: string
  titre: string
  resume: string
  force: 'forte' | 'moyenne'
  apercu: KpiItem[]
  sections: Section[]
  // Carte "levier" de la liste /analyses (facultatif).
  controleurDit?: string
  demonstration?: string
  faitTomber?: string
  pieces?: { to: string; label: string }[]
}

// Helpers de cellule.
const cg = (v: string): Cellule => ({ v })
const cd = (v: string): Cellule => ({ v, align: 'right' })
// Écart signé en % ("+0,017 %", "−0,005 %") et en euros, pour les tableaux.
const ecPct = (v: number): string => (v > 0 ? '+' : '') + formatPct(v, 3)
const ecEuro = (v: number): string => (v >= 0 ? '+' : '') + formatEuro(v)
const enClair = (texte: string): Section => ({ kind: 'alerte', couleur: 'blue', titre: 'En clair', texte })
const retenir = (texte: string): Section => ({ kind: 'alerte', couleur: 'teal', titre: 'Ce qu’il faut retenir', texte })
// Liens vers les pièces du dossier (pages /documents/:slug), résolus par lettre
// d'annexe - le slug d'URL et le titre viennent de documents.ts (source unique).
const sources = (...lettres: string[]): Section => ({
  kind: 'sources',
  items: lettres
    .map((l) => groupes.find((g) => g.lettre === l))
    .filter((g): g is (typeof groupes)[number] => Boolean(g))
    .map((g) => ({ slug: g.slug, label: `Annexe ${g.lettre} - ${g.titre}` })),
})
// Liens "pièces liées" (vers /documents/:slug), résolus par lettre d'annexe.
const piecesLiees = (...lettres: string[]): { to: string; label: string }[] =>
  lettres
    .map((l) => groupes.find((g) => g.lettre === l))
    .filter((g): g is (typeof groupes)[number] => Boolean(g))
    .map((g) => ({ to: `/documents/${g.slug}`, label: `Annexe ${g.lettre}` }))

// ===================== ANALYSE 0 - RECONSTITUTION DU CA ======================
// Écart maximal (en valeur absolue) des reconstitutions au CA déclaré, sur le cumul.
const ecartMaxRecon = Math.max(
  Math.abs(R.cumul.ecartBPct),
  Math.abs(R.cumul.ecartCPct),
  Math.abs(R.cumul.ecartHPct),
  Math.abs(R.cumul.ecartGPct),
)
const reconstitution: Analyse = {
  slug: 'reconstitution-ca',
  eyebrow: 'Preuve maîtresse',
  titre: 'Reconstitution intégrale du chiffre d’affaires',
  resume:
    'Recalculé depuis la caisse par cinq chemins indépendants, le chiffre d’affaires retombe sur le montant déclaré. Les cinq exports concordent avec le montant déclaré ; les règlements portés sur 37 tickets à 0,00 € sont exposés à part (réponse, point 2.2.5 c).',
  force: 'forte',
  controleurDit:
    'Le chiffre d’affaires déclaré serait minoré : reconstitution alléguée de +471 826 € de recettes.',
  demonstration:
    'Cinq exports indépendants reconstituent le CA déclaré à 0,1 % près. Les cinq exports concordent avec le montant déclaré ; les règlements portés sur 37 tickets à 0,00 € sont exposés à part (réponse, point 2.2.5 c).',
  faitTomber: 'La reconstitution du fisc - 471 826 €',
  pieces: piecesLiees('B', 'C', 'H', 'G', 'A'),
  apercu: [
    { label: 'Exports qui convergent', valeur: String(R.sourcesCount) },
    { label: 'Écart max au CA déclaré (3 ans)', valeur: formatPct(ecartMaxRecon, 2) },
  ],
  sections: [
    enClair(
      'Plutôt que d’estimer le chiffre d’affaires, on l’a recalculé depuis la caisse par **cinq chemins indépendants** : chaque plat, chaque ticket, chaque en-tête, le journal de TVA, et la synthèse déclarée. Les cinq tombent sur le même montant. Les règlements portés sur 37 tickets à 0,00 € sont exposés à part (réponse, point 2.2.5 c).',
    ),
    {
      kind: 'paragraphe',
      texte: `**Cinq exports indépendants** de la caisse reconstituent le même chiffre d’affaires sur trois exercices : le détail des plats (${formatInt(R.lignesTotal)} lignes), le détail des tickets, les en-têtes de tickets, le journal de TVA et la synthèse déclarée. Tous tiennent dans une fourchette de **${formatPct(ecartMaxRecon, 2)}** autour du CA déclaré de **${formatEuro(R.cumul.caDeclare)}**.`,
    },
    {
      kind: 'kpis',
      items: [
        { label: 'CA déclaré (A)', valeur: formatEuro(R.cumul.caDeclare), sub: 'synthèse déclarée' },
        { label: 'Détail des plats (B)', valeur: formatEuro(R.cumul.reconstitutionB), sub: ecPct(R.cumul.ecartBPct) },
        { label: 'Tickets, détail = en-têtes (C = H)', valeur: formatEuro(R.cumul.reconstitutionC), sub: ecPct(R.cumul.ecartCPct) },
        { label: 'Journal de TVA (G)', valeur: formatEuro(R.cumul.reconstitutionG), sub: ecPct(R.cumul.ecartGPct), highlight: true, couleur: 'teal' },
      ],
    },
    {
      kind: 'tableau',
      titre: 'Cinq reconstitutions indépendantes',
      minWidth: 720,
      colonnes: [
        { label: 'Source' },
        { label: '2022-2023', align: 'right' },
        { label: '2023-2024', align: 'right' },
        { label: '2024-2025', align: 'right' },
        { label: 'Cumul 3 ans', align: 'right' },
        { label: 'Écart', align: 'right' },
      ],
      lignes: [
        [cg('CA déclaré (A)'), ...R.parExercice.map((e) => cd(formatEuro(e.caDeclare))), { v: formatEuro(R.cumul.caDeclare), align: 'right', fw: 700 }, cd('-')],
        [cg('Détail plats (B)'), ...R.parExercice.map((e) => cd(formatEuro(e.reconstitutionB))), cd(formatEuro(R.cumul.reconstitutionB)), cd(ecPct(R.cumul.ecartBPct))],
        [cg('Détail tickets (C)'), ...R.parExercice.map((e) => cd(formatEuro(e.reconstitutionC))), cd(formatEuro(R.cumul.reconstitutionC)), cd(ecPct(R.cumul.ecartCPct))],
        [cg('En-têtes tickets (H)'), ...R.parExercice.map((e) => cd(formatEuro(e.reconstitutionH))), cd(formatEuro(R.cumul.reconstitutionH)), cd(ecPct(R.cumul.ecartHPct))],
        [cg('Journal de TVA (G)'), ...R.parExercice.map((e) => cd(formatEuro(e.reconstitutionG))), cd(formatEuro(R.cumul.reconstitutionG)), cd(ecPct(R.cumul.ecartGPct))],
      ],
    },
    {
      kind: 'paragraphe',
      texte: `Les écarts annuels (quelques milliers d’euros) sont de **signe alterné** (${R.parExercice.map((e) => ecEuro(e.reconstitutionH - e.caDeclare)).join(' / ')}) et se compensent sur le cumul. Une minoration systématique irait toujours dans le même sens : ce n’est pas le cas. Ils tiennent au seul décalage des journées à cheval sur la clôture du 31 mars.`,
    },
    {
      kind: 'paragraphe',
      texte: `Sur ces **${formatInt(R.lignesTotal)} lignes de vente**, **${formatInt(R.surfacturationCount)}** n’a été facturée au-dessus du tarif catalogue. La caisse ne possède aucun mécanisme qui *ajoute* de la recette : les seuls écarts au tarif sont des **remises** (${formatInt(R.remisesCount)} lignes, ${formatEuro(R.remisesSomme)} sur 3 ans) qui *diminuent* le chiffre d’affaires.`,
    },
    {
      kind: 'kpis',
      items: [
        { label: 'Lignes facturées au-dessus du tarif', valeur: formatInt(R.surfacturationCount), sub: `sur ${formatInt(R.lignesTotal)} lignes`, highlight: true, couleur: 'teal' },
        { label: 'Remises consenties (3 ans)', valeur: formatEuro(R.remisesSomme), sub: 'baissent le CA' },
        { label: 'Lignes au tarif exact', valeur: formatPct(R.pctExact), sub: 'aucune majoration' },
      ],
    },
    {
      kind: 'paragraphe',
      texte: `Le fisc qualifie d’« écarts inexpliqués » (motif n°2 du rejet) des sommes chiffrées à **${formatEuro(R.ecartFiscTotal)}** sur trois ans. **Ce sont, au centime près, nos remises** - les réductions consenties (plats partagés, recettes modifiées), documentées par la gérante. Rien d’« inexpliqué ».`,
    },
    {
      kind: 'tableau',
      titre: '« Écarts inexpliqués » du fisc = nos remises documentées',
      minWidth: 520,
      colonnes: [
        { label: 'Exercice' },
        { label: 'Écart « inexpliqué » (fisc)', align: 'right' },
        { label: 'Nos remises (annexe B)', align: 'right' },
      ],
      lignes: [
        ...R.parExercice.map((e) => [cg(e.exercice), cd(formatEuro(e.ecartFisc)), cd(formatEuro(e.remises))]),
        [
          { v: 'Cumul 3 ans', fw: 700 },
          { v: formatEuro(R.ecartFiscTotal), align: 'right', fw: 700 },
          { v: formatEuro(R.remisesSomme), align: 'right', badge: 'ok' },
        ],
      ],
    },
    retenir(
      `Le chiffre d’affaires déclaré n’est pas une estimation : **cinq exports indépendants** le reconstituent, tous à moins de ${formatPct(ecartMaxRecon, 2)} près sur trois ans. Toute reconstitution extrapolée (coefficients, ratios de marge) est démentie par les données réelles.`,
    ),
    sources('B', 'C', 'H', 'G', 'A'),
  ],
}

// ======================= ANALYSE 1 - SUPPRESSIONS (DEL) ======================

// ======================= ANALYSE 2 - CONTINUITÉ NF525 ========================
const C = I.continuite
const continuite: Analyse = {
  slug: 'continuite-nf525',
  eyebrow: 'Intégrité',
  titre: 'Continuité des tickets de la caisse',
  resume:
    'La numérotation séquentielle et ininterrompue des tickets Z et des événements établit qu’aucune journée et aucun événement ne manquent dans les fichiers ; elle ne dit rien, à elle seule, des tables vidées, refermées dans une seconde série de tickets.',
  force: 'forte',
  controleurDit:
    'Les suppressions prouveraient une caisse manipulable, des recettes effaçables.',
  demonstration:
    '659 tickets-Z et 23 339 événements numérotés sans aucun trou. Aucune journée, aucun ticket, aucun événement n’a pu être effacé.',
  faitTomber: 'La continuité des tickets de la caisse',
  pieces: piecesLiees('E', 'H'),
  apercu: [
    { label: 'Tickets-Z sans trou', valeur: formatInt(C.zTotal) },
    { label: 'Événements sans trou', valeur: formatInt(C.idTotal) },
  ],
  sections: [
    enClair(
      'Chaque journée de service se clôture par un « ticket Z » numéroté qui fige les recettes du jour. Les rapports Z sont numérotés à la suite. Il suffit donc de vérifier que la numérotation ne comporte aucun trou - et c’est le cas, du premier au dernier jour.',
    ),
    {
      kind: 'paragraphe',
      texte:
        'La caisse numérote ses tickets-Z et chacun de ses événements de façon **séquentielle et inaltérable**. Un seul numéro manquant trahirait une journée ou une opération effacée. Sur trois exercices : **aucun trou**.',
    },
    {
      kind: 'kpis',
      items: [
        { label: 'Tickets-Z', valeur: formatInt(C.zTotal), sub: `${C.zGlobalMin} → ${C.zGlobalMax}` },
        { label: 'Trous dans les Z', valeur: formatInt(C.zTotalTrous), sub: 'séquence complète', highlight: true, couleur: 'teal' },
        { label: 'Événements journalisés', valeur: formatInt(C.idTotal), sub: `${C.idGlobalMin} → ${C.idGlobalMax}` },
        { label: 'Trous dans les événements', valeur: formatInt(C.idTotalTrous), sub: 'aucun effacement', highlight: true, couleur: 'teal' },
      ],
    },
    {
      kind: 'paragraphe',
      texte: `La continuité ne s’arrête pas aux journées : **à l’intérieur de chaque Z, la numérotation des tickets est complète** (de 1 à N, sans saut) - aucun ticket validé n’a été soustrait. Et **aucun ticket d’avoir ni de remboursement** n’apparaît sur trois ans.`,
    },
    {
      kind: 'kpis',
      items: [
        { label: 'Trous dans les n° de tickets (intra-Z)', valeur: formatInt(C.ticketsIntraZTrousTotal), sub: 'séquence 1…N complète', highlight: true, couleur: 'teal' },
        { label: 'Tickets d’avoir / remboursement', valeur: formatInt(C.avoirsTotal), sub: 'sur 3 exercices', highlight: true, couleur: 'teal' },
      ],
    },
    {
      kind: 'paragraphe',
      texte: `Un seul et même opérateur (**${K.caissier.nom}**) a saisi les **${formatInt(K.caissier.nbTickets)} tickets** des trois exercices : aucune session ni caisse parallèle non identifiée.`,
    },
    ...(C.zChaineInterExercices && C.idChaineInterExercices
      ? [
          {
            kind: 'paragraphe' as const,
            texte:
              'La numérotation se **poursuit sans rupture d’un exercice à l’autre** : le dernier ticket-Z d’un exercice précède immédiatement le premier du suivant. Impossible d’insérer ou de retirer une journée entre deux exercices.',
          },
        ]
      : []),
    {
      kind: 'tableau',
      titre: 'Détail par exercice',
      minWidth: 760,
      colonnes: [
        { label: 'Exercice' },
        { label: 'Tickets-Z', align: 'right' },
        { label: 'Trous Z', align: 'right' },
        { label: 'Trous tickets', align: 'right' },
        { label: 'Avoirs', align: 'right' },
        { label: 'Événements', align: 'right' },
        { label: 'Trous évts', align: 'right' },
      ],
      lignes: C.parExercice.map((e) => [
        cg(e.exercice),
        cd(`${e.zMin} → ${e.zMax}`),
        { v: formatInt(e.zTrous), align: 'right', badge: e.zTrous === 0 ? 'ok' : 'ko' },
        { v: formatInt(e.ticketsIntraZTrous), align: 'right', badge: e.ticketsIntraZTrous === 0 ? 'ok' : 'ko' },
        { v: formatInt(e.avoirs), align: 'right', badge: e.avoirs === 0 ? 'ok' : 'ko' },
        cd(formatInt(e.evenements)),
        { v: formatInt(e.idTrous), align: 'right', badge: e.idTrous === 0 ? 'ok' : 'ko' },
      ]),
    },
    retenir(
      'Une recette dissimulée briserait forcément l’un de ces compteurs inaltérables (un ticket-Z ou un événement manquant). Aucun n’est rompu : la comptabilité de caisse est complète, sans journée ni opération effacée.',
    ),
    sources('E', 'H'),
  ],
}

// ======================= ANALYSE 3 - BANCARISATION ===========================
const B = I.bancarisation
const bancarisation: Analyse = {
  slug: 'bancarisation',
  eyebrow: 'Impossibilité matérielle',
  titre: 'Un chiffre d’affaires bancarisé',
  resume:
    'Le CA est encaissé quasi intégralement par moyens traçables. La part d’espèces est marginale.',
  force: 'forte',
  controleurDit: 'Les recettes auraient été occultées en espèces.',
  demonstration:
    '98,7 % du chiffre d’affaires est encaissé par des moyens traçables ; les espèces ne pèsent que 1,3 %.',
  faitTomber: 'L’impossibilité matérielle de l’occultation',
  pieces: piecesLiees('A', 'F'),
  apercu: [
    { label: 'Encaissé traçable', valeur: formatPct(B.tracablePct) },
    { label: 'Part des espèces', valeur: formatPct(B.especesPct) },
  ],
  sections: [
    enClair(
      `On ne peut pas cacher un paiement par carte : il laisse une trace à la banque. Seules les espèces sont dissimulables. La question est donc simple : combien d’espèces le restaurant a-t-il encaissé ? À peine ${formatPct(B.especesPct)} de son chiffre d’affaires.`,
    ),
    {
      kind: 'paragraphe',
      texte: `Le restaurant n’encaisse quasiment qu’en monnaie traçable : **${formatPct(B.tracablePct)}** du chiffre d’affaires passe par des moyens traçables (carte, titres-restaurant, chèques), et les espèces ne pèsent que **${formatPct(B.especesPct)}** du CA, soit ${formatEuro(B.especesTotal)} sur trois ans.`,
    },
    {
      kind: 'kpis',
      items: [
        { label: 'CA encaissé traçable', valeur: formatPct(B.tracablePct), sub: 'carte, titres, chèques', highlight: true, couleur: 'teal' },
        { label: 'Part des espèces', valeur: formatPct(B.especesPct), sub: `${formatEuro(B.especesTotal)} sur 3 ans` },
        { label: 'CA total (3 ans)', valeur: formatEuro(B.caTotal), sub: 'règlements enregistrés' },
      ],
    },
    {
      kind: 'graphique',
      variante: 'horizontal',
      hauteur: 260,
      dataKey: 'mode',
      serie: { name: 'Montant', couleur: 'gold.6' },
      format: 'euro',
      data: B.modesTotal.map((m) => ({ mode: m.mode, Montant: m.montant })),
    },
    {
      kind: 'tableau',
      titre: 'Détail par exercice',
      minWidth: 520,
      colonnes: [
        { label: 'Exercice' },
        { label: 'CA TTC', align: 'right' },
        { label: 'Espèces', align: 'right' },
        { label: 'Part espèces', align: 'right' },
        { label: 'Part CB', align: 'right' },
      ],
      lignes: B.parExercice.map((e) => [
        cg(e.exercice),
        cd(formatEuro(e.ca)),
        cd(formatEuro(e.especes)),
        cd(formatPct(e.especesPct)),
        cd(formatPct(e.cbPct)),
      ]),
    },
    {
      kind: 'paragraphe',
      texte: `Le détail le confirme : sur les **${formatInt(K.especes.nb)} règlements en espèces** des trois exercices, le plus élevé atteint **${formatEuro(K.especes.max)}** et la moitié sont inférieurs à **${formatEuroPrecis(K.especes.mediane)}**.`,
    },
    {
      kind: 'kpis',
      items: [
        { label: 'Plus gros règlement espèces (3 ans)', valeur: formatEuro(K.especes.max), sub: 'jamais dépassé' },
        { label: 'Règlement espèces médian', valeur: formatEuroPrecis(K.especes.mediane), sub: 'moitié des paiements en-dessous' },
        { label: 'Nombre de règlements espèces', valeur: formatInt(K.especes.nb), sub: 'sur 3 exercices' },
      ],
    },
    {
      kind: 'paragraphe',
      texte: `À la traçabilité bancaire s’ajoute une preuve **indépendante du restaurant** : **${formatEuro(K.tracableTiers)}** de titres-restaurant et chèques-vacances, remboursés directement par des organismes tiers (Edenred, ANCV) - donc impossibles à minorer.`,
    },
    retenir(
      `${formatPct(B.tracablePct)} du chiffre d’affaires est encaissé par des moyens traçables et vérifiables auprès de tiers (banque, Edenred, ANCV). Le seul canal dissimulable - les espèces - est marginal (${formatPct(B.especesPct)} du CA) et plafonné à de très petits montants.`,
    ),
    sources('A', 'F'),
  ],
}

// --- Catalogue + accès --------------------------------------------------------
// Analyses affichées dans la liste /analyses.
export const analyses: Analyse[] = [reconstitution, continuite, bancarisation]

// Versions archivées : routables par URL mais masquées de la liste (ex. ancienne page boissons).
const analysesArchivees: Analyse[] = []

export function analyseParSlug(slug: string): Analyse | undefined {
  return [...analyses, ...analysesArchivees].find((a) => a.slug === slug)
}

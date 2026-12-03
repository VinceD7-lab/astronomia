import { url } from '../lib/url';
import partiesJson from './parties.json';
import animationsJson from './animations.json';
import outilsJson from './outils.json';
import reperesJson from './reperes.json';
import bandesJson from './bandes.json';
import astresJson from './astres.json';

/** Site actuel : tout ce qui n’est pas encore migré y renvoie. */
export const ORIGINE = 'https://astronomia.fr/';

export interface Chapitre { titre: string; chemin: string; sous?: string }
export interface Partie { n: string; id: string; titre: string; portee: string; resume: string; chapitres: Chapitre[] }
export interface Animation { partie: string; titre: string; chemin: string; motif: string }
export const parties: Partie[] = partiesJson;
export const animations: Animation[] = animationsJson;
export const outils: { titre: string; chemin: string }[] = outilsJson;
export const reperes: { nom: string; metres: number; texte: string }[] = reperesJson;
export const bandes: { libelle: string; cible: string; debut: number; fin: number; rang: number }[] = bandesJson;
export const astres: { nom: string; g: number }[] = astresJson;

/**
 * Pages déjà migrées : chemin sur astronomia.fr → adresse de la nouvelle page.
 * Pour migrer un chapitre, ajoutez une ligne ici (et la redirection dans astro.config.mjs).
 */
export const locales: Record<string, string> = {
  '1ere_partie/calendrier/calendrier.php': '/partie-1/calendrier/',
  '1ere_partie/calendrier/calculCalendrier.php': '/partie-1/calendrier/#almanach',
  '1ere_partie/cosmoAntique.php': '/partie-1/cosmogonie-antique/',
  '1ere_partie/distances.php': '/partie-1/distances/',
  '1ere_partie/generalites.php': '/partie-1/generalites/',
  'seminaires/annee1314/mecaniqueCeleste.php': '/partie-1/mecanique/',
  '1ere_partie/instruments.php': '/partie-1/instruments/',
  '1ere_partie/tailleMiroir.php': '/partie-1/taille-miroir/',
  '1ere_partie/lumiere.php': '/partie-1/lumiere/',
  '1ere_partie/radioastronomie.php': '/partie-1/radiotelescopes/',
  '1ere_partie/astroMillimetrique.php': '/partie-1/telescopes-millimetriques/',
  '1ere_partie/sphereArmillaire/sphereArmillaire.php': '/partie-1/sphere-armillaire/',
  '1ere_partie/lumiere_java/interferences.html': '/partie-1/lumiere/#animationOndes',
  '2eme_partie/systSol.php': '/partie-2/systeme-solaire/',
  '2eme_partie/petitsCorps/asteroides.php': '/partie-2/asteroides/',
  '2eme_partie/petitsCorps/Kuiper.php': '/partie-2/kuiper/',
  '2eme_partie/petitsCorps/nuageDeOort.php': '/partie-2/nuage-de-oort/',
  '2eme_partie/planetes/atmospheres.php': '/partie-2/atmospheres/',
  '2eme_partie/jourSolaire.php': '/partie-2/jour-solaire/',
  '2eme_partie/petitsCorps/meteorites.php': '/partie-2/meteorites/',
  '2eme_partie/petitsCorps/cometes.php': '/partie-2/cometes/',
  '2eme_partie/dinosaures.php': '/partie-2/dinosaures/',
  '2eme_partie/soleil.php': '/partie-2/soleil/',
  '2eme_partie/cosmogonie.php': '/partie-2/cosmogonie/',
  '2eme_partie/planetes/auroresBoreales/aurores.php': '/partie-2/aurores/',
  '2eme_partie/systSol_java/retrogradation_java/retrogradation.html': '/partie-2/systeme-solaire/#animRetro',
  '2eme_partie/jourSolaire_java/jourSol.html': '/partie-2/jour-solaire/#RetJourSol',
  '1ere_partie/cosmoAntique_java/epicycles_java/ptolemee.html': '/partie-1/cosmogonie-antique/#almageste',
  '1ere_partie/cosmoAntique_java/equant_java/equant.html': '/partie-1/cosmogonie-antique/#equants',
  '3eme_partie/nucl.php': '/partie-3/physique-nucleaire/',
  '3eme_partie/etoiles.php': '/partie-3/etoiles/',
  '3eme_partie/vieEtoiles.php': '/partie-3/vie-etoiles/',
  '3eme_partie/etoilesDoubles.php': '/partie-3/etoiles-doubles/',
  '3eme_partie/variables.php': '/partie-3/variables/',
  '3eme_partie/amas.php': '/partie-3/amas/',
  '3eme_partie/amas_java/diagHR.html': '/partie-3/amas/#animAge',
  '3eme_partie/etoilesDoubles_java/coupleCM.html': '/partie-3/etoiles-doubles/#cm',
  '4eme_partie/evolution.php': '/partie-4/evolution/',
  '4eme_partie/TTauri.php': '/partie-4/t-tauri/',
  '4eme_partie/geanteRouge.php': '/partie-4/geantes-rouges/',
  '4eme_partie/nainesBlanches.php': '/partie-4/naines-blanches/',
  '4eme_partie/EtoilesANeutrons.php': '/partie-4/etoiles-a-neutrons/',
  '4eme_partie/pulsars.php': '/partie-4/pulsars/',
  '4eme_partie/trouNoir.php': '/partie-4/trous-noirs/',
  '4eme_partie/sursautsGamma.php': '/partie-4/sursauts-gamma/',
  '4eme_partie/nainesBlanches_java/masseRayon.html': '/partie-4/naines-blanches/#Chandra',
  '5eme_partie/intro5.php': '/partie-5/introduction/',
  '5eme_partie/milieuInter.php': '/partie-5/milieu-interstellaire/',
  '5eme_partie/hNeutre.php': '/partie-5/raie-21-cm/',
  '5eme_partie/voieLactee.php': '/partie-5/voie-lactee/',
  '5eme_partie/rayonsCosmiques.php': '/partie-5/rayons-cosmiques/',
  '5eme_partie/galaxies.php': '/partie-5/galaxies/',
  '5eme_partie/amasGalaxies.php': '/partie-5/amas-galaxies/',
  '5eme_partie/galaxiesActives.php': '/partie-5/galaxies-actives/',
  '5eme_partie/evolGalaxies.php': '/partie-5/evolution-galaxies/',
  '5eme_partie/galaxiesActives_java/quasar.html': '/partie-5/galaxies-actives/#tailleQuasar',
  '6eme_partie/physiqueParticules.php': '/partie-6/physique-particules/',
  '6eme_partie/RelativiteGalileenne.php': '/partie-6/relativite-galileenne/',
  '6eme_partie/RelativiteRestreinte.php': '/partie-6/relativite-restreinte/',
  '6eme_partie/RelativiteGenerale.php': '/partie-6/relativite-generale/',
  '6eme_partie/cosmologie.php': '/partie-6/cosmologie/',
  '6eme_partie/physiqueParticules_java/heisenberg.html': '/partie-6/physique-particules/#animHeisenberg',
  '7eme_partie/exercices.php': '/partie-7/exercices/',
  '7eme_partie/observation.php': '/partie-7/observation/',
  '7eme_partie/FemmesAstronomes.php': '/partie-7/femmes-astronomes/',
  '7eme_partie/infox.php': '/partie-7/fausses-informations/',
  '7eme_partie/lexique.php': '/partie-7/lexique/',
  '7eme_partie/exoplanetes.php': '/partie-7/exoplanetes/',
  '7eme_partie/fiches.php': '/partie-7/fiches/',
  '7eme_partie/formulaire.php': '/partie-7/formulaire/',
  '7eme_partie/maths.php': '/partie-7/maths/',
  '1ere_partie/sphereArmillaire/plansSphere.php': '/partie-7/plans-sphere-armillaire/',
};

/** Adresse d’une page du cours : la nouvelle page si elle existe, sinon la page d’origine. */
/**
 * Adresses qui restent sur le site d’origine même si leur page est migrée : chapitres distincts
 * dans le sommaire, mais qui pointent vers une ancre d’une page migrée (« Les planètes »).
 */
export const nonMigres = new Set<string>(['2eme_partie/systSol.php#planetes']);

export function lien(chemin: string): { href: string; local: boolean } {
  const [sansAncre, ancre] = chemin.split('#');
  const cible = nonMigres.has(chemin)
    ? undefined
    : locales[chemin] ?? (locales[sansAncre] ? locales[sansAncre] + (ancre ? '#' + ancre : '') : undefined);
  return cible ? { href: url(cible), local: true } : { href: ORIGINE + chemin, local: false };
}

/** Précédent et suivant d’un chapitre dans l’ordre du livre. */
export function voisins(chemin: string) {
  const tous = parties.flatMap((p) => p.chapitres.map((c) => ({ ...c, partie: p })));
  const i = tous.findIndex((c) => c.chemin === chemin);
  return { precedent: i > 0 ? tous[i - 1] : undefined, suivant: i >= 0 && i < tous.length - 1 ? tous[i + 1] : undefined, courant: tous[i] };
}

export const annexes = [
  { chemin: '7eme_partie/lexique.php', titre: 'Lexique', texte: '1643 termes d’astronomie définis' },
  { chemin: '7eme_partie/fiches.php', titre: 'Fiches de données', texte: 'Les caractéristiques des astres en tableaux' },
  { chemin: '7eme_partie/formulaire.php', titre: 'Formulaire', texte: 'Les formules utilisées dans le cours' },
  { chemin: '7eme_partie/maths.php', titre: 'Rappels de maths', texte: 'Puissances, logarithmes, angles…' },
  { chemin: '7eme_partie/multiplicateurs.php', titre: 'Multiplicateurs', texte: 'Des préfixes kilo et giga jusqu’aux plus extrêmes' },
  { chemin: '7eme_partie/alphabetGrec.php', titre: 'Alphabet grec', texte: 'Pour lire les noms d’étoiles' },
  { chemin: '7eme_partie/fiches/mendeleev/mendeleev.php', titre: 'Tableau périodique', texte: 'Les éléments chimiques' },
  { chemin: '7eme_partie/consultation.php', titre: 'Bibliographie', texte: 'Pour aller plus loin' },
];

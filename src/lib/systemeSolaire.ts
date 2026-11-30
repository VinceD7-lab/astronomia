/**
 * Système solaire : jour solaire, période synodique et mouvement apparent des planètes vu de la Terre.
 * Calculs sans dépendance, partagés par les simulateurs de la partie II et testés par `npm test`.
 */

const TOUR = 2 * Math.PI;
export const ANNEE_TERRE = 365.256;

/**
 * Jour solaire moyen S (jours terrestres) d’une planète d’année T et de jour sidéral js,
 * avec la convention du chapitre « Jour solaire » : 1/S = 1/T − 1/js.
 * js > 0 pour une rotation directe ; S < 0 signifie que le Soleil se déplace dans le sens rétrograde
 * (il se lève à l’est, comme sur Terre). Renvoie Infinity si la rotation est synchrone (js = T).
 */
export function jourSolaire(T: number, js: number): number {
  const inv = 1 / T - 1 / js;
  return Math.abs(inv) < 1e-12 ? Infinity : 1 / inv;
}

/** Période synodique (jours) d’une planète d’année T, vue de la Terre : 1/σ = |1/T − 1/T⊕|. */
export const periodeSynodique = (T: number, Tterre = ANNEE_TERRE) => 1 / Math.abs(1 / T - 1 / Tterre);

/** Année (jours) d’une planète sur orbite circulaire de rayon a (UA), par la troisième loi de Kepler. */
export const anneeKepler = (a: number) => ANNEE_TERRE * a ** 1.5;

export interface Point { x: number; y: number }

/** Position héliocentrique (UA) sur une orbite circulaire de rayon a et de période T, au temps t (jours). */
export function positionCirculaire(a: number, T: number, t: number, phase = 0): Point {
  const l = phase + (TOUR * t) / T;
  return { x: a * Math.cos(l), y: a * Math.sin(l) };
}

/**
 * Position de la planète vue depuis la Terre (UA), orbites circulaires et coplanaires.
 * La planète est à l’opposition (ou en conjonction inférieure) à t = 0.
 */
export function vueDeLaTerre(a: number, t: number) {
  const T = anneeKepler(a);
  const E = positionCirculaire(1, ANNEE_TERRE, t), P = positionCirculaire(a, T, t);
  return { terre: E, planete: P, rel: { x: P.x - E.x, y: P.y - E.y } };
}

/** Longitude géocentrique (radians) de la planète au temps t. */
export const longitudeGeocentrique = (a: number, t: number) => {
  const { rel } = vueDeLaTerre(a, t);
  return Math.atan2(rel.y, rel.x);
};

/** Écart d’angle ramené entre −π et π. */
export const ecart = (d: number) => d - TOUR * Math.round(d / TOUR);

/** La planète rétrograde-t-elle au temps t (sa longitude vue de la Terre diminue-t-elle) ? */
export const retrograde = (a: number, t: number, dt = 0.01) => ecart(longitudeGeocentrique(a, t + dt) - longitudeGeocentrique(a, t)) < 0;

/** Durée (jours) de la rétrogradation, mesurée sur une période synodique autour de l’opposition. */
export function dureeRetrogradation(a: number, pas = 0.05): number {
  const s = periodeSynodique(anneeKepler(a));
  let n = 0;
  for (let t = -s / 2; t < s / 2; t += pas) if (retrograde(a, t, pas)) n++;
  return n * pas;
}

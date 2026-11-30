/**
 * Calculs des chapitres de la partie III (physique nucléaire, étoiles, étoiles doubles, amas).
 * Formules reprises des animations du site d’origine ; testées par scripts/test-etoiles.ts.
 */
import { nomsConstellations, limitesConstellations } from '../data/constellations.ts';

const RAD = Math.PI / 180;

// ---------------------------------------------------------------- radioactivité

/** Nombre d’atomes restant au bout du temps t, pour une période (demi-vie) T : N = N₀ · 2^(−t/T). */
export const restants = (N0: number, t: number, T: number) => N0 * 2 ** (-t / T);

/** Probabilité qu’un atome donné se désintègre pendant dt : 1 − 2^(−dt/T). */
export const probaDesintegration = (dt: number, T: number) => 1 - 2 ** (-dt / T);

// ---------------------------------------------------------------- étoiles de la Séquence Principale

/** Durée de vie sur la Séquence Principale, en milliards d’années (masse en masses solaires) : 10 · M^−2,5. */
export const dureeVie = (M: number) => 10 * M ** -2.5;

/** Masse dont la durée de vie (en milliards d’années) est donnée : réciproque de dureeVie. */
export const masseDureeVie = (gans: number) => (gans / 10) ** -0.4;

/** Rayon en rayons solaires : M^0,57 jusqu’à 1,1 M⊙, M^0,80 au-delà. */
export const rayon = (M: number) => (M <= 1.1 ? M ** 0.57 : M ** 0.8);

/** Luminosité en luminosités solaires : M^3,2 jusqu’à 1 M⊙, M^3,88 au-delà. */
export const luminosite = (M: number) => (M <= 1 ? M ** 3.2 : M ** 3.88);

/** Température de surface en kelvins, déduite de L = 4πR²σT⁴ en unités solaires (Soleil : 5 772 K). */
export const temperature = (M: number) => 5772 * (luminosite(M) / rayon(M) ** 2) ** 0.25;

// ---------------------------------------------------------------- rotation et effet Doppler

export const C_KM_S = 299792.458;

/** Décalage Doppler (même unité que λ) pour une vitesse radiale v en km/s (v ≪ c). */
export const decalageDoppler = (lambda: number, v: number) => (lambda * v) / C_KM_S;

/**
 * Largeur totale d’une raie élargie par la rotation : de −v sin i à +v sin i,
 * où i est l’angle entre l’axe de rotation et la ligne de visée (90° : étoile vue par l’équateur).
 */
export const largeurRotation = (lambda: number, vEq: number, iDeg: number) => 2 * decalageDoppler(lambda, vEq * Math.sin(iDeg * RAD));

// ---------------------------------------------------------------- couple d’étoiles

/** Demi-grands axes autour du centre de masse : m₁ a₁ = m₂ a₂ et a₁ + a₂ = a. */
export function demiAxes(a: number, m1: number, m2: number) {
  return { a1: (a * m2) / (m1 + m2), a2: (a * m1) / (m1 + m2) };
}

// ---------------------------------------------------------------- Grande Ourse

/**
 * Les sept étoiles de la Grande Ourse : position apparente il y a 100 000 ans et dans 100 000 ans
 * (pixels de l’animation d’origine, origine au centre, y vers le bas), Megrez servant de point fixe.
 * Le mouvement propre est supposé uniforme : la position varie linéairement avec le temps.
 */
export const grandeOurse = [
  { nom: 'Alkaïd', passe: [-366, -8], futur: [-52, 100] },
  { nom: 'Mizar', passe: [-95, -20], futur: [-95, -8] },
  { nom: 'Alioth', passe: [-21, -10], futur: [-15, 6] },
  { nom: 'Megrez', passe: [85, 0], futur: [85, 0] },
  { nom: 'Phecda', passe: [133, 49], futur: [144, 52] },
  { nom: 'Merak', passe: [231, -16], futur: [233, 9] },
  { nom: 'Dubhe', passe: [69, -122], futur: [365, -74] },
] as const;

/** Tracé de la constellation (indices dans grandeOurse) : la queue, puis le quadrilatère. */
export const traitsGrandeOurse = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] as const;

/** Position d’une étoile à la date t (années, de −100 000 à +100 000 ; 0 = aujourd’hui). */
export function positionGrandeOurse(i: number, t: number): [number, number] {
  const e = grandeOurse[i], k = (t + 1e5) / 2e5;
  return [e.passe[0] + (e.futur[0] - e.passe[0]) * k, e.passe[1] + (e.futur[1] - e.passe[1]) * k];
}

// ---------------------------------------------------------------- constellations

/** Jour julien de l’époque B1875,0. */
const JJ_B1875 = 2405889.25855;

/**
 * Précession des coordonnées équatoriales de J2000,0 vers une autre époque (Meeus, Astronomical Algorithms, 21.2-21.4).
 * α en heures, δ en degrés ; renvoie [α, δ] dans les mêmes unités.
 */
export function precession(alphaH: number, deltaDeg: number, jj: number): [number, number] {
  const t = (jj - 2451545) / 36525, s = RAD / 3600;
  const zeta = (2306.2181 * t + 0.30188 * t * t + 0.017998 * t ** 3) * s;
  const z = (2306.2181 * t + 1.09468 * t * t + 0.018203 * t ** 3) * s;
  const theta = (2004.3109 * t - 0.42665 * t * t - 0.041833 * t ** 3) * s;
  const a0 = alphaH * 15 * RAD, d0 = deltaDeg * RAD;
  const A = Math.cos(d0) * Math.sin(a0 + zeta);
  const B = Math.cos(theta) * Math.cos(d0) * Math.cos(a0 + zeta) - Math.sin(theta) * Math.sin(d0);
  const C = Math.sin(theta) * Math.cos(d0) * Math.cos(a0 + zeta) + Math.cos(theta) * Math.sin(d0);
  let a = (Math.atan2(A, B) + z) / RAD / 15;
  a = ((a % 24) + 24) % 24;
  return [a, Math.asin(Math.max(-1, Math.min(1, C))) / RAD];
}

/**
 * Constellation qui contient le point (α, δ) donné en coordonnées J2000 (α en heures, δ en degrés),
 * d’après les limites officielles de l’UAI, définies en B1875.
 */
export function constellation(alphaH: number, deltaDeg: number) {
  const [a, d] = precession(((alphaH % 24) + 24) % 24, deltaDeg, JJ_B1875);
  const fd = 1 / 24, fa = fd / 15;
  for (const [n, aBas, aHaut, dBas] of limitesConstellations) {
    if (dBas * fd <= d && aBas * fa <= a && a < aHaut * fa) {
      const [abrev, latin, francais] = nomsConstellations[n];
      return { abrev, latin, francais, alpha1875: a, delta1875: d };
    }
  }
  throw new Error('constellation introuvable');
}

/** Lecture d’un angle saisi en sexagésimal (« 18 36 56 », « 18h36m56s », « -16°42′58″ ») ou en décimal (virgule acceptée). */
export function lireAngle(s: string): number {
  const neg = /^\s*[-−]/.test(s);
  const nombres = s.replace(/,/g, '.').match(/\d+(?:\.\d*)?/g);
  if (!nombres) return NaN;
  const [x, m = '0', sec = '0'] = nombres;
  const v = +x + +m / 60 + +sec / 3600;
  return neg ? -v : v;
}

// ---------------------------------------------------------------- âge d’un amas

/**
 * Types spectraux de la Séquence Principale utilisés pour l’animation de l’âge d’un amas :
 * masse (M⊙), température (K) et magnitude absolue typiques.
 */
export const typesSpectraux = [
  { type: 'O', masse: 30, T: 38000, Mv: -5.5 },
  { type: 'B', masse: 6, T: 17000, Mv: -1.2 },
  { type: 'A', masse: 2.2, T: 9000, Mv: 1.5 },
  { type: 'F', masse: 1.3, T: 6800, Mv: 3.2 },
  { type: 'G', masse: 1, T: 5800, Mv: 4.8 },
  { type: 'K', masse: 0.7, T: 4600, Mv: 6.5 },
  { type: 'M', masse: 0.3, T: 3300, Mv: 10 },
] as const;

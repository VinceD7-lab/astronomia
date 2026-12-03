/**
 * Calculs de la partie V (galaxies) : décalage spectral, loi de Hubble, distances cosmologiques.
 * Testés par scripts/test-galaxies.ts.
 */

import { C_KMS, age, distanceAngulaire, distanceComobile, distanceLuminosite, type Cosmo } from './distances.ts';

/** Vitesse de la lumière, en km/s. */
export const C_KM_S = C_KMS;
/** Années-lumière dans un mégaparsec. */
export const AL_PAR_MPC = 3.2616e6;
/** Longueur d’onde de la raie Lyman α au laboratoire, en nm. */
export const LYMAN_ALPHA = 121.6;

/** Décalage spectral d’une source qui s’éloigne à la vitesse v (km/s), formule de l’effet Doppler relativiste. */
export function decalageDeVitesse(v: number) {
  const b = v / C_KM_S;
  return Math.sqrt((1 + b) / (1 - b)) - 1;
}

/** Vitesse d’éloignement (km/s) correspondant au décalage z, inverse de la précédente : toujours inférieure à c. */
export function vitesseDeDecalage(z: number) {
  const u = (1 + z) ** 2;
  return (C_KM_S * (u - 1)) / (u + 1);
}

/** Loi de Hubble pour les objets proches (z < 0,1) : d = c z / H₀, en Mpc. */
export const distanceHubble = (z: number, H0: number) => (C_KM_S * z) / H0;
/** Inverse : décalage d’un objet à d Mpc. */
export const decalageHubble = (d: number, H0: number) => (d * H0) / C_KM_S;

/** Longueur d’onde observée d’une raie émise à λ₀ par une source de décalage z. */
export const longueurDecalee = (lambda0: number, z: number) => lambda0 * (1 + z);

/** Domaine d’une longueur d’onde en nm : ultraviolet, visible ou infrarouge. */
export function domaine(lambda: number): 'UV' | 'visible' | 'IR' {
  if (lambda < 380) return 'UV';
  return lambda <= 750 ? 'visible' : 'IR';
}

/**
 * Distances dans un Univers plat (modèle ΛCDM sans rayonnement), pour un décalage z : simple regroupement
 * des fonctions de src/lib/distances.ts. Distances en Mpc, temps en milliards d’années.
 */
export function distancesCosmologiques(z: number, H0 = 70, omegaM = 0.3) {
  const c: Cosmo = { H0, Om: omegaM, OL: 1 - omegaM };
  const ageAujourdhui = age(0, c), ageAlors = age(z, c);
  return {
    comobile: distanceComobile(z, c),
    angulaire: distanceAngulaire(z, c),
    luminosite: distanceLuminosite(z, c),
    retour: ageAujourdhui - ageAlors,
    age: ageAujourdhui,
    ageAlors,
  };
}

/**
 * Calculs de la partie VI (physique des particules, relativité) : facteur de Lorentz, addition relativiste
 * des vitesses, principe d’incertitude. Testés par scripts/test-physique.ts.
 */

/** Vitesse de la lumière, en m/s. */
export const C = 299_792_458;
/** Constante de Planck réduite ħ, en J·s. */
export const HBAR = 1.054_571_817e-34;

/** Facteur de Lorentz γ = 1 / √(1 − v²/c²), pour une vitesse v exprimée dans la même unité que c. */
export function gamma(v: number, c = C) {
  const b = v / c;
  if (Math.abs(b) >= 1) return Infinity;
  // 1 − b² peut être très proche de 1 : on passe par log1p pour garder la précision aux faibles vitesses
  return Math.exp(-0.5 * Math.log1p(-b * b));
}

/** Composition relativiste de deux vitesses colinéaires : (v₁ + v₂) / (1 + v₁v₂/c²). */
export const additionVitesses = (v1: number, v2: number, c = C) => (v1 + v2) / (1 + (v1 * v2) / (c * c));

/** Énergie de masse E = m c², en joules (masse en kg). */
export const energieMasse = (m: number) => m * C * C;

/** Incertitude minimale sur l’une des deux grandeurs conjuguées quand l’autre vaut d : Δp ≥ ħ / Δx. */
export const incertitudeMinimale = (d: number, hbar = 1) => hbar / d;

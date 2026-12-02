/**
 * Calculs de la partie IV (évolution des étoiles, naines blanches, trous noirs).
 * Testés par scripts/test-evolution.ts.
 */

// constantes SI, celles du script d’origine des trous noirs
export const G = 6.674e-11;          // m³ kg⁻¹ s⁻²
export const C = 299_792_458;        // m/s
export const M_SOLEIL = 1.9891e30;   // kg
export const R_SOLEIL_KM = 695_700;
export const R_TERRE_KM = 6_371;

/** Rayon de Schwarzschild 2GM/c², en mètres (masse en kg). */
export const rayonSchwarzschild = (mKg: number) => (2 * G * mKg) / (C * C);

/** Masse volumique moyenne à l’intérieur de l’horizon (sphère de rayon Rs), en g/cm³ (masse en kg). */
export function masseVolumiqueTN(mKg: number) {
  const r = rayonSchwarzschild(mKg);
  return mKg / ((4 / 3) * Math.PI * r ** 3) / 1000;
}

/** Masse de Jeans (kg) pour une température T (K) et une masse volumique ρ (kg/m³), formule du chapitre. */
export const masseJeans = (T: number, rho: number) => 7.75e21 * Math.sqrt(T ** 3 / rho);

/** Masse limite de Chandrasekhar, en masses solaires. */
export const M_CHANDRASEKHAR = 1.44;

/**
 * Rayon d’une naine blanche (en rayons solaires) selon sa masse (masses solaires) : relation de Chandrasekhar,
 * sous la forme approchée de Nauenberg (1972), R = 0,0112 R⊙ · [(M/M_Ch)^−2/3 − (M/M_Ch)^2/3]^1/2.
 * Le rayon diminue quand la masse augmente, et s’annule à la masse de Chandrasekhar.
 */
export function rayonNaineBlanche(M: number) {
  const x = M / M_CHANDRASEKHAR;
  if (x >= 1) return 0;
  return 0.0112 * Math.sqrt(x ** (-2 / 3) - x ** (2 / 3));
}

/** Masse volumique moyenne d’un astre (g/cm³) : masse en M⊙, rayon en R⊙. */
export const masseVolumique = (M: number, R: number) => (M * M_SOLEIL) / ((4 / 3) * Math.PI * (R * R_SOLEIL_KM * 1000) ** 3) / 1000;

/** Notation scientifique à la française : { mantisse « 1,85 », exposant 16 }. */
export function scientifique(x: number, chiffres = 3) {
  if (x === 0) return { mantisse: '0', exposant: 0 };
  let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e;
  if (+m.toFixed(chiffres - 1) >= 10) { m /= 10; e += 1; }
  return { mantisse: m.toFixed(chiffres - 1).replace('.', ','), exposant: e };
}

/** Lecture d’un nombre saisi à la française (virgule, espaces, « 2,8e+6 » ou « 2,8 10^6 »). */
export function lireNombre(s: string) {
  const t = s.trim().replace(/^10\s*\^/, '1e').replace(/(\d)\s*(?:[×x·*]\s*)?10\s*\^/i, '$1e')
    .replace(/[\s\u00a0\u202f]/g, '').replace(/,/g, '.');
  return t === '' ? NaN : Number(t);
}

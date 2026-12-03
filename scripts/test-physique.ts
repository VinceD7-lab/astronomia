/** Vérifie les calculs de la partie VI (src/lib/physique.ts). Lancé par `npm test`. */
import { gamma, additionVitesses, energieMasse, incertitudeMinimale, C, HBAR } from '../src/lib/physique.ts';

let echecs = 0;
function verifie(nom: string, ok: boolean, detail = '') {
  if (!ok) { echecs++; console.error(`ÉCHEC  ${nom} ${detail}`); }
}
const relatif = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol * Math.abs(b);

// Fusée à 8 km/s (texte de l’auteur, c arrondie à 300 000 km/s) : γ = 1,000 000 000 355 555.
verifie('γ(8 km/s)', relatif(gamma(8, 300_000) - 1, 3.55555e-10, 1e-4), `: ${gamma(8, 300_000) - 1}`);
// Muon à 0,995 c : γ ≈ 10.
verifie('γ(0,995 c)', relatif(gamma(0.995 * C), 10.01, 0.001), `: ${gamma(0.995 * C)}`);
verifie('γ(0)', gamma(0) === 1 && gamma(C) === Infinity);
// Addition des vitesses : 0,9 c + 0,9 c = 0,9945 c ; c + v = c ; aux faibles vitesses, la somme galiléenne.
verifie('0,9c + 0,9c', relatif(additionVitesses(0.9 * C, 0.9 * C) / C, 0.994_475, 1e-5));
verifie('c + v', relatif(additionVitesses(C, 1e8), C, 1e-12));
verifie('galiléen', relatif(additionVitesses(30, 20), 50, 1e-12));
// E = mc² : 1 kg → 8,99·10¹⁶ J.
verifie('E = mc²', relatif(energieMasse(1), 8.98755e16, 1e-5));
// Principe d’incertitude, avec ħ = 1 : Δx = 0,288 → Δp ≥ 3,472 ; produit égal à ħ.
verifie('Δp min', relatif(incertitudeMinimale(0.288), 3.4722, 1e-4));
verifie('produit', relatif(incertitudeMinimale(1e-10, HBAR) * 1e-10, HBAR, 1e-12));

if (echecs) { console.error(`${echecs} échec(s)`); process.exit(1); }
console.log('physique : tous les tests passent');

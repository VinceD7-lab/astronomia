/** Vérifie les calculs de la partie IV (src/lib/evolution.ts). Lancé par `npm test`. */
import {
  rayonSchwarzschild, masseVolumiqueTN, masseJeans, rayonNaineBlanche, masseVolumique, scientifique, lireNombre,
  M_SOLEIL, R_SOLEIL_KM,
} from '../src/lib/evolution.ts';

let echecs = 0;
function verifie(nom: string, ok: boolean, detail = '') {
  if (!ok) { echecs++; console.error(`ÉCHEC  ${nom} ${detail}`); }
}
const relatif = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol * Math.abs(b);

// Trous noirs : Soleil → 2,95 km ; 1,85 10¹⁶ g/cm³ (texte de l’auteur) ; ρ ∝ M⁻².
verifie('Rs Soleil', relatif(rayonSchwarzschild(M_SOLEIL) / 1000, 2.95, 0.005), `: ${rayonSchwarzschild(M_SOLEIL)}`);
verifie('ρ Soleil', relatif(masseVolumiqueTN(M_SOLEIL), 1.85e16, 0.01), `: ${masseVolumiqueTN(M_SOLEIL)}`);
verifie('ρ ∝ M⁻²', relatif(masseVolumiqueTN(1e8 * M_SOLEIL), 1.85, 0.01), `: ${masseVolumiqueTN(1e8 * M_SOLEIL)}`);
// « un trou noir d’un milliard de masses solaires est 100 fois moins dense que l’eau »
verifie('10⁹ M⊙', relatif(masseVolumiqueTN(1e9 * M_SOLEIL), 0.0185, 0.01));
// La Terre : environ 9 mm.
verifie('Rs Terre', relatif(rayonSchwarzschild(5.972e24) * 1000, 8.87, 0.01), `: ${rayonSchwarzschild(5.972e24)}`);

// Masse de Jeans : le coefficient 7,75·10²¹ vaut (5k/G m_H)^3/2 (3/4π)^1/2 ; hydrogène à 10 K et 10⁻¹⁷ kg/m³ → ≈ 38 M⊙.
const mj = masseJeans(10, 1e-17) / M_SOLEIL;
verifie('masse de Jeans', relatif(mj, 38.5, 0.05), `: ${mj}`);

// Naines blanches : rayon décroissant, nul à 1,44 M⊙ ; Sirius B (1,02 M⊙) ≈ 0,0084 R⊙ ; 0,6 M⊙ ≈ 0,0125 R⊙.
verifie('Sirius B', relatif(rayonNaineBlanche(1.02), 0.0081, 0.06), `: ${rayonNaineBlanche(1.02)}`);
verifie('0,6 M⊙', relatif(rayonNaineBlanche(0.6), 0.0125, 0.06), `: ${rayonNaineBlanche(0.6)}`);
verifie('limite', rayonNaineBlanche(1.44) === 0 && rayonNaineBlanche(1.5) === 0);
let decroit = true;
for (let m = 0.2; m < 1.43; m += 0.01) if (rayonNaineBlanche(m + 0.01) >= rayonNaineBlanche(m)) decroit = false;
verifie('décroissant', decroit);
// Masse volumique du Soleil : 1,41 g/cm³ ; d’une naine blanche d’une masse solaire : environ 10⁶ g/cm³.
verifie('ρ Soleil', relatif(masseVolumique(1, 1), 1.41, 0.01), `: ${masseVolumique(1, 1)}`);
const rhoNB = masseVolumique(1, rayonNaineBlanche(1));
verifie('ρ naine blanche', rhoNB > 1e6 && rhoNB < 1e7, `: ${rhoNB}`);
verifie('R⊙', R_SOLEIL_KM === 695_700);

// Présentation et saisie.
verifie('scientifique', JSON.stringify(scientifique(1.8497e16)) === '{"mantisse":"1,85","exposant":16}');
verifie('arrondi 9,999', JSON.stringify(scientifique(9.999e3)) === '{"mantisse":"1,00","exposant":4}');
verifie('lire 2,8e+6', lireNombre('2,8e+6') === 2.8e6);
verifie('lire 2,8 10^6', lireNombre('2,8 10^6') === 2.8e6);
verifie('lire 1 000', lireNombre('1 000') === 1000);
verifie('lire 10^30', lireNombre('10^30') === 1e30);
verifie('lire 2×10^30', lireNombre('2 × 10^30') === 2e30);
verifie('lire vide', Number.isNaN(lireNombre('')));

if (echecs) { console.error(`${echecs} échec(s)`); process.exit(1); }
console.log('évolution : tous les tests passent');

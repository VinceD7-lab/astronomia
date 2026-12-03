/** Vérifie les calculs de la partie V (src/lib/galaxies.ts). Lancé par `npm test`. */
import {
  decalageDeVitesse, vitesseDeDecalage, distanceHubble, decalageHubble, longueurDecalee, domaine,
  distancesCosmologiques, C_KM_S, LYMAN_ALPHA,
} from '../src/lib/galaxies.ts';

let echecs = 0;
function verifie(nom: string, ok: boolean, detail = '') {
  if (!ok) { echecs++; console.error(`ÉCHEC  ${nom} ${detail}`); }
}
const relatif = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol * Math.abs(b);

// Loi de Hubble : 3C 273 (z = 0,158, H₀ = 70) → environ 677 Mpc dans le texte (avec c arrondi à 300 000 km/s).
verifie('3C 273', relatif(distanceHubble(0.158, 70), 677, 0.005), `: ${distanceHubble(0.158, 70)}`);
verifie('Hubble inverse', relatif(decalageHubble(distanceHubble(0.05, 72), 72), 0.05, 1e-12));
// c / H₀ = 4 000 Mpc pour H₀ = 75 (texte des amas de galaxies)
verifie('c/H0', relatif(distanceHubble(1, 75), 4000, 0.002));

// Effet Doppler relativiste : 3C 48 (z = 0,367) s’éloigne à 0,30 c ; aller-retour exact ; jamais plus vite que c.
verifie('3C 48', relatif(vitesseDeDecalage(0.367) / C_KM_S, 0.3028, 0.002), `: ${vitesseDeDecalage(0.367) / C_KM_S}`);
for (const v of [1000, 47_400, 150_000, 290_000]) verifie(`aller-retour ${v}`, relatif(vitesseDeDecalage(decalageDeVitesse(v)), v, 1e-9));
verifie('v < c', vitesseDeDecalage(7.5) < C_KM_S && vitesseDeDecalage(7.5) > 0.97 * C_KM_S);
// Pour les petites vitesses, z ≈ v / c.
verifie('petites vitesses', relatif(decalageDeVitesse(3000), 0.01, 0.01));

// Raie Lyman α : 486 nm (visible) à z = 3 ; UV au repos ; infrarouge à z = 6,4.
verifie('Lyα z=3', Math.abs(longueurDecalee(LYMAN_ALPHA, 3) - 486.4) < 0.5);
verifie('domaines', domaine(LYMAN_ALPHA) === 'UV' && domaine(486) === 'visible' && domaine(longueurDecalee(LYMAN_ALPHA, 6.419)) === 'IR');

// Distances cosmologiques (H₀ = 70, Ωm = 0,3, Univers plat), comparées au calculateur de E. Wright :
// z = 1 : distance comobile 3 303 Mpc, de diamètre angulaire 1 652 Mpc, de luminosité 6 607 Mpc,
// temps de retour 7,72 milliards d’années ; âge de l’Univers 13,47 milliards d’années.
const d1 = distancesCosmologiques(1);
verifie('comobile z=1', relatif(d1.comobile, 3303.8, 0.003), `: ${d1.comobile}`);
verifie('angulaire z=1', relatif(d1.angulaire, 1651.9, 0.003), `: ${d1.angulaire}`);
verifie('luminosité z=1', relatif(d1.luminosite, 6607.6, 0.003), `: ${d1.luminosite}`);
verifie('retour z=1', relatif(d1.retour, 7.715, 0.005), `: ${d1.retour}`);
verifie('âge', relatif(d1.age, 13.47, 0.005), `: ${d1.age}`);
// Aux petits z, la distance comobile rejoint la loi de Hubble.
verifie('petit z', relatif(distancesCosmologiques(0.01).comobile, distanceHubble(0.01, 70), 0.005));
// Quatre milliards d’années en arrière correspondent à z ≈ 0,35.
verifie('4 milliards d’années', relatif(distancesCosmologiques(0.35).retour, 4, 0.05), `: ${distancesCosmologiques(0.35).retour}`);

if (echecs) { console.error(`${echecs} échec(s)`); process.exit(1); }
console.log('galaxies : tous les tests passent');

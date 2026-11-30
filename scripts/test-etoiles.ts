/** Vérifie les calculs de la partie III (src/lib/etoiles.ts). Lancé par `npm test`. */
import {
  restants, probaDesintegration, dureeVie, masseDureeVie, rayon, luminosite, temperature, largeurRotation,
  demiAxes, positionGrandeOurse, grandeOurse, precession, constellation, lireAngle,
} from '../src/lib/etoiles.ts';
import { limitesConstellations, nomsConstellations } from '../src/data/constellations.ts';

let echecs = 0;
function verifie(nom: string, ok: boolean, detail = '') {
  if (!ok) { echecs++; console.error(`ÉCHEC  ${nom} ${detail}`); }
}
const relatif = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol * Math.abs(b);

// Décroissance radioactive : la moitié au bout d’une période, le quart au bout de deux, ~1/1000 au bout de dix.
verifie('moitié à T', restants(1000, 50, 50) === 500);
verifie('quart à 2T', restants(1000, 100, 50) === 250);
verifie('10 périodes', relatif(restants(1, 10, 1), 1 / 1024, 1e-12));
// Carbone 14 : 1 kg → 1 g environ au bout de 57 300 ans (texte de l’auteur).
verifie('carbone 14', relatif(restants(1000, 57300, 5730), 0.977, 0.01));
// Probabilités cumulées : survivre à deux intervalles dt = survivre à 2 dt.
verifie('proba cumulée', relatif((1 - probaDesintegration(3, 7)) ** 2, 1 - probaDesintegration(6, 7), 1e-12));

// Durée de vie : 10 milliards d’années pour le Soleil ; réciproque exacte.
verifie('Soleil 10 Ga', dureeVie(1) === 10);
verifie('5 M⊙', relatif(dureeVie(5), 0.179, 0.01), `: ${dureeVie(5)}`);
verifie('réciproque', relatif(masseDureeVie(dureeVie(0.37)), 0.37, 1e-12));
verifie('âge de l’Univers', relatif(masseDureeVie(13.8), 0.88, 0.01), `: ${masseDureeVie(13.8)}`);

// Rayon et luminosité : 1 pour le Soleil, continuité aux raccords, température du Soleil.
verifie('R Soleil', rayon(1) === 1);
verifie('L Soleil', luminosite(1) === 1);
verifie('L 10 M⊙', relatif(luminosite(10), 10 ** 3.88, 1e-12));
verifie('T Soleil', relatif(temperature(1), 5772, 1e-12));
verifie('T croît avec M', temperature(0.5) < temperature(1) && temperature(1) < temperature(10));

// Rotation : le Soleil (2 km/s à l’équateur) élargit Hα de 2 × 656,3 × 2 / c ≈ 0,0088 nm ; nul vu par le pôle.
verifie('largeur Hα', relatif(largeurRotation(656.3, 2, 90), 0.00876, 0.01), `: ${largeurRotation(656.3, 2, 90)}`);
verifie('vu par le pôle', largeurRotation(656.3, 2, 0) === 0);

// Couple : m₂ = 2 m₁ → a₁ = 2 a₂, et m₁ a₁ = m₂ a₂.
const { a1, a2 } = demiAxes(3, 1, 2);
verifie('a1 = 2 a2', relatif(a1, 2 * a2, 1e-12) && relatif(a1 + a2, 3, 1e-12));

// Grande Ourse : positions extrêmes et Megrez immobile.
verifie('Alkaïd passé', positionGrandeOurse(0, -1e5).join() === grandeOurse[0].passe.join());
verifie('Dubhe futur', positionGrandeOurse(6, 1e5).join() === grandeOurse[6].futur.join());
verifie('Megrez fixe', positionGrandeOurse(3, 31415).join() === '85,0');

// Précession : exemple 21.b de Meeus (θ Persei, J2000 → 2028 Nov 13,19), sans le mouvement propre.
// α = 2h44m11,986s, δ = +49°13′42,48″ → α ≈ 2h46m11,07s, δ ≈ +49°20′54,5″ (à quelques secondes près sans mouvement propre).
const [ap, dp] = precession(2 + 44 / 60 + 11.986 / 3600, 49 + 13 / 60 + 42.48 / 3600, 2462088.69);
verifie('précession α', Math.abs(ap - (2 + 46 / 60 + 11.331 / 3600)) * 3600 < 1, `: ${ap}`);
verifie('précession δ', Math.abs(dp - (49 + 20 / 60 + 54.54 / 3600)) * 3600 < 10, `: ${dp}`);

// Constellations : étoiles connues (coordonnées J2000).
const cas: [string, number, number, string][] = [
  ['Véga', 18.6156, 38.7837, 'Lyr'], ['Sirius', 6.7525, -16.7161, 'CMa'], ['Bételgeuse', 5.9195, 7.4071, 'Ori'],
  ['Polaire', 2.5303, 89.2641, 'UMi'], ['Antarès', 16.4901, -26.432, 'Sco'], ['Altaïr', 19.8464, 8.8683, 'Aql'],
  ['Canopus', 6.3992, -52.6957, 'Car'], ['Acrux', 12.4433, -63.0991, 'Cru'], ['M31', 0.7123, 41.2692, 'And'],
  ['pôle sud', 0, -90, 'Oct'], ['Régulus', 10.1395, 11.9672, 'Leo'], ['Fomalhaut', 22.9608, -29.6222, 'PsA'],
];
for (const [nom, a, d, ab] of cas) {
  const c = constellation(a, d);
  verifie(nom, c.abrev === ab, `: ${c.abrev}`);
}
verifie('88 noms', nomsConstellations.length === 88);
verifie('357 zones', limitesConstellations.length === 357);
// tout le ciel est couvert
let couvert = true;
for (let a = 0; a < 24; a += 0.37) for (let d = -90; d <= 90; d += 3.1) { try { constellation(a, d); } catch { couvert = false; } }
verifie('ciel couvert', couvert);

// Saisie des angles.
verifie('sexagésimal', relatif(lireAngle('18 36 56'), 18.6156, 1e-4));
verifie('déclinaison négative', relatif(lireAngle('-16°42′58″'), -16.7161, 1e-4));
verifie('décimal à virgule', lireAngle('5,92') === 5.92);

if (echecs) { console.error(`${echecs} échec(s)`); process.exit(1); }
console.log('étoiles : tous les tests passent');

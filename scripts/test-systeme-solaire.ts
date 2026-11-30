/** Vérifie les calculs du système solaire (src/lib/systemeSolaire.ts). Lancé par `npm test`. */
import { jourSolaire, periodeSynodique, anneeKepler, retrograde, dureeRetrogradation, ANNEE_TERRE } from '../src/lib/systemeSolaire.ts';

let echecs = 0;
function verifie(nom: string, ok: boolean, detail = '') {
  if (!ok) { echecs++; console.error(`ÉCHEC  ${nom} ${detail}`); }
}
const relatif = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol * Math.abs(b);

// Exemples du chapitre « Jour solaire » : 1/S = 1/T − 1/js.
verifie('Mercure', relatif(jourSolaire(87.969, 58.6462), -175.94, 1e-4), `: ${jourSolaire(87.969, 58.6462)}`);
verifie('Vénus', relatif(jourSolaire(224.7, -243), 116.75, 1e-3), `: ${jourSolaire(224.7, -243)}`);
// Terre : avec js = 0,9972 j, 1/S = −1,00007 et donc S = −0,99993 j (le texte d’origine écrit S = −1,0000699, sans inverser) ;
// avec le jour sidéral précis (0,99726958 j), on retrouve exactement un jour solaire moyen.
verifie('Terre (0,9972 j)', relatif(jourSolaire(365.2422, 0.9972), -0.99993, 1e-4), `: ${jourSolaire(365.2422, 0.9972)}`);
verifie('Terre (précis)', relatif(jourSolaire(365.2422, 0.99726958), -1, 1e-6), `: ${jourSolaire(365.2422, 0.99726958)}`);
verifie('rotation synchrone', jourSolaire(27.32, 27.32) === Infinity);
// Mercure : 1 jour solaire = 2 ans = 3 jours sidéraux.
verifie('Mercure 2 ans', relatif(-jourSolaire(87.969, 58.6462), 2 * 87.969, 1e-3));

// Périodes synodiques : Mars ≈ 780 j, Vénus ≈ 584 j, Jupiter ≈ 399 j.
verifie('synodique Mars', relatif(periodeSynodique(686.98), 779.9, 2e-3), `: ${periodeSynodique(686.98)}`);
verifie('synodique Vénus', relatif(periodeSynodique(224.7), 583.9, 2e-3));
verifie('synodique Jupiter', relatif(periodeSynodique(4332.6), 398.9, 2e-3));

// Troisième loi de Kepler : Mars (1,524 UA) ≈ 687 j.
verifie('Kepler Mars', relatif(anneeKepler(1.5237), 686.98, 2e-3), `: ${anneeKepler(1.5237)}`);
verifie('Kepler Terre', relatif(anneeKepler(1), ANNEE_TERRE, 1e-12));

// Rétrogradation : à l’opposition (t = 0), une planète supérieure rétrograde ; à la conjonction, elle est directe.
for (const a of [1.5237, 5.203, 9.537]) {
  verifie(`rétrograde à l’opposition (a=${a})`, retrograde(a, 0));
  verifie(`directe à la conjonction (a=${a})`, !retrograde(a, periodeSynodique(anneeKepler(a)) / 2));
}
// Planète inférieure : rétrograde à la conjonction inférieure (t = 0).
verifie('Vénus rétrograde en conjonction inférieure', retrograde(0.7233, 0));
// Durées de rétrogradation (orbites circulaires) : Mars ≈ 72 j, Jupiter ≈ 121 j, Saturne ≈ 138 j.
for (const [a, d] of [[1.5237, 72], [5.203, 121], [9.537, 138]]) {
  const r = dureeRetrogradation(a);
  verifie(`durée de rétrogradation a=${a}`, relatif(r, d, 0.08), `: ${r.toFixed(1)} j`);
}

if (echecs) { console.error(`\nsystemeSolaire.ts : ${echecs} échec(s)`); process.exit(1); }
console.log('systemeSolaire.ts : tous les tests passent');

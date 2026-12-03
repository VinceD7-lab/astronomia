// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Sans domaine propre, le site vit dans un sous-dossier de GitHub Pages :
// https://<utilisateur>.github.io/<depot>/ . Renseignez ces deux valeurs
// (ou les variables SITE et BASE au moment du build).
const SITE = process.env.SITE ?? 'https://votre-utilisateur.github.io';
const BASE = process.env.BASE ?? '/astronomia/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  integrations: [mdx()],
  // Anciennes adresses du site actuel → nouvelles pages (à garder cohérent avec `locales` dans src/data/cours.ts).
  // (Astro n'ajoute pas `base` aux destinations : on le fait ici.)
  redirects: {
    '/1ere_partie/calendrier/calendrier.php': `${BASE.replace(/\/$/, '')}/partie-1/calendrier/`,
    '/1ere_partie/calendrier/calculCalendrier.php': `${BASE.replace(/\/$/, '')}/partie-1/calendrier/#almanach`,
    '/1ere_partie/cosmoAntique.php': `${BASE.replace(/\/$/, '')}/partie-1/cosmogonie-antique/`,
    '/1ere_partie/distances.php': `${BASE.replace(/\/$/, '')}/partie-1/distances/`,
    '/1ere_partie/generalites.php': `${BASE.replace(/\/$/, '')}/partie-1/generalites/`,
    '/seminaires/annee1314/mecaniqueCeleste.php': `${BASE.replace(/\/$/, '')}/partie-1/mecanique/`,
    '/1ere_partie/instruments.php': `${BASE.replace(/\/$/, '')}/partie-1/instruments/`,
    '/1ere_partie/tailleMiroir.php': `${BASE.replace(/\/$/, '')}/partie-1/taille-miroir/`,
    '/1ere_partie/lumiere.php': `${BASE.replace(/\/$/, '')}/partie-1/lumiere/`,
    '/1ere_partie/radioastronomie.php': `${BASE.replace(/\/$/, '')}/partie-1/radiotelescopes/`,
    '/1ere_partie/astroMillimetrique.php': `${BASE.replace(/\/$/, '')}/partie-1/telescopes-millimetriques/`,
    '/1ere_partie/sphereArmillaire/sphereArmillaire.php': `${BASE.replace(/\/$/, '')}/partie-1/sphere-armillaire/`,
    '/1ere_partie/lumiere_java/interferences.html': `${BASE.replace(/\/$/, '')}/partie-1/lumiere/#animationOndes`,
    '/2eme_partie/systSol.php': `${BASE.replace(/\/$/, '')}/partie-2/systeme-solaire/`,
    '/2eme_partie/petitsCorps/asteroides.php': `${BASE.replace(/\/$/, '')}/partie-2/asteroides/`,
    '/2eme_partie/petitsCorps/Kuiper.php': `${BASE.replace(/\/$/, '')}/partie-2/kuiper/`,
    '/2eme_partie/petitsCorps/nuageDeOort.php': `${BASE.replace(/\/$/, '')}/partie-2/nuage-de-oort/`,
    '/2eme_partie/planetes/atmospheres.php': `${BASE.replace(/\/$/, '')}/partie-2/atmospheres/`,
    '/2eme_partie/jourSolaire.php': `${BASE.replace(/\/$/, '')}/partie-2/jour-solaire/`,
    '/2eme_partie/petitsCorps/meteorites.php': `${BASE.replace(/\/$/, '')}/partie-2/meteorites/`,
    '/2eme_partie/petitsCorps/cometes.php': `${BASE.replace(/\/$/, '')}/partie-2/cometes/`,
    '/2eme_partie/dinosaures.php': `${BASE.replace(/\/$/, '')}/partie-2/dinosaures/`,
    '/2eme_partie/soleil.php': `${BASE.replace(/\/$/, '')}/partie-2/soleil/`,
    '/2eme_partie/cosmogonie.php': `${BASE.replace(/\/$/, '')}/partie-2/cosmogonie/`,
    '/2eme_partie/planetes/auroresBoreales/aurores.php': `${BASE.replace(/\/$/, '')}/partie-2/aurores/`,
    '/2eme_partie/systSol_java/retrogradation_java/retrogradation.html': `${BASE.replace(/\/$/, '')}/partie-2/systeme-solaire/#animRetro`,
    '/2eme_partie/jourSolaire_java/jourSol.html': `${BASE.replace(/\/$/, '')}/partie-2/jour-solaire/#RetJourSol`,
    '/3eme_partie/nucl.php': `${BASE.replace(/\/$/, '')}/partie-3/physique-nucleaire/`,
    '/3eme_partie/etoiles.php': `${BASE.replace(/\/$/, '')}/partie-3/etoiles/`,
    '/3eme_partie/vieEtoiles.php': `${BASE.replace(/\/$/, '')}/partie-3/vie-etoiles/`,
    '/3eme_partie/etoilesDoubles.php': `${BASE.replace(/\/$/, '')}/partie-3/etoiles-doubles/`,
    '/3eme_partie/variables.php': `${BASE.replace(/\/$/, '')}/partie-3/variables/`,
    '/3eme_partie/amas.php': `${BASE.replace(/\/$/, '')}/partie-3/amas/`,
    '/3eme_partie/amas_java/diagHR.html': `${BASE.replace(/\/$/, '')}/partie-3/amas/#animAge`,
    '/3eme_partie/etoilesDoubles_java/coupleCM.html': `${BASE.replace(/\/$/, '')}/partie-3/etoiles-doubles/#cm`,
    '/4eme_partie/evolution.php': `${BASE.replace(/\/$/, '')}/partie-4/evolution/`,
    '/4eme_partie/TTauri.php': `${BASE.replace(/\/$/, '')}/partie-4/t-tauri/`,
    '/4eme_partie/geanteRouge.php': `${BASE.replace(/\/$/, '')}/partie-4/geantes-rouges/`,
    '/4eme_partie/nainesBlanches.php': `${BASE.replace(/\/$/, '')}/partie-4/naines-blanches/`,
    '/4eme_partie/EtoilesANeutrons.php': `${BASE.replace(/\/$/, '')}/partie-4/etoiles-a-neutrons/`,
    '/4eme_partie/pulsars.php': `${BASE.replace(/\/$/, '')}/partie-4/pulsars/`,
    '/4eme_partie/trouNoir.php': `${BASE.replace(/\/$/, '')}/partie-4/trous-noirs/`,
    '/4eme_partie/sursautsGamma.php': `${BASE.replace(/\/$/, '')}/partie-4/sursauts-gamma/`,
    '/4eme_partie/nainesBlanches_java/masseRayon.html': `${BASE.replace(/\/$/, '')}/partie-4/naines-blanches/#Chandra`,
    '/5eme_partie/intro5.php': `${BASE.replace(/\/$/, '')}/partie-5/introduction/`,
    '/5eme_partie/milieuInter.php': `${BASE.replace(/\/$/, '')}/partie-5/milieu-interstellaire/`,
    '/5eme_partie/hNeutre.php': `${BASE.replace(/\/$/, '')}/partie-5/raie-21-cm/`,
    '/5eme_partie/voieLactee.php': `${BASE.replace(/\/$/, '')}/partie-5/voie-lactee/`,
    '/5eme_partie/rayonsCosmiques.php': `${BASE.replace(/\/$/, '')}/partie-5/rayons-cosmiques/`,
    '/5eme_partie/galaxies.php': `${BASE.replace(/\/$/, '')}/partie-5/galaxies/`,
    '/5eme_partie/amasGalaxies.php': `${BASE.replace(/\/$/, '')}/partie-5/amas-galaxies/`,
    '/5eme_partie/galaxiesActives.php': `${BASE.replace(/\/$/, '')}/partie-5/galaxies-actives/`,
    '/5eme_partie/evolGalaxies.php': `${BASE.replace(/\/$/, '')}/partie-5/evolution-galaxies/`,
    '/5eme_partie/galaxiesActives_java/quasar.html': `${BASE.replace(/\/$/, '')}/partie-5/galaxies-actives/#tailleQuasar`,
    '/6eme_partie/physiqueParticules.php': `${BASE.replace(/\/$/, '')}/partie-6/physique-particules/`,
    '/6eme_partie/RelativiteGalileenne.php': `${BASE.replace(/\/$/, '')}/partie-6/relativite-galileenne/`,
    '/6eme_partie/RelativiteRestreinte.php': `${BASE.replace(/\/$/, '')}/partie-6/relativite-restreinte/`,
    '/6eme_partie/RelativiteGenerale.php': `${BASE.replace(/\/$/, '')}/partie-6/relativite-generale/`,
    '/6eme_partie/cosmologie.php': `${BASE.replace(/\/$/, '')}/partie-6/cosmologie/`,
    '/6eme_partie/physiqueParticules_java/heisenberg.html': `${BASE.replace(/\/$/, '')}/partie-6/physique-particules/#animHeisenberg`,
    '/7eme_partie/exercices.php': `${BASE.replace(/\/$/, '')}/partie-7/exercices/`,
    '/7eme_partie/observation.php': `${BASE.replace(/\/$/, '')}/partie-7/observation/`,
    '/7eme_partie/FemmesAstronomes.php': `${BASE.replace(/\/$/, '')}/partie-7/femmes-astronomes/`,
    '/7eme_partie/infox.php': `${BASE.replace(/\/$/, '')}/partie-7/fausses-informations/`,
    '/7eme_partie/lexique.php': `${BASE.replace(/\/$/, '')}/partie-7/lexique/`,
    '/7eme_partie/exoplanetes.php': `${BASE.replace(/\/$/, '')}/partie-7/exoplanetes/`,
    '/7eme_partie/fiches.php': `${BASE.replace(/\/$/, '')}/partie-7/fiches/`,
    '/7eme_partie/formulaire.php': `${BASE.replace(/\/$/, '')}/partie-7/formulaire/`,
    '/7eme_partie/maths.php': `${BASE.replace(/\/$/, '')}/partie-7/maths/`,
    '/1ere_partie/sphereArmillaire/plansSphere.php': `${BASE.replace(/\/$/, '')}/partie-7/plans-sphere-armillaire/`,
    '/1ere_partie/cosmoAntique_java/epicycles_java/ptolemee.html': `${BASE.replace(/\/$/, '')}/partie-1/cosmogonie-antique/#almageste`,
    '/1ere_partie/cosmoAntique_java/equant_java/equant.html': `${BASE.replace(/\/$/, '')}/partie-1/cosmogonie-antique/#equants`,
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      // Formules en MathML natif : aucune feuille de style ni police supplémentaire.
      rehypePlugins: [[rehypeKatex, { output: 'mathml' }]],
    }),
  },
});

/** Prépare un canvas de taille logique largeur × hauteur, net sur les écrans à haute densité. */
export function toile(canvas: HTMLCanvasElement, largeur: number, hauteur: number) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(largeur * dpr);
  canvas.height = Math.round(hauteur * dpr);
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

/** Les vitesses du curseur « vitesse » des animations de galaxies : facteurs multiplicatifs, du plus lent au plus rapide. */
export const VITESSES = [0.25, 0.5, 1, 2, 4];

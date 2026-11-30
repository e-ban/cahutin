// Placement de la barre flottante : au-dessus de l'élément, sinon en dessous, sinon en haut de la zone visible.
export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Surface commune de deux boîtes. */
function overlap(a: Box, b: Box): number {
  const w = Math.min(a.left + a.width, b.left + b.width) - Math.max(a.left, b.left);
  const h = Math.min(a.top + a.height, b.top + b.height) - Math.max(a.top, b.top);
  return w > 0 && h > 0 ? w * h : 0;
}

/** `gap` : écart avec l'élément ; `margin` : écart minimal avec les bords de la zone visible. `others` : les
 *  autres éléments de la page, que la barre évite de cacher (une légende au-dessus d'une bulle) : elle va en
 *  dessous quand elle y cache moins. Un élément qui contient la sélection (un fond, un cadre) ne compte pas.
 *  `gapBelow` : écart sous l'élément (par défaut celui du dessus). `avoid` : ce que la barre ne recouvre jamais (la
 *  barre du tableau) ; `prefer` : ce qu'elle évite si elle peut (les poignées du tableau). Sans place au-dessus ni en
 *  dessous de l'élément, elle se pose contre eux. */
export function placeContextBar(
  target: Box,
  bar: { width: number; height: number },
  viewport: Box,
  gap = 8,
  margin = 8,
  others: Box[] = [],
  gapBelow = gap,
  avoid: Box[] = [],
  prefer: Box[] = [],
): { left: number; top: number } {
  const minTop = viewport.top + margin;
  const maxTop = viewport.top + viewport.height - margin - bar.height;
  const above = target.top - gap - bar.height;
  // En dessous, pas de poignée de rotation : `gapBelow` laisse la place des poignées et des avis sous l'élément.
  const below = target.top + target.height + gapBelow;
  const centered = target.left + target.width / 2 - bar.width / 2;
  const minLeft = viewport.left + margin;
  const maxLeft = Math.max(minLeft, viewport.left + viewport.width - margin - bar.width);
  const left = Math.min(maxLeft, Math.max(minLeft, centered));
  const contains = (o: Box) => o.left <= target.left && o.top <= target.top && o.left + o.width >= target.left + target.width && o.top + o.height >= target.top + target.height;
  const obstacles = others.filter((o) => !contains(o));
  const at = (t: number) => ({ left, top: t, width: bar.width, height: bar.height });
  const hidden = (top: number) => obstacles.reduce((sum, o) => sum + overlap(at(top), o), 0);
  let top: number;
  if (above >= minTop && below <= maxTop) top = hidden(below) < hidden(above) ? below : above;
  else top = above >= minTop ? above : below <= maxTop ? below : minTop;
  const clearOf = (boxes: Box[]) => (t: number) => !boxes.some((a) => overlap(at(t), a) > 0);
  const free = clearOf(avoid);
  if (free(top) && clearOf(prefer)(top)) return { left, top };
  // Les autres places, de la plus proche de l'élément à la plus lointaine : de l'autre côté de l'élément, contre ce
  // qu'il faut éviter, puis aux bords de la zone visible. D'abord sans rien cacher, puis sans cacher l'élément ni la
  // barre du tableau, enfin sans cacher la barre du tableau.
  const near = (t: number) => Math.abs(t + bar.height / 2 - (target.top + target.height / 2));
  const spots = [top, above, below, ...[...avoid, ...prefer].flatMap((a) => [a.top - STACK_GAP - bar.height, a.top + a.height + STACK_GAP]), minTop, maxTop]
    .filter((t) => t >= minTop && t <= maxTop)
    .sort((a, b) => near(a) - near(b));
  const clearOfTarget = clearOf([target]);
  const spot =
    spots.find((t) => free(t) && clearOf(prefer)(t) && clearOfTarget(t)) ??
    spots.find((t) => free(t) && clearOfTarget(t)) ??
    spots.find(free) ??
    // Nulle part sans la toucher : là où la barre du tableau est le moins cachée.
    spots.reduce((best, t) => (avoid.reduce((s, a) => s + overlap(at(t), a), 0) < avoid.reduce((s, a) => s + overlap(at(best), a), 0) ? t : best), top);
  return { left, top: spot };
}

/** Écart entre deux barres empilées. */
const STACK_GAP = 4;

/** Place de la barre d'un tableau : sous le tableau, sinon au-dessus (au-dessus de `reserveTop`, la place de ses
 *  poignées), sinon en bas de la zone visible. Centrée sur le tableau. */
export function placeTableBar(table: Box, bar: { width: number; height: number }, viewport: Box, reserveTop = 0, gap = 8, margin = 8): { left: number; top: number } {
  const minTop = viewport.top + margin;
  const maxTop = viewport.top + viewport.height - margin - bar.height;
  const below = table.top + table.height + gap;
  const above = table.top - reserveTop - gap - bar.height;
  const top = below <= maxTop ? below : above >= minTop ? above : maxTop;
  const minLeft = viewport.left + margin;
  const maxLeft = Math.max(minLeft, viewport.left + viewport.width - margin - bar.width);
  const left = Math.min(maxLeft, Math.max(minLeft, table.left + table.width / 2 - bar.width / 2));
  return { left, top: Math.max(minTop, top) };
}

/** Boîtes (à l'écran) des éléments de la page hors de `ids`. */
export function otherBoxes(pageEl: HTMLElement, ids: string[]): Box[] {
  return [...pageEl.querySelectorAll<HTMLElement>(".element[data-id]")]
    .filter((el) => !ids.includes(el.dataset.id!))
    .map((el) => el.getBoundingClientRect())
    .map((r) => ({ left: r.left, top: r.top, width: r.width, height: r.height }));
}

/** Boîte englobante (à l'écran) des éléments désignés de la page ; null si aucun n'est affiché. */
export function selectionBox(pageEl: HTMLElement, ids: string[]): Box | null {
  const rects = ids
    .map((id) => pageEl.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.getBoundingClientRect())
    .filter((r): r is DOMRect => !!r);
  if (rects.length === 0) return null;
  const left = Math.min(...rects.map((r) => r.left));
  const top = Math.min(...rects.map((r) => r.top));
  return { left, top, width: Math.max(...rects.map((r) => r.right)) - left, height: Math.max(...rects.map((r) => r.bottom)) - top };
}

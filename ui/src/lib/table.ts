// Tableaux : un élément `Table` (grille et traits) et ses cases, éléments ordinaires du même groupe.
// Les opérations sont dans le moteur (carnet_core::table) ; ici, ce que l'affichage doit savoir tout de suite.
import { sanitizePlainText, TEXT_PADDING_MM } from "./richtext";
import type { Element, Frame, GridCell, Page, RichText, TableProps } from "./types";

type Segment = [number, number, number, number];

/** Bords des colonnes (ou des lignes) en mm, de `start` à `start + len`. */
function edges(sizes: number[], start: number, len: number): number[] {
  const total = sizes.reduce((a, b) => a + b, 0);
  let acc = 0;
  return [start, ...sizes.map((s) => start + (len * (acc += s)) / total)];
}

/** Traits du tableau `[x1, y1, x2, y2]` (mm), comme carnet_core::table::border_segments. */
export function borderSegments(t: TableProps, f: Frame): Segment[] {
  const xs = edges(t.cols, f.x_mm, f.w_mm);
  const ys = edges(t.rows, f.y_mm, f.h_mm);
  // Vrai si une case traverse la séparation `k` à la position `at` de l'autre axe.
  const crosses = (cols: boolean, k: number, at: number) =>
    t.cells.some((c: GridCell) => {
      const [pos, span, o, ospan] = cols ? [c.col, c.col_span, c.row, c.row_span] : [c.row, c.row_span, c.col, c.col_span];
      return pos < k && k < pos + span && o <= at && at < o + ospan;
    });
  const out: Segment[] = [];
  for (const cols of [true, false]) {
    const [n, along] = cols ? [t.cols.length, t.rows.length] : [t.rows.length, t.cols.length];
    for (let k = 0; k <= n; k++) {
      let start: number | null = null;
      for (let at = 0; at <= along; at++) {
        const drawn = at < along && (k === 0 || k === n || !crosses(cols, k, at));
        if (drawn && start === null) start = at;
        else if (!drawn && start !== null) {
          out.push(cols ? [xs[k], ys[start], xs[k], ys[at]] : [xs[start], ys[k], xs[at], ys[k]]);
          start = null;
        }
      }
    }
  }
  return out;
}

/** L'élément `Table` dont `id` est une case, ou `id` lui-même s'il est un tableau. */
export function tableOf(page: Page, id: string): Element | undefined {
  return page.elements.find((e) => e.kind.type === "Table" && (e.id === id || e.kind.cells.some((c) => c.element_id === id)));
}

export const isTableCell = (page: Page, id: string) => tableOf(page, id)?.id !== id && !!tableOf(page, id);

/** La case dont la barre du tableau s'affiche : une seule case de tableau sélectionnée, modifiée seule
 *  (double-clic) ou prise d'un clic dans le tableau où l'on est déjà entré. */
export function barCell(page: Page, selection: string[], focusedMember: string | null, inside: string[]): string | null {
  const id = selection.length === 1 ? selection[0] : null;
  const t = id ? tableOf(page, id) : undefined;
  if (!id || !t || t.id === id) return null;
  return focusedMember === id || (!!t.group && inside.includes(t.group)) ? id : null;
}

/** Le tableau dont la sélection est exactement le groupe (tableau et toutes ses cases). */
export function selectedTable(page: Page, selection: string[]): Element | undefined {
  const t = selection.map((id) => page.elements.find((e) => e.id === id)).find((e) => e?.kind.type === "Table");
  if (!t?.group) return undefined;
  const members = page.elements.filter((e) => e.group === t.group);
  return members.length === selection.length && members.every((e) => selection.includes(e.id)) ? t : undefined;
}

/** Vide une case texte ; sa police, sa taille et son cadre restent. */
export function clearTextCell(page: Page, id: string): Page {
  return { ...page, elements: page.elements.map((e) => (e.id === id && e.kind.type === "Text" ? { ...e, kind: { ...e.kind, content: { paragraphs: [] } } } : e)) };
}

/** Case texte modifiable : texte, non verrouillée. */
const writable = (page: Page, id: string) => {
  const e = page.elements.find((x) => x.id === id);
  return e?.kind.type === "Text" && !e.locked;
};

/** Case texte suivante (ou précédente) de la case `id`, dans l'ordre de lecture ; une case fusionnée compte pour
 *  une, les pictogrammes, photos et cases verrouillées sont sautés. Rien après la dernière. */
export function nextCell(page: Page, id: string, back = false): string | null {
  const t = tableOf(page, id);
  if (t?.kind.type !== "Table" || t.id === id || t.locked) return null;
  const order = [...t.kind.cells].sort((a, b) => a.row - b.row || a.col - b.col);
  const i = order.findIndex((c) => c.element_id === id);
  const rest = back ? order.slice(0, i).reverse() : order.slice(i + 1);
  return rest.find((c) => writable(page, c.element_id))?.element_id ?? null;
}

/** Cellules copiées dans un tableur (séparées par des tabulations, une ligne par rangée) collées à partir de la
 *  case `id` : une valeur par case, qui remplace son texte. Une valeur vide ne vide rien ; ce qui sort du tableau
 *  ou tombe sur un pictogramme, une photo ou une case verrouillée est compté dans `ignored`. Rien (null) sans
 *  tabulation : le texte se colle alors dans la case. */
export function pasteCells(page: Page, id: string, text: string): { page: Page; ignored: number } | null {
  const t = tableOf(page, id);
  if (t?.kind.type !== "Table" || t.id === id || !text.includes("\t")) return null;
  const cells = t.kind.cells;
  const at = (r: number, c: number) => cells.find((x) => x.row <= r && r < x.row + x.row_span && x.col <= c && c < x.col + x.col_span);
  const start = cells.find((c) => c.element_id === id)!;
  const contents = new Map<string, RichText>();
  let ignored = 0;
  let row = start.row;
  for (const line of sanitizePlainText(text).replace(/\n$/, "").split("\n")) {
    let col = start.col;
    const first = at(row, col);
    for (const value of line.split("\t")) {
      const c = at(row, col);
      col = c ? c.col + c.col_span : col + 1;
      if (!value.trim()) continue;
      if (!c || !writable(page, c.element_id) || contents.has(c.element_id)) ignored++;
      else contents.set(c.element_id, { paragraphs: [{ align: null, runs: [{ text: value, bold: false, italic: false, underline: false, color: null, font: null, size_pt: null }] }] });
    }
    row = first ? first.row + first.row_span : row + 1;
  }
  const elements = page.elements.map((e) => (contents.has(e.id) && e.kind.type === "Text" ? { ...e, kind: { ...e.kind, content: contents.get(e.id)! } } : e));
  return { page: { ...page, elements }, ignored };
}

/** Tableaux recopiés avec de nouveaux ids : leurs cases désignent les copies ; une case restée en arrière
 *  (copie partielle) n'est plus désignée. */
export function remapTables(elements: Element[], ids: Map<string, string>): Element[] {
  return elements.map((e) =>
    e.kind.type === "Table" ? { ...e, kind: { ...e.kind, cells: e.kind.cells.filter((c) => ids.has(c.element_id)).map((c) => ({ ...c, element_id: ids.get(c.element_id)! })) } } : e,
  );
}

/** Case placée par une grille (mode modèle) ou par un tableau : elle ne bouge ni ne change de taille seule. */
export const isPlacedCell = (page: Page, id: string) => !!page.grid?.cells.some((c) => c.element_id === id) || isTableCell(page, id);

/** Vrai si l'élément est un tableau ou l'une de ses cases (même groupe qu'un tableau). */
export function inTableGroup(page: Page, id: string): boolean {
  const g = page.elements.find((e) => e.id === id)?.group;
  return !!g && page.elements.some((e) => e.group === g && e.kind.type === "Table");
}

/** Donne au tableau le cadre `frame` et y replace ses cases, comme carnet_core::table::layout : une case
 *  picto ou photo garde une marge pour laisser voir les traits, un picto reste carré et centré. La taille
 *  des textes ne change pas. */
export function resizeTable(page: Page, tableId: string, frame: Frame): Page {
  const t = page.elements.find((e) => e.id === tableId);
  if (t?.kind.type !== "Table") return page;
  const xs = edges(t.kind.cols, frame.x_mm, frame.w_mm);
  const ys = edges(t.kind.rows, frame.y_mm, frame.h_mm);
  const cells = new Map(t.kind.cells.map((c) => [c.element_id, c]));
  return {
    ...page,
    elements: page.elements.map((e) => {
      if (e.id === tableId) return { ...e, frame };
      const c = cells.get(e.id);
      if (!c) return e;
      const [x0, x1, y0, y1] = [xs[c.col], xs[c.col + c.col_span], ys[c.row], ys[c.row + c.row_span]];
      const inset = e.kind.type === "Text" ? 0 : Math.min(TEXT_PADDING_MM, (x1 - x0) / 4, (y1 - y0) / 4);
      let [w, h] = [x1 - x0 - 2 * inset, y1 - y0 - 2 * inset];
      if (e.kind.type === "Image") w = h = Math.min(w, h);
      return { ...e, frame: { x_mm: (x0 + x1 - w) / 2, y_mm: (y0 + y1 - h) / 2, w_mm: w, h_mm: h, rotation_deg: 0 } };
    }),
  };
}

/** Rectangle de la grille, colonnes `c0` à `c1` exclue, lignes `r0` à `r1` exclue. */
export interface CellRect {
  c0: number;
  r0: number;
  c1: number;
  r1: number;
}

const touches = (c: GridCell, r: CellRect) => c.col < r.c1 && c.col + c.col_span > r.c0 && c.row < r.r1 && c.row + c.row_span > r.r0;
const within = (c: GridCell, r: CellRect) => c.col >= r.c0 && c.col + c.col_span <= r.c1 && c.row >= r.r0 && c.row + c.row_span <= r.r1;

/** Plus petit rectangle qui contient les cases `ids` sans couper une case fusionnée. */
export function cellRect(t: TableProps, ids: string[]): CellRect | null {
  const chosen = t.cells.filter((c) => ids.includes(c.element_id));
  if (!chosen.length) return null;
  const r = {
    c0: Math.min(...chosen.map((c) => c.col)),
    r0: Math.min(...chosen.map((c) => c.row)),
    c1: Math.max(...chosen.map((c) => c.col + c.col_span)),
    r1: Math.max(...chosen.map((c) => c.row + c.row_span)),
  };
  for (let grown = true; grown; ) {
    grown = false;
    for (const c of t.cells) {
      if (!touches(c, r) || within(c, r)) continue;
      r.c0 = Math.min(r.c0, c.col);
      r.r0 = Math.min(r.r0, c.row);
      r.c1 = Math.max(r.c1, c.col + c.col_span);
      r.r1 = Math.max(r.r1, c.row + c.row_span);
      grown = true;
    }
  }
  return r;
}

/** Cases du rectangle, dans l'ordre de lecture. */
export function cellsIn(t: TableProps, r: CellRect): string[] {
  return t.cells
    .filter((c) => within(c, r))
    .sort((a, b) => a.row - b.row || a.col - b.col)
    .map((c) => c.element_id);
}

/** Cases choisies en glissant de `a` à `b` : le rectangle qui les contient ; `a` en premier (celle dont la barre
 *  montre les réglages). */
export function cellRangeIds(t: TableProps, a: string, b: string): string[] {
  const r = cellRect(t, [a, b]);
  return r ? [a, ...cellsIn(t, r).filter((id) => id !== a)] : [a];
}

/** Toute une colonne (ou une ligne) du tableau, cases fusionnées qui la touchent comprises. */
export function lineCells(t: TableProps, axis: "col" | "row", i: number): string[] {
  const r = cellRect(t, t.cells.filter((c) => (axis === "col" ? c.col <= i && i < c.col + c.col_span : c.row <= i && i < c.row + c.row_span)).map((c) => c.element_id));
  return r ? cellsIn(t, r) : [];
}

/** Le tableau dont plusieurs cases (et rien d'autre) sont choisies. */
export function cellRange(page: Page, selection: string[]): Element | undefined {
  if (selection.length < 2) return undefined;
  const t = tableOf(page, selection[0]);
  if (t?.kind.type !== "Table" || t.id === selection[0]) return undefined;
  const cells = new Set(t.kind.cells.map((c) => c.element_id));
  return selection.every((id) => cells.has(id)) ? t : undefined;
}

/** Les cases choisies forment exactement un rectangle (on peut les fusionner). */
export function isRect(t: TableProps, ids: string[]): boolean {
  const r = cellRect(t, ids);
  return !!r && cellsIn(t, r).length === ids.length;
}

/** Plus petite colonne ou ligne qu'on obtient en glissant un trait (mm). */
export const MIN_LINE_MM = 5;

/** Tailles (mm) après avoir glissé de `delta` mm le trait `k` (entre `k - 1` et `k`) : seules ses deux voisines
 *  changent, le tableau garde sa taille. Aucune ne passe sous `MIN_LINE_MM` (ni sous sa taille, si elle était déjà plus
 *  petite). */
export function moveSeparator(sizes: number[], len: number, k: number, delta: number): number[] {
  const total = sizes.reduce((a, b) => a + b, 0);
  const mm = sizes.map((s) => (len * s) / total);
  const [a, b] = [mm[k - 1], mm[k]];
  const d = Math.max(Math.min(a, MIN_LINE_MM) - a, Math.min(b - Math.min(b, MIN_LINE_MM), delta));
  mm[k - 1] = a + d;
  mm[k] = b - d;
  return mm;
}

/** Le tableau `tableId` avec ces tailles de colonnes et de lignes, ses cases replacées. */
export function withSizes(page: Page, tableId: string, sizes: { cols?: number[]; rows?: number[] }): Page {
  const t = page.elements.find((e) => e.id === tableId);
  if (t?.kind.type !== "Table") return page;
  const kind = { ...t.kind, ...sizes };
  const next = { ...page, elements: page.elements.map((e) => (e.id === tableId ? { ...e, kind } : e)) };
  return resizeTable(next, tableId, t.frame);
}

/** Les tailles sont déjà égales (à un centième près). */
export const equalSizes = (sizes: number[]) => sizes.every((s) => Math.abs(s - sizes[0]) <= sizes[0] / 100);

/** Case à partir de laquelle insérer une colonne (ou une ligne) au trait `k` (0 : avant la première) : une case qui
 *  finit sur ce trait (on insère après), sinon une qui y commence (avant) ; `before` : d'abord une qui y commence. La
 *  nouvelle prend la taille de la colonne de cette case. Rien si des cases fusionnées couvrent le trait partout. */
export function insertAt(t: TableProps, axis: "col" | "row", k: number, before = false): { cell: string; after: boolean } | null {
  const pos = (c: GridCell) => (axis === "col" ? c.col : c.row);
  const span = (c: GridCell) => (axis === "col" ? c.col_span : c.row_span);
  const end = t.cells.find((c) => pos(c) + span(c) === k);
  const start = t.cells.find((c) => pos(c) === k);
  const [first, second] = before ? [start, end] : [end, start];
  const pick = first ?? second;
  return pick ? { cell: pick.element_id, after: pick === end } : null;
}

/** Pour retirer les colonnes (ou lignes) `from` à `to` exclue : une case qui commence sur chacune, de la dernière à la
 *  première (retirer une ligne ne décale pas celles du dessus). Une colonne que des cases fusionnées couvrent partout
 *  n'a pas de case : elle reste. */
export function removalCells(t: TableProps, axis: "col" | "row", from: number, to: number): string[] {
  const out: string[] = [];
  for (let i = to - 1; i >= from; i--) {
    const c = t.cells.find((c) => (axis === "col" ? c.col : c.row) === i);
    if (c) out.push(c.element_id);
  }
  return out;
}

/** Place des poignées de ligne et de colonne, au-dessus et à gauche d'un tableau (px à l'écran). */
export const TABLE_HANDLES_PX = 24;

/** Le tableau dont les poignées s'affichent : sélectionné en entier, ou celui où l'on est entré (une case ou
 *  plusieurs). */
export function activeTable(page: Page, selection: string[], focusedMember: string | null, inside: string[]): Element | undefined {
  const whole = selectedTable(page, selection);
  if (whole) return whole;
  const range = cellRange(page, selection);
  if (range) return range;
  const one = barCell(page, selection, focusedMember, inside);
  return one ? tableOf(page, one) : undefined;
}

/** La case de tableau dont la place (dans la grille) contient le point (mm de page), même là où son contenu ne va
 *  pas : un pictogramme reste carré au milieu d'une case fusionnée, le reste de la case se clique aussi. Le tableau
 *  du dessus d'abord ; rien pour un tableau verrouillé. */
export function cellAt(page: Page, x_mm: number, y_mm: number): string | null {
  for (const t of [...page.elements].reverse()) {
    if (t.kind.type !== "Table" || t.locked) continue;
    const f = t.frame;
    if (x_mm < f.x_mm || y_mm < f.y_mm || x_mm > f.x_mm + f.w_mm || y_mm > f.y_mm + f.h_mm) continue;
    const xs = edges(t.kind.cols, f.x_mm, f.w_mm);
    const ys = edges(t.kind.rows, f.y_mm, f.h_mm);
    const c = t.kind.cells.find((c) => xs[c.col] <= x_mm && x_mm <= xs[c.col + c.col_span] && ys[c.row] <= y_mm && y_mm <= ys[c.row + c.row_span]);
    if (c) return c.element_id;
  }
  return null;
}

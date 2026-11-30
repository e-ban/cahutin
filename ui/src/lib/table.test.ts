import { expect, test } from "vitest";
import { barCell, borderSegments, cellAt, cellRange, cellRangeIds, clearTextCell, equalSizes, inTableGroup, insertAt, isPlacedCell, isRect, isTableCell, lineCells, moveSeparator, nextCell, pasteCells, remapTables, removalCells, resizeTable, selectedTable, tableOf, withSizes } from "./table";
import type { Element, GridCell, Page, TableProps } from "./types";

const frame = { x_mm: 0, y_mm: 0, w_mm: 20, h_mm: 10, rotation_deg: 0 };
const cell = (element_id: string, col: number, row: number, col_span = 1, row_span = 1): GridCell => ({ element_id, col, row, col_span, row_span });
const sorted = (s: number[][]) => [...s].sort((a, b) => a.join(",").localeCompare(b.join(",")));

// Mêmes cas que carnet_core::table::tests::border_segments_skip_merged_cells.
test("borderSegments draws the outline and the separations", () => {
  const t: TableProps = { cols: [1, 1], rows: [1, 1], cells: [cell("a", 0, 0), cell("b", 1, 0), cell("c", 0, 1), cell("d", 1, 1)], border: null };
  expect(sorted(borderSegments(t, frame))).toEqual(
    sorted([
      [0, 0, 0, 10],
      [0, 0, 20, 0],
      [0, 5, 20, 5],
      [0, 10, 20, 10],
      [10, 0, 10, 10],
      [20, 0, 20, 10],
    ]),
  );
});

test("borderSegments skips a merged cell", () => {
  const t: TableProps = { cols: [1, 1], rows: [1, 1], cells: [cell("a", 0, 0, 2, 1), cell("c", 0, 1), cell("d", 1, 1)], border: null };
  const segs = borderSegments(t, frame);
  expect(segs).toContainEqual([10, 5, 10, 10]);
  expect(segs.some((s) => s[0] === 10 && s[2] === 10 && s[1] === 0)).toBe(false);
});

test("tableOf and isTableCell find the table of a cell", () => {
  const text = (id: string, group: string | null): Element => ({
    id,
    frame,
    locked: false,
    zone: false,
    group,
    kind: { type: "Text", content: { paragraphs: [] }, style: { font: "Andika", size_pt: 14, color: "#222222", align: "Left" }, prompt: null },
  });
  const table: Element = { id: "t", frame, locked: false, zone: false, group: "g", kind: { type: "Table", cols: [1], rows: [1], cells: [cell("a", 0, 0)], border: null } };
  const page: Page = { id: "p", size: { width_mm: 210, height_mm: 297 }, grid: null, elements: [text("a", "g"), table, text("x", null)] };
  expect(tableOf(page, "a")?.id).toBe("t");
  expect(tableOf(page, "t")?.id).toBe("t");
  expect(tableOf(page, "x")).toBeUndefined();
  expect(isTableCell(page, "a")).toBe(true);
  expect(isTableCell(page, "t")).toBe(false);
  expect(isTableCell(page, "x")).toBe(false);
  expect(selectedTable(page, ["a", "t"])?.id).toBe("t");
  expect(selectedTable(page, ["t", "a"])?.id).toBe("t");
  expect(selectedTable(page, ["a"])).toBeUndefined();
  expect(selectedTable(page, ["a", "t", "x"])).toBeUndefined();
});

test("clearTextCell empties a text cell and keeps its style", () => {
  const cellEl: Element = {
    id: "a",
    frame,
    locked: false,
    zone: false,
    group: "g",
    kind: { type: "Text", content: { paragraphs: [{ align: null, runs: [{ text: "Lundi", bold: false, italic: false, underline: false, color: null, font: null, size_pt: null }] }] }, style: { font: "Andika", size_pt: 20, color: "#222222", align: "Center" }, prompt: null },
  };
  const page: Page = { id: "p", size: { width_mm: 210, height_mm: 297 }, grid: null, elements: [cellEl] };
  const out = clearTextCell(page, "a").elements[0];
  expect(out.kind.type === "Text" && out.kind.content.paragraphs).toEqual([]);
  expect(out.kind.type === "Text" && out.kind.style.size_pt).toBe(20);
});

const tableFixture = (): Page => {
  const cellEl = (id: string): Element => ({ id, frame, locked: false, zone: false, group: "g", kind: { type: "Text", content: { paragraphs: [] }, style: { font: "Andika", size_pt: 14, color: "#222222", align: "Left" }, prompt: null } });
  const t: Element = { id: "t", frame, locked: false, zone: false, group: "g", kind: { type: "Table", cols: [1, 1], rows: [1], cells: [cell("a", 0, 0), cell("b", 1, 0)], border: null } };
  return { id: "p", size: { width_mm: 210, height_mm: 297 }, grid: { cols: 1, rows: 1, margin_mm: 10, gap_mm: 4, cells: [cell("z", 0, 0)] }, elements: [cellEl("a"), cellEl("b"), t, { ...cellEl("z"), group: null }] };
};

test("remapTables follows new ids and drops cells left behind", () => {
  const p = tableFixture();
  const out = remapTables(p.elements, new Map([["a", "A"], ["t", "T"]]));
  const t = out.find((e) => e.kind.type === "Table")!;
  expect(t.kind.type === "Table" && t.kind.cells.map((c) => c.element_id)).toEqual(["A"]);
});

test("isPlacedCell covers grid cells and table cells", () => {
  const p = tableFixture();
  expect(["a", "z", "t"].map((id) => isPlacedCell(p, id))).toEqual([true, true, false]);
});

test("inTableGroup finds any member of a table", () => {
  const p = tableFixture();
  expect(["a", "t", "z"].map((id) => inTableGroup(p, id))).toEqual([true, true, false]);
});

// Mêmes valeurs que carnet_core::table::tests (layout_uses_relative_sizes, cell_content_picto).
test("resizeTable stretches the table and lays its cells out again, text size unchanged", () => {
  const p = tableFixture();
  const picto: Element = { ...p.elements[1], kind: { type: "Image", code: "2B50" } };
  const page = { ...p, elements: [p.elements[0], picto, p.elements[2]] };
  if (page.elements[2].kind.type === "Table") page.elements[2].kind.cols = [1, 2];
  const out = resizeTable(page, "t", { x_mm: 10, y_mm: 20, w_mm: 90, h_mm: 10, rotation_deg: 0 });
  const [a, b, t] = out.elements;
  expect(t.frame).toEqual({ x_mm: 10, y_mm: 20, w_mm: 90, h_mm: 10, rotation_deg: 0 });
  expect(a.frame).toEqual({ x_mm: 10, y_mm: 20, w_mm: 30, h_mm: 10, rotation_deg: 0 });
  // Picto : un carré centré, marge de 1,5 mm (case de 60 × 10 mm : carré de 7 mm).
  expect(b.frame.w_mm).toBeCloseTo(7);
  expect(b.frame.h_mm).toBeCloseTo(7);
  expect(b.frame.x_mm).toBeCloseTo(40 + (60 - 7) / 2);
  expect(b.frame.y_mm).toBeCloseTo(21.5);
  expect(a.kind.type === "Text" && a.kind.style.size_pt).toBe(14);
});

/** Tableau 3 colonnes × 2 lignes : « a » couvre les deux premières cases de la première ligne, « p » est un
 *  pictogramme. Ordre de lecture : a, c, d, p, f. */
const gridFixture = (): Page => {
  const textEl = (id: string): Element => ({ id, frame, locked: false, zone: false, group: "g", kind: { type: "Text", content: { paragraphs: [] }, style: { font: "Andika", size_pt: 14, color: "#222222", align: "Left" }, prompt: null } });
  const cells = [cell("a", 0, 0, 2, 1), cell("c", 2, 0), cell("d", 0, 1), cell("p", 1, 1), cell("f", 2, 1)];
  const t: Element = { id: "t", frame, locked: false, zone: false, group: "g", kind: { type: "Table", cols: [1, 1, 1], rows: [1, 1], cells, border: null } };
  return { id: "p", size: { width_mm: 210, height_mm: 297 }, grid: null, elements: [textEl("f"), textEl("a"), textEl("d"), textEl("c"), { ...textEl("p"), kind: { type: "Image", code: "2B50" } }, t] };
};

const textOf = (page: Page, id: string) => {
  const e = page.elements.find((x) => x.id === id);
  return e?.kind.type === "Text" ? e.kind.content.paragraphs.map((p) => p.runs.map((r) => r.text).join("")) : null;
};

// Tab pendant l'écriture d'une case : la case suivante dans l'ordre de lecture, une case fusionnée comptant pour une.
test("nextCell follows the reading order, skips pictures and stops at the last cell", () => {
  const p = gridFixture();
  expect(nextCell(p, "a")).toBe("c");
  expect(nextCell(p, "c")).toBe("d");
  expect(nextCell(p, "d")).toBe("f");
  expect(nextCell(p, "f")).toBeNull();
  expect(nextCell(p, "f", true)).toBe("d");
  expect(nextCell(p, "c", true)).toBe("a");
  expect(nextCell(p, "a", true)).toBeNull();
  expect(nextCell(tableFixture(), "z")).toBeNull();
});

// Cellules copiées dans un tableur : une valeur par case à partir de la case en cours, sans déborder.
test("pasteCells fills the cells from the current one and counts what does not fit", () => {
  const p = gridFixture();
  const out = pasteCells(p, "c", "Lundi\tMardi\r\nJeudi\tVendredi\r\n")!;
  expect(textOf(out.page, "c")).toEqual(["Lundi"]);
  expect(textOf(out.page, "f")).toEqual(["Jeudi"]);
  // « Mardi » et « Vendredi » dépassent à droite du tableau.
  expect(out.ignored).toBe(2);
  const all = pasteCells(p, "a", "1\t2\n3\t\t4")!;
  expect([textOf(all.page, "a"), textOf(all.page, "c"), textOf(all.page, "d"), textOf(all.page, "f")]).toEqual([["1"], ["2"], ["3"], ["4"]]);
  // Une case vide du tableur ne vide rien ; la case pictogramme ne reçoit pas de texte (vide ici : rien de perdu).
  expect(all.ignored).toBe(0);
  expect(pasteCells(p, "a", "x\ty\tz")!.ignored).toBe(1);
  // Sans tabulation : collé comme un texte ordinaire.
  expect(pasteCells(p, "a", "Lundi\nMardi")).toBeNull();
  expect(pasteCells(tableFixture(), "z", "a\tb")).toBeNull();
});

// Après une case modifiée seule, un simple clic sur une autre case du même tableau la sélectionne seule (on est
// entré dans le tableau) : la barre du tableau la suit, sans second double-clic.
test("barCell shows the table bar for a cell clicked inside the entered table", () => {
  const p = gridFixture();
  expect(barCell(p, ["c"], "c", ["g"])).toBe("c");
  expect(barCell(p, ["d"], null, ["g"])).toBe("d");
  expect(barCell(p, ["d"], null, [])).toBeNull();
  expect(barCell(p, ["t"], null, ["g"])).toBeNull();
  expect(barCell(p, ["c", "d"], null, ["g"])).toBeNull();
});

// 3 × 3, avec « e » fusionnée sur deux colonnes de la ligne du milieu :
//  a b c
//  e e f
//  g h i
const grid3: TableProps = {
  cols: [1, 1, 1],
  rows: [1, 1, 1],
  cells: [cell("a", 0, 0), cell("b", 1, 0), cell("c", 2, 0), cell("e", 0, 1, 2, 1), cell("f", 2, 1), cell("g", 0, 2), cell("h", 1, 2), cell("i", 2, 2)],
  border: null,
};

test("cellRangeIds closes the rectangle over merged cells, the first cell first", () => {
  expect(cellRangeIds(grid3, "b", "c")).toEqual(["b", "c"]);
  // De « b » à « h » : la case fusionnée « e » dépasse à gauche, le rectangle s'élargit.
  expect(cellRangeIds(grid3, "h", "b")).toEqual(["h", "a", "b", "e", "g"]);
  expect(isRect(grid3, ["a", "b", "e", "g", "h"])).toBe(true);
  expect(isRect(grid3, ["b", "h"])).toBe(false);
});

test("lineCells takes a whole column or row", () => {
  expect(lineCells(grid3, "col", 2)).toEqual(["c", "f", "i"]);
  expect(lineCells(grid3, "col", 1)).toEqual(["a", "b", "e", "g", "h"]);
  expect(lineCells(grid3, "row", 1)).toEqual(["e", "f"]);
});

test("cellRange is the table of a choice of several cells only", () => {
  const els: Element[] = [..."abc".split("").map((id) => ({ id, frame, locked: false, zone: false, group: "g", kind: { type: "Text", content: { paragraphs: [] }, style: { font: "Andika", size_pt: 14, color: "#222222", align: "Left" }, prompt: null } }) as Element)];
  const t: Element = { id: "t", frame, locked: false, zone: false, group: "g", kind: { type: "Table", cols: [1, 1, 1], rows: [1], cells: [cell("a", 0, 0), cell("b", 1, 0), cell("c", 2, 0)], border: null } };
  const page = { elements: [...els, t] } as unknown as Page;
  expect(cellRange(page, ["a", "b"])?.id).toBe("t");
  expect(cellRange(page, ["a"])).toBeUndefined();
  expect(cellRange(page, ["a", "t"])).toBeUndefined();
});

test("moveSeparator trades size between the two neighbours only, never under 5 mm", () => {
  expect(moveSeparator([1, 1, 1], 90, 1, 10)).toEqual([40, 20, 30]);
  expect(moveSeparator([1, 1, 1], 90, 2, -100)).toEqual([30, 5, 55]);
  expect(moveSeparator([1, 1, 1], 90, 1, 100)).toEqual([55, 5, 30]);
  // Une colonne déjà plus étroite que 5 mm ne rétrécit plus, mais peut s'élargir.
  expect(moveSeparator([2, 88], 90, 1, -1)).toEqual([2, 88]);
  expect(moveSeparator([2, 88], 90, 1, 3)).toEqual([5, 85]);
});

test("withSizes replaces the cells along new column sizes", () => {
  const text = (id: string): Element => ({ id, frame, locked: false, zone: false, group: "g", kind: { type: "Text", content: { paragraphs: [] }, style: { font: "Andika", size_pt: 14, color: "#222222", align: "Left" }, prompt: null } });
  const t: Element = { id: "t", frame: { ...frame, w_mm: 30 }, locked: false, zone: false, group: "g", kind: { type: "Table", cols: [1, 1], rows: [1], cells: [cell("a", 0, 0), cell("b", 1, 0)], border: null } };
  const page = withSizes({ elements: [text("a"), text("b"), t] } as unknown as Page, "t", { cols: [10, 20] });
  expect(page.elements.find((e) => e.id === "b")!.frame).toMatchObject({ x_mm: 10, w_mm: 20 });
  expect(equalSizes([10, 20])).toBe(false);
  expect(equalSizes([15, 15.0001])).toBe(true);
});

test("insertAt and removalCells find a cell on a separation", () => {
  expect(insertAt(grid3, "col", 0)).toEqual({ cell: "a", after: false });
  expect(insertAt(grid3, "col", 3)).toEqual({ cell: "c", after: true });
  expect(insertAt(grid3, "row", 2)).toEqual({ cell: "e", after: true });
  // « Ligne au-dessus » : la nouvelle ligne copie celle qu'on a choisie, pas celle d'au-dessus.
  expect(insertAt(grid3, "row", 2, true)).toEqual({ cell: "g", after: false });
  const covered: TableProps = { cols: [1, 1], rows: [1], cells: [cell("x", 0, 0, 2, 1)], border: null };
  expect(insertAt(covered, "col", 1)).toBeNull();
  expect(removalCells(grid3, "row", 0, 2)).toEqual(["e", "a"]);
  expect(removalCells(grid3, "col", 1, 3)).toEqual(["c", "b"]);
});

test("cellAt finds the cell by its place in the grid, around a small picture too", () => {
  const t: Element = { id: "t", frame: { x_mm: 10, y_mm: 10, w_mm: 30, h_mm: 20, rotation_deg: 0 }, locked: false, zone: false, group: "g", kind: { type: "Table", ...grid3 } };
  const page = { elements: [t] } as unknown as Page;
  // « e » est fusionnée sur les deux premières colonnes de la ligne du milieu (y de 16,67 à 23,33).
  expect(cellAt(page, 11, 20)).toBe("e");
  expect(cellAt(page, 25, 20)).toBe("e");
  expect(cellAt(page, 35, 12)).toBe("c");
  expect(cellAt(page, 5, 20)).toBeNull();
  expect(cellAt({ elements: [{ ...t, locked: true }] } as unknown as Page, 25, 20)).toBeNull();
});

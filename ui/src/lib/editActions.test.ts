import { expect, test } from "vitest";
import { editor } from "./docStore.svelte";
import { copySelection, paste } from "./editActions";
import { newDocument } from "./factory";
import type { Document, Element } from "./types";

test("a photo pasted into another document brings its image with it", () => {
  const meta = { id: "img1", width_px: 40, height_px: 30, mime: "Jpeg" as const };
  const doc: Document = { ...newDocument("source"), assets: { img1: meta } };
  doc.pages[0].elements.push({
    id: "ph",
    frame: { x_mm: 10, y_mm: 10, w_mm: 40, h_mm: 30, rotation_deg: 0 },
    locked: false,
    zone: false,
    kind: { type: "Photo", asset: "img1", crop: { scale: 1, center_x: 0.5, center_y: 0.5 }, corner_radius_mm: 0, border: null, shadow: false },
  });
  editor.reset(doc, null);
  editor.selection = ["ph"];
  copySelection();
  editor.reset(newDocument("autre"), null);
  paste();
  expect(editor.page.elements).toHaveLength(1);
  expect(editor.doc.assets.img1).toEqual(meta);
});

test("groupSelection then ungroupSelection restores ungrouped elements in one undo step each", async () => {
  const { groupSelection, ungroupSelection } = await import("./editActions");
  const { textElement } = await import("./factory");
  const doc = newDocument("g");
  const a = textElement({ x_mm: 0, y_mm: 0, w_mm: 10, h_mm: 10, rotation_deg: 0 });
  const b = textElement({ x_mm: 20, y_mm: 0, w_mm: 10, h_mm: 10, rotation_deg: 0 });
  doc.pages[0].elements.push(a, b);
  editor.reset(doc, null);
  editor.selection = [a.id, b.id];
  groupSelection();
  const g = editor.page.elements[0].group;
  expect(g).toBeTruthy();
  expect(editor.page.elements[1].group).toBe(g);
  ungroupSelection();
  expect(editor.page.elements.every((e) => !e.group)).toBe(true);
  editor.undo();
  expect(editor.page.elements[0].group).toBe(g);
  editor.undo();
  expect(editor.page.elements.every((e) => !e.group)).toBe(true);
});

test("a resize gesture on a group commits one history step", async () => {
  const { applyGroupTransform } = await import("./editActions");
  const { textElement } = await import("./factory");
  const doc = newDocument("t");
  const a = textElement({ x_mm: 10, y_mm: 10, w_mm: 20, h_mm: 10, rotation_deg: 0 });
  const b = textElement({ x_mm: 40, y_mm: 10, w_mm: 20, h_mm: 10, rotation_deg: 0 });
  doc.pages[0].elements.push({ ...a, group: "g" }, { ...b, group: "g" });
  editor.reset(doc, null);
  applyGroupTransform([a.id, b.id], { factor: 2, origin: { x_mm: 10, y_mm: 10 }, deg: 0, dx_mm: 0, dy_mm: 0 });
  const [ea, eb] = editor.page.elements;
  expect(ea.frame).toMatchObject({ x_mm: 10, w_mm: 40 });
  expect(eb.frame).toMatchObject({ x_mm: 70, w_mm: 40 });
  expect(ea.kind.type === "Text" && ea.kind.style.size_pt).toBe(28);
  editor.undo();
  expect(editor.page.elements[1].frame.x_mm).toBe(40);
  expect(editor.canUndo).toBe(false);
});

test("after a double-click, delete removes only the focused member and dissolves the pair", async () => {
  const { deleteSelection } = await import("./editActions");
  const { textElement } = await import("./factory");
  const doc = newDocument("f");
  const a = { ...textElement({ x_mm: 0, y_mm: 0, w_mm: 10, h_mm: 10, rotation_deg: 0 }), group: "g" };
  const b = { ...textElement({ x_mm: 20, y_mm: 0, w_mm: 10, h_mm: 10, rotation_deg: 0 }), group: "g" };
  doc.pages[0].elements.push(a, b);
  editor.reset(doc, null);
  editor.focusedMember = a.id;
  editor.selection = [a.id];
  deleteSelection();
  expect(editor.page.elements.map((e) => [e.id, e.group ?? null])).toEqual([[b.id, null]]);
  editor.focusedMember = null;
});

test("a picture stays square when its size is typed in the inspector", async () => {
  const { setSelectedFrame } = await import("./editActions");
  const { pictoElement } = await import("./pictos.svelte");
  const doc = newDocument("s");
  const fox = pictoElement(doc.pages[0], "1F98A");
  doc.pages[0].elements.push(fox);
  editor.reset(doc, null);
  editor.selection = [fox.id];
  setSelectedFrame("w_mm", 40);
  expect(editor.page.elements[0].frame).toMatchObject({ w_mm: 40, h_mm: 40 });
  setSelectedFrame("h_mm", 22);
  expect(editor.page.elements[0].frame).toMatchObject({ w_mm: 22, h_mm: 22 });
});

test("setBackground changes the current page only", async () => {
  const { setBackground } = await import("./editActions");
  const { newPage } = await import("./factory");
  const doc = newDocument("b");
  doc.pages.push(newPage());
  editor.reset(doc, null);
  editor.pageIndex = 1;
  setBackground({ color: "#d8bc8a", pattern: "Seyes" }, false);
  expect(editor.doc.pages.map((p) => p.background ?? null)).toEqual([null, { color: "#d8bc8a", pattern: "Seyes" }]);
});

test("apply to all pages is one undo step", async () => {
  const { setBackground } = await import("./editActions");
  const { newPage } = await import("./factory");
  const doc = newDocument("b");
  doc.pages.push(newPage(), newPage());
  editor.reset(doc, null);
  setBackground({ color: "#ffffff", pattern: "SmallSquares" }, true);
  expect(editor.doc.pages.every((p) => p.background?.pattern === "SmallSquares")).toBe(true);
  editor.undo();
  expect(editor.doc.pages.every((p) => !p.background)).toBe(true);
  expect(editor.canUndo).toBe(false);
});

function photoDoc(extra: Record<string, unknown> = {}) {
  const doc = newDocument("c");
  const photo = {
    id: "ph",
    frame: { x_mm: 20, y_mm: 30, w_mm: 80, h_mm: 60, rotation_deg: 0 },
    locked: false,
    zone: false,
    kind: { type: "Photo" as const, asset: null, crop: { scale: 1, center_x: 0.5, center_y: 0.5 }, corner_radius_mm: 0, border: null, shadow: false },
    ...extra,
  };
  doc.pages[0].elements.push(photo);
  editor.reset(doc, null);
  return photo;
}

test("caption is grouped below the photo", async () => {
  const { addCaption } = await import("./editActions");
  photoDoc();
  addCaption("ph");
  const [p, c] = editor.page.elements;
  expect(c.frame).toEqual({ x_mm: 20, y_mm: 92, w_mm: 80, h_mm: 10, rotation_deg: 0 });
  expect(c.kind.type === "Text" && [c.kind.style.font, c.kind.style.size_pt, c.kind.style.align, c.kind.prompt]).toEqual(["Andika", 12, "Center", "Légende…"]);
  expect(p.group).toBeTruthy();
  expect(c.group).toBe(p.group);
  expect(editor.selection).toEqual([c.id]);
  expect(editor.editingText).toBe(c.id);
  editor.editingText = null;
  editor.focusedMember = null;
});

test("caption joins the photo's existing group", async () => {
  const { addCaption } = await import("./editActions");
  photoDoc({ group: "g" });
  addCaption("ph");
  expect(editor.page.elements.map((e) => e.group)).toEqual(["g", "g"]);
  editor.editingText = null;
  editor.focusedMember = null;
});

test("a second click selects the existing caption", async () => {
  const { addCaption } = await import("./editActions");
  photoDoc();
  addCaption("ph");
  const id = editor.page.elements[1].id;
  editor.editingText = null;
  editor.selection = ["ph"];
  addCaption("ph");
  expect(editor.page.elements).toHaveLength(2);
  expect(editor.selection).toEqual([id]);
  editor.editingText = null;
  editor.focusedMember = null;
});

test("grid cell caption is not grouped", async () => {
  const { addCaption } = await import("./editActions");
  photoDoc({ zone: true });
  editor.commit({ ...editor.doc, pages: [{ ...editor.page, grid: { cols: 1, rows: 1, margin_mm: 10, gap_mm: 4, cells: [{ element_id: "ph", col: 0, row: 0, col_span: 1, row_span: 1 }] } }] });
  addCaption("ph");
  expect(editor.page.elements.every((e) => !e.group)).toBe(true);
  expect(editor.page.elements).toHaveLength(2);
  editor.editingText = null;
});

function gridDoc() {
  const doc = newDocument("g");
  const cell = (id: string, y: number) => ({
    id,
    frame: { x_mm: 10, y_mm: y, w_mm: 90, h_mm: 76, rotation_deg: 0 },
    locked: false,
    zone: true,
    kind: { type: "Photo" as const, asset: null, crop: { scale: 1, center_x: 0.5, center_y: 0.5 }, corner_radius_mm: 0, border: null, shadow: false },
  });
  doc.pages[0].elements.push(cell("top", 130), cell("bottom", 211));
  doc.pages[0].grid = { cols: 1, rows: 2, margin_mm: 10, gap_mm: 4, cells: [{ element_id: "top", col: 0, row: 0, col_span: 1, row_span: 1 }, { element_id: "bottom", col: 0, row: 1, col_span: 1, row_span: 1 }] };
  editor.reset(doc, null);
}

test("a grid cell caption is drawn above the cells and stays on the page", async () => {
  const { addCaption } = await import("./editActions");
  gridDoc();
  addCaption("top");
  expect(editor.page.elements.at(-1)!.kind.type).toBe("Text");
  editor.editingText = null;
  addCaption("bottom");
  const c = editor.page.elements.at(-1)!;
  expect(c.frame.y_mm + c.frame.h_mm).toBeLessThanOrEqual(297 - 2);
  editor.editingText = null;
  // Recliquer sélectionne la légende déjà posée sur une case de grille.
  addCaption("bottom");
  expect(editor.page.elements).toHaveLength(4);
  expect(editor.selection).toEqual([c.id]);
  editor.editingText = null;
  editor.focusedMember = null;
});

test("caption is still found after photo and caption are enlarged together", async () => {
  const { addCaption, applyGroupTransform } = await import("./editActions");
  photoDoc();
  addCaption("ph");
  editor.editingText = null;
  editor.focusedMember = null;
  const ids = editor.page.elements.map((e) => e.id);
  applyGroupTransform(ids, { dx_mm: 0, dy_mm: 0, factor: 1.5, origin: { x_mm: 20, y_mm: 30 }, deg: 0 });
  editor.selection = ["ph"];
  addCaption("ph");
  expect(editor.page.elements).toHaveLength(2);
  expect(editor.selection).toEqual([ids[1]]);
  editor.focusedMember = null;
});

test("setFrameImage puts a library photo behind the selected text, in one undo step", async () => {
  const { setFrameImage } = await import("./editActions");
  const { textElement } = await import("./factory");
  const meta = { id: "lbl", width_px: 300, height_px: 100, mime: "Png" as const };
  const doc = newDocument("étiquettes");
  const t = textElement({ x_mm: 0, y_mm: 0, w_mm: 60, h_mm: 20, rotation_deg: 0 });
  doc.pages[0].elements.push(t);
  editor.reset(doc, null);
  editor.selection = [t.id];
  setFrameImage(meta);
  const k = editor.page.elements[0].kind;
  expect(k.type === "Text" && k.frame?.image).toBe("lbl");
  expect(editor.doc.assets.lbl).toEqual(meta);
  setFrameImage(null);
  const k2 = editor.page.elements[0].kind;
  expect(k2.type === "Text" && k2.frame).toBeNull();
  editor.undo();
  const k3 = editor.page.elements[0].kind;
  expect(k3.type === "Text" && k3.frame?.image).toBe("lbl");
});

test("clicking the same picture twice puts the second beside the first, not hidden under it", async () => {
  const { usePhoto } = await import("./editActions");
  editor.reset(newDocument("clics"), null);
  const meta = { id: "vache", width_px: 2000, height_px: 2263, mime: "Png" as const };
  usePhoto(meta);
  usePhoto(meta);
  const [a, b] = editor.page.elements.map((e) => e.frame);
  expect(b.x_mm - a.x_mm).toBe(8);
  expect(b.y_mm - a.y_mm).toBe(8);
});

test("ajouter plusieurs images : la première remplace la photo choisie (Remplacer), les autres s'ajoutent", async () => {
  const { useImages, usePhoto } = await import("./editActions");
  editor.reset(newDocument("plusieurs"), null);
  const m = (id: string) => ({ id, width_px: 400, height_px: 300, mime: "Jpeg" as const });
  usePhoto(m("ancienne"));
  editor.replacingPhoto = true;
  useImages([m("a"), m("b"), m("c")]);
  const assets = editor.page.elements.map((e) => (e.kind.type === "Photo" ? e.kind.asset : null));
  expect(assets).toEqual(["a", "b", "c"]);
  expect(editor.replacingPhoto).toBe(false);
  editor.replacingPhoto = false;
});

test("a quarter turn turns one element in place, and a group around its centre", async () => {
  const { rotateSelection } = await import("./editActions");
  const shape = (id: string, x: number, group?: string): Element => ({
    id,
    frame: { x_mm: x, y_mm: 10, w_mm: 20, h_mm: 10, rotation_deg: 0 },
    locked: false,
    zone: false,
    ...(group ? { group } : {}),
    kind: { type: "Shape", shape: "Rect", fill: "#ffffff", stroke: null, corner_radius_mm: 0 },
  });
  const doc = newDocument("tourner");
  doc.pages[0].elements = [shape("a", 10), shape("b", 100, "g"), shape("c", 140, "g")];
  editor.reset(doc, null);
  editor.selection = ["a"];
  rotateSelection(90);
  expect(editor.page.elements[0].frame).toMatchObject({ x_mm: 10, y_mm: 10, rotation_deg: 90 });
  rotateSelection(-90);
  rotateSelection(-90);
  expect(editor.page.elements[0].frame.rotation_deg).toBe(-90);
  // Le groupe tourne autour de son centre (x 130) : les deux blocs passent l'un sous l'autre.
  editor.selection = ["b", "c"];
  rotateSelection(90);
  const [b, c] = editor.page.elements.slice(1).map((e) => e.frame);
  expect(b.x_mm).toBeCloseTo(c.x_mm, 1);
  expect(c.y_mm - b.y_mm).toBeCloseTo(40, 1);
  expect(b.rotation_deg).toBe(90);
});

test("the caption of a turned photo goes under the photo as it shows, not over it", async () => {
  const { addCaption } = await import("./editActions");
  const doc = newDocument("légende");
  // Photo de 80 × 40 tournée d'un quart de tour : à l'écran, 40 de large et 80 de haut, de y 100 à 180.
  doc.pages[0].elements.push({
    id: "ph",
    frame: { x_mm: 60, y_mm: 120, w_mm: 80, h_mm: 40, rotation_deg: 90 },
    locked: false,
    zone: false,
    kind: { type: "Photo", asset: "img1", crop: { scale: 1, center_x: 0.5, center_y: 0.5 }, corner_radius_mm: 0, border: null, shadow: false },
  });
  editor.reset(doc, null);
  addCaption("ph");
  const caption = editor.page.elements.find((e) => e.kind.type === "Text")!;
  expect(caption.frame.y_mm).toBeGreaterThanOrEqual(180);
  expect(caption.frame).toMatchObject({ x_mm: 80, w_mm: 40, rotation_deg: 0 });
  // Un second clic retrouve cette légende au lieu d'en ajouter une autre.
  editor.editingText = null;
  addCaption("ph");
  expect(editor.page.elements.filter((e) => e.kind.type === "Text")).toHaveLength(1);
});

test("a size typed in Réglages keeps the proportions when asked, and a group grows as a whole", async () => {
  const { setSelectedFrame, setSelectionSize } = await import("./editActions");
  const box = (id: string, x: number, group?: string): Element => ({
    id,
    frame: { x_mm: x, y_mm: 10, w_mm: 40, h_mm: 20, rotation_deg: 0 },
    locked: false,
    zone: false,
    ...(group ? { group } : {}),
    kind: { type: "Shape", shape: "Rect", fill: "#ffffff", stroke: null, corner_radius_mm: 0 },
  });
  const doc = newDocument("taille");
  doc.pages[0].elements = [box("a", 10), box("b", 100, "g"), box("c", 160, "g")];
  editor.reset(doc, null);
  editor.selection = ["a"];
  setSelectedFrame("w_mm", 80, true);
  expect(editor.page.elements[0].frame).toMatchObject({ w_mm: 80, h_mm: 40 });
  setSelectedFrame("h_mm", 10);
  expect(editor.page.elements[0].frame).toMatchObject({ w_mm: 80, h_mm: 10 });
  // Le groupe fait 100 mm de large (de 100 à 200) : à 50 mm, tout est deux fois plus petit.
  editor.selection = ["b", "c"];
  setSelectionSize("w_mm", 50);
  const [b, c] = editor.page.elements.slice(1).map((e) => e.frame);
  expect(b).toMatchObject({ x_mm: 100, w_mm: 20, h_mm: 10 });
  expect(c.x_mm).toBe(130);
});

test("undoing a table merge brings back the text of every cell", async () => {
  const { runOnPage } = await import("./editActions");
  const { textElement } = await import("./factory");
  const doc = newDocument("tableau");
  const cells = ["Lundi", "Mardi"].map((text, i) => {
    const e = textElement({ x_mm: 10 + 20 * i, y_mm: 10, w_mm: 20, h_mm: 10, rotation_deg: 0 });
    if (e.kind.type === "Text") e.kind.content = { paragraphs: [{ align: null, runs: [{ text, bold: false, italic: false, underline: false, color: null, font: null, size_pt: null }] }] };
    return e;
  });
  doc.pages[0].elements.push(...cells);
  editor.reset(doc, null);
  const before = JSON.parse(JSON.stringify(editor.page));
  // Ce que rend le moteur (carnet_core::table::merge) : une case qui réunit les deux textes.
  await runOnPage(async (p) => {
    const [a, b] = p.elements;
    const kind = a.kind.type === "Text" && b.kind.type === "Text" ? { ...a.kind, content: { paragraphs: [...a.kind.content.paragraphs, ...b.kind.content.paragraphs] } } : a.kind;
    return { ...p, elements: [{ ...a, kind, frame: { ...a.frame, w_mm: 40 } }] };
  });
  expect(editor.page.elements).toHaveLength(1);
  editor.undo();
  expect(editor.page).toEqual(before);
});

test("one step forward is one undo step, and a step that changes nothing adds none", async () => {
  const { bringSelection, canBringSelection } = await import("./editActions");
  const { textElement } = await import("./factory");
  const doc = newDocument("o");
  const [a, b] = [0, 20].map((x) => textElement({ x_mm: x, y_mm: 0, w_mm: 10, h_mm: 10, rotation_deg: 0 }));
  doc.pages[0].elements.push(a, b);
  editor.reset(doc, null);
  editor.selection = [b.id];
  expect(canBringSelection("forward")).toBe(false);
  bringSelection("forward");
  expect(editor.canUndo).toBe(false);
  expect(canBringSelection("backward")).toBe(true);
  bringSelection("backward");
  expect(editor.page.elements.map((e) => e.id)).toEqual([b.id, a.id]);
  editor.undo();
  expect(editor.page.elements.map((e) => e.id)).toEqual([a.id, b.id]);
  expect(editor.canUndo).toBe(false);
});

test("Suppr sur un élément verrouillé dit où le déverrouiller", async () => {
  const { deleteSelection } = await import("./editActions");
  const { fr } = await import("./i18n/fr");
  const { textElement } = await import("./factory");
  const doc = newDocument();
  const el = { ...textElement({ x_mm: 0, y_mm: 0, w_mm: 10, h_mm: 10, rotation_deg: 0 }), locked: true };
  doc.pages[0].elements.push(el);
  editor.reset(doc, null);
  editor.notice = null;
  editor.selection = [el.id];
  deleteSelection();
  expect(editor.page.elements).toHaveLength(1);
  expect(editor.notice).toBe(fr.lockedNoDelete);
  expect(fr.lockedNoDelete).toContain(`« ${fr.unlock} »`);
});

// Le calcul des cadres d'un geste de groupe sert pendant le geste (flèches accrochées en direct) et à la fin.
import { applyGroupTransform, groupTransformElements } from "./editActions";
import { shapeElement } from "./factory";
test("groupTransformElements gives the frames applyGroupTransform commits", () => {
  editor.reset(newDocument(), null);
  const a = { ...shapeElement(editor.page, "Rect"), frame: { x_mm: 10, y_mm: 10, w_mm: 20, h_mm: 10, rotation_deg: 0 } };
  const b = { ...shapeElement(editor.page, "Ellipse"), frame: { x_mm: 50, y_mm: 30, w_mm: 10, h_mm: 10, rotation_deg: 0 } };
  editor.updatePage((p) => ({ ...p, elements: [a, b] }));
  for (const t of [
    { dx_mm: 5, dy_mm: -3, factor: 1, origin: { x_mm: 0, y_mm: 0 }, deg: 0, center: { x_mm: 35, y_mm: 25 } },
    { dx_mm: 0, dy_mm: 0, factor: 1.5, origin: { x_mm: 10, y_mm: 10 }, deg: 0, center: { x_mm: 35, y_mm: 25 } },
    { dx_mm: 0, dy_mm: 0, factor: 1, origin: { x_mm: 10, y_mm: 10 }, deg: 30, center: { x_mm: 35, y_mm: 25 } },
  ]) {
    const before = editor.page.elements;
    const live = groupTransformElements(before, [a.id, b.id], t);
    applyGroupTransform([a.id, b.id], t);
    expect(live.map((e) => e.frame)).toEqual(editor.page.elements.map((e) => e.frame));
    editor.undo();
  }
});

// Plusieurs cases d'un tableau choisies ensemble : réglées comme une seule, vidées sans quitter la grille.
test("a choice of table cells is set and emptied together, and never leaves the table", async () => {
  const { deleteSelection, duplicateSelection, groupSelection } = await import("./editActions");
  const { updateTextStyle } = await import("./elementEdit");
  const frame = { x_mm: 0, y_mm: 0, w_mm: 10, h_mm: 10, rotation_deg: 0 };
  const cell = (id: string, text: string): Element => ({
    id,
    frame,
    locked: false,
    zone: false,
    group: "g",
    kind: { type: "Text", content: { paragraphs: [{ align: null, runs: [{ text, bold: false, italic: false, underline: false, color: null, font: null, size_pt: null }] }] }, style: { font: "Andika", size_pt: 14, color: "#222222", align: "Left" }, prompt: null },
  });
  const table: Element = {
    id: "t",
    frame: { ...frame, w_mm: 30 },
    locked: false,
    zone: false,
    group: "g",
    kind: { type: "Table", cols: [1, 1, 1], rows: [1], cells: ["a", "b", "c"].map((id, col) => ({ element_id: id, col, row: 0, col_span: 1, row_span: 1 })), border: null },
  };
  const doc = newDocument("t");
  doc.pages[0].elements = [cell("a", "Lun"), cell("b", "Mar"), cell("c", "Mer"), table];
  editor.reset(doc, null);
  editor.insideGroup = ["g"];
  editor.selection = ["a", "b"];
  expect(editor.selected?.id).toBe("a");
  updateTextStyle({ size_pt: 28 });
  const size = (id: string) => {
    const e = editor.page.elements.find((x) => x.id === id)!;
    return e.kind.type === "Text" ? e.kind.style.size_pt : null;
  };
  expect([size("a"), size("b"), size("c")]).toEqual([28, 28, 14]);
  const count = editor.page.elements.length;
  duplicateSelection();
  groupSelection();
  expect(editor.page.elements.length).toBe(count);
  expect(editor.page.elements.every((e) => e.group === "g")).toBe(true);
  deleteSelection();
  const blank = (id: string) => {
    const e = editor.page.elements.find((x) => x.id === id)!;
    return e.kind.type === "Text" && e.kind.content.paragraphs.length === 0;
  };
  expect([blank("a"), blank("b"), blank("c")]).toEqual([true, true, false]);
  expect(editor.page.elements.length).toBe(count);
});

test("a table is one object: ungrouping leaves it whole", async () => {
  const { ungroupSelection } = await import("./editActions");
  const frame = { x_mm: 0, y_mm: 0, w_mm: 10, h_mm: 10, rotation_deg: 0 };
  const cell: Element = { id: "a", frame, locked: false, zone: false, group: "g", kind: { type: "Text", content: { paragraphs: [] }, style: { font: "Andika", size_pt: 14, color: "#222222", align: "Left" }, prompt: null } };
  const table: Element = { id: "t", frame, locked: false, zone: false, group: "g", kind: { type: "Table", cols: [1], rows: [1], cells: [{ element_id: "a", col: 0, row: 0, col_span: 1, row_span: 1 }], border: null } };
  const doc = newDocument("t");
  doc.pages[0].elements = [cell, table];
  editor.reset(doc, null);
  editor.selection = ["a", "t"];
  ungroupSelection();
  expect(editor.page.elements.map((e) => [e.id, e.group])).toEqual([["a", "g"], ["t", "g"]]);
  expect(editor.canUndo).toBe(false);
});

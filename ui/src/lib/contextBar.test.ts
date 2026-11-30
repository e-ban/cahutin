import { expect, test } from "vitest";
import { placeContextBar, placeTableBar } from "./contextBar";

const viewport = { left: 0, top: 0, width: 1000, height: 700 };
const bar = { width: 300, height: 40 };

test("placeContextBar above when there is room", () => {
  const p = placeContextBar({ left: 400, top: 300, width: 200, height: 100 }, bar, viewport);
  expect(p).toEqual({ left: 350, top: 252 });
});

test("placeContextBar below when the target touches the top", () => {
  const p = placeContextBar({ left: 400, top: 20, width: 200, height: 100 }, bar, viewport);
  expect(p.top).toBe(128);
});

test("placeContextBar stays inside the viewport for a huge target", () => {
  const p = placeContextBar({ left: 100, top: -50, width: 800, height: 900 }, bar, viewport);
  expect(p.top).toBe(8);
  expect(p.left).toBe(350);
});

test("placeContextBar clamps horizontally", () => {
  expect(placeContextBar({ left: 0, top: 300, width: 40, height: 40 }, bar, viewport).left).toBe(8);
  expect(placeContextBar({ left: 980, top: 300, width: 40, height: 40 }, bar, viewport).left).toBe(692);
});

test("a larger gap above the element does not widen the viewport margin", () => {
  // Écart de 44 px (poignée de rotation) : la marge avec le bord de la zone visible reste de 8 px.
  expect(placeContextBar({ left: 100, top: -50, width: 800, height: 900 }, bar, viewport, 44).top).toBe(8);
  expect(placeContextBar({ left: 400, top: 100, width: 200, height: 100 }, bar, viewport, 44).top).toBe(16);
  expect(placeContextBar({ left: 0, top: 300, width: 40, height: 40 }, bar, viewport, 44).left).toBe(8);
});

test("the bar goes below when, above, it would hide another element (a caption over a bubble)", () => {
  const target = { left: 400, top: 300, width: 200, height: 100 };
  const caption = { left: 380, top: 250, width: 240, height: 20 };
  expect(placeContextBar(target, bar, viewport, 8, 8, [caption]).top).toBe(408);
});

test("the bar stays above when below would hide more", () => {
  const target = { left: 400, top: 300, width: 200, height: 100 };
  const small = { left: 380, top: 255, width: 20, height: 10 };
  const big = { left: 300, top: 410, width: 400, height: 60 };
  expect(placeContextBar(target, bar, viewport, 8, 8, [small, big]).top).toBe(252);
});

test("an element around the selection (a page frame, a background) is not something to avoid", () => {
  const target = { left: 400, top: 300, width: 200, height: 100 };
  const frame = { left: 0, top: 0, width: 1000, height: 700 };
  expect(placeContextBar(target, bar, viewport, 8, 8, [frame]).top).toBe(252);
});

test("below, its own gap is used (handles and notices under the element, no rotation handle)", () => {
  const target = { left: 400, top: 300, width: 200, height: 100 };
  const caption = { left: 380, top: 230, width: 240, height: 40 };
  expect(placeContextBar(target, bar, viewport, 44, 8, [caption], 30).top).toBe(430);
});

test("the bar never covers what it must avoid (the table bar), and stacks against it when hemmed in", () => {
  // Case de la dernière ligne, en haut de l'écran : en dessous, la barre du tableau ; au-dessus, pas de place.
  const cell = { left: 400, top: 20, width: 200, height: 80 };
  const tableBar = { left: 300, top: 108, width: 400, height: 36 };
  const p = placeContextBar(cell, bar, viewport, 8, 8, [], 8, [tableBar]);
  expect(p.top).toBe(148);
  // Avec de la place au-dessus, elle y va.
  const low = { left: 400, top: 300, width: 200, height: 80 };
  expect(placeContextBar(low, bar, viewport, 8, 8, [], 8, [{ left: 300, top: 388, width: 400, height: 36 }]).top).toBe(252);
});

test("the bar avoids the table handles above a cell of the first row", () => {
  const cell = { left: 400, top: 300, width: 200, height: 80 };
  const handles = { left: 380, top: 276, width: 240, height: 24 };
  const p = placeContextBar(cell, bar, viewport, 8, 8, [], 8, [], [handles]);
  const box = { ...p, ...bar };
  expect(box.top + box.height <= handles.top || box.top >= handles.top + handles.height).toBe(true);
  expect(box.top + box.height <= cell.top || box.top >= cell.top + cell.height).toBe(true);
});

test("placeTableBar goes below the table, above it when there is no room, else at the bottom", () => {
  const tb = { width: 400, height: 36 };
  expect(placeTableBar({ left: 300, top: 100, width: 400, height: 200 }, tb, viewport)).toEqual({ left: 300, top: 308 });
  expect(placeTableBar({ left: 300, top: 400, width: 400, height: 280 }, tb, viewport, 24).top).toBe(400 - 24 - 8 - 36);
  expect(placeTableBar({ left: 300, top: 40, width: 400, height: 700 }, tb, viewport, 24).top).toBe(700 - 8 - 36);
});

test("in a table taller than the screen, the bar never covers the table bar, even across the handles", () => {
  // Le tableau dépasse : sa barre est en bas de l'écran ; la poignée de gauche court sur toute la hauteur.
  const cell = { left: 300, top: 560, width: 200, height: 80 };
  const tableBar = { left: 250, top: 656, width: 500, height: 36 };
  const leftHandles = { left: 276, top: -100, width: 24, height: 900 };
  const above = { left: 300, top: 470, width: 200, height: 80 };
  const p = placeContextBar(cell, bar, viewport, 8, 8, [above], 8, [tableBar], [leftHandles]);
  const box = { ...p, ...bar };
  expect(box.top + box.height <= tableBar.top || box.top >= tableBar.top + tableBar.height).toBe(true);
  expect(box.top >= 8 && box.top + box.height <= 692).toBe(true);
});

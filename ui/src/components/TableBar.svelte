<script lang="ts">
  // Barre du tableau où l'on est entré (une case, ou plusieurs choisies en glissant ou par une poignée), posée sous
  // le tableau : lignes, colonnes, fusion, tailles égales et contenu. La barre flottante des cases (texte, fond) se
  // place ailleurs : elle évite cette barre (lib/barStack).
  import { tick } from "svelte";
  import Icon from "./Icon.svelte";
  import { tableInsertCol, tableInsertRow, tableMerge, tableRemoveCol, tableRemoveRow, tableSetCell, tableSplit } from "../lib/api";
  import { barStack, sameBox } from "../lib/barStack.svelte";
  import { settings } from "../lib/settings.svelte";
  import { placeTableBar, selectionBox } from "../lib/contextBar";
  import { editor } from "../lib/docStore.svelte";
  import { runOnPage } from "../lib/editActions";
  import { fr } from "../lib/i18n/fr";
  import { barCell, cellRect, equalSizes, insertAt, isRect, removalCells, TABLE_HANDLES_PX, tableOf, withSizes } from "../lib/table";
  import type { CellContent, GridCell, Page } from "../lib/types";

  let { pageEl, stageEl }: { pageEl: HTMLElement | undefined; stageEl: HTMLElement | undefined } = $props();

  /** Image d'une case passée en pictogramme, à remplacer dans le tiroir Décors. */
  const DEFAULT_PICTO = "2B50";

  let barEl = $state<HTMLElement>();
  let pos = $state<{ left: number; top: number } | null>(null);
  let maxWidth = $state(900);
  /** Icônes seules : préférence de la barre principale, ou d'office quand les outils ne tiennent pas sur une ligne. */
  let autoCompact = $state(false);
  const compact = $derived(settings.compactToolbar || autoCompact);
  /** Nom d'un outil : court à côté de l'icône, complet dans la languette des icônes seules. */
  const name = (short: string, long: string) => (compact ? long : short);

  /** Les outils tiennent-ils sur une seule ligne ? (Comme la barre principale.) */
  function oneRow(bar: HTMLElement): boolean {
    const cs = getComputedStyle(bar);
    const inner = bar.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const tallest = Math.max(0, ...([...bar.children] as HTMLElement[]).map((k) => k.offsetHeight));
    return inner < tallest * 1.5;
  }

  const single = $derived(barCell(editor.page, editor.selection, editor.focusedMember, editor.inside));
  const range = $derived(editor.cellRange);
  const ids = $derived(single ? [single] : range ? editor.selection : []);
  const table = $derived(range ?? (single ? tableOf(editor.page, single) : undefined));
  const grid = $derived(table?.kind.type === "Table" && ids.length ? table.kind : null);
  const rect = $derived(grid ? cellRect(grid, ids) : null);
  const cell = $derived(single && grid ? grid.cells.find((c) => c.element_id === single) : undefined);
  const element = $derived(single ? editor.page.elements.find((e) => e.id === single) : undefined);
  const locked = $derived(!!table?.locked || editor.page.elements.some((e) => ids.includes(e.id) && e.locked));
  const visible = $derived(!!grid && !!rect && !locked && !editor.gesture && !editor.printing && !editor.proposing);

  /** Case voisine à droite ou en dessous, pour fusionner. */
  function neighbour(dir: "right" | "below"): GridCell | undefined {
    if (!grid || !cell) return undefined;
    return dir === "right"
      ? grid.cells.find((c) => c.col === cell.col + cell.col_span && c.row === cell.row)
      : grid.cells.find((c) => c.row === cell.row + cell.row_span && c.col === cell.col);
  }

  async function reposition() {
    await tick();
    const s = stageEl?.getBoundingClientRect();
    if (s) maxWidth = Math.floor(s.width - 16);
    await tick();
    if (!settings.compactToolbar && barEl) {
      if (autoCompact) {
        autoCompact = false;
        await tick();
      }
      if (barEl && !oneRow(barEl)) {
        autoCompact = true;
        await tick();
      }
    }
    const box = visible && pageEl && s && barEl && table ? selectionBox(pageEl, [table.id]) : null;
    if (!box || !s || !barEl) {
      pos = null;
      if (barStack.tableBar) barStack.tableBar = null;
      return;
    }
    const size = { width: barEl.offsetWidth, height: barEl.offsetHeight };
    pos = placeTableBar(box, size, { left: s.left, top: s.top, width: s.width, height: s.height }, TABLE_HANDLES_PX);
    const placed = { ...pos, ...size };
    if (!sameBox(barStack.tableBar, placed)) barStack.tableBar = placed;
  }

  $effect(() => {
    void [editor.doc, editor.selection, editor.effectiveZoom, editor.drawer, editor.inspectorOpen, visible, barEl, ids.length, settings.compactToolbar];
    reposition();
  });

  $effect(() => {
    const el = stageEl;
    if (!el) return;
    const onScroll = () => reposition();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      barStack.tableBar = null;
    };
  });

  // Une opération à la fois : un second clic pendant l'appel au moteur repartirait de l'ancienne page.
  let busy = $state(false);

  /** Fin de l'écriture d'abord : le texte tapé est enregistré avant que la page change. */
  async function run(op: (p: Page) => Promise<Page>) {
    if (busy) return;
    busy = true;
    try {
      editor.editingText = null;
      await tick();
      await runOnPage(op);
    } finally {
      busy = false;
    }
  }

  function setContent(content: CellContent) {
    const id = single;
    if (!id) return;
    // Le pictogramme et la photo se choisissent ensuite dans leur tiroir.
    run((p) => tableSetCell(p, id, content)).then(() => {
      if (content === "Photo") editor.openImages("photos");
      else if (content !== "Text") {
        editor.replacingPictos = true;
        editor.openImages("pictos");
      }
    });
  }

  /** Insère une ligne ou une colonne au bord du choix (`end` : en dessous ou à droite). */
  function insert(axis: "row" | "col", end: boolean) {
    if (!grid || !rect) return;
    const at = insertAt(grid, axis, axis === "row" ? (end ? rect.r1 : rect.r0) : end ? rect.c1 : rect.c0, !end);
    if (!at) return;
    run((p) => (axis === "row" ? tableInsertRow(p, at.cell, at.after) : tableInsertCol(p, at.cell, at.after)));
  }

  /** Retire les lignes (ou colonnes) que couvre le choix, de la dernière à la première. */
  function remove(axis: "row" | "col") {
    if (!grid || !rect) return;
    const cells = axis === "row" ? removalCells(grid, "row", rect.r0, rect.r1) : removalCells(grid, "col", rect.c0, rect.c1);
    run(async (p) => {
      for (const c of cells) p = await (axis === "row" ? tableRemoveRow(p, c) : tableRemoveCol(p, c));
      return p;
    });
  }

  const lines = (axis: "row" | "col") => (rect ? (axis === "row" ? rect.r1 - rect.r0 : rect.c1 - rect.c0) : 0);
  const rowsLabel = $derived(lines("row") > 1 ? fr.removeRows : fr.removeRow);
  const colsLabel = $derived(lines("col") > 1 ? fr.removeCols : fr.removeCol);
  const total = (axis: "row" | "col") => (grid ? (axis === "row" ? grid.rows.length : grid.cols.length) : 0);

  /** Fusionne le rectangle choisi : de sa case en haut à gauche à celle en bas à droite. */
  function mergeRange() {
    if (!grid || !rect || !isRect(grid, ids)) return;
    const at = (col: number, row: number) => grid.cells.find((c) => c.col <= col && col < c.col + c.col_span && c.row <= row && row < c.row + c.row_span);
    const [a, b] = [at(rect.c0, rect.r0), at(rect.c1 - 1, rect.r1 - 1)];
    if (a && b) run((p) => tableMerge(p, a.element_id, b.element_id)).then(() => (editor.selection = [a.element_id]));
  }

  const merge = (dir: "right" | "below") => {
    const other = neighbour(dir);
    const id = single;
    if (other && id) run((p) => tableMerge(p, id, other.element_id));
  };

  /** Colonnes (ou lignes) choisies, ou toutes s'il n'y en a qu'une. */
  function equalSpan(axis: "row" | "col"): [number, number] {
    const n = total(axis);
    if (!rect || lines(axis) < 2) return [0, n];
    return axis === "row" ? [rect.r0, rect.r1] : [rect.c0, rect.c1];
  }

  function equalized(axis: "row" | "col"): number[] | null {
    if (!grid) return null;
    const sizes = axis === "row" ? grid.rows : grid.cols;
    const [from, to] = equalSpan(axis);
    const part = sizes.slice(from, to);
    if (part.length < 2 || equalSizes(part)) return null;
    const each = part.reduce((a, b) => a + b, 0) / part.length;
    return sizes.map((s, i) => (i >= from && i < to ? each : s));
  }

  function equalize(axis: "row" | "col") {
    const sizes = equalized(axis);
    const id = table?.id;
    if (!sizes || !id) return;
    editor.updatePage((p) => withSizes(p, id, axis === "row" ? { rows: sizes } : { cols: sizes }));
  }

  const withCell = (op: (id: string) => (p: Page) => Promise<Page>) => () => single && run(op(single));
</script>

{#if visible && grid && rect}
  <div
    class="ctx"
    class:busy
    class:compact
    role="toolbar"
    tabindex="-1"
    aria-label={fr.tableBar}
    aria-busy={busy}
    bind:this={barEl}
    style:max-width="{maxWidth}px"
    style:left={pos ? `${pos.left}px` : "-9999px"}
    style:top={pos ? `${pos.top}px` : "-9999px"}
  >
    <div class="group">
      <button title={fr.rowAbove} aria-label={fr.rowAbove} onclick={() => insert("row", false)}><Icon name="rowAbove" /><span class="lbl">{name(fr.row, fr.rowAbove)}</span></button>
      <button title={fr.rowBelow} aria-label={fr.rowBelow} onclick={() => insert("row", true)}><Icon name="rowBelow" /><span class="lbl">{name(fr.row, fr.rowBelow)}</span></button>
      <button title={fr.colLeft} aria-label={fr.colLeft} onclick={() => insert("col", false)}><Icon name="colLeft" /><span class="lbl">{name(fr.col, fr.colLeft)}</span></button>
      <button title={fr.colRight} aria-label={fr.colRight} onclick={() => insert("col", true)}><Icon name="colRight" /><span class="lbl">{name(fr.col, fr.colRight)}</span></button>
    </div>
    <span class="sep"></span>
    <div class="group">
      <button title={rowsLabel} aria-label={rowsLabel} disabled={lines("row") >= total("row")} onclick={() => remove("row")}><Icon name="x" size={12} /><Icon name="rows" /><span class="lbl">{name(lines("row") > 1 ? fr.tableRows : fr.row, rowsLabel)}</span></button>
      <button title={colsLabel} aria-label={colsLabel} disabled={lines("col") >= total("col")} onclick={() => remove("col")}><Icon name="x" size={12} /><Icon name="cols" /><span class="lbl">{name(lines("col") > 1 ? fr.tableCols : fr.col, colsLabel)}</span></button>
    </div>
    <span class="sep"></span>
    <div class="group">
      {#if cell}
        <button title={fr.mergeRight} aria-label={fr.mergeRight} disabled={!neighbour("right")} onclick={() => merge("right")}><Icon name="cellMerge" /><Icon name="arrowRight" size={12} /><span class="lbl">{name(fr.mergeCells, fr.mergeRight)}</span></button>
        <button title={fr.mergeBelow} aria-label={fr.mergeBelow} disabled={!neighbour("below")} onclick={() => merge("below")}><Icon name="cellMerge" /><Icon name="arrowDown" size={12} /><span class="lbl">{name(fr.mergeCells, fr.mergeBelow)}</span></button>
        <button title={fr.splitCell} aria-label={fr.splitCell} disabled={cell.col_span === 1 && cell.row_span === 1} onclick={withCell((id) => (p) => tableSplit(p, id))}><Icon name="cellSplit" /><span class="lbl">{fr.splitCell}</span></button>
      {:else}
        <button class="main" title={isRect(grid, ids) ? fr.mergeCellsHint : fr.mergeNotRect} disabled={!isRect(grid, ids)} onclick={mergeRange}><Icon name="cellMerge" /><span class="lbl">{fr.mergeCells}</span></button>
      {/if}
    </div>
    <span class="sep"></span>
    <div class="group">
      <button title={fr.equalColsHint} aria-label={fr.equalCols} disabled={!equalized("col")} onclick={() => equalize("col")}><Icon name="equalCols" /><span class="lbl">{fr.equalCols}</span></button>
      <button title={fr.equalRowsHint} aria-label={fr.equalRows} disabled={!equalized("row")} onclick={() => equalize("row")}><Icon name="equalRows" /><span class="lbl">{fr.equalRows}</span></button>
    </div>
    {#if cell}
      <span class="sep"></span>
      <div class="group">
        <button class:on={element?.kind.type === "Text"} title={fr.cellText} aria-label={fr.cellText} onclick={() => setContent("Text")}><Icon name="text" /><span class="lbl">{fr.cellText}</span></button>
        <button class:on={element?.kind.type === "Image"} title={fr.cellPicto} aria-label={fr.cellPicto} onclick={() => setContent({ Picto: DEFAULT_PICTO })}><Icon name="picto" /><span class="lbl">{fr.cellPicto}</span></button>
        <button class:on={element?.kind.type === "Photo"} title={fr.cellPhoto} aria-label={fr.cellPhoto} onclick={() => setContent("Photo")}><Icon name="photo" /><span class="lbl">{fr.cellPhoto}</span></button>
      </div>
    {/if}
  </div>
{/if}

<style>
  .ctx {
    position: fixed;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2px;
    align-items: center;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 9px;
    box-shadow: 0 4px 14px var(--shadow);
    padding: 3px;
    z-index: 3500;
  }
  /* Une famille d'outils ne se coupe pas d'une ligne à l'autre. */
  .group {
    display: flex;
    gap: 2px;
    white-space: nowrap;
  }
  button {
    border-color: transparent;
    background: transparent;
    padding: 4px 8px;
  }
  button:not(:disabled):hover {
    background: var(--bg);
  }
  .on {
    background: var(--accent-soft);
  }
  .main:not(:disabled) {
    color: var(--accent);
  }
  .busy {
    opacity: 0.6;
    pointer-events: none;
  }
  /* L'espace entre l'icône et le nom écrit. */
  .ctx:not(.compact) .lbl::before,
  .main .lbl::before {
    content: "\00a0";
  }
  /* Icônes seules (comme la barre principale) : le nom paraît au survol dans une languette collée au bord de la
     barre, au-dessus de l'icône, sans rien déplacer. L'action principale garde son nom. */
  .compact button:not(.main) {
    position: relative;
  }
  .compact button:not(.main) > .lbl {
    position: absolute;
    bottom: calc(100% + 2px);
    left: 50%;
    transform: translateX(-50%);
    padding: 4px 10px 3px;
    border: 1px solid var(--line);
    border-bottom: 0;
    border-radius: 8px 8px 0 0;
    background: var(--surface);
    color: inherit;
    font-size: 13px;
    white-space: nowrap;
    pointer-events: none;
    box-shadow: 0 -3px 8px var(--shadow);
    visibility: hidden;
  }
  .compact button:not(.main):hover > .lbl,
  .compact button:not(.main):focus-visible > .lbl {
    visibility: visible;
    transition: visibility 0s var(--label-delay, 0s);
  }
  .sep {
    width: 1px;
    align-self: stretch;
    background: var(--line);
    margin: 3px 2px;
  }
</style>

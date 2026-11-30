<script lang="ts">
  // Poignées du tableau choisi (en entier, ou une ou plusieurs de ses cases) :
  // - la poignée du coin haut gauche choisit tout le tableau d'un clic, et le déplace si on la glisse ;
  // - glisser un trait intérieur change la taille des deux colonnes (ou lignes) qui le bordent ;
  // - au survol d'une colonne (d'une ligne), une poignée paraît au-dessus (à gauche) : un clic la choisit en entier ;
  // - le pointeur au-dessus du tableau près d'un trait (à gauche, pour les lignes) montre un seul « + » à cet
  //   endroit, et un repère dans le tableau : un clic y ajoute une colonne (une ligne).
  import { tick } from "svelte";
  import Icon from "./Icon.svelte";
  import { tableInsertCol, tableInsertRow } from "../lib/api";
  import { barStack } from "../lib/barStack.svelte";
  import { editor } from "../lib/docStore.svelte";
  import { runOnPage } from "../lib/editActions";
  import { fr } from "../lib/i18n/fr";
  import { activeTable, insertAt, lineCells, moveSeparator, selectedTable, TABLE_HANDLES_PX, withSizes } from "../lib/table";
  import { DRAG_DEAD_ZONE_PX } from "../lib/geometry";
  import type { Box } from "../lib/contextBar";

  let { pageEl, stageEl }: { pageEl: HTMLElement | undefined; stageEl: HTMLElement | undefined } = $props();

  /** Deux colonnes voisines à moins de 2 mm l'une de l'autre deviennent égales : on retrouve facilement l'égalité. */
  const SNAP_EQUAL_MM = 2;
  /** Distance (px) à un trait où son « + » paraît. */
  const PLUS_REACH_PX = 12;

  const table = $derived(activeTable(editor.page, editor.selection, editor.focusedMember, editor.inside));
  const grid = $derived(table?.kind.type === "Table" ? table.kind : null);

  let drag = $state<{ axis: "col" | "row"; k: number; from: number; sizes: number[]; len: number; pxPerMm: number; id: string } | null>(null);
  let move = $state<{ id: string; x: number; y: number; pxPerMm: number; moved: boolean } | null>(null);
  const visible = $derived(!!grid && !table!.locked && !editor.printing && !editor.proposing && !editor.cropping && (!editor.gesture || !!drag || !!move));

  /** Le tableau dans la zone visible (px, depuis son coin haut gauche) et les bords de ses colonnes et lignes. */
  let geo = $state<{ stage: Box; left: number; top: number; width: number; height: number; xs: number[]; ys: number[] } | null>(null);
  /** Le pointeur, par rapport au coin haut gauche du tableau (px) ; null hors de la fenêtre. */
  let pt = $state<{ x: number; y: number } | null>(null);

  const edgesPx = (sizes: number[], len: number) => {
    const total = sizes.reduce((a, b) => a + b, 0);
    let acc = 0;
    return [0, ...sizes.map((s) => (len * (acc += s)) / total)];
  };

  async function reposition() {
    await tick();
    const el = visible && pageEl && table ? pageEl.querySelector<HTMLElement>(`[data-id="${CSS.escape(table.id)}"]`) : null;
    const s = stageEl?.getBoundingClientRect();
    if (!el || !s || !grid) {
      geo = null;
      if (barStack.tableHandles.length) barStack.tableHandles = [];
      return;
    }
    const r = el.getBoundingClientRect();
    geo = { stage: { left: s.left, top: s.top, width: s.width, height: s.height }, left: r.left - s.left, top: r.top - s.top, width: r.width, height: r.height, xs: edgesPx(grid.cols, r.width), ys: edgesPx(grid.rows, r.height) };
    const P = TABLE_HANDLES_PX;
    // La bande au-dessus du tableau (poignée du coin, poignées de colonne, « + ») : la barre flottante l'évite si elle
    // peut. Pas celle de gauche, qui court sur toute la hauteur et l'écarterait loin de la case choisie.
    const boxes = [{ left: r.left - P, top: r.top - P, width: r.width + P, height: P }];
    if (JSON.stringify(boxes) !== JSON.stringify(barStack.tableHandles)) barStack.tableHandles = boxes;
  }

  $effect(() => {
    void [editor.doc, editor.selection, editor.effectiveZoom, editor.drawer, editor.inspectorOpen, visible];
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
      barStack.tableHandles = [];
    };
  });

  // Où est le pointeur par rapport au tableau : les poignées et le « + » le suivent.
  $effect(() => {
    if (!geo) return;
    const g = geo;
    const onMove = (ev: PointerEvent) => (pt = { x: ev.clientX - g.stage.left - g.left, y: ev.clientY - g.stage.top - g.top });
    const onOut = (ev: PointerEvent) => {
      if (!ev.relatedTarget) pt = null;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  });

  const P = TABLE_HANDLES_PX;
  /** Index de l'intervalle de `edges` qui contient `v`, ou -1. */
  const indexIn = (edges: number[], v: number) => edges.findIndex((e, i) => i < edges.length - 1 && v >= e && v < edges[i + 1]);
  const hoverCol = $derived(geo && pt && pt.y >= -P && pt.y <= geo.height ? indexIn(geo.xs, pt.x) : -1);
  const hoverRow = $derived(geo && pt && pt.x >= -P && pt.x <= geo.width ? indexIn(geo.ys, pt.y) : -1);
  /** Le trait dont le « + » paraît : le plus proche du pointeur, quand il est dans la bande au-dessus (à gauche). */
  function nearEdge(edges: number[], v: number): number {
    let best = -1;
    edges.forEach((e, k) => {
      if (Math.abs(v - e) <= PLUS_REACH_PX && (best < 0 || Math.abs(v - e) < Math.abs(v - edges[best]))) best = k;
    });
    return best;
  }
  // Pas de « + » sur le premier trait : le coin est à la poignée du tableau (la barre ajoute avant la première).
  const plusCol = $derived(geo && grid && pt && pt.y >= -P && pt.y < 0 && pt.x >= -PLUS_REACH_PX ? nearEdge(geo.xs, pt.x) : -1);
  const plusRow = $derived(geo && grid && pt && pt.x >= -P && pt.x < 0 && pt.y >= -PLUS_REACH_PX ? nearEdge(geo.ys, pt.y) : -1);

  function startDrag(ev: PointerEvent, axis: "col" | "row", k: number) {
    if (!table || !grid || !geo || ev.button !== 0) return;
    ev.preventDefault();
    ev.stopPropagation();
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
    editor.editingText = null;
    const len = axis === "col" ? table.frame.w_mm : table.frame.h_mm;
    const px = axis === "col" ? geo.width : geo.height;
    drag = { axis, k, from: axis === "col" ? ev.clientX : ev.clientY, sizes: [...(axis === "col" ? grid.cols : grid.rows)], len, pxPerMm: px / len, id: table.id };
    editor.gesture = true;
  }

  function moveDrag(ev: PointerEvent) {
    const d = drag;
    if (!d) return;
    const delta = ((d.axis === "col" ? ev.clientX : ev.clientY) - d.from) / d.pxPerMm;
    const mm = moveSeparator(d.sizes, d.len, d.k, delta);
    if (Math.abs(mm[d.k - 1] - mm[d.k]) < SNAP_EQUAL_MM) mm[d.k - 1] = mm[d.k] = (mm[d.k - 1] + mm[d.k]) / 2;
    const page = withSizes(editor.page, d.id, d.axis === "col" ? { cols: mm } : { rows: mm });
    editor.preview({ ...editor.doc, pages: editor.doc.pages.map((p, i) => (i === editor.pageIndex ? page : p)) });
  }

  function endDrag() {
    if (!drag) return;
    drag = null;
    editor.gesture = false;
    editor.endPreview();
  }

  /** Tout le tableau choisi (ses cases avec lui). */
  function pickTable() {
    if (!table?.group) return;
    const group = table.group;
    editor.editingText = null;
    editor.focusedMember = null;
    editor.insideGroup = [];
    editor.selection = editor.page.elements.filter((e) => e.group === group).map((e) => e.id);
  }

  // Poignée du coin : un clic choisit le tableau, un glisser le déplace (un seul pas d'annulation).
  function startMove(ev: PointerEvent) {
    if (!table || !geo || ev.button !== 0) return;
    ev.preventDefault();
    ev.stopPropagation();
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
    pickTable();
    move = { id: table.id, x: ev.clientX, y: ev.clientY, pxPerMm: geo.width / table.frame.w_mm, moved: false };
  }

  function moveTable(ev: PointerEvent) {
    const m = move;
    const t = m && editor.page.elements.find((e) => e.id === m.id);
    if (!m || !t?.group) return;
    const [dx, dy] = [ev.clientX - m.x, ev.clientY - m.y];
    if (!m.moved && Math.hypot(dx, dy) < DRAG_DEAD_ZONE_PX) return;
    if (!m.moved) {
      m.moved = true;
      editor.gesture = true;
    }
    const group = t.group;
    const [mx, my] = [dx / m.pxPerMm, dy / m.pxPerMm];
    const page = editor.doc.pages[editor.pageIndex];
    const base = editor.committed.pages[editor.pageIndex];
    const elements = page.elements.map((e) => {
      const b = base.elements.find((x) => x.id === e.id);
      return e.group === group && b ? { ...e, frame: { ...b.frame, x_mm: b.frame.x_mm + mx, y_mm: b.frame.y_mm + my } } : e;
    });
    editor.preview({ ...editor.doc, pages: editor.doc.pages.map((p, i) => (i === editor.pageIndex ? { ...p, elements } : p)) });
  }

  function endMove() {
    const m = move;
    if (!m) return;
    move = null;
    if (!m.moved) return;
    editor.gesture = false;
    editor.endPreview();
  }

  // Le tableau disparaît pendant un geste (Échap, annulation, autre page) : le geste s'arrête, rien ne reste bloqué.
  $effect(() => {
    if (drag && table?.id !== drag.id) endDrag();
    if (move && table?.id !== move.id) endMove();
  });

  /** Choisit toute la colonne (ou la ligne). */
  function pick(axis: "col" | "row", i: number) {
    if (!table?.group || !grid) return;
    editor.editingText = null;
    editor.focusedMember = null;
    editor.insideGroup = [table.group];
    editor.selection = lineCells(grid, axis, i);
  }

  let busy = false;
  async function add(axis: "col" | "row", k: number) {
    if (busy || !table || !grid) return;
    const at = insertAt(grid, axis, k);
    if (!at) return;
    busy = true;
    const whole = !!selectedTable(editor.page, editor.selection);
    const group = table.group;
    editor.editingText = null;
    try {
      await tick();
      await runOnPage((p) => (axis === "col" ? tableInsertCol(p, at.cell, at.after) : tableInsertRow(p, at.cell, at.after)));
      // Le tableau choisi en entier le reste, avec ses nouvelles cases.
      if (whole && group) editor.selection = editor.page.elements.filter((e) => e.group === group).map((e) => e.id);
    } finally {
      busy = false;
    }
  }

  /** La colonne (ou ligne) `i` est entièrement choisie. */
  const picked = (axis: "col" | "row", i: number) => {
    if (!grid || selectedTable(editor.page, editor.selection)) return false;
    const ids = lineCells(grid, axis, i);
    return ids.every((id) => editor.selection.includes(id));
  };

  /** Les cases choisies (pas tout le tableau) : leur place entière est entourée, même autour d'un pictogramme. */
  const chosen = $derived(grid && !selectedTable(editor.page, editor.selection) ? grid.cells.filter((c) => editor.selection.includes(c.element_id)) : []);
  const gesturing = $derived(!!drag || !!move?.moved);
</script>

{#if visible && geo && grid}
  {@const g = geo}
  <div class="clip" style:left="{g.stage.left}px" style:top="{g.stage.top}px" style:width="{g.stage.width}px" style:height="{g.stage.height}px">
    <div class="table" style:left="{g.left}px" style:top="{g.top}px" style:width="{g.width}px" style:height="{g.height}px">
      <!-- Cases choisies : entourées ; plusieurs ensemble, teintées aussi, pour voir le rectangle d'un coup d'oeil. -->
      {#each chosen as c (c.element_id)}
        <div class="chosen" class:many={chosen.length > 1} style:left="{g.xs[c.col]}px" style:top="{g.ys[c.row]}px" style:width="{g.xs[c.col + c.col_span] - g.xs[c.col]}px" style:height="{g.ys[c.row + c.row_span] - g.ys[c.row]}px"></div>
      {/each}
      <!-- Traits intérieurs : glisser pour changer la taille. -->
      {#if !move?.moved}
        {#each g.xs.slice(1, -1) as x, i (i)}
          <div
            class="sep col"
            class:active={drag?.axis === "col" && drag.k === i + 1}
            role="separator"
            aria-orientation="vertical"
            title={fr.resizeCol}
            style:left="{x}px"
            onpointerdown={(ev) => startDrag(ev, "col", i + 1)}
            onpointermove={moveDrag}
            onpointerup={endDrag}
            onpointercancel={endDrag}
            onlostpointercapture={endDrag}
          ></div>
        {/each}
        {#each g.ys.slice(1, -1) as y, i (i)}
          <div
            class="sep row"
            class:active={drag?.axis === "row" && drag.k === i + 1}
            role="separator"
            aria-orientation="horizontal"
            title={fr.resizeRow}
            style:top="{y}px"
            onpointerdown={(ev) => startDrag(ev, "row", i + 1)}
            onpointermove={moveDrag}
            onpointerup={endDrag}
            onpointercancel={endDrag}
            onlostpointercapture={endDrag}
          ></div>
        {/each}
      {/if}
      <!-- Poignée du coin : choisir tout le tableau, ou le déplacer. -->
      <button
        class="mover"
        class:picked={!!selectedTable(editor.page, editor.selection)}
        title={fr.tableMoveHint}
        aria-label={fr.tableMoveHint}
        style:left="{-P}px"
        style:top="{-P}px"
        style:width="{P - 4}px"
        style:height="{P - 4}px"
        onpointerdown={startMove}
        onpointermove={moveTable}
        onpointerup={endMove}
        onpointercancel={endMove}
        onlostpointercapture={endMove}><Icon name="move" size={14} /></button
      >
      {#if !gesturing}
        <!-- Poignées de la colonne et de la ligne survolées (et de celles qui sont choisies). -->
        {#each g.xs.slice(0, -1) as x, i (i)}
          {#if i === hoverCol || picked("col", i)}
            <button class="grip col" class:picked={picked("col", i)} title={fr.pickCol} aria-label={fr.pickCol} style:left="{x}px" style:width="{g.xs[i + 1] - x}px" style:top="{-P}px" style:height="{P - 6}px" onclick={() => pick("col", i)}><span></span></button>
          {/if}
        {/each}
        {#each g.ys.slice(0, -1) as y, i (i)}
          {#if i === hoverRow || picked("row", i)}
            <button class="grip row" class:picked={picked("row", i)} title={fr.pickRow} aria-label={fr.pickRow} style:top="{y}px" style:height="{g.ys[i + 1] - y}px" style:left="{-P}px" style:width="{P - 6}px" onclick={() => pick("row", i)}><span></span></button>
          {/if}
        {/each}
        <!-- Un seul « + », sur le trait visé, et le repère de ce qui sera ajouté. -->
        {#if plusCol > 0 && insertAt(grid, "col", plusCol)}
          <div class="guide col" style:left="{g.xs[plusCol]}px"></div>
          <button class="plus" title={fr.addColHere} aria-label={fr.addColHere} style:left="{g.xs[plusCol]}px" style:top="{-P / 2 - 3}px" onclick={() => add("col", plusCol)}><Icon name="add" size={12} /></button>
        {/if}
        {#if plusRow > 0 && insertAt(grid, "row", plusRow)}
          <div class="guide row" style:top="{g.ys[plusRow]}px"></div>
          <button class="plus" title={fr.addRowHere} aria-label={fr.addRowHere} style:top="{g.ys[plusRow]}px" style:left="{-P / 2 - 3}px" onclick={() => add("row", plusRow)}><Icon name="add" size={12} /></button>
        {/if}
      {/if}
    </div>
  </div>
{/if}

<style>
  .clip {
    position: fixed;
    overflow: hidden;
    pointer-events: none;
    z-index: 3200;
  }
  .table {
    position: absolute;
  }
  .table > * {
    pointer-events: auto;
  }
  .table > .chosen,
  .table > .guide {
    position: absolute;
    pointer-events: none;
  }
  .chosen {
    box-shadow: inset 0 0 0 2px var(--accent);
  }
  .chosen.many {
    background: color-mix(in srgb, var(--accent) 12%, transparent);
  }
  /* Repère de la colonne (ligne) que le « + » ajoutera. */
  .guide {
    border: 0 dashed var(--accent);
  }
  .guide.col {
    top: 0;
    bottom: 0;
    width: 0;
    border-left-width: 2px;
    margin-left: -1px;
  }
  .guide.row {
    left: 0;
    right: 0;
    height: 0;
    border-top-width: 2px;
    margin-top: -1px;
  }
  .sep {
    position: absolute;
    touch-action: none;
  }
  .sep.col {
    top: 0;
    bottom: 0;
    width: 9px;
    margin-left: -4.5px;
    cursor: col-resize;
  }
  .sep.row {
    left: 0;
    right: 0;
    height: 9px;
    margin-top: -4.5px;
    cursor: row-resize;
  }
  /* Le trait visé se colore : on voit ce qui va bouger. */
  .sep::after {
    content: "";
    position: absolute;
    background: var(--accent);
    opacity: 0;
    transition: opacity 0.1s;
  }
  .sep.col::after {
    top: 0;
    bottom: 0;
    left: 3.5px;
    width: 2px;
  }
  .sep.row::after {
    left: 0;
    right: 0;
    top: 3.5px;
    height: 2px;
  }
  .sep:hover::after,
  .sep.active::after {
    opacity: 1;
  }
  .mover {
    position: absolute;
    padding: 0;
    border: 1px solid var(--line);
    border-radius: 5px;
    background: var(--surface);
    color: var(--muted);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: move;
    touch-action: none;
  }
  .mover:hover,
  .mover.picked {
    border-color: var(--accent);
    color: var(--accent);
  }
  .grip {
    position: absolute;
    padding: 0;
    border: none;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .grip span {
    background: var(--line);
    border-radius: 3px;
    transition: background 0.1s;
  }
  .grip.col span {
    width: calc(100% - 24px);
    min-width: 6px;
    height: 6px;
  }
  .grip.row span {
    height: calc(100% - 24px);
    min-height: 6px;
    width: 6px;
  }
  .grip:hover span {
    background: var(--accent);
    opacity: 0.6;
  }
  .grip.picked span {
    background: var(--accent);
  }
  .plus {
    position: absolute;
    width: 18px;
    height: 18px;
    margin: -9px 0 0 -9px;
    padding: 0;
    border-radius: 50%;
    border: 1px solid var(--accent);
    background: var(--surface);
    color: var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .plus:hover {
    background: var(--accent);
    color: white;
  }
</style>

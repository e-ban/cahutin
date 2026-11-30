<script lang="ts">
  // Poignées d'un groupe ou d'une sélection de plusieurs éléments : déplacer, agrandir (proportionnel,
  // depuis les coins ; un tableau s'étire librement, aussi par les bords ; une ligne de graphisme s'allonge par ses
  // côtés) et tourner autour du centre. Pendant le geste seul le DOM bouge ; à la fin, une seule modification
  // du document (un pas d'annulation).
  import { resizeRow, rowsIn, stretchRow } from "../lib/graphismeEdit";
  import { inTableGroup, resizeTable, selectedTable } from "../lib/table";
  import Moveable from "moveable";
  import { onDestroy, tick } from "svelte";
  import { editor } from "../lib/docStore.svelte";
  import { applyGroupTransform, groupTransformElements } from "../lib/editActions";
  import { hasAttach } from "../lib/connectors";
  import { DRAG_DEAD_ZONE_PX, GUIDE_MARGIN_MM, ROTATE_STEP_DEG, SNAP_MM, settleMove, settleScale, shiftHeld, snapLines } from "../lib/geometry";
  import { boundsOf, isLockedSelection } from "../lib/groups";
  import { PX_PER_MM, mmToPx } from "../lib/units";
  import { IS_LINUX, moveableCursorCss } from "../lib/cursors";
  import { pixelRatio } from "../lib/pixelRatio.svelte";
  import { groupClick } from "../lib/selection";

  let { pageEl, zoom, onpick }: { pageEl: HTMLElement | undefined; zoom: number; onpick: (id: string | null, add: boolean) => void } = $props();

  let moveable: Moveable | null = null;
  let key = "";
  let gesture: { ids: string[]; box: { x_mm: number; y_mm: number; w_mm: number; h_mm: number }; styles: string[]; dx: number; dy: number; factor: number; w_px: number; h_px: number; dir: number[]; deg: number } | null = null;

  /** Plus petite case d'un tableau étiré (mm). */
  const MIN_CELL_MM = 5;

  const inGrid = (id: string) => !!editor.page.grid?.cells.some((c) => c.element_id === id);

  const ids = $derived.by(() => {
    const sel = editor.selection;
    if (sel.length < 2 || editor.cropping || editor.editingText) return null;
    if (sel.some(inGrid) || isLockedSelection(editor.page, sel, editor.inside)) return null;
    // Des cases choisies dans un tableau restent à leur place : pas de poignées.
    if (editor.cellRange) return null;
    return [...sel];
  });

  // Tableau sélectionné en entier : il s'étire librement.
  const table = $derived(ids ? selectedTable(editor.page, ids) : undefined);

  // Une seule ligne de graphisme réglable, sélectionnée en entier : elle s'allonge par ses côtés, sans se déformer.
  const row = $derived.by(() => {
    const rows = ids ? rowsIn(editor.page, ids, editor.inside) : null;
    return rows?.length === 1 && rows[0].ids.length === ids!.length ? rows[0] : null;
  });

  function begin(targets: HTMLElement[]) {
    if (!ids) return;
    editor.gesture = true;
    const frames = editor.page.elements.filter((e) => ids.includes(e.id)).map((e) => e.frame);
    gesture = { ids, box: boundsOf(frames), styles: targets.map((t) => t.style.cssText), dx: 0, dy: 0, factor: 1, w_px: 0, h_px: 0, dir: [1, 1], deg: 0 };
  }

  /** Les cadres en cours du geste de groupe, pour que les flèches accrochées suivent en direct (seulement s'il y en a
   *  sur la page) ; sans l'aimantation de fin de geste. */
  function publish() {
    const g = gesture;
    if (!g || !hasAttach(editor.page) || table || row) return;
    const k = PX_PER_MM * zoom;
    const { box } = g;
    const els = groupTransformElements(editor.page.elements, g.ids, {
      dx_mm: g.dx / k,
      dy_mm: g.dy / k,
      factor: g.factor,
      origin: { x_mm: g.dir[0] < 0 ? box.x_mm + box.w_mm : box.x_mm, y_mm: g.dir[1] < 0 ? box.y_mm + box.h_mm : box.y_mm },
      deg: g.deg,
      center: { x_mm: box.x_mm + box.w_mm / 2, y_mm: box.y_mm + box.h_mm / 2 },
    });
    editor.liveFrames = new Map(els.filter((e) => g.ids.includes(e.id)).map((e) => [e.id, e.frame]));
  }

  function end(targets: HTMLElement[]) {
    editor.gesture = false;
    editor.liveFrames = null;
    const g = gesture;
    gesture = null;
    if (!g) return;
    targets.forEach((t, i) => (t.style.cssText = g.styles[i]));
    const k = PX_PER_MM * zoom;
    const { box } = g;
    if (table?.kind.type === "Table" && g.w_px > 0) {
      stretchTable(g, table.id, table.kind.cols.length, table.kind.rows.length, k);
      return;
    }
    // Lue avant la modification : ensuite la sélection perd les éléments refaits, et `row` avec elle.
    const line = row;
    if (line && g.w_px > 0) {
      // Des motifs en plus ou en moins, à la même taille ; le côté opposé ne bouge pas.
      const to = stretchRow(line, box, g.w_px / k, g.dir);
      if (!to) return;
      let fresh: string[] = [];
      editor.updatePage((p) => {
        const out = resizeRow(p, line.baseId, to.x, to.width);
        fresh = out.ids;
        return out.page;
      });
      if (fresh.length) editor.selection = fresh;
      return;
    }
    const changed = g.dx !== 0 || g.dy !== 0 || Math.abs(g.factor - 1) > 0.001 || Math.abs(g.deg) > 0.05;
    if (!changed) return;
    // Comme pour un bloc seul : poser exactement sur la ligne touchée à un pixel près.
    const lines = snapLines(
      editor.page.size,
      editor.page.elements.filter((e) => !g.ids.includes(e.id)).map((e) => boundsOf([e.frame])),
    );
    const tol = 1 / k + 0.05;
    let dx_mm = g.dx / k;
    let dy_mm = g.dy / k;
    let factor = g.factor;
    if (Math.abs(g.deg) <= 0.05 && Math.abs(g.factor - 1) <= 0.001) {
      const moved = { ...box, x_mm: box.x_mm + dx_mm, y_mm: box.y_mm + dy_mm, rotation_deg: 0 };
      const settled = settleMove(moved, lines, tol);
      dx_mm += settled.x_mm - moved.x_mm;
      dy_mm += settled.y_mm - moved.y_mm;
    } else if (Math.abs(g.deg) <= 0.05) factor = settleScale(box, factor, g.dir, lines, tol);
    applyGroupTransform(g.ids, {
      dx_mm,
      dy_mm,
      factor,
      // Agrandir depuis un coin : le coin opposé ne bouge pas.
      origin: { x_mm: g.dir[0] < 0 ? box.x_mm + box.w_mm : box.x_mm, y_mm: g.dir[1] < 0 ? box.y_mm + box.h_mm : box.y_mm },
      deg: Math.round(g.deg * 10) / 10,
      center: { x_mm: box.x_mm + box.w_mm / 2, y_mm: box.y_mm + box.h_mm / 2 },
    });
  }

  /** Nouveau cadre du tableau étiré : le bord ou le coin opposé à la poignée ne bouge pas. */
  function stretchTable(g: NonNullable<typeof gesture>, id: string, cols: number, rows: number, k: number) {
    const { box, dir } = g;
    const w = Math.max(cols * MIN_CELL_MM, Math.round((g.w_px / k) * 10) / 10);
    const h = Math.max(rows * MIN_CELL_MM, Math.round((g.h_px / k) * 10) / 10);
    if (Math.abs(w - box.w_mm) < 0.05 && Math.abs(h - box.h_mm) < 0.05) return;
    const frame = { x_mm: dir[0] < 0 ? box.x_mm + box.w_mm - w : box.x_mm, y_mm: dir[1] < 0 ? box.y_mm + box.h_mm - h : box.y_mm, w_mm: w, h_mm: h, rotation_deg: 0 };
    editor.updatePage((p) => resizeTable(p, id, frame));
  }

  function create(targets: HTMLElement[]): Moveable {
    const m = new Moveable(pageEl!, {
      target: targets,
      className: "cahutin-group",
      draggable: true,
      resizable: true,
      // Un tableau ne tourne pas : sa grille et son export restent droits. Une ligne de graphisme non plus.
      rotatable: !row && !ids?.some((id) => inTableGroup(editor.page, id)),
      keepRatio: !table && !row,
      renderDirections: row ? ["w", "e"] : table ? ["nw", "n", "ne", "w", "e", "sw", "s", "se"] : ["nw", "ne", "sw", "se"],
      snappable: true,
      isDisplaySnapDigit: false,
      snapThreshold: 6,
      snapDirections: { left: true, top: true, right: true, bottom: true, center: true, middle: true },
      elementSnapDirections: { left: true, top: true, right: true, bottom: true, center: true, middle: true },
      origin: false,
      // Le cadre du groupe reste droit : l'angle mesuré est celui du geste en cours.
      useDefaultGroupRotate: true,
      defaultGroupRotate: 0,
      throttleRotate: ROTATE_STEP_DEG,
    });
    m.on("dragGroupStart", () => begin(targets))
      .on("dragGroup", ({ events, dist }) => {
        if (Math.hypot(dist[0], dist[1]) < DRAG_DEAD_ZONE_PX) return;
        events.forEach((ev) => (ev.target.style.transform = ev.transform));
        if (gesture) [gesture.dx, gesture.dy] = events[0].beforeTranslate;
        publish();
      })
      .on("dragGroupEnd", () => end(targets))
      .on("resizeGroupStart", (ev) => {
        begin(targets);
        ev.events.forEach((e) => e.setOrigin(["%", "%"]));
      })
      .on("resizeGroup", (ev) => {
        ev.events.forEach((e) => {
          e.target.style.width = `${e.width}px`;
          e.target.style.height = `${e.height}px`;
          e.target.style.transform = e.drag.transform;
        });
        if (gesture) {
          gesture.factor = ev.width / (gesture.box.w_mm * PX_PER_MM * zoom);
          gesture.w_px = ev.width;
          gesture.h_px = ev.height;
          gesture.dir = ev.direction;
        }
        publish();
      })
      .on("resizeGroupEnd", () => end(targets))
      .on("rotateGroupStart", () => begin(targets))
      .on("rotateGroup", (ev) => {
        ev.events.forEach((e) => (e.target.style.transform = e.drag.transform));
        if (gesture) gesture.deg = ev.beforeDist;
        publish();
      })
      .on("rotateGroupEnd", () => end(targets))
      // La zone du groupe recouvre la boîte englobante : un clic sur un autre élément (ou sur la page)
      // dessous le sélectionne ; Ctrl ou Maj retire un élément déjà choisi. Le double-clic est traité par la page.
      .on("clickGroup", (ev) => {
        const input = ev.inputEvent as MouseEvent;
        // Alt+clic : la page a déjà choisi l'élément dessous.
        if (ev.isDouble || input.altKey) return;
        const id = document.elementsFromPoint(input.clientX, input.clientY).map((n) => n.closest<HTMLElement>(".element")).find((n) => n && pageEl?.contains(n))?.dataset.id ?? null;
        const add = input.shiftKey || input.ctrlKey || input.metaKey;
        // Un tableau choisi en entier : un clic dans une case (sans glisser) choisit cette case.
        const pick = table && id && id !== table.id && !add ? id : groupClick(id, ids ?? [], add);
        if (pick !== undefined) onpick(pick, add);
      });
    return m;
  }

  // Après chaque changement du document, du zoom ou de la sélection : recréer les poignées.
  $effect(() => {
    void editor.doc;
    void zoom;
    const list = ids;
    const container = pageEl;
    tick().then(() => {
      if (!container || gesture) return;
      const targets = (list ?? []).map((id) => container.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)).filter((t): t is HTMLElement => !!t);
      const nextKey = targets.length > 1 ? list!.join(",") : "";
      if (!nextKey) {
        moveable?.destroy();
        moveable = null;
        key = "";
        return;
      }
      if (!moveable || key !== nextKey) {
        moveable?.destroy();
        moveable = create(targets);
        key = nextKey;
      }
      const w = mmToPx(editor.page.size.width_mm, zoom);
      const h = mmToPx(editor.page.size.height_mm, zoom);
      const m = mmToPx(GUIDE_MARGIN_MM, zoom);
      moveable.snapGridWidth = mmToPx(SNAP_MM, zoom);
      moveable.snapGridHeight = mmToPx(SNAP_MM, zoom);
      moveable.elementGuidelines = [...container.querySelectorAll<HTMLElement>(".element")].filter((n) => !targets.includes(n));
      moveable.verticalGuidelines = [0, m, w / 2, w - m, w];
      moveable.horizontalGuidelines = [0, m, h / 2, h - m, h];
      moveable.updateRect();
    });
  });

  // Maj enfoncée : rotation libre, sans crans.
  function setShift(shift: boolean) {
    if (moveable) moveable.throttleRotate = shift ? 1 : ROTATE_STEP_DEG;
  }
  const onKey = (ev: KeyboardEvent) => setShift(shiftHeld(ev));
  const onBlur = () => setShift(false);
  window.addEventListener("keydown", onKey);
  window.addEventListener("keyup", onKey);
  window.addEventListener("blur", onBlur);
  onDestroy(() => {
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("keyup", onKey);
    window.removeEventListener("blur", onBlur);
    moveable?.destroy();
    // Disparu en plein geste (sélection changée, Ctrl+Z, autre page) : plus de cadres en cours à dessiner.
    if (editor.liveFrames) editor.liveFrames = null;
  });

  // Curseurs des poignées : ceux du système (voir cursors.ts) ; le cadre d'un groupe n'est pas tourné.
  const cursorCss = $derived(moveableCursorCss(".cahutin-group", 0, IS_LINUX, pixelRatio.value));
</script>

<svelte:head>{@html `<style>${cursorCss}</style>`}</svelte:head>

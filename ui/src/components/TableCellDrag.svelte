<script lang="ts">
  // Dans un tableau : glisser d'une case à une autre choisit le rectangle de cases qui va de
  // l'une à l'autre (pour les fusionner, leur donner un fond, une police, ou les vider) ; Maj+clic l'étend jusqu'à
  // la case cliquée. Une case se choisit dans toute sa place, même là où son contenu ne va pas (autour d'un
  // pictogramme, qui reste carré au milieu d'une case fusionnée) : le tableau laisse passer les clics vers la page.
  import { editor } from "../lib/docStore.svelte";
  import { DRAG_DEAD_ZONE_PX } from "../lib/geometry";
  import { cellAt, cellRangeIds, tableOf } from "../lib/table";

  let { pageEl }: { pageEl: HTMLElement | undefined } = $props();

  let from: string | null = null;
  let to: string | null = null;
  let start = { x: 0, y: 0 };

  /** La case d'un tableau déverrouillé sous cet élément. */
  function cellOf(id: string | undefined) {
    if (!id) return null;
    const t = tableOf(editor.page, id);
    if (t?.kind.type !== "Table" || t.id === id || t.locked || !t.group) return null;
    return { id, table: t.id, grid: t.kind };
  }

  const idAt = (target: EventTarget | null) => (target as HTMLElement | null)?.closest<HTMLElement>(".page .element")?.dataset.id;

  /** La case sous le pointeur : l'élément touché, sinon la case dont la place contient le point. */
  function cellAtPoint(x: number, y: number) {
    const hit = document.elementFromPoint(x, y);
    const byElement = cellOf(idAt(hit));
    if (byElement || !pageEl || (hit !== pageEl && hit?.closest(".page .element"))) return byElement;
    const r = pageEl.getBoundingClientRect();
    const k = r.width / editor.page.size.width_mm;
    return cellOf(cellAt(editor.page, (x - r.left) / k, (y - r.top) / k) ?? undefined);
  }

  function track(id: string, ev: PointerEvent) {
    from = to = id;
    start = { x: ev.clientX, y: ev.clientY };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }

  /** Traité avant tout le reste : Maj+clic (la page ajouterait ou retirerait la case de la sélection), et l'appui
   *  sur la place vide d'une case (la page désélectionnerait tout, ou commencerait une sélection au cadre). */
  function onDownCapture(ev: PointerEvent) {
    if (ev.button !== 0 || editor.templateMode || editor.cropping || ev.altKey) return;
    if (ev.target === pageEl) {
      const c = cellAtPoint(ev.clientX, ev.clientY);
      const t = c && tableOf(editor.page, c.id);
      if (!c || !t?.group) return;
      ev.stopImmediatePropagation();
      ev.preventDefault();
      const anchor = editor.selection[0];
      const sameTable = editor.selection.length > 0 && editor.selection.every((id) => c.grid.cells.some((x) => x.element_id === id));
      editor.editingText = null;
      editor.focusedMember = null;
      editor.insideGroup = [t.group];
      if (ev.shiftKey && sameTable && anchor) editor.selection = cellRangeIds(c.grid, anchor, c.id);
      else if ((ev.ctrlKey || ev.metaKey) && sameTable) editor.selection = editor.selection.includes(c.id) ? editor.selection.filter((id) => id !== c.id) : [...editor.selection, c.id];
      else {
        editor.selection = [c.id];
        track(c.id, ev);
      }
      return;
    }
    if (!ev.shiftKey) return;
    const c = cellOf(idAt(ev.target));
    const anchor = editor.selection[0];
    if (!c || !anchor || anchor === c.id || !c.grid.cells.some((x) => x.element_id === anchor)) return;
    ev.stopPropagation();
    ev.preventDefault();
    editor.editingText = null;
    editor.focusedMember = null;
    editor.selection = cellRangeIds(c.grid, anchor, c.id);
  }

  function onDown(ev: PointerEvent) {
    if (ev.button !== 0 || editor.templateMode || editor.cropping || ev.altKey || ev.shiftKey || ev.ctrlKey || ev.metaKey) return;
    const c = cellOf(idAt(ev.target));
    if (c) track(c.id, ev);
  }

  function onMove(ev: PointerEvent) {
    if (!from) return;
    // Bouton relâché sans que la fin du geste nous parvienne : ce n'est plus un glisser.
    if ((ev.buttons & 1) === 0) return onUp();
    if (Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < DRAG_DEAD_ZONE_PX) return;
    const c = cellAtPoint(ev.clientX, ev.clientY);
    const t = tableOf(editor.page, from);
    if (!c || t?.kind.type !== "Table" || c.table !== t.id || c.id === to) return;
    to = c.id;
    // On a quitté la case de départ : ce n'est plus une sélection de texte, mais de cases.
    editor.editingText = null;
    editor.focusedMember = null;
    window.getSelection()?.removeAllRanges();
    editor.selection = cellRangeIds(t.kind, from, c.id);
  }

  function onUp() {
    from = to = null;
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
  }

  $effect(() => {
    const el = pageEl;
    if (!el) return;
    el.addEventListener("pointerdown", onDownCapture, true);
    el.addEventListener("pointerdown", onDown);
    return () => {
      el.removeEventListener("pointerdown", onDownCapture, true);
      el.removeEventListener("pointerdown", onDown);
      onUp();
    };
  });
</script>

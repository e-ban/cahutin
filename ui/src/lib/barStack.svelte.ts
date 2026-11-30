// Ce que la barre flottante ne doit pas recouvrir : la barre du tableau et les poignées du tableau (boîtes à l'écran).
import type { Box } from "./contextBar";

export const barStack = $state<{ tableBar: Box | null; tableHandles: Box[] }>({ tableBar: null, tableHandles: [] });

/** Change une boîte seulement si elle a bougé : la barre flottante ne se replace pas pour rien. */
export function sameBox(a: Box | null, b: Box | null): boolean {
  return a === b || (!!a && !!b && a.left === b.left && a.top === b.top && a.width === b.width && a.height === b.height);
}

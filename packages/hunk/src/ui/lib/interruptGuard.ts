/**
 * Lets the mounted review veto a Ctrl-C interrupt so it can ask for confirmation first.
 *
 * The terminal interrupt is wired outside React; the review registers a guard while it holds
 * notes. A guard returning true has handled the interrupt and the process keeps running.
 */
type InterruptGuard = () => boolean;

let activeGuard: InterruptGuard | undefined;

/** Install the guard and return a function that removes it if it is still current. */
export function registerInterruptGuard(guard: InterruptGuard): () => void {
  activeGuard = guard;
  return () => {
    if (activeGuard === guard) activeGuard = undefined;
  };
}

/** Run the registered guard; true means the interrupt was absorbed. */
export function runInterruptGuard(): boolean {
  return activeGuard?.() ?? false;
}

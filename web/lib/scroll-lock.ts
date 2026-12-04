type ScrollLockListener = (locked: boolean) => void;

let locked = false;
const listeners = new Set<ScrollLockListener>();

function applyDocumentOverflow(next: boolean) {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const body = document.body;

  if (next) {
    root.setAttribute("data-splash-lock", "");
    return;
  }

  root.removeAttribute("data-splash-lock");
  // iOS Safari can keep an inline overflow from Lenis / prior locks; clear it.
  root.style.removeProperty("overflow");
  root.style.removeProperty("overflow-x");
  root.style.removeProperty("overflow-y");
  if (body) {
    body.style.removeProperty("overflow");
    body.style.removeProperty("overflow-x");
    body.style.removeProperty("overflow-y");
  }
}

export function isScrollLocked(): boolean {
  return locked;
}

export function setScrollLocked(next: boolean) {
  if (locked === next) {
    // Keep DOM in sync if the boot script already set the attribute.
    applyDocumentOverflow(next);
    return;
  }
  locked = next;
  applyDocumentOverflow(next);
  for (const listener of listeners) {
    listener(next);
  }
}

export function subscribeScrollLock(listener: ScrollLockListener): () => void {
  listeners.add(listener);
  listener(locked);
  return () => {
    listeners.delete(listener);
  };
}

/** Sync module flag from the pre-hydration boot script attribute. */
export function syncScrollLockFromDom() {
  if (typeof document === "undefined") return;
  const bootLocked = document.documentElement.hasAttribute("data-splash-lock");
  if (bootLocked && !locked) {
    locked = true;
    for (const listener of listeners) {
      listener(true);
    }
  }
}

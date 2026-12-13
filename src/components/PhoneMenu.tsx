"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The site's links behind one button, for phones. It is a <details>, so it opens
 * and closes by itself. This adds three things: Escape closes it and puts the
 * focus back on the button, and it closes when the reader moves on elsewhere.
 */
export function PhoneMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const close = () => {
      menu.open = false;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.open) return;
      close();
      menu.querySelector("summary")?.focus();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget as Node)) close();
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!menu.contains(target) || target.closest("a")) close();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    menu.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
      menu.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return (
    <details className="menu" ref={ref}>
      <summary aria-label="Menu">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path className="menu-lines" d="M3 5h14M3 10h14M3 15h14" />
          <path className="menu-cross" d="M5 5l10 10M15 5L5 15" />
        </svg>
      </summary>
      {children}
    </details>
  );
}

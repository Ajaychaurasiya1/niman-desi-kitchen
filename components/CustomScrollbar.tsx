"use client";

import { useEffect, useRef, useState } from "react";

export function CustomScrollbar() {
  const [thumbH, setThumbH] = useState(0);
  const [top, setTop] = useState(0);
  const [visible, setVisible] = useState(false);
  const dragging = useRef(false);
  const dragOffset = useRef(0);
  const thumbHRef = useRef(0);

  useEffect(() => {
    const update = () => {
      const scrollH = document.documentElement.scrollHeight;
      const clientH = window.innerHeight;
      const scrollTop = window.scrollY;

      if (scrollH <= clientH + 1) {
        setVisible(false);
        return;
      }

      const nextThumbH = Math.max(48, (clientH / scrollH) * clientH);
      const maxTop = clientH - nextThumbH;
      const nextTop =
        maxTop <= 0 ? 0 : (scrollTop / (scrollH - clientH)) * maxTop;

      thumbHRef.current = nextThumbH;
      setThumbH(nextThumbH);
      setTop(nextTop);
      setVisible(true);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const ro = new ResizeObserver(update);
    ro.observe(document.documentElement);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      const scrollH = document.documentElement.scrollHeight;
      const clientH = window.innerHeight;
      const h = thumbHRef.current;
      const maxTop = clientH - h;
      if (maxTop <= 0) return;
      const nextTop = Math.min(maxTop, Math.max(0, e.clientY - dragOffset.current));
      window.scrollTo({ top: (nextTop / maxTop) * (scrollH - clientH) });
    };

    const onUp = () => {
      dragging.current = false;
      document.body.style.userSelect = "";
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-y-0 right-0 z-[60] w-3"
    >
      <div
        className="pointer-events-auto absolute right-1 w-1.5 cursor-pointer rounded-full bg-gradient-to-b from-[#e8c547] via-[#d4af37] to-[#3d2317] shadow-[0_0_8px_rgba(212,175,55,0.55),0_0_16px_rgba(212,175,55,0.25)]"
        style={{ height: thumbH, transform: `translateY(${top}px)` }}
        onPointerDown={(e) => {
          dragging.current = true;
          dragOffset.current = e.clientY - top;
          document.body.style.userSelect = "none";
        }}
      />
    </div>
  );
}

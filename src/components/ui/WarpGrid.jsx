"use client";

import { useEffect, useRef } from "react";
import { createWarp, resetWarp, updateWarp, warpPath } from "@/lib/warp";

// Desktop pointer only, and never for reduced-motion users
const ENABLE_QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

// Influence radius: 10% of the viewport width, as on ambercomm.ae
const BOUNDARY_RATIO = 0.1;

/**
 * Container that bends the edges of every `[data-warp]` descendant toward the
 * cursor. Work happens once per animation frame and only while the pointer
 * moves (or the page scrolls under it) and the grid is on screen.
 */
const WarpGrid = ({ as: Tag = "div", className = "", children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const mq = window.matchMedia(ENABLE_QUERY);
    let items = [];
    let pointer = null;
    let visible = false;
    let raf = 0;
    let listening = false;

    const build = () => {
      items = Array.from(root.querySelectorAll("[data-warp]"), (el) => ({
        el,
        path: "",
        warp: createWarp(el.offsetWidth, el.offsetHeight),
      }));
    };

    const clear = () => {
      for (const item of items) {
        resetWarp(item.warp);
        item.el.style.clipPath = "";
        item.path = "";
      }
    };

    const render = () => {
      raf = 0;
      if (!pointer) return;
      const boundary = window.innerWidth * BOUNDARY_RATIO;

      for (const item of items) {
        const rect = item.el.getBoundingClientRect();
        const active = updateWarp(
          item.warp,
          pointer.x - rect.left,
          pointer.y - rect.top,
          boundary,
        );
        const path = active ? `path("${warpPath(item.warp)}")` : "";
        if (path !== item.path) {
          item.el.style.clipPath = path;
          item.path = path;
        }
      }
    };

    const schedule = () => {
      if (!raf && visible && pointer) raf = requestAnimationFrame(render);
    };

    const onMove = (e) => {
      pointer = { x: e.clientX, y: e.clientY };
      schedule();
    };

    const onLeave = () => {
      pointer = null;
      clear();
    };

    const start = () => {
      if (listening) return;
      listening = true;
      build();
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("scroll", schedule, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("blur", onLeave);
    };

    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      cancelAnimationFrame(raf);
      raf = 0;
      onLeave();
    };

    const sync = () => (mq.matches ? start() : stop());

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) clear();
    });

    // Card sizes change with the layout, so rebuild the outlines on resize
    const ro = new ResizeObserver(() => {
      if (!listening) return;
      clear();
      build();
      schedule();
    });

    io.observe(root);
    ro.observe(root);
    mq.addEventListener("change", sync);
    sync();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
};

export default WarpGrid;

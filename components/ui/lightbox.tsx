import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxItem = {
  src: string;
  alt: string;
  /** Optional line under the image (e.g. a place name). */
  caption?: ReactNode;
};

const ease = [0.22, 1, 0.36, 1] as const;

const ctrl =
  "grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-white motion-reduce:transition-none";

/**
 * One lightbox for every image on the site.
 * Close: click anywhere off the image, press Esc, the close button, or swipe
 * the image down on a phone. Move: arrow keys, the side buttons, or swipe
 * sideways. It fades and scales in; focus moves in, stays in, and returns to
 * whatever opened it. The page behind doesn't scroll or jump.
 */
export function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
}: {
  items: LightboxItem[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const dragged = useRef(false);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const open = index !== null;
  const total = items.length;

  // Portals need the DOM; render nothing on the server.
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const go = useCallback(
    (step: 1 | -1) => {
      if (index === null || total < 2) return;
      setDir(step);
      onIndexChange((index + step + total) % total);
    },
    [index, total, onIndexChange]
  );

  // Focus in on open, back to the opener on close; lock scroll without a jump.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    const { overflow, paddingRight } = document.body.style;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    const t = setTimeout(() => closeRef.current?.focus(), 0);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      returnFocus.current?.focus({ preventScroll: true });
    };
  }, [open]);

  // Keys: Esc closes, arrows step, Tab stays inside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("button, a[href]");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    // A drag ends with a click event; don't let that click close the lightbox.
    dragged.current = Math.hypot(offset.x, offset.y) > 6;
    if (Math.abs(offset.y) > Math.abs(offset.x)) {
      if (Math.abs(offset.y) > 110 || Math.abs(velocity.y) > 600) onClose();
    } else if (offset.x < -70 || velocity.x < -500) go(1);
    else if (offset.x > 70 || velocity.x > 500) go(-1);
  };

  if (!mounted) return null;
  const item = index === null ? null : items[index];

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <motion.div
          key="lightbox"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${index! + 1} of ${total}`}
          className="fixed inset-0 z-[80] flex flex-col bg-black/90 text-white"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.2 } }}
          transition={{ duration: reduce ? 0 : 0.25, ease }}
          onClick={() => {
            if (dragged.current) {
              dragged.current = false;
              return;
            }
            onClose();
          }}
        >
          {/* Top bar */}
          <div
            className="lexend relative z-10 flex items-center justify-between px-4 pt-4 text-sm sm:px-6 sm:pt-5"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tabular-nums text-white/70" aria-live="polite">
              {index! + 1} / {total}
            </span>
            <button ref={closeRef} type="button" onClick={onClose} className={ctrl} aria-label="Close">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          {/* Stage: clicking the empty space around the image closes */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={item.src}
                custom={dir}
                className="relative h-full max-h-[82vh] w-full max-w-[1400px] touch-none"
                initial={reduce ? false : { opacity: 0, scale: 0.97, x: dir * 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, x: dir * -40 }}
                transition={{ duration: reduce ? 0 : 0.35, ease }}
                drag={!reduce}
                dragSnapToOrigin
                dragElastic={0.6}
                onDragEnd={onDragEnd}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  sizes="(min-width: 1400px) 1400px, 100vw"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    const r = img.naturalWidth / img.naturalHeight;
                    if (r) setRatios((m) => (m[item.src] ? m : { ...m, [item.src]: r }));
                  }}
                />
                {/* Only the image itself swallows clicks; the letterboxing around it closes. */}
                <ImageHitArea ratio={ratios[item.src]} />
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  className={`${ctrl} absolute left-3 top-1/2 hidden -translate-y-1/2 sm:grid`}
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  className={`${ctrl} absolute right-3 top-1/2 hidden -translate-y-1/2 sm:grid`}
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </>
            )}
          </div>

          {item.caption && (
            <div
              className="lexend relative z-10 px-6 pb-6 text-center text-sm text-white/80"
              onClick={(e) => e.stopPropagation()}
            >
              {item.caption}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/**
 * Sits exactly over the visible (object-contain) image so a click on the
 * picture doesn't close, while a click on the empty space around it does.
 */
function ImageHitArea({ ratio }: { ratio?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el || !ratio) return;
    const fit = () => {
      const w = Math.min(el.clientWidth, el.clientHeight * ratio);
      setBox({ w, h: w / ratio });
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ratio]);

  return (
    <span
      ref={ref}
      aria-hidden
      onClick={(e) => e.stopPropagation()}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={box ? { width: box.w, height: box.h } : { width: 0, height: 0 }}
    />
  );
}

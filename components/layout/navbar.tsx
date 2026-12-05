"use client";

import { SiGithub as Github } from "@icons-pack/react-simple-icons";
import { Linkedin } from "@/components/icons/linkedin";
import { Logo } from "@/components/icons/logo";
import { Menu, X } from "lucide-react";
import { ModeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const NAV_ITEMS = [
  { href: "/work", label: "Work" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#contact", label: "Contact" },
];

const SOCIALS = [
  { href: "https://github.com/alexsparkes", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/alex-sparkes/", label: "LinkedIn", Icon: Linkedin },
];

/** Icon-only control: no disc, just the glyph, darkening on hover. 44px target. */
const iconLink =
  "grid h-11 w-11 place-items-center rounded-md text-muted-foreground transition-colors duration-150 hover:text-foreground [&_svg]:h-[18px] [&_svg]:w-[18px]";

/**
 * One opaque bar, the same at every scroll depth (no blur, no shrink, no
 * floating pill). The mark and the name sit on the left; plain words on the
 * right draw a 1px underline on hover, and the current page holds a 2px bar.
 */
export const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduce = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const isCurrent = (href: string) => !href.includes("#") && pathname === href;

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", mobileOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [mobileOpen]);

  // Focus moves into the menu on open and back to the trigger on close.
  useEffect(() => {
    if (!mobileOpen) return;
    const trigger = triggerRef.current;
    const t = setTimeout(() => closeBtnRef.current?.focus(), 0);
    return () => {
      clearTimeout(t);
      trigger?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  // Close on route change (Back/Forward).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (mobileOpen) setMobileOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Escape closes; Tab stays inside the open menu.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b hairline bg-background">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Alex Sparkes, home"
            className="group -ml-1 flex items-center gap-3 rounded-md px-1 text-foreground"
          >
            <Logo className="h-8 w-auto" />
            <span className="type-display hidden text-xl leading-none tracking-[-0.01em] sm:inline">
              Alex Sparkes
            </span>
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            <nav aria-label="Primary">
              <ul className="lexend flex items-center gap-1 text-[0.95rem]">
                {NAV_ITEMS.map((item) => {
                  const current = isCurrent(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={current ? "page" : undefined}
                        className={`group relative inline-flex h-11 items-center px-3 transition-colors duration-150 ${
                          current ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.label}
                        <span
                          aria-hidden
                          className={`absolute inset-x-3 bottom-2.5 origin-left bg-foreground transition-transform duration-200 ease-out motion-reduce:transition-none ${
                            current
                              ? "h-[2px] scale-x-100"
                              : "h-px scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <span aria-hidden className="mx-2 h-5 w-px bg-foreground/15" />

            <div className="flex items-center">
              {SOCIALS.map(({ href, label, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className={iconLink}
                >
                  <Icon aria-hidden />
                </Link>
              ))}
              <ModeToggle />
            </div>
          </div>

          <button
            type="button"
            className="lexend -mr-2 inline-flex h-11 items-center gap-2 rounded-md px-2 text-[0.95rem] text-foreground md:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-haspopup="dialog"
            ref={triggerRef}
            onClick={() => setMobileOpen(true)}
          >
            Menu
            <Menu aria-hidden className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile: a full-screen, opaque sheet that fades in */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            id="mobile-nav"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-50 flex flex-col bg-background md:hidden"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="wrap flex h-16 shrink-0 items-center justify-between border-b hairline">
              <Link
                href="/"
                aria-label="Alex Sparkes, home"
                className="-ml-1 flex items-center gap-3 rounded-md px-1 text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                <Logo className="h-8 w-auto" />
                <span className="type-display text-xl leading-none">Alex Sparkes</span>
              </Link>
              <button
                type="button"
                className="lexend -mr-2 inline-flex h-11 items-center gap-2 rounded-md px-2 text-[0.95rem] text-foreground"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                ref={closeBtnRef}
              >
                Close
                <X aria-hidden className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Primary" className="wrap flex-1 pt-8">
              <ul>
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.href}
                    className="border-b hairline"
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: reduce ? 0 : 0.05 + i * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isCurrent(item.href) ? "page" : undefined}
                      className={`type-display block py-4 text-5xl leading-none tracking-[-0.02em] transition-colors ${
                        isCurrent(item.href) ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="wrap flex items-center justify-between">
              <div className="-ml-3 flex items-center">
                {SOCIALS.map(({ href, label, Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className={iconLink}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon aria-hidden />
                  </Link>
                ))}
              </div>
              <ModeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

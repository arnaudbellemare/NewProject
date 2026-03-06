import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { APP_URLS } from "../config";
import { MobileMenu } from "./MobileMenu";

const navItems: Array<
  | { to: string; label: string; type: "link" }
  | { href: string; label: string; type: "cta" | "secondary" }
  | { type: "separator" }
> = [
  { to: "/features", label: "Fonctionnalités", type: "link" },
  { to: "/pricing", label: "Tarifs", type: "link" },
  { type: "separator" },
  { href: APP_URLS.manager, label: "Espace syndic", type: "cta" },
  { href: APP_URLS.service, label: "Espace copropriétaire", type: "secondary" },
];

const container = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0,
    },
  },
};

const item = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  visible: { opacity: 1, filter: "blur(0px)" },
};

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={container}
      className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-surface sm:hidden"
            aria-label="Ouvrir le menu"
          >
            <span className="h-0.5 w-5 rounded-full bg-ink" />
            <span className="h-0.5 w-5 rounded-full bg-ink" />
            <span className="h-0.5 w-5 rounded-full bg-ink" />
          </button>
          <motion.div variants={item}>
          <Link
            to="/"
            className="font-display text-lg font-semibold tracking-tight text-ink"
          >
            ManagerSyndicat
            </Link>
          </motion.div>
        </div>
        <nav className="flex flex-wrap items-center justify-end gap-1 sm:gap-2">
          {navItems.map((nav) => {
            if (nav.type === "separator") {
              return (
                <motion.span
                  key="sep"
                  variants={item}
                  className="mx-1 hidden h-4 w-px bg-border sm:block"
                  aria-hidden
                />
              );
            }
            if (nav.type === "link") {
              return (
                <motion.div key={nav.label} variants={item} className="hidden sm:block">
                  <Link
                    to={nav.to}
                    className="rounded-md px-3 py-2 text-sm text-inkMuted transition-colors hover:text-ink"
                  >
                    {nav.label}
                  </Link>
                </motion.div>
              );
            }
            if (nav.type === "cta") {
              return (
                <motion.div key={nav.label} variants={item} className="hidden sm:block">
                  <a
                    href={nav.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    {nav.label}
                  </a>
                </motion.div>
              );
            }
            return (
              <motion.div key={nav.label} variants={item} className="hidden sm:block">
                <a
                  href={nav.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border bg-btnSecondary px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-btnSecondaryHover"
                >
                  {nav.label}
                </a>
              </motion.div>
            );
          })}
        </nav>
      </div>
      <MobileMenu navItems={navItems} isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </motion.header>
  );
}

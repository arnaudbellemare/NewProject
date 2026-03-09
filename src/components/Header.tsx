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
      className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0a0a0a]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between py-4 pl-3 pr-6 sm:pl-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-white/10 sm:hidden"
            aria-label="Ouvrir le menu"
          >
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
          </button>
          <motion.div variants={item}>
          <Link
            to="/"
            className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white leading-none py-1"
          >
            Nestreva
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
                  className="mx-1 hidden h-4 w-px bg-white/[0.15] sm:block"
                  aria-hidden
                />
              );
            }
            if (nav.type === "link") {
              return (
                <motion.div key={nav.label} variants={item} className="hidden sm:block">
                  <Link
                    to={nav.to}
                    className="rounded-md px-3 py-2 text-sm font-medium text-white/60 transition-colors hover:text-white"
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
                    className="rounded-full bg-white px-4 py-2 text-sm font-sans font-semibold tracking-tight text-[#0a0a0a] transition-opacity hover:opacity-90"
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
                  className="rounded-full border border-white/[0.15] bg-transparent px-4 py-2 text-sm font-sans font-semibold tracking-tight text-white transition-colors hover:bg-white/10"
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

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export type NavItem =
  | { to: string; label: string; type: "link" }
  | { href: string; label: string; type: "cta" | "secondary" }
  | { type: "separator" };

export type MobileMenuProps = {
  navItems: NavItem[];
  isOpen: boolean;
  onClose: () => void;
};

const itemVariants = {
  hidden: { opacity: 0, y: -12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * i, duration: 0.25 },
  }),
};

export function MobileMenu({ navItems, isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", onEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm sm:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.08] bg-[#111111] shadow-lg sm:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <nav className="flex flex-col gap-1 px-6 py-6">
              {navItems.map((nav, i) => {
                if (nav.type === "separator") {
                  return <hr key="sep" className="my-2 border-white/[0.08]" />;
                }
                if (nav.type === "link") {
                  return (
                    <motion.div key={nav.label} custom={i} variants={itemVariants} initial="hidden" animate="visible">
                      <Link
                        to={nav.to}
                        onClick={onClose}
                        className="block rounded-lg px-4 py-3 text-base font-medium text-white hover:bg-white/10"
                      >
                        {nav.label}
                      </Link>
                    </motion.div>
                  );
                }
                if (nav.type === "cta") {
                  return (
                    <motion.div key={nav.label} custom={i} variants={itemVariants} initial="hidden" animate="visible">
                      <a
                        href={nav.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="block rounded-full bg-white px-4 py-3 text-center text-base font-semibold text-[#0a0a0a]"
                      >
                        {nav.label}
                      </a>
                    </motion.div>
                  );
                }
                return (
                  <motion.div key={nav.label} custom={i} variants={itemVariants} initial="hidden" animate="visible">
                    <a
                      href={nav.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="block rounded-full border border-white/[0.15] px-4 py-3 text-center text-base font-semibold text-white hover:bg-white/10"
                    >
                      {nav.label}
                    </a>
                  </motion.div>
                );
              })}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

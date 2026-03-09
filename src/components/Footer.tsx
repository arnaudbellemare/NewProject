import { Link } from "react-router-dom";
import { APP_URLS } from "../config";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0a0a0a]">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              Nestreva
            </p>
            <p className="mt-2 text-sm text-white/50">
              Gestion de copropriété simplifiée pour le Québec.
            </p>
          </div>

          {/* Produit */}
          <nav className="flex flex-col gap-2.5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/30">
              Produit
            </p>
            <Link to="/features" className="text-sm text-white/60 transition-colors hover:text-white">
              Fonctionnalités
            </Link>
            <Link to="/pricing" className="text-sm text-white/60 transition-colors hover:text-white">
              Tarifs
            </Link>
          </nav>

          {/* Portails */}
          <nav className="flex flex-col gap-2.5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/30">
              Portails
            </p>
            <a
              href={APP_URLS.manager}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              Espace syndic
            </a>
            <a
              href={APP_URLS.service}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              Espace copropriétaire
            </a>
          </nav>

          {/* Contact */}
          <div className="flex flex-col gap-2.5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/30">
              Contact
            </p>
            <a
              href="mailto:info@nestreva.com"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              info@nestreva.com
            </a>
          </div>
        </div>

        <hr className="mt-12 border-white/[0.08]" />

        <div className="mt-8 flex flex-col items-center justify-between gap-2 sm:flex-row">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} Nestreva
          </p>
          <p className="text-xs text-white/30">Fait au Québec</p>
        </div>
      </div>
    </footer>
  );
}

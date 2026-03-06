import { Link } from "react-router-dom";
import { APP_URLS } from "../config";

export function Footer() {
  return (
    <footer className="border-t-2 border-accent/30 bg-surface">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              ManagerSyndicat
            </p>
            <p className="mt-2 text-sm text-inkMuted">
              Gestion de copropriété simplifiée pour le Québec
            </p>
          </div>
          <nav className="flex flex-col gap-2">
            <p className="text-xs font-medium uppercase tracking-wider text-inkSubtle">
              Navigation
            </p>
            <Link to="/" className="text-sm text-inkMuted hover:text-ink">
              Accueil
            </Link>
            <Link to="/features" className="text-sm text-inkMuted hover:text-ink">
              Fonctionnalités
            </Link>
            <Link to="/pricing" className="text-sm text-inkMuted hover:text-ink">
              Tarifs
            </Link>
          </nav>
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium uppercase tracking-wider text-inkSubtle">
              Portails
            </p>
            <a
              href={APP_URLS.manager}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-inkMuted hover:text-ink"
            >
              Espace syndic
            </a>
            <a
              href={APP_URLS.service}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-inkMuted hover:text-ink"
            >
              Espace copropriétaire
            </a>
            <a
              href="mailto:info@managersyndicat.com"
              className="mt-2 text-sm text-inkMuted hover:text-ink"
            >
              info@managersyndicat.com
            </a>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-8 text-center text-sm text-inkMuted">
          <p>© {new Date().getFullYear()} ManagerSyndicat</p>
          <p className="mt-1 text-xs">Fait au Québec</p>
        </div>
      </div>
    </footer>
  );
}

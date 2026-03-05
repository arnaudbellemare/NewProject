import { Link } from "react-router-dom";
import { APP_URLS } from "../config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <nav className="flex flex-wrap gap-6 text-sm text-inkMuted">
            <Link to="/" className="hover:text-ink">
              Accueil
            </Link>
            <Link to="/features" className="hover:text-ink">
              Fonctionnalités
            </Link>
            <Link to="/pricing" className="hover:text-ink">
              Tarifs
            </Link>
            <a href={APP_URLS.manager} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              Espace syndic
            </a>
            <a href={APP_URLS.service} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              Espace copropriétaire
            </a>
          </nav>
          <p className="text-sm text-inkMuted">
            © {new Date().getFullYear()} ManagerSyndicat
          </p>
        </div>
      </div>
    </footer>
  );
}

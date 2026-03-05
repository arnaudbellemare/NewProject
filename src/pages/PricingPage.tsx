import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";

const included = [
  "Comptabilité et plan comptable",
  "Gestion documentaire",
  "Demandes et bons de travail",
  "Approbation des paiements (PAD)",
  "Portail copropriétaire",
];

export function PricingPage() {
  return (
    <>
      <SeoHead
        title="Tarifs – ManagerSyndicat | Logiciel gestion syndicat Québec"
        description="Tarifs et plans ManagerSyndicat. Logiciel de gestion de syndicat et copropriété pour le Québec. Contactez-nous pour une démo ou un essai gratuit."
        path="/pricing"
        keywords="tarif logiciel syndicat, prix gestion copropriété, logiciel syndicat Québec"
      />
      <div className="mx-auto max-w-2xl px-6 py-20 md:py-28">
        <span className="inline-block rounded-full bg-tag px-3 py-1 text-xs font-medium uppercase tracking-wider text-inkMuted">
          Tarifs
        </span>
        <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
          Tarifs
        </h1>
        <p className="mt-4 text-inkMuted">
          Une solution adaptée à la taille de votre copropriété.
        </p>

        <div className="mt-14 rounded-2xl border border-border bg-tag/30 p-8 md:p-10">
          <h2 className="font-display text-xl font-medium text-ink">
            Offre sur mesure
          </h2>
          <p className="mt-4 leading-relaxed text-inkMuted">
            Les tarifs varient selon le nombre d&apos;unités et les modules
            activés. Contactez-nous pour une démonstration et un devis
            personnalisé.
          </p>
          <ul className="mt-8 space-y-4">
            {included.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-inkMuted"
              >
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="mailto:info@managersyndicat.com"
            className="mt-10 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            Demander une démo
          </a>
        </div>

        <p className="mt-10 text-center text-sm text-inkMuted">
          <Link to="/features" className="text-ink hover:underline">
            ← Fonctionnalités
          </Link>
        </p>
      </div>
    </>
  );
}

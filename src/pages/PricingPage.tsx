import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { FadeIn } from "../components/FadeIn";
import { DiamondButton } from "../components/DiamondButton";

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

        <FadeIn>
          <div className="rounded-2xl border border-border border-t-4 border-t-accent bg-tag/30 p-8 md:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-xl font-medium text-ink">
                Offre sur mesure
              </h2>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                Recommandé
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-inkMuted">
              Les tarifs varient selon le nombre d&apos;unités et les modules
              activés. Contactez-nous pour une démonstration et un devis
              personnalisé.
            </p>
            <ul className="mt-8 space-y-4">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-borderSubtle pb-4 last:border-0 last:pb-0 text-sm text-inkMuted"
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
            <div className="mt-10">
              <DiamondButton href="mailto:info@managersyndicat.com">
                Demander une démo
              </DiamondButton>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-10 rounded-xl border border-border bg-surface p-6 text-center">
            <h3 className="font-display text-lg font-medium text-ink">
              Questions fréquentes ?
            </h3>
            <p className="mt-2 text-sm text-inkMuted">
              Consultez les fonctionnalités pour en savoir plus.
            </p>
            <Link
              to="/features"
              className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
            >
              Voir les fonctionnalités
            </Link>
          </div>
        </FadeIn>

        <p className="mt-10 text-center text-sm text-inkMuted">
          <Link to="/features" className="text-ink hover:underline">
            ← Fonctionnalités
          </Link>
        </p>
      </div>
    </>
  );
}

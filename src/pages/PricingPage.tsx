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
        <span className="inline-block rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent">
          Tarifs
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
          Tarifs
        </h1>
        <p className="mt-4 text-white/50">
          Une solution adaptée à la taille de votre copropriété.
        </p>

        <FadeIn>
          <div className="mt-10 rounded-2xl border border-white/[0.08] border-t-2 border-t-accent bg-bgCard p-8 md:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold text-white">
                Offre sur mesure
              </h2>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                Recommandé
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-white/50">
              Les tarifs varient selon le nombre d&apos;unités et les modules
              activés. Contactez-nous pour une démonstration et un devis
              personnalisé.
            </p>
            <ul className="mt-8 space-y-4">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-white/[0.05] pb-4 last:border-0 last:pb-0 text-sm text-white/60"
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
          <div className="mt-10 rounded-xl border border-white/[0.08] bg-bgCard p-6 text-center">
            <h3 className="text-lg font-semibold text-white">
              Questions fréquentes ?
            </h3>
            <p className="mt-2 text-sm text-white/50">
              Consultez les fonctionnalités pour en savoir plus.
            </p>
            <Link
              to="/features"
              className="mt-4 inline-block text-sm font-medium text-accent transition-colors hover:text-accentHover"
            >
              Voir les fonctionnalités
            </Link>
          </div>
        </FadeIn>

        <p className="mt-10 text-center text-sm text-white/40">
          <Link to="/features" className="text-white/60 transition-colors hover:text-white">
            &larr; Fonctionnalités
          </Link>
        </p>
      </div>
    </>
  );
}

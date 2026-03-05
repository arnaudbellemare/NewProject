import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Quel logiciel pour gérer un syndicat ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ManagerSyndicat est un logiciel de gestion de syndicat et copropriété pour le Québec avec comptabilité, documents, demandes et approbations.",
      },
    },
    {
      "@type": "Question",
      name: "Comment choisir un logiciel de syndicat ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Évaluez la comptabilité, la gestion documentaire, l'approbation des paiements PAD et le portail copropriétaires. ManagerSyndicat intègre tous ces éléments.",
      },
    },
  ],
};

const features = [
  {
    title: "Comptabilité et plan comptable",
    description:
      "Plan comptable adapté aux copropriétés, budgets d'exploitation et de prévoyance, journal des écritures, rapports financiers (bilan, compte de résultats). Gestion des exercices fiscaux et clôture.",
  },
  {
    title: "Gestion documentaire",
    description:
      "Centralisez procès-verbaux d'assemblées, contrats, polices d'assurance, règlements et documents partagés avec les copropriétaires.",
  },
  {
    title: "Demandes et travaux",
    description:
      "Recevez les demandes des copropriétaires, créez des bons de travail et suivez leur exécution. Communication fluide entre syndic et copropriétaires.",
  },
  {
    title: "Approbation des paiements (PAD)",
    description:
      "Gérez les prélèvements automatiques préautorisés, les réquisitions de paiement et l'approbation des débits bancaires en toute sécurité.",
  },
  {
    title: "Portail copropriétaire",
    description:
      "Les copropriétaires accèdent à leur espace pour consulter leurs frais de condo, soumettre des demandes, consulter les documents et les assemblées.",
  },
];

export function FeaturesPage() {
  return (
    <>
      <SeoHead
        title="Fonctionnalités – Logiciel gestion syndicat | ManagerSyndicat"
        description="Comptabilité, gestion documentaire, demandes, approbations, rapports financiers pour votre copropriété au Québec."
        path="/features"
        keywords="logiciel syndicat, gestion copropriété, comptabilité syndicat, PAD"
        jsonLd={FAQ_LD}
      />
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <span className="inline-block rounded-full bg-tag px-3 py-1 text-xs font-medium uppercase tracking-wider text-inkMuted">
          Plateforme
        </span>
        <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
          Fonctionnalités
        </h1>
        <p className="mt-4 text-inkMuted">
          Tout ce dont vous avez besoin pour gérer votre syndicat et votre
          copropriété.
        </p>

        <div className="mt-14 space-y-12">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="border-b border-border pb-12 last:border-0 last:pb-0"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-inkSubtle">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-2 font-display text-xl font-medium text-ink">
                {f.title}
              </h2>
              <p className="mt-3 leading-relaxed text-inkMuted">
                {f.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <Link
            to="/"
            className="rounded-full bg-btnSecondary px-6 py-3 text-sm font-semibold text-ink hover:bg-btnSecondaryHover"
          >
            Retour
          </Link>
          <Link
            to="/pricing"
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-ink hover:border-borderStrong"
          >
            Tarifs
          </Link>
        </div>
      </div>
    </>
  );
}

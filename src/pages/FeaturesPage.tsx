import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { FadeIn } from "../components/FadeIn";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Quel logiciel pour gérer un syndicat ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nestreva est un logiciel de gestion de syndicat et copropriété pour le Québec avec comptabilité, documents, demandes et approbations.",
      },
    },
    {
      "@type": "Question",
      name: "Comment choisir un logiciel de syndicat ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Évaluez la comptabilité, la gestion documentaire, l'approbation des paiements PAD et le portail copropriétaires. Nestreva intègre tous ces éléments.",
      },
    },
  ],
};

const FeatureCalculator = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
);
const FeatureFolder = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
);
const FeatureWrench = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);
const FeatureCreditCard = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
);
const FeatureUser = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);

const features = [
  { title: "Comptabilité et plan comptable", description: "Plan comptable adapté aux copropriétés, budgets d'exploitation et de prévoyance, journal des écritures, rapports financiers (bilan, compte de résultats). Gestion des exercices fiscaux et clôture.", icon: FeatureCalculator },
  { title: "Gestion documentaire", description: "Centralisez procès-verbaux d'assemblées, contrats, polices d'assurance, règlements et documents partagés avec les copropriétaires.", icon: FeatureFolder },
  { title: "Demandes et travaux", description: "Recevez les demandes des copropriétaires, créez des bons de travail et suivez leur exécution. Communication fluide entre syndic et copropriétaires.", icon: FeatureWrench },
  { title: "Approbation des paiements (PAD)", description: "Gérez les prélèvements automatiques préautorisés, les réquisitions de paiement et l'approbation des débits bancaires en toute sécurité.", icon: FeatureCreditCard },
  { title: "Portail copropriétaire", description: "Les copropriétaires accèdent à leur espace pour consulter leurs frais de condo, soumettre des demandes, consulter les documents et les assemblées.", icon: FeatureUser },
];

export function FeaturesPage() {
  return (
    <>
      <SeoHead
        title="Fonctionnalités – Logiciel gestion syndicat | Nestreva"
        description="Comptabilité, gestion documentaire, demandes, approbations, rapports financiers pour votre copropriété au Québec."
        path="/features"
        keywords="logiciel syndicat, gestion copropriété, comptabilité syndicat, PAD"
        jsonLd={FAQ_LD}
      />
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <span className="inline-block rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent">
          Plateforme
        </span>
        <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
          Fonctionnalités
        </h1>
        <p className="mt-4 text-white/50">
          Tout ce dont vous avez besoin pour gérer votre syndicat et votre
          copropriété.
        </p>

        <div className="mt-14 space-y-0">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <FadeIn key={f.title} delay={i * 0.08}>
                <div className="flex gap-4 border-b border-white/[0.08] py-10 transition-colors last:border-0 hover:bg-white/[0.02]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                    <Icon />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-semibold tracking-tight text-white">
                      {f.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-white/50">
                      {f.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <Link
            to="/"
            className="rounded-full border border-white/[0.15] bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Retour
          </Link>
          <Link
            to="/pricing"
            className="rounded-full border border-white/[0.15] bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Tarifs
          </Link>
        </div>
      </div>
    </>
  );
}

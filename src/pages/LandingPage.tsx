import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { FadeIn } from "../components/FadeIn";
import { InView } from "../components/InView";
import { HeroSection } from "../components/HeroSection";
import { NumberTicker } from "../components/NumberTicker";
import { FaqAccordion } from "../components/FaqAccordion";
import { DiamondButton } from "../components/DiamondButton";
import { APP_URLS } from "../config";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Nestreva",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Plateforme de gestion de syndicat et copropriété pour le Québec.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
  featureList: [
    "Comptabilité et plan comptable",
    "Gestion documentaire",
    "Demandes et travaux",
    "Approbation des paiements",
    "Rapports financiers",
  ],
};

const newsItems = [
  { date: "Mars 2025", category: "Produit", title: "Nestreva lance l'approbation des paiements PAD" },
  { date: "Février 2025", category: "Nouveauté", title: "Portail copropriétaire : consultation des frais et documents" },
  { date: "Janvier 2025", category: "Fonctionnalité", title: "Gestion documentaire et procès-verbaux en ligne" },
  { date: "Décembre 2024", category: "Produit", title: "Comptabilité et plan comptable pour syndicats" },
];

const capabilities = [
  "Comptabilité",
  "PAD",
  "Documents",
  "Assemblées",
  "Budgets",
  "Rapports",
];

const stats = [
  { value: 50, suffix: "+", label: "Syndicats" },
  { value: 1200, suffix: "+", label: "Documents" },
  { value: 500, suffix: "+", label: "Copropriétaires" },
];

const valueCards = [
  {
    title: "Comptabilité",
    description: "Plan comptable, budgets et rapports financiers adaptés aux syndicats.",
    color: "border-t-featureGreen",
    iconColor: "text-featureGreen",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
    ),
  },
  {
    title: "Documents",
    description: "Gestion centralisée des PV, règlements et pièces jointes.",
    color: "border-t-featureOrange",
    iconColor: "text-featureOrange",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
    ),
  },
  {
    title: "Approbations PAD",
    description: "Validation des paiements et prélèvements automatiques en quelques clics.",
    color: "border-t-featurePink",
    iconColor: "text-featurePink",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
    ),
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

const testimonials = [
  {
    quote: "Nestreva nous a fait gagner un temps fou sur la comptabilité et les PV.",
    name: "Marie L.",
    role: "Syndic bénévole",
  },
  {
    quote: "Enfin une plateforme pensée pour le Québec. Intuitive et complète.",
    name: "Jean-Pierre D.",
    role: "Gestionnaire de copropriété",
  },
];

export function LandingPage() {
  return (
    <>
      <SeoHead
        title="Nestreva – Logiciel de gestion de syndicat | Québec"
        description="Logiciel de gestion de syndicat et copropriété pour le Québec. Comptabilité, documents, approbations."
        path="/"
        keywords="syndicat, copropriété, gestion immeuble, condo, Québec, logiciel syndicat"
        jsonLd={JSON_LD}
      />

      <main className="min-h-screen">
        <HeroSection />

        {/* Trust cloud + capabilities */}
        <section className="border-t border-white/[0.08] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <InView>
              <p className="text-center font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white/35">
                50+ syndicats au Québec font confiance à Nestreva
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/50"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </InView>
          </div>
        </section>

        {/* Stats */}
        <section className="border-t border-white/[0.08] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl">
            <InView>
              <div className="grid grid-cols-3 gap-8 md:gap-12">
                {stats.map(({ value, suffix, label }) => (
                  <div key={label} className="text-center">
                    <div className="text-3xl font-bold text-white md:text-4xl">
                      <NumberTicker value={value} suffix={suffix} delay={0.2} />
                    </div>
                    <div className="mt-2 text-sm text-white/40">{label}</div>
                  </div>
                ))}
              </div>
            </InView>
          </div>
        </section>

        {/* Feature cards with accent-colored top borders */}
        <section className="border-t border-white/[0.08] px-6 py-20 md:py-28">
          <div className="mx-auto max-w-5xl">
            <InView>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
                De la paperasse à la simplicité
              </h2>
              <p className="mt-4 max-w-2xl text-white/50">
                Tout ce dont votre syndicat a besoin, centralisé en un seul endroit.
              </p>
              <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
                {valueCards.map((card, i) => (
                  <FadeIn key={card.title} delay={i * 0.1}>
                    <div className={`rounded-xl border border-white/[0.08] border-t-2 ${card.color} bg-bgCard p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover`}>
                      <span className={`${card.iconColor}`}>{card.icon}</span>
                      <h3 className="font-display mt-4 text-lg font-semibold tracking-tight text-white">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/50">
                        {card.description}
                      </p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </InView>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-white/[0.08] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl">
            <FadeIn>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
                Ce qu&apos;ils en pensent
              </h2>
              <p className="mt-2 text-white/50">
                Syndics et gestionnaires nous font confiance.
              </p>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {testimonials.map((t) => (
                  <blockquote
                    key={t.name}
                    className="rounded-xl border border-white/[0.08] bg-bgCard p-6"
                  >
                    <p className="text-white/80 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                    <footer className="mt-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-sm font-semibold text-accent">
                        {getInitials(t.name)}
                      </div>
                      <div className="min-w-0">
                        <cite className="not-italic font-medium text-white block truncate">
                          {t.name}
                        </cite>
                        <p className="text-xs text-white/40">{t.role}</p>
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* News table */}
        <section className="border-t border-white/[0.08] px-6 py-20 md:py-28">
          <div className="mx-auto max-w-5xl">
            <FadeIn>
              <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                Dernières actualités
              </h2>
              <p className="mt-4 text-white/50">
                Produit, nouveautés et fonctionnalités.
              </p>
              <div className="mt-10 overflow-hidden rounded-lg border border-white/[0.08]">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                      <th className="px-4 py-3 text-left font-mono text-xs font-medium uppercase tracking-wider text-white/30">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left font-mono text-xs font-medium uppercase tracking-wider text-white/30">
                        Catégorie
                      </th>
                      <th className="px-4 py-3 text-left font-mono text-xs font-medium uppercase tracking-wider text-white/30">
                        Titre
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {newsItems.map((row) => (
                      <tr
                        key={row.title}
                        className="border-b border-white/[0.05] transition-colors last:border-0 hover:bg-white/[0.03]"
                      >
                        <td className="px-4 py-4 text-sm text-white/40">{row.date}</td>
                        <td className="px-4 py-4 text-sm text-white/40">{row.category}</td>
                        <td className="px-4 py-4 text-sm font-medium text-white">
                          <Link to="/features" className="hover:text-accent transition-colors">
                            {row.title}
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Link
                to="/features"
                className="mt-6 inline-block text-sm font-medium text-white/40 transition-colors hover:text-white"
              >
                Voir tout &rarr;
              </Link>
            </FadeIn>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-white/[0.08] px-6 py-20 md:py-28">
          <div className="mx-auto max-w-3xl">
            <FadeIn>
              <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                Questions fréquentes
              </h2>
              <p className="mt-4 text-white/50">
                Tout ce que vous devez savoir avant de commencer.
              </p>
              <div className="mt-10">
                <FaqAccordion />
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-white/[0.08] bg-bgElevated px-6 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <FadeIn>
              <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                Parlez-en à votre conseil
              </h2>
              <p className="mt-4 text-white/50">
                Contactez-nous pour une démonstration gratuite.
              </p>
              <p className="mt-2">
                <a
                  href="mailto:info@nestreva.com"
                  className="text-accent transition-colors hover:text-accentHover"
                >
                  info@nestreva.com
                </a>
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <DiamondButton href={APP_URLS.manager}>
                  Commencer gratuitement
                </DiamondButton>
                <DiamondButton to="/features" variant="secondary">
                  Fonctionnalités
                </DiamondButton>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  );
}

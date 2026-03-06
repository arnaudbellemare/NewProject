import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { FadeIn } from "../components/FadeIn";
import { InView } from "../components/InView";
import { HeroSection } from "../components/HeroSection";
import { NumberTicker } from "../components/NumberTicker";
import { InfiniteSlider } from "../components/InfiniteSlider";
import { APP_URLS } from "../config";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ManagerSyndicat",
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
  { date: "Mars 2025", category: "Produit", title: "ManagerSyndicat lance l'approbation des paiements PAD" },
  { date: "Février 2025", category: "Nouveauté", title: "Portail copropriétaire : consultation des frais et documents" },
  { date: "Janvier 2025", category: "Fonctionnalité", title: "Gestion documentaire et procès-verbaux en ligne" },
  { date: "Décembre 2024", category: "Produit", title: "Comptabilité et plan comptable pour syndicats" },
];

const partnerItems: Array<{ name: string; icon: React.ReactNode }> = [
  { name: "Comptabilité", icon: <CalculatorIcon /> },
  { name: "PAD", icon: <CreditCardIcon /> },
  { name: "Documents", icon: <FolderIcon /> },
  { name: "Assemblées", icon: <UsersIcon /> },
  { name: "Budgets", icon: <BarChartIcon /> },
  { name: "Rapports", icon: <FileTextIcon /> },
];

const stats = [
  { value: 50, suffix: "+", label: "Syndicats" },
  { value: 1200, suffix: "+", label: "Documents" },
  { value: 500, suffix: "+", label: "Copropriétaires" },
];

function CalculatorIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 text-inkMuted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
  );
}
function CreditCardIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 text-inkMuted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
  );
}
function FolderIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 text-inkMuted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
  );
}
function UsersIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 text-inkMuted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
  );
}
function BarChartIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 text-inkMuted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
  );
}
function FileTextIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 text-inkMuted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
  );
}

const valueCards = [
  {
    title: "Comptabilité",
    description: "Plan comptable, budgets et rapports financiers adaptés aux syndicats.",
    icon: <CalculatorIcon />,
  },
  {
    title: "Documents",
    description: "Gestion centralisée des PV, règlements et pièces jointes.",
    icon: <FolderIcon />,
  },
  {
    title: "Approbations PAD",
    description: "Validation des paiements et prélèvements automatiques en quelques clics.",
    icon: <CreditCardIcon />,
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
    quote: "ManagerSyndicat nous a fait gagner un temps fou sur la comptabilité et les PV.",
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
        title="ManagerSyndicat – Logiciel de gestion de syndicat | Québec"
        description="Logiciel de gestion de syndicat et copropriété pour le Québec. Comptabilité, documents, approbations."
        path="/"
        keywords="syndicat, copropriété, gestion immeuble, condo, Québec, logiciel syndicat"
        jsonLd={JSON_LD}
      />

      <main className="min-h-screen">
        <HeroSection />

        {/* Trusted by + Stats – Marquee + NumberTicker */}
        <section className="relative border-t border-border bg-white px-6 py-16 md:py-20">
          <div className="relative mx-auto max-w-5xl">
            <InView>
              <p className="text-center text-sm font-medium uppercase tracking-wider text-inkSubtle">
                Utilisé par des syndicats au Québec
              </p>
              <div className="mt-8 w-full">
                <InfiniteSlider speed={25} pauseOnHover>
                  {partnerItems.map(({ name, icon }) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-2 rounded-full border border-borderSubtle bg-surface px-4 py-2 text-sm font-medium text-inkMuted"
                    >
                      {icon}
                      {name}
                    </span>
                  ))}
                </InfiniteSlider>
              </div>
              <div className="mt-16 grid grid-cols-3 gap-8 md:gap-12">
                {stats.map(({ value, suffix, label }) => (
                  <div key={label} className="text-center">
                    <div className="border-b-2 border-accent/30 pb-1 font-display text-3xl font-medium text-ink md:text-4xl">
                      <NumberTicker value={value} suffix={suffix} delay={0.2} />
                    </div>
                    <div className="mt-1 text-sm text-inkMuted">{label}</div>
                  </div>
                ))}
              </div>
            </InView>
          </div>
        </section>

        {/* Value cards – BorderTrail/Glow hover */}
        <section className="relative border-t border-border bg-white px-6 py-20 md:py-28">
          <div className="relative mx-auto max-w-5xl">
            <InView>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink md:text-3xl">
                De la paperasse à la simplicité
              </h2>
              <p className="mt-4 max-w-2xl text-inkMuted">
                Tout ce dont votre syndicat a besoin, centralisé en un seul endroit.
              </p>
              <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
                {valueCards.map((card, i) => (
                  <FadeIn key={card.title} delay={i * 0.1}>
                    <div className="rounded-xl border border-border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover">
                      <div className="h-1 w-12 rounded-full bg-accent/60 mb-4" />
                      <div className="flex items-start gap-3">
                        <span className="shrink-0 text-accent">{card.icon}</span>
                        <div>
                          <h3 className="font-display text-lg font-medium text-ink">
                            {card.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-inkMuted">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </InView>
          </div>
        </section>

        {/* News table – Paperclip-style light */}
        <section className="relative border-t border-border bg-white px-6 py-20 md:py-28">
          <div className="relative mx-auto max-w-5xl">
            <FadeIn>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink md:text-3xl">
                Dernières actualités
              </h2>
              <p className="mt-4 text-inkMuted">
                Produit, nouveautés et fonctionnalités.
              </p>
              <div className="mt-10 overflow-hidden rounded-lg border border-border">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-surface">
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-inkSubtle">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-inkSubtle">
                        Catégorie
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-inkSubtle">
                        Titre
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {newsItems.map((row) => (
                      <tr
                        key={row.title}
                        className="border-b border-borderSubtle transition-colors last:border-0 hover:bg-surface"
                      >
                        <td className="px-4 py-4 text-sm text-inkMuted">{row.date}</td>
                        <td className="px-4 py-4 text-sm text-inkMuted">{row.category}</td>
                        <td className="px-4 py-4 text-sm font-medium text-ink">
                          <Link to="/features" className="hover:underline">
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
                className="mt-6 inline-block text-sm font-medium text-inkMuted underline-offset-4 hover:text-ink"
              >
                Voir tout
              </Link>
            </FadeIn>
          </div>
        </section>

        {/* Testimonials – compact, clear hierarchy */}
        <section className="relative border-t border-border bg-white px-6 py-16 md:py-20">
          <div className="relative mx-auto max-w-4xl">
            <FadeIn>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink md:text-3xl">
                Ce qu&apos;ils en pensent
              </h2>
              <p className="mt-2 text-inkMuted">
                Syndics et gestionnaires nous font confiance.
              </p>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {testimonials.map((t) => (
                  <blockquote
                    key={t.name}
                    className="rounded-xl border border-border border-l-4 border-l-accent bg-surface p-6"
                  >
                    <p className="text-ink leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                    <footer className="mt-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-sm font-semibold text-accent">
                        {getInitials(t.name)}
                      </div>
                      <div className="min-w-0">
                        <cite className="not-italic font-medium text-ink block truncate">
                          {t.name}
                        </cite>
                        <p className="text-xs text-inkMuted">{t.role}</p>
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Portals CTA – waabi dark for contrast */}
        <section className="relative bg-waabi-charcoal px-6 py-24 md:py-32">
          <div className="relative mx-auto max-w-4xl">
            <FadeIn>
              <h2 className="font-display text-3xl font-medium tracking-tight text-white md:text-4xl">
                Accédez à vos portails
              </h2>
              <p className="mt-4 text-waabi-muted">
                Connectez-vous à l&apos;espace syndic ou copropriétaire.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={APP_URLS.manager}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-waabi-charcoal transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
                >
                  Espace syndic
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
                <a
                  href={APP_URLS.service}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-waabi-border bg-transparent px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
                >
                  Espace copropriétaire
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Footer CTA – Paperclip-style light */}
        <section className="relative border-t border-border bg-white px-6 py-24 md:py-32">
          <div className="relative mx-auto max-w-3xl text-center">
            <FadeIn delay={0.1}>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink md:text-3xl">
                Nous ne faisons que commencer
              </h2>
              <p className="mt-4 text-inkMuted">
                <a
                  href="mailto:info@managersyndicat.com"
                  className="text-ink underline-offset-4 hover:underline"
                >
                  info@managersyndicat.com
                </a>
              </p>
              <nav className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
                <Link
                  to="/features"
                  className="text-inkMuted transition-colors hover:text-ink"
                >
                  Fonctionnalités
                </Link>
                <Link
                  to="/pricing"
                  className="text-inkMuted transition-colors hover:text-ink"
                >
                  Tarifs
                </Link>
                <a
                  href={APP_URLS.manager}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inkMuted transition-colors hover:text-ink"
                >
                  Espace syndic
                </a>
                <a
                  href={APP_URLS.service}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inkMuted transition-colors hover:text-ink"
                >
                  Espace copropriétaire
                </a>
              </nav>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  );
}

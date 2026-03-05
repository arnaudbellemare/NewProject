import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ClipReveal } from "./ClipReveal";
import { APP_URLS } from "../config";

export function HeroSection() {
  return (
    <section className="relative bg-white px-6 pt-24 pb-16 md:pt-32 md:pb-20">
      <div className="relative mx-auto max-w-4xl">
        <ClipReveal as="h1" delay={0} duration={0.7} className="font-display text-4xl font-medium tracking-tight text-ink md:text-6xl lg:text-7xl">
          Nous avons tracé notre propre chemin.
        </ClipReveal>
        <ClipReveal as="p" delay={0.1} duration={0.7} className="mt-8 max-w-2xl text-lg leading-relaxed text-inkMuted md:text-xl">
          ManagerSyndicat a été conçu pour simplifier la gestion de
          copropriété au Québec : comptabilité, documents, approbations.
        </ClipReveal>
        <ClipReveal as="blockquote" delay={0.2} duration={0.7} className="mt-16 font-display text-xl italic leading-relaxed text-ink md:text-2xl">
          &ldquo;Quand la technologie simplifie la gestion au quotidien,
          les syndicats peuvent se concentrer sur ce qui compte :
          les copropriétaires et l&apos;immeuble.&rdquo;
        </ClipReveal>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            to="/features"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90"
          >
            Découvrir
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <a
            href={APP_URLS.manager}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-ink transition-all hover:border-inkSubtle hover:bg-surface"
          >
            Se connecter
          </a>
        </motion.div>
      </div>
    </section>
  );
}

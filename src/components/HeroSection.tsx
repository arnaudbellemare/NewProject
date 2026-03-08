import { motion } from "framer-motion";
import { FadeIn } from "./FadeIn";
import { DiamondButton } from "./DiamondButton";
import { APP_URLS } from "../config";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] to-[#111111] px-6 pt-28 pb-20 md:pt-40 md:pb-28">
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-accent/[0.04] blur-[120px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl">
        <FadeIn>
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
            <span className="block">La gestion de copropriété</span>
            <span className="block text-accent">simplifiée.</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white/40 md:text-sm">
            Comptabilité &middot; Documents &middot; Approbations pour les syndicats du Québec
          </p>
        </FadeIn>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <DiamondButton href={APP_URLS.manager}>
            Commencer gratuitement
          </DiamondButton>
          <DiamondButton to="/features" variant="secondary">
            Découvrir
          </DiamondButton>
        </motion.div>
        <FadeIn delay={0.4}>
          <p className="mt-6 text-sm text-white/30">
            aucune carte de crédit requise &middot; essai 14 jours
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

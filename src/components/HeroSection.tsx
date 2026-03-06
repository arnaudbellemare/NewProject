import { motion } from "framer-motion";
import { ClipReveal } from "./ClipReveal";
import { TextReveal } from "./TextReveal";
import { DiamondButton } from "./DiamondButton";
import { useMouseParallax } from "../hooks/useMouseParallax";
import { APP_URLS } from "../config";

export function HeroSection() {
  const { ref: parallaxRef, style: parallaxStyle } = useMouseParallax({ strength: 8, ease: 0.06 });

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-surface px-6 pt-24 pb-16 md:pt-32 md:pb-20">
      <div
        ref={parallaxRef}
        style={parallaxStyle}
        className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl">
        <TextReveal
          as="h1"
          delay={0}
          staggerDelay={0.04}
          className="font-display text-4xl font-medium tracking-tight text-ink md:text-6xl lg:text-7xl"
        >
          Nous avons tracé notre propre chemin.
        </TextReveal>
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
          <DiamondButton to="/features">Découvrir</DiamondButton>
          <DiamondButton href={APP_URLS.manager} variant="secondary">
            Se connecter
          </DiamondButton>
        </motion.div>
      </div>
    </section>
  );
}

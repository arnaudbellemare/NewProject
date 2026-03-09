import { useState } from "react";
import { motion } from "framer-motion";
import { APP_URLS } from "../config";

const HERO_VIDEO = "/videos/hero-bg.mp4";

const partnerLogos = [
  "Groupe Velora",
  "Atlas Immobilier",
  "Crown Properties",
  "Pinnacle Gestion",
  "Vertex Capital",
  "Sendoso",
];

export function HeroSection() {
  const [portalHighlight, setPortalHighlight] = useState(false);

  const triggerPortalAnimation = () => {
    setPortalHighlight(true);
    setTimeout(() => setPortalHighlight(false), 800);
  };

  return (
    <section
      className="relative w-full min-h-screen flex flex-col justify-between items-center overflow-hidden bg-[#0a0a0a]"
      aria-label="Hero"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.1) 40%, transparent 70%)",
        }}
      />

      <div className="relative z-[2] max-w-4xl px-6 lg:px-16 w-full text-center flex flex-col items-center flex-1 justify-center pt-24">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-playfair font-bold text-[clamp(2.5rem,6vw,4.5rem)] lg:text-[clamp(3.5rem,7vw,5.5rem)] leading-[1.05] tracking-[-0.02em] text-white mb-5"
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            Votre tranquillité.
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Notre affaire.
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="font-sans text-lg lg:text-xl text-white/75 max-w-xl mb-8 mx-auto"
        >
          Syndicat de copropriété et gestion locative à Montréal
        </motion.p>

        <motion.button
          type="button"
          onClick={triggerPortalAnimation}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-neutral-700 text-white mb-10 transition-colors duration-300 cursor-pointer"
        >
          <span className="w-1.5 h-1.5 rounded-full shrink-0 animate-flash-green bg-velora-green" aria-hidden />
          <span className="text-white inline-flex items-center shrink-0" aria-hidden>
            <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 2h12M8 2v8M5 10l3 4 3-4Z" />
            </svg>
          </span>
          <span className="font-sans text-xs font-medium uppercase tracking-wider">
            Découvrez nos services
          </span>
          <span className="text-white inline-flex items-center shrink-0" aria-hidden>
            <svg viewBox="0 0 16 16" className="w-4 h-4 scale-x-[-1]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 2h12M8 2v8M5 10l3 4 3-4Z" />
            </svg>
          </span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <motion.a
            href={APP_URLS.manager}
            target="_blank"
            rel="noopener noreferrer"
            animate={portalHighlight ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5, times: [0, 0.5, 1] }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-white/95 text-black font-sans font-semibold text-base hover:bg-white transition-colors duration-300 shadow-lg shadow-black/20"
          >
            Espace syndic
            <span className="text-sm" aria-hidden="true">→</span>
          </motion.a>
          <motion.a
            href={APP_URLS.service}
            target="_blank"
            rel="noopener noreferrer"
            animate={portalHighlight ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5, times: [0, 0.5, 1] }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-white/95 text-black font-sans font-semibold text-base hover:bg-white transition-colors duration-300 shadow-lg shadow-black/20"
          >
            Espace copropriétaire
            <span className="text-sm" aria-hidden="true">→</span>
          </motion.a>
        </motion.div>
      </div>

      <div className="relative z-[2] w-full pb-12 lg:pb-16 px-6 lg:px-16">
        <div className="max-w-[90rem] mx-auto flex flex-wrap justify-center items-center gap-8 lg:gap-12 opacity-80">
          {partnerLogos.map((name, i) => (
            <motion.span
              key={name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.9, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
              className="font-sans text-sm lg:text-base font-semibold text-white/90 tracking-wide"
            >
              {name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

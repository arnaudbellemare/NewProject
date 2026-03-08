import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type FaqItem = {
  question: string;
  answer: string;
};

const faqData: FaqItem[] = [
  {
    question: "ManagerSyndicat est-il adapté aux syndicats du Québec ?",
    answer:
      "Oui, ManagerSyndicat a été conçu spécifiquement pour les syndicats de copropriété au Québec. Le plan comptable, les rapports financiers et les flux d'approbation respectent les exigences québécoises.",
  },
  {
    question: "Combien coûte la plateforme ?",
    answer:
      "Les tarifs varient selon le nombre d'unités et les modules activés. Contactez-nous pour une démonstration gratuite et un devis personnalisé adapté à votre copropriété.",
  },
  {
    question: "Comment les copropriétaires accèdent-ils à leurs informations ?",
    answer:
      "Chaque copropriétaire dispose d'un portail sécurisé pour consulter ses frais de condo, soumettre des demandes de travaux, accéder aux documents partagés et suivre les assemblées.",
  },
  {
    question: "Peut-on gérer les paiements PAD ?",
    answer:
      "Oui, ManagerSyndicat intègre la gestion complète des prélèvements automatiques préautorisés (PAD), incluant les réquisitions de paiement et l'approbation des débits bancaires.",
  },
  {
    question: "Offrez-vous un essai gratuit ?",
    answer:
      "Oui, nous offrons un essai gratuit de 14 jours sans carte de crédit requise. Vous pouvez explorer toutes les fonctionnalités de la plateforme pendant cette période.",
  },
  {
    question: "Comment obtenir une démonstration ?",
    answer:
      "Écrivez-nous à info@managersyndicat.com ou utilisez le bouton « Commencer gratuitement » pour planifier une démonstration personnalisée avec notre équipe.",
  },
];

function FaqRow({ item, isOpen, onToggle }: { item: FaqItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-white/[0.08] last:border-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-accent"
      >
        <span className="text-base font-medium text-white">{item.question}</span>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.15] text-white/60 transition-transform duration-200">
          <motion.svg
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2 }}
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </motion.svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-12 text-sm leading-relaxed text-white/50">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y-0">
      {faqData.map((item, i) => (
        <FaqRow
          key={item.question}
          item={item}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? null : i)}
        />
      ))}
    </div>
  );
}

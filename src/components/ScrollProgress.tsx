import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(height > 0 ? winScroll / height : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed left-0 right-0 top-0 z-[60] h-0.5 bg-transparent"
      aria-hidden
    >
      <motion.div
        className="h-full bg-accent"
        style={{ width: `${progress * 100}%` }}
        initial={false}
        transition={{ type: "spring", stiffness: 100, damping: 30 }}
      />
    </div>
  );
}

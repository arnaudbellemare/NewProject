import { useState } from "react";
import { motion } from "framer-motion";

export type InfiniteSliderProps = {
  children: React.ReactNode;
  speed?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
};

export function InfiniteSlider({
  children,
  speed = 25,
  direction = "left",
  pauseOnHover = true,
  className = "",
}: InfiniteSliderProps) {
  const [isPaused, setIsPaused] = useState(false);
  const items = Array.isArray(children) ? children : [children];
  const duplicated = [...items, ...items];

  return (
    <div
      className={`overflow-hidden ${className}`}
      onMouseEnter={pauseOnHover ? () => setIsPaused(true) : undefined}
      onMouseLeave={pauseOnHover ? () => setIsPaused(false) : undefined}
      aria-hidden
    >
      <motion.div
        className="flex gap-8 whitespace-nowrap md:gap-12"
        animate={{
          x: direction === "left" ? [0, "-50%"] : ["-50%", 0],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: isPaused ? 99999 : speed,
            ease: "linear",
          },
        }}
      >
        {duplicated.map((child, i) => (
          <span key={i} className="inline-flex min-w-max shrink-0 items-center gap-2">
            {child}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

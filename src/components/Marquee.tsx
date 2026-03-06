import { motion } from "framer-motion";

export function Marquee({
  items,
  className = "",
  speed = 30,
}: {
  items: string[];
  className?: string;
  speed?: number;
}) {
  const duplicated = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <motion.div
        className="flex gap-12 whitespace-nowrap md:gap-16"
        animate={{ x: [0, -50 + "%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
      >
        {duplicated.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="text-base font-medium text-inkMuted md:text-lg"
          >
            {name}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

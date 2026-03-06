import { motion } from "framer-motion";

export type TextRevealProps = {
  children: string;
  as?: "h1" | "h2" | "p" | "span";
  delay?: number;
  staggerDelay?: number;
  className?: string;
};

const wordVariant = {
  hidden: { y: "100%", opacity: 0 },
  visible: { y: "0%", opacity: 1 },
};

export function TextReveal({
  children,
  as: As = "h1",
  delay = 0,
  staggerDelay = 0.04,
  className = "",
}: TextRevealProps) {
  const words = children.trim().split(/\s+/);

  const Wrapper = motion[As] as React.ComponentType<React.ComponentProps<typeof motion.div>>;

  return (
    <Wrapper
      className={"overflow-hidden " + className}
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block overflow-hidden pb-[0.28em]"
          style={{ marginRight: "0.25em" }}
          variants={wordVariant}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </Wrapper>
  );
}

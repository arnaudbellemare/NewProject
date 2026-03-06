import { motion } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

type ClipRevealProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "span" | "p" | "h1" | "h2" | "blockquote";
};

export function ClipReveal({
  children,
  delay = 0,
  duration = 0.7,
  className = "",
  as = "div",
}: ClipRevealProps) {
  const Component = motion[as];

  return (
    <div className={`overflow-hidden pb-[0.28em] ${className}`}>
      <Component
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{
          duration,
          delay,
          ease,
        }}
        className="block"
      >
        {children}
      </Component>
    </div>
  );
}

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

type DiamondButtonProps = {
  to?: string;
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const clipPathHex =
  "polygon(12px 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0 50%)";
const clipPathRect = "polygon(0 0, 100% 0, 100% 50%, 100% 100%, 0 100%, 0 50%)";

export function DiamondButton({
  to,
  href,
  children,
  variant = "primary",
  className = "",
}: DiamondButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold overflow-visible";
  const primary = "bg-ink text-white hover:bg-ink/95";
  const secondary =
    "border border-border bg-white text-ink hover:border-inkSubtle hover:bg-surface";

  const shared = `${base} ${variant === "primary" ? primary : secondary} ${className}`;

  const content = (
    <>
      {children}
      <svg
        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 8l4 4m0 0l-4 4m4-4H3"
        />
      </svg>
    </>
  );

  const MotionLink = motion(Link);
  const MotionA = motion.a;

  const motionProps = {
    initial: { clipPath: clipPathHex },
    whileHover: { clipPath: clipPathRect },
    transition: { duration: 0.3 },
    className: shared,
  };

  if (to) {
    return (
      <MotionLink to={to} {...motionProps}>
        {content}
      </MotionLink>
    );
  }

  if (href) {
    return (
      <MotionA href={href} {...motionProps}>
        {content}
      </MotionA>
    );
  }

  return null;
}

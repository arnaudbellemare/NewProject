import { Link } from "react-router-dom";

type DiamondButtonProps = {
  to?: string;
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function DiamondButton({
  to,
  href,
  children,
  variant = "primary",
  className = "",
}: DiamondButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200";
  const primary =
    "bg-white text-[#0a0a0a] hover:opacity-90 hover:scale-[1.02]";
  const secondary =
    "border border-white/[0.15] bg-transparent text-white hover:bg-white/10";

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

  if (to) {
    return (
      <Link to={to} className={shared}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={shared}>
        {content}
      </a>
    );
  }

  return null;
}

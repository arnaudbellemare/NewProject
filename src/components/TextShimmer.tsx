export function TextShimmer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={"inline-block bg-gradient-to-r from-ink via-inkMuted to-ink bg-[length:200%_100%] bg-clip-text text-transparent " + className}
      style={{
        animation: "shimmer 3s ease-in-out infinite",
      }}
    >
      {children}
    </span>
  );
}

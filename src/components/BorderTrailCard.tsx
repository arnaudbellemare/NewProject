import { motion } from "framer-motion";

export function BorderTrailCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={"group relative overflow-hidden rounded-xl border border-border bg-tag/30 p-6 transition-colors hover:border-borderStrong hover:bg-tag/50 " + className}
      whileHover="hover"
      variants={{ hover: {} }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100"
        variants={{ hover: { opacity: 1, transition: { duration: 0.25 } } }}
        style={{
          background: "linear-gradient(90deg, transparent, rgba(13, 148, 136, 0.08), transparent)",
          backgroundSize: "200% 100%",
        }}
      />
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100"
        variants={{ hover: { opacity: 1, transition: { duration: 0.2 } } }}
        style={{
          boxShadow: "inset 0 0 20px rgba(13, 148, 136, 0.06)",
          border: "1px solid rgba(13, 148, 136, 0.2)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

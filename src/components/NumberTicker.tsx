import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useInView, useMotionValueEvent } from "framer-motion";

export type NumberTickerProps = {
  value: number;
  suffix?: string;
  duration?: number;
  delay?: number;
  className?: string;
};

export function NumberTicker({
  value,
  suffix = "",
  duration = 1.5,
  delay = 0,
  className = "",
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 30, stiffness: 100 });
  const [display, setDisplay] = useState(0);

  useMotionValueEvent(spring, "change", (v) => setDisplay(Math.round(v)));

  useEffect(() => {
    if (!isInView) return;
    const t = setTimeout(() => {
      motionValue.set(value);
    }, delay * 1000);
    return () => clearTimeout(t);
  }, [isInView, value, delay, motionValue]);

  return (
    <motion.span ref={ref} className={className}>
      <motion.span
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.2 }}
      >
        {Intl.NumberFormat("fr-CA").format(display)}
        {suffix}
      </motion.span>
    </motion.span>
  );
}

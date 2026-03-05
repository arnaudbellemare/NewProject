import { useEffect, useRef, useState } from "react";

type Options = {
  strength?: number;
  invert?: boolean;
  ease?: number;
  containerRef?: React.RefObject<HTMLElement | null>;
};

export function useMouseParallax(options: Options = {}) {
  const { strength = 12, invert = false, ease = 0.08, containerRef } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);

  useEffect(() => {
    const el = ref.current;
    const container = containerRef?.current ?? document.documentElement;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = (e.clientX - centerX) / (rect.width / 2);
      const y = (e.clientY - centerY) / (rect.height / 2);
      const mult = invert ? -1 : 1;
      target.current = {
        x: Math.max(-1, Math.min(1, x)) * strength * mult,
        y: Math.max(-1, Math.min(1, y)) * strength * mult,
      };
    };

    const handleMouseLeave = () => {
      target.current = { x: 0, y: 0 };
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * ease;
      current.current.y += (target.current.y - current.current.y) * ease;
      setStyle({ x: current.current.x, y: current.current.y });
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(raf.current);
    };
  }, [strength, invert, ease, containerRef]);

  return {
    ref,
    style: {
      transform: `translate3d(${style.x}px, ${style.y}px, 0)`,
      willChange: "transform",
    },
  };
}

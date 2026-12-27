import { type ReactNode, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type CinematicRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
};

/**
 * Reveal leve acionado quando o elemento entra no viewport.
 * Respeita prefers-reduced-motion e reverte a timeline no unmount.
 */
export function CinematicReveal({
  children,
  className,
  delay = 0,
  y = 28,
  duration = 0.8,
}: CinematicRevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(root.current, { autoAlpha: 0, y }, {
      autoAlpha: 1,
      y: 0,
      duration,
      delay,
      ease: "power2.out",
      scrollTrigger: {
        trigger: root.current,
        start: "top 88%",
        once: true,
      },
    });
  }, { scope: root, dependencies: [delay, y, duration] });

  return <div ref={root} className={className}>{children}</div>;
}

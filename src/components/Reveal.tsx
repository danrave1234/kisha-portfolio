"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Milliseconds to hold before this element animates in. */
  delay?: number;
  /** Adds the slow image settle used for photography. */
  media?: boolean;
  className?: string;
  as?: ElementType;
};

/**
 * Fades and lifts its children the first time they enter the viewport.
 * Uses IntersectionObserver rather than a scroll listener so it stays cheap,
 * and unobserves once shown so nothing re-animates on the way back up.
 */
export default function Reveal({
  children,
  delay = 0,
  media = false,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-shown={shown}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className={`reveal ${media ? "reveal-media" : ""} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}

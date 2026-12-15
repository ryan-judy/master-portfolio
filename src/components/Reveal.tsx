"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function Reveal({ children, delayMs = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    // Elements already in or above the viewport stay immediately visible
    if (rect.top <= window.innerHeight * 0.98) {
      return;
    }

    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight
          ) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "120px 0px 80px 0px", threshold: 0.01 }
    );

    const handleHashOrScroll = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 120) {
        setVisible(true);
        observer.disconnect();
      }
    };

    observer.observe(el);
    window.addEventListener("hashchange", handleHashOrScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", handleHashOrScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-base ${
        visible ? "reveal-visible" : "reveal-hidden"
      } ${className}`}
    >
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const DIGITS = "0123456789".split("");

/** Rolls each digit into place the first time the number scrolls into view. */
export function RollingNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Starts settled, so the number is right without JavaScript.
  const [settled, setSettled] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || element.getBoundingClientRect().top < window.innerHeight) return;
    setSettled(false);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSettled(true);
      observer.disconnect();
    }, { threshold: 0.6 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex tabular-nums">
        {value.split("").map((character, index) => {
          const digit = DIGITS.indexOf(character);
          if (digit < 0) return <span key={index}>{character}</span>;
          return (
            <span key={index} className="inline-block h-[1em] overflow-hidden">
              <span
                className="block transition-transform duration-(--duration-very-slow) ease-(--ease-smooth-out)"
                style={{ transform: `translateY(${settled ? -digit : 0}em)`, transitionDelay: `calc(${index} * var(--duration-stagger))` }}
              >
                {DIGITS.map((item) => <span key={item} className="block h-[1em] leading-none">{item}</span>)}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

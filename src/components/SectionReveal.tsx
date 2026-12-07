 "use client";

import { ReactNode, useEffect, useRef, useState } from "react";

export function SectionReveal({
  children,
  delayMs = 0,
  className = "",
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={[
        "reveal-once",
        visible ? "reveal-once-visible" : "",
        className,
      ].join(" ")}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}


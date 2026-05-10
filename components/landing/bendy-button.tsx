"use client";

import Link from "next/link";
import type { Route } from "next";
import type { CSSProperties, ReactNode } from "react";

type Variant = "solid" | "ghost" | "violet";

const variantClass: Record<Variant, string> = {
  solid:
    "border-transparent bg-white text-zinc-950 hover:bg-zinc-100",
  ghost:
    "border-white/40 bg-transparent text-white hover:border-white",
  violet:
    "border-transparent bg-brand-violet text-white hover:bg-brand-violet/90"
};

interface BendyButtonProps {
  href: string;
  label: string;
  variant?: Variant;
  className?: string;
  trailing?: ReactNode;
}

export function BendyButton({
  href,
  label,
  variant = "solid",
  className = "",
  trailing
}: BendyButtonProps) {
  const chars = Array.from(label);
  const last = Math.max(chars.length - 1, 1);

  return (
    <Link
      href={href as Route}
      className={`bendy-trigger group inline-flex h-12 items-center justify-center gap-3 rounded-full border px-7 text-xs font-semibold uppercase tracking-pill transition-colors ${variantClass[variant]} ${className}`}
    >
      <span className="bendy-text inline-flex">
        {chars.map((char, i) => {
          const t = i / last;
          const lift = Math.sin(Math.PI * t) * 7;
          const tilt = (t - 0.5) * 10;
          const style: CSSProperties = {
            ["--bend" as string]: `translate3d(0, ${(-lift).toFixed(2)}px, 0) rotate(${tilt.toFixed(2)}deg)`,
            transitionDelay: `${i * 22}ms`
          };
          return (
            <span key={i} className="bendy-char" style={style}>
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </span>
      {trailing}
    </Link>
  );
}

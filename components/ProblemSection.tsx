"use client";

import { copy, type Lang } from "@/lib/copy";

interface Props {
  lang: Lang;
}

export default function ProblemSection({ lang }: Props) {
  const t = copy[lang].problem;

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-midnight-tide">
      <div className="max-w-5xl mx-auto">
        <p className="font-overline text-coral-pulse uppercase tracking-[0.15em] text-xs md:text-sm mb-4">
          {t.overline}
        </p>
        <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight tracking-tight mb-8 text-white max-w-4xl">
          {t.h2}
        </h2>
        <p className="font-body text-lg text-white/80 leading-relaxed mb-12 max-w-3xl">
          {t.body}
        </p>
        <ul className="space-y-4 max-w-3xl">
          {t.points.map((point, i) => (
            <li key={i} className="flex items-start gap-4 text-white/90 text-base md:text-lg">
              <span className="text-coral-pulse font-bold mt-1">→</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

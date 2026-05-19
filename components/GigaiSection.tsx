"use client";

import { copy, type Lang } from "@/lib/copy";

interface Props {
  lang: Lang;
}

export default function GigaiSection({ lang }: Props) {
  const t = copy[lang].gigai;

  return (
    <section id="gigai" className="py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-deep-ocean via-midnight-tide to-deep-ocean relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purpose-violet/10 rounded-full blur-3xl -z-0" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="font-overline text-purpose-violet uppercase tracking-[0.15em] text-xs md:text-sm mb-4">
            {t.overline}
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight tracking-tight mb-6 text-white">
            {t.h2}
          </h2>
          <p className="font-body text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">{t.body}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {t.pillars.map((pillar, i) => (
            <div key={i} className="bg-white/5 border border-purpose-violet/30 rounded-xl p-6 text-center backdrop-blur-sm">
              <div className="text-purpose-violet font-display font-bold text-4xl mb-3">{pillar.letter}</div>
              <h4 className="text-white font-semibold mb-2">{pillar.name}</h4>
              <p className="text-white/60 text-sm">{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 pt-8 border-t border-white/10">
          {t.stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="font-display font-bold text-4xl text-surf-cyan mb-2">{stat.value}</div>
              <p className="text-white/80 text-sm leading-relaxed mb-1">{stat.text}</p>
              <p className="text-white/40 text-xs italic">— {stat.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

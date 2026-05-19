"use client";

import { copy, type Lang } from "@/lib/copy";

interface Props {
  lang: Lang;
}

export default function CaseSection({ lang }: Props) {
  const t = copy[lang].case;

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-deep-teal">
      <div className="max-w-5xl mx-auto">
        <p className="font-overline text-warm-sand uppercase tracking-[0.15em] text-xs mb-4">
          {t.overline}
        </p>
        <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight tracking-tight mb-4 text-white">
          {t.h2}
        </h2>
        <p className="font-body text-white/60 mb-12 text-base">{t.intro}</p>

        <div className="grid md:grid-cols-2 gap-6">
          {t.cases.map((c, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col gap-4 hover:border-surf-cyan/30 transition-colors"
            >
              {/* Tag */}
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-surf-cyan/80 bg-surf-cyan/10 rounded-full px-3 py-1 w-fit">
                {c.tag}
              </span>

              {/* Resultado highlight */}
              <div>
                <p className="font-display font-bold text-4xl text-white leading-none">{c.result}</p>
                <p className="text-white/50 text-sm mt-1">{c.resultLabel}</p>
              </div>

              {/* Cliente */}
              <p className="text-warm-sand text-xs uppercase tracking-widest font-semibold">{c.client}</p>

              {/* Cuerpo */}
              <p className="font-body text-white/75 text-sm leading-relaxed">{c.body}</p>

              {/* Badge de colaboración si aplica */}
              {c.badge && (
                <div className="mt-auto pt-4 border-t border-white/10">
                  <span className="text-white/40 text-xs italic">{c.badge}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

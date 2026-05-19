"use client";

import { copy, type Lang } from "@/lib/copy";

interface Props {
  lang: Lang;
}

export default function SKUsSection({ lang }: Props) {
  const t = copy[lang].skus;
  const skus = [t.sku1, t.sku2, t.sku3];

  return (
    <section id="skus" className="py-24 px-6 md:px-12 lg:px-24 bg-deep-ocean">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-overline text-surf-cyan uppercase tracking-[0.15em] text-xs md:text-sm mb-4">
            {t.overline}
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight tracking-tight mb-6 text-white">
            {t.h2}
          </h2>
          <p className="font-body text-lg text-white/70 max-w-2xl mx-auto">
            {t.sub}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skus.map((sku, i) => (
            <div key={i} className="bg-midnight-tide border border-white/10 rounded-2xl p-8 hover:border-surf-cyan/50 transition-colors flex flex-col">
              <h3 className="font-display font-bold text-xl text-white mb-2">{sku.name}</h3>
              <p className="text-surf-cyan text-sm font-medium mb-4">{sku.tagline}</p>
              <p className="text-white/70 text-sm leading-relaxed mb-6 flex-grow">{sku.body}</p>
              <div className="space-y-1 mb-6">
                <p className="text-white/50 text-xs uppercase tracking-wider">{sku.duration}</p>
                <p className="text-white font-semibold text-lg">{sku.price}</p>
              </div>
              <a href="mailto:edwinm@surfing.digital?subject=Consulta%20sobre%20SKU" className="text-surf-cyan hover:text-open-sky transition-colors text-sm font-medium">
                {sku.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

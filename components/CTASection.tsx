"use client";

import { copy, type Lang } from "@/lib/copy";

interface Props {
  lang: Lang;
}

export default function CTASection({ lang }: Props) {
  const t = copy[lang].cta;

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-deep-ocean relative overflow-hidden">
      {/* Ola de fondo */}
      <div className="absolute inset-0 opacity-10 -z-0 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ctaWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0BB7B7" stopOpacity="0" />
              <stop offset="50%" stopColor="#0BB7B7" stopOpacity="1" />
              <stop offset="100%" stopColor="#0BB7B7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,200 C360,80 720,320 1080,160 C1260,80 1380,240 1440,200" stroke="url(#ctaWave)" strokeWidth="2" fill="none" />
          <path d="M0,280 C360,180 720,380 1080,240 C1260,160 1380,300 1440,260" stroke="url(#ctaWave)" strokeWidth="1.5" fill="none" opacity="0.5" />
        </svg>
      </div>

      {/* Glow coral */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-surf-cyan/8 rounded-full blur-3xl -z-0" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <p className="font-overline text-surf-cyan uppercase tracking-[0.2em] text-xs mb-4">
          {t.overline}
        </p>
        <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight tracking-tight mb-6 text-white">
          {t.h2}
        </h2>
        <p className="font-body text-lg text-white/75 mb-12 leading-relaxed">{t.body}</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="mailto:edwinm@surfing.digital?subject=Surfing%20Digital%20-%20Quiero%20una%20llamada"
            className="bg-surf-cyan text-deep-ocean font-bold px-10 py-4 rounded-full hover:bg-open-sky hover:text-white transition-all shadow-lg shadow-surf-cyan/20 text-base"
          >
            {t.button}
          </a>
          <a
            href="#"
            className="text-white/70 border border-white/20 px-8 py-4 rounded-full hover:border-surf-cyan hover:text-surf-cyan transition-all text-sm"
          >
            {t.buttonSecondary}
          </a>
        </div>

        {/* Garantía de fricción cero */}
        <p className="mt-8 text-white/30 text-xs">
          {lang === "es"
            ? "Sin compromiso · 30 minutos · Respuesta en 24h"
            : "No commitment · 30 minutes · Reply within 24h"}
        </p>
      </div>
    </section>
  );
}

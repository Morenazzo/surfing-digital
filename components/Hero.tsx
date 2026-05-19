"use client";

import { copy, type Lang } from "@/lib/copy";

interface Props {
  lang: Lang;
}

export default function Hero({ lang }: Props) {
  const t = copy[lang].hero;

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 pt-28 pb-20 overflow-hidden">
      {/* Fondo gradiente */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-ocean via-midnight-tide to-deep-ocean -z-10" />

      {/* Glow central */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-surf-cyan/5 rounded-full blur-3xl -z-10" />

      {/* Ondas SVG decorativas */}
      <div className="absolute inset-0 opacity-15 -z-10">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0BB7B7" stopOpacity="0" />
              <stop offset="40%" stopColor="#0BB7B7" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0BB7B7" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#009FD5" stopOpacity="0" />
              <stop offset="50%" stopColor="#009FD5" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#009FD5" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Ola principal */}
          <path d="M-100,550 C200,400 400,650 720,500 C1040,350 1280,600 1540,450" stroke="url(#waveGrad1)" strokeWidth="2.5" fill="none" />
          {/* Ola media */}
          <path d="M-100,650 C250,520 450,720 720,600 C990,480 1200,680 1540,560" stroke="url(#waveGrad2)" strokeWidth="1.5" fill="none" opacity="0.7" />
          {/* Ola sutil */}
          <path d="M-100,730 C300,640 500,780 720,680 C940,580 1150,740 1540,650" stroke="url(#waveGrad1)" strokeWidth="1" fill="none" opacity="0.4" />
          {/* Puntos de datos flotantes */}
          <circle cx="200" cy="200" r="2" fill="#0BB7B7" opacity="0.4" />
          <circle cx="400" cy="150" r="1.5" fill="#009FD5" opacity="0.3" />
          <circle cx="900" cy="180" r="2" fill="#0BB7B7" opacity="0.5" />
          <circle cx="1200" cy="120" r="1.5" fill="#009FD5" opacity="0.3" />
          <circle cx="600" cy="250" r="1" fill="#FFD08D" opacity="0.4" />
          <circle cx="1100" cy="300" r="2" fill="#FFD08D" opacity="0.3" />
          {/* Líneas de grid sutil */}
          <line x1="0" y1="200" x2="1440" y2="200" stroke="#0BB7B7" strokeWidth="0.3" opacity="0.2" strokeDasharray="4 12" />
          <line x1="0" y1="350" x2="1440" y2="350" stroke="#0BB7B7" strokeWidth="0.3" opacity="0.1" strokeDasharray="4 12" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Overline badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="h-px w-8 bg-surf-cyan opacity-60" />
          <p className="font-overline text-surf-cyan uppercase tracking-[0.2em] text-xs">
            {t.overline}
          </p>
          <span className="h-px w-8 bg-surf-cyan opacity-60" />
        </div>

        {/* H1 */}
        <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8 text-white">
          {t.h1}
        </h1>

        {/* Subtítulo */}
        <p className="font-body text-lg md:text-xl text-white/75 max-w-3xl mx-auto mb-12 leading-relaxed">
          {t.sub}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <a
            href="mailto:edwinm@surfing.digital?subject=Diagnóstico%20Surfing%20Digital"
            className="bg-surf-cyan text-deep-ocean font-bold px-8 py-4 rounded-full hover:bg-open-sky hover:text-white transition-all shadow-lg shadow-surf-cyan/20"
          >
            {t.ctaPrimary}
          </a>
          <a
            href="#gigai"
            className="text-white/80 border border-white/20 px-8 py-4 rounded-full hover:border-surf-cyan hover:text-surf-cyan transition-all"
          >
            {t.ctaSecondary}
          </a>
        </div>

        {/* Stats rápidos */}
        <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto border-t border-white/10 pt-12">
          <div className="text-center">
            <p className="font-display font-bold text-2xl text-surf-cyan">3</p>
            <p className="text-white/50 text-xs mt-1">SKUs fijos</p>
          </div>
          <div className="text-center border-x border-white/10">
            <p className="font-display font-bold text-2xl text-surf-cyan">US+LatAm</p>
            <p className="text-white/50 text-xs mt-1">Mercados</p>
          </div>
          <div className="text-center">
            <p className="font-display font-bold text-2xl text-surf-cyan">GIGAI</p>
            <p className="text-white/50 text-xs mt-1">Framework propio</p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { copy, type Lang } from "@/lib/copy";

interface Props {
  lang: Lang;
}

const badges = [
  "Singularity University",
  "ExO Certified",
  "Forbes México · 48 artículos",
  "TEDx Speaker",
  "MOOC Anáhuac 2026",
];

export default function FounderSection({ lang }: Props) {
  const t = copy[lang].founder;

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-midnight-tide relative overflow-hidden">
      {/* Glow decorativo */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-surf-cyan/5 rounded-full blur-3xl -z-0" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Columna izquierda: texto */}
          <div>
            <p className="font-overline text-soft-rose uppercase tracking-[0.2em] text-xs mb-4">
              {t.overline}
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight tracking-tight mb-6 text-white">
              {t.h2}
            </h2>
            <p className="font-body text-base md:text-lg text-white/80 leading-relaxed mb-8">
              {t.body}
            </p>

            {/* Mantra del héroe */}
            <blockquote className="border-l-2 border-surf-cyan pl-4 mb-8">
              <p className="text-surf-cyan italic text-lg font-medium">
                "Quien quiere, puede."
              </p>
            </blockquote>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-white/60 hover:border-surf-cyan/40 hover:text-white/80 transition-colors"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Columna derecha: personaje */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              {/* Fondo circular decorativo */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-surf-cyan/20 to-open-sky/10 blur-2xl scale-110" />

              {/* Foto del founder — reemplaza public/edwin.jpg con tu headshot preferido */}
              <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/edwin.jpg"
                  alt="Edwin Moreno Marún — Founder, Surfing Digital"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                />
                {/* Gradiente inferior sutil */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-midnight-tide/60 to-transparent" />
              </div>

              {/* Badge flotante — US + LatAm */}
              <div className="absolute -bottom-2 -left-4 bg-deep-ocean border border-surf-cyan/30 rounded-xl px-4 py-2 shadow-xl">
                <p className="text-surf-cyan font-bold text-sm">US + LatAm</p>
                <p className="text-white/50 text-xs">AI Studio</p>
              </div>

              {/* Badge flotante — GIGAI */}
              <div className="absolute -top-2 -right-4 bg-deep-ocean border border-warm-sand/30 rounded-xl px-4 py-2 shadow-xl">
                <p className="text-warm-sand font-bold text-sm">GIGAI</p>
                <p className="text-white/50 text-xs">Framework</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

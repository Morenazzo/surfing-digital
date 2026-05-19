"use client";

import type { Lang } from "@/lib/copy";

interface Props {
  lang: Lang;
  onChange: (lang: Lang) => void;
}

export default function LanguageToggle({ lang, onChange }: Props) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm p-1 text-sm">
      <button
        onClick={() => onChange("es")}
        className={`px-3 py-1 rounded-full transition-colors ${
          lang === "es"
            ? "bg-surf-cyan text-deep-ocean font-semibold"
            : "text-white/70 hover:text-white"
        }`}
        aria-label="Cambiar a español"
      >
        ES
      </button>
      <button
        onClick={() => onChange("en")}
        className={`px-3 py-1 rounded-full transition-colors ${
          lang === "en"
            ? "bg-surf-cyan text-deep-ocean font-semibold"
            : "text-white/70 hover:text-white"
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
    </div>
  );
}

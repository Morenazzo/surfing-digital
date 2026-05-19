"use client";

import Image from "next/image";
import { copy, type Lang } from "@/lib/copy";

interface Props {
  lang: Lang;
}

export default function Footer({ lang }: Props) {
  const t = copy[lang].footer;
  const year = new Date().getFullYear();

  return (
    <footer className="py-16 px-6 md:px-12 lg:px-24 bg-deep-ocean border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <Image
              src="/logo-horizontal.png"
              alt="Surfing Digital"
              width={240}
              height={80}
              className="h-14 w-auto brightness-0 invert mb-3"
            />
            <p className="text-surf-cyan italic max-w-md">{t.tagline}</p>
          </div>
          <div className="flex gap-6 text-sm text-white/60">
            <a href="mailto:edwinm@surfing.digital" className="hover:text-surf-cyan transition-colors">
              {t.links.contact}
            </a>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-white/40">
          <p>© {year} Surfing Digital. {t.rights}</p>
          <p className="italic">{t.note}</p>
        </div>
      </div>
    </footer>
  );
}

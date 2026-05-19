"use client";

import Image from "next/image";
import type { Lang } from "@/lib/copy";
import LanguageToggle from "@/components/LanguageToggle";

interface Props {
  lang: Lang;
  onChange: (lang: Lang) => void;
}

export default function Nav({ lang, onChange }: Props) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-deep-ocean/80 backdrop-blur-md border-b border-white/5">
      <a href="#" aria-label="Surfing Digital">
        <Image
          src="/logo-horizontal.png"
          alt="Surfing Digital"
          width={240}
          height={80}
          className="h-12 w-auto brightness-0 invert"
          priority
        />
      </a>
      <LanguageToggle lang={lang} onChange={onChange} />
    </nav>
  );
}

"use client";

import { useState } from "react";
import { type Lang } from "@/lib/copy";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SKUsSection from "@/components/SKUsSection";
import GigaiSection from "@/components/GigaiSection";
import CaseSection from "@/components/CaseSection";
import FounderSection from "@/components/FounderSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  const [lang, setLang] = useState<Lang>("es");

  return (
    <main className="min-h-screen bg-deep-ocean">
      <Nav lang={lang} onChange={setLang} />

      <Hero lang={lang} />
      <ProblemSection lang={lang} />
      <SKUsSection lang={lang} />
      <GigaiSection lang={lang} />
      <CaseSection lang={lang} />
      <FounderSection lang={lang} />
      <CTASection lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}

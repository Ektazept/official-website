"use client";

import AppWrapper from "../app";
import AboutHero from "@/components/about/hero/hero";
import Story from "@/components/about/story/story";
import Team from "@/components/about/team/team";
import RevealObserver from "@/components/reveal/reveal";

export default function AboutPage() {
  return (
    <AppWrapper>
      <RevealObserver />
      <AboutHero />
      <Story />
      <Team />
    </AppWrapper>
  );
}

import React from "react";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Container from "@/components/layout/Container";
import FeatureList from "@/components/shared/FeatureList";
import LazyGlobe from "./LazyGlobe";

interface ThinkingSwitch {
  our_global_title: string;
  support: string;
  speed: string;
  secaurity: string;
}

interface LocationProps {
  thinkingSwitch?: ThinkingSwitch;
}

export default function Location({ thinkingSwitch }: LocationProps) {
  return (
    <section className="relative overflow-hidden bg-[#EDEDFD] dark:bg-background py-10 md:py-14 lg:py-18 xl:py-22 2xl:py-26 transition-colors duration-500">
      {/* Subtle ambient space glow behind globe in dark mode */}
      <div
        className="pointer-events-none absolute inset-0 -z-0 hidden dark:block bg-[radial-gradient(circle_at_50%_65%,rgba(19,85,244,0.16),transparent_65%)]"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-12 px-0 space-y-6 lg:space-y-10 w-full">
        <div>
          <SectionHeading className="text-center">
            {thinkingSwitch?.our_global_title}
          </SectionHeading>
          <FeatureList
            items={[
              thinkingSwitch?.support,
              thinkingSwitch?.speed,
              thinkingSwitch?.secaurity,
            ]}
            containerClassName="
              mt-2
              md:mt-2
              lg:mt-4
              xl:mt-6
              2xl:mt-8
            "
          />
        </div>
      </Container>

      <div className="relative z-10">
        <LazyGlobe />
      </div>
    </section>
  );
}

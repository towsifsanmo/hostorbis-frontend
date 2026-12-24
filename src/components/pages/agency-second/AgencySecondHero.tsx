import Container from "@/components/layout/Container";
import React from "react";
import herobg from "@/assets/home/herolight.png";
import herobgDark from "@/assets/home/herodark.jpg";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import FastBadge from "@/components/shared/FastBadge";
import TestimonialSlider from "./HeroCard";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface AgencySecondBanner {
  title?: string | null;
  description?: string | null;
}

export default function AgencySecondHero({
  banner,
  events,
}: {
  banner?: AgencySecondBanner;
  events?: React.ComponentProps<typeof TestimonialSlider>["events"];
}) {
  return (
    <section
      className="w-full py-12 sm:py-16 md:py-20 lg:py-24 bg-center bg-cover bg-no-repeat overflow-hidden bg-(image:--hero-bg) dark:bg-(image:--hero-bg-dark)"
      style={
        {
          "--hero-bg": `url(${herobg.src})`,
          "--hero-bg-dark": `url(${herobgDark.src})`,
        } as React.CSSProperties
      }
    >
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col items-center text-center space-y-6 sm:space-y-8 md:space-y-10 max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto">
          <FastBadge className="text-xs sm:text-sm md:text-base lg:text-lg px-4 sm:px-6 py-1.5 sm:py-2" />

          <SectionHeading className="mb-2">
            {banner?.title || "2 years growing with agencies together"}
          </SectionHeading>

          <SectionSubHeading>
            {banner?.description ||
              "Now we're building that into a real partner program: we send you work, back you up, and grow alongside you as you take on more."}
          </SectionSubHeading>

          <div className="w-full sm:w-auto flex justify-center pt-2">
            <Button size="custom" variant="primary">
              Become a Partner
            </Button>
          </div>

          <SectionSubHeading>Applications reviewed personally. Every partner starts with a conversation, not a contract.</SectionSubHeading>
        </div>

        <div className="w-full pt-8 sm:pt-12 md:pt-16">
          <TestimonialSlider events={events} />
        </div>
      </Container>
    </section>
  );
}

import Container from "@/components/layout/Container";
import React from "react";
import Image from "next/image";
import heroimg from "@/assets/agency/heroimg.png";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";

interface AgencyBanner {
  title: string;
  description: string;
  image_one: string | null;
}

export default function AgencyHero({ banner }: { banner?: AgencyBanner }) {
  const imageBaseUrl = process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "";
  const heroImage =
    banner?.image_one && !banner.image_one.startsWith("http")
      ? `${imageBaseUrl}${banner.image_one}`
      : banner?.image_one || heroimg;

  return (
    <BackgroundContainer className="w-full bg-cover bg-center bg-no-repeat pb-16 lg:pb-0 lg:pt-8 xl:pt-12 2xl:pt-26 py-10 sm:py-16 md:py-20 lg:py-24 ">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 md:gap-12 lg:gap-12 xl:gap-16 2xl:gap-24 w-full">
          <div className="order-2 lg:order-1 flex-1 flex flex-col items-center text-center lg:items-start lg:text-left space-y-5 sm:space-y-6 md:space-y-8 w-full max-w-2xl lg:max-w-none">
            <SectionHeading className="mb-2">
              {banner?.title || "Agency Success. Built for agencies, with agencies."}
            </SectionHeading>

            <SectionSubHeading className="mb-0">
              {banner?.description ||
                "Let’s be real for a second. You don’t need another agency program from another hosting company. Or empty promises and failed follow through that get you very little for your valuable time and effort."}
            </SectionSubHeading>

            <div className="pt-2 sm:pt-4">
              <Button size="custom" variant="primary">
                Get Started
              </Button>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex-1 w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-none flex justify-center lg:justify-end">
            <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden flex justify-center">
              <Image
                src={heroImage}
                alt="Agency team collaborating"
                width={1200}
                height={900}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                className="w-full h-auto object-cover md:w-[70%] lg:w-[80%] xl:w-[80%] 2xl:w-[90%]"
              />
            </div>
          </div>
        </div>
      </Container>
    </BackgroundContainer>
  );
}

import React from "react";
import herobg from "@/assets/home/herolight.png";
import herobgDark from "@/assets/home/herodark.jpg";
import Container from "@/components/layout/Container";
import ReviewBadge from "@/components/shared/ReviewBadge";
import FastBadge from "@/components/shared/FastBadge";
import Features from "@/components/shared/Features";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Image from "next/image";
import SafeSvgIcon from "@/components/shared/SafeSvgIcon";

interface AboutBanner {
  title: string;
  description: string;
  image_one: string | null;
  image_two: string | null;
  service_item_one: string | null;
  service_item_two: string | null;
  service_item_three: string | null;
  service_item_four: string | null;
}

interface TopFeature {
  id: number;
  title: string;
  description: string;
  icon: string | null;
  image: string | null;
}

interface HeroProps {
  banner?: AboutBanner;
  topFeatures?: TopFeature[];
}

const Hero = ({ banner, topFeatures = [] }: HeroProps) => {
  const imageBaseUrl = process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "";

  return (
    <div
      className="w-full bg-cover bg-center bg-no-repeat pt-8 sm:pt-10 lg:pt-12 pb-8 lg:pb-0 flex flex-col justify-between bg-(image:--hero-bg) dark:bg-(image:--hero-bg-dark)"
      style={
        {
          "--hero-bg": `url(${herobg.src})`,
          "--hero-bg-dark": `url(${herobgDark.src})`,
        } as React.CSSProperties
      }
    >
      <Container className="my-0 w-full flex flex-col items-center justify-between space-y-10 lg:space-y-12">
        <div className="relative w-full">
          <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl mx-auto relative z-10 flex flex-col items-center space-y-4 sm:space-y-5 text-center pt-2">
            <FastBadge />
            <SectionHeading className="mb-0">{banner?.title}</SectionHeading>
            <SectionSubHeading className="max-w-xl">
              {banner?.description}
            </SectionSubHeading>

            <div className="flex justify-center pt-1">
              <Features
                items={[
                  banner?.service_item_one,
                  banner?.service_item_two,
                  banner?.service_item_three,
                ]}
              />
            </div>
          </div>

          {/* <div className="absolute hidden lg:block left-0 xl:left-4 top-6 scale-90 origin-top-left">
            <ReviewBadge />
          </div>

          <div className="absolute hidden lg:block right-0 xl:right-4 bottom-0 scale-90 origin-bottom-right">
            <ReviewBadge />
          </div> */}
        </div>

        <div className="w-full mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {topFeatures.map((feature) => (
              <div
                key={feature.id}
                className="
                  border border-border
                  rounded-xl
                  lg:rounded-t-xl lg:rounded-b-none
                  p-4 sm:p-5 lg:p-6
                  bg-background
                  flex flex-col items-center text-center
                  min-w-0
                  lg:border-b-0
                "
              >
                <div
                  className="
                    p-3
                    bg-background-secondary
                    rounded-full
                    text-primary dark:text-foreground-secondary
                    text-2xl sm:text-3xl
                    mb-3 sm:mb-4
                  "
                >
                  {feature.image ? (
                    <Image
                      src={`${imageBaseUrl}${feature.image}`}
                      alt={feature.title}
                      width={40}
                      height={40}
                      className="h-7 w-7 object-contain sm:h-8 sm:w-8"
                    />
                  ) : (
                    <SafeSvgIcon
                      svg={feature.icon}
                      className="[&>svg]:h-[1em] [&>svg]:w-[1em]"
                    />
                  )}
                </div>

                <h3 className="mb-2 text-sm sm:text-base lg:text-lg font-semibold leading-snug dark:text-foreground">
                  {feature.title}
                </h3>

                <p className="text-center text-xs sm:text-sm leading-relaxed font-normal dark:text-foreground-secondary break-words">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Hero;

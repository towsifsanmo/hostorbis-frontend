import React from "react";
import Image from "next/image";
import Container from "@/components/layout/Container";
import Button from "@/components/shared/Button";

import herolight from "@/assets/bdix/hero.png";
import herodark from "@/assets/bdix/herodark.png";
import herobg from "@/assets/home/herolight.png";
import herobgDark from "@/assets/home/herodark.jpg";

import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import FeatureList from "@/components/shared/FeatureList";

interface BannerData {
  title?: string | null;
  description?: string | null;
  image_one?: string | null;
  image_two?: string | null;
  service_item_one?: string | null;
  service_item_two?: string | null;
  service_item_three?: string | null;
}

export default function Banner({ banner }: { banner?: BannerData }) {
  const imageBaseUrl = process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "";
  const heroImageLight = banner?.image_one
    ? banner.image_one.startsWith("http")
      ? banner.image_one
      : `${imageBaseUrl}${banner.image_one}`
    : null;
  const heroImageDark = banner?.image_two
    ? banner.image_two.startsWith("http")
      ? banner.image_two
      : `${imageBaseUrl}${banner.image_two}`
    : null;
  return (
    <BackgroundContainer className="w-full bg-cover bg-center bg-no-repeat  py-10 sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 md:gap-12 lg:gap-0 w-full">
          <div className="flex-1 flex flex-col items-center text-center lg:items-start lg:text-left space-y-5 sm:space-y-6 2xl:space-y-10 xl:space-y-10 lg:space-y-8 w-full max-w-2xl lg:max-w-none">
            {/* <h1
              className="
                  mb-4
                  w-full
                  text-3xl
                  leading-[1.15]
                  font-bold
                  tracking-tight
                  sm:text-4xl
                  md:mb-7
                  md:text-5xl
                  lg:mb-3.5
                  lg:text-4xl
                  xl:mb-4
                  xl:text-6xl
                  2xl:mb-6
                  2xl:text-[71px]
                  urbanist
                "
            >
              We Provide Best BDIX Server Hosting at Hostorbis
            </h1> */}
            <SectionHeading className="mb-4">
              {banner?.title || "We Provide Best BDIX Server Hosting at Hostorbis"}
            </SectionHeading>

            {banner?.description && (
              <SectionSubHeading>{banner.description}</SectionSubHeading>
            )}

            <FeatureList
              containerClassName="flex lg:justify-start justify-center 2xl:gap-7 lg:gap-6"
              items={[
                banner?.service_item_one ?? "",
                banner?.service_item_two ?? "",
                banner?.service_item_three ?? "",
              ]}
            />

            <div className="pt-2 sm:pt-4">
              <Button size="custom">Get Started</Button>
            </div>
          </div>

          <div className="flex-1 w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-none flex justify-center lg:justify-end">
            <div className="relative w-full  overflow-hidden">
              {heroImageLight || heroImageDark ? (
                <>
                  <Image
                    src={heroImageLight ?? heroImageDark!}
                    alt={banner?.title || "bdix vps page hero"}
                    width={1200}
                    height={900}
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                    className="w-full h-auto object-cover dark:hidden block"
                  />
                  {heroImageDark && (
                    <Image
                      src={heroImageDark}
                      alt={banner?.title || "bdix vps page hero"}
                      width={1200}
                      height={900}
                      priority
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                      className="w-full h-auto object-cover dark:block hidden"
                    />
                  )}
                </>
              ) : (
                <>
                  <Image
                    src={herolight}
                    alt="bdix vps page hero"
                    width={1200}
                    height={900}
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                    className="w-full h-auto object-cover dark:hidden block"
                  />
                  <Image
                    src={herodark}
                    alt="bdix vps page hero"
                    width={1200}
                    height={900}
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                    className="w-full h-auto object-cover dark:block hidden"
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </BackgroundContainer>
  );
}

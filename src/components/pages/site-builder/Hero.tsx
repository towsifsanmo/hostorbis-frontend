import Container from "@/components/layout/Container";
import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";
import Button from "@/components/shared/Button";
import Image from "next/image";
import React from "react";

import heroimglight from "@/assets/site-builders/heroimglight.png";
import heroimgdark from "@/assets/site-builders/heroimgdark.png";

import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface SiteBuilderBanner {
  title?: string | null;
  description?: string | null;
  image_one?: string | null;
  image_two?: string | null;
  service_item_one?: string | null;
}

export default function Hero({ banner }: { banner?: SiteBuilderBanner }) {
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
    <BackgroundContainer className="py-8 xs:py-10 sm:py-12 md:py-16 lg:py-4 xl:py-6 2xl:py-24">
      <Container className="my-0 2xl:my-0">
        <div className="grid lg:grid-cols-[44%_56%] items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <SectionHeading className="mb-4">
              {banner?.title || "Build a smarter website, fast - with our AI website builder."}
            </SectionHeading>

            <SectionSubHeading>
              {banner?.description ||
                "Our AI website builder makes it incredibly easy to create a site that looks good, works hard, and reflects your brand. Whether you're selling products, booking clients, or just getting your name out there, you'll be up and running in minutes."}
            </SectionSubHeading>

            <p className="mt-2 xs:mt-3 sm:mt-6 md:mt-3 lg:mt-4 2xl:mt-6 text-sm md:text-[27.5px] lg:text-lg xl:text-xl 2xl:text-2xl font-bold text-[#11188D] dark:text-foreground-secondary">
              {banner?.service_item_one || "Save up to 67% now. Starting at $4.99 / mo. Was $14.99 / mo."}
            </p>

            <Button className="mt-6 md:mt-3 lg:mt-8 xl:mt-10 2xl:mt-15 w-fit self-start" size="custom" variant="primary">
              Start Creating Now
            </Button>
          </div>

       
          <div className="flex justify-center lg:justify-end">
            {heroImageLight || heroImageDark ? (
              <>
                <Image
                  src={heroImageLight ?? heroImageDark!}
                  alt={banner?.title || "AI website builder"}
                  width={1000}
                  height={1000}
                  className="mt-6 xs:mt-8 sm:mt-12 md:mt-16 lg:mt-0 block dark:hidden w-[85%] sm:w-[80%] md:w-[75%] lg:w-[90%] xl:w-[85%] 2xl:w-[80%]"
                />
                {heroImageDark && (
                  <Image
                    src={heroImageDark}
                    alt={banner?.title || "AI website builder"}
                    width={1000}
                    height={1000}
                    className="mt-6 xs:mt-8 sm:mt-12 md:mt-16 lg:mt-0 hidden dark:block w-[85%] sm:w-[80%] md:w-[75%] lg:w-[90%] xl:w-[85%] 2xl:w-[80%]"
                  />
                )}
              </>
            ) : (
              <>
                <Image
                  src={heroimglight}
                  alt="AI website builder"
                  width={1000}
                  height={1000}
                  className="mt-6 xs:mt-8 sm:mt-12 md:mt-16 lg:mt-0 block dark:hidden w-[85%] sm:w-[80%] md:w-[75%] lg:w-[90%] xl:w-[85%] 2xl:w-[80%]"
                />

                <Image
                  src={heroimgdark}
                  alt="AI website builder"
                  width={1000}
                  height={1000}
                  className="mt-6 xs:mt-8 sm:mt-12 md:mt-16 lg:mt-0 hidden dark:block w-[85%] sm:w-[80%] md:w-[75%] lg:w-[90%] xl:w-[85%] 2xl:w-[80%]"
                />
              </>
            )}
          </div>
        </div>
      </Container>
    </BackgroundContainer>
  );
}

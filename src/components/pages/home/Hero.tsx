import heroCombined from "@/assets/home/heroimage.webp";
import heroCombinednight from "@/assets/home/heroimagenight.webp";

import Container from "@/components/layout/Container";
import FastBadge from "@/components/shared/FastBadge";
import BannerSubTitle from "@/components/shared/typography/BannerSubTitle";
import FeatureList from "@/components/shared/FeatureList";
import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";
import Button from "@/components/shared/Button";
import Image from "next/image";

interface BannerData {
  title?: string | null;
  description?: string | null;
  service_item_one?: string;
  service_item_two?: string;
  service_item_three?: string;
  button_text1?: string | null;
  button_link1?: string | null;
  button_text2?: string | null;
  button_link2?: string | null;
}

interface HeroProps {
  bannerData?: BannerData;
}

export default async function Hero({ bannerData }: HeroProps) {
  return (
    <BackgroundContainer
      className="
        w-full
        flex
        flex-col
        justify-between
        bg-cover
        bg-center
        bg-no-repeat
        py-8
        sm:py-12
        md:py-14
        lg:py-10
        xl:py-12
      "
    >
      <div
        className="
          relative
          flex
          w-full
          items-center
          justify-center
          overflow-hidden
        "
      >
        <Container
          className="
            relative
            my-0
            flex
            w-full
            flex-col
            items-center
            justify-between
            py-4
            sm:py-6
            lg:py-0
            lg:aspect-[1920/1030]
          "
        >
          {/* Combined Hero Image */}
          <div
            className="
              pointer-events-none
              absolute
              top-0
              inset-x-0
              z-0
              hidden
              w-full
              px-4
              sm:px-6
              lg:px-8
              lg:block
            "
          >
            {/* Light Mode */}
            <Image
              src={heroCombined}
              alt=""
              quality={75}
              sizes="100vw"
              className="block h-auto w-full dark:hidden"
            />

            {/* Dark Mode */}
            <Image
              src={heroCombinednight}
              alt=""
              quality={75}
              sizes="100vw"
              className="hidden h-auto w-full dark:block"
            />
          </div>

          {/* Hero Content */}
          <div
            className="
              relative
              z-10
              flex
              w-full
              flex-1
              flex-col
              items-center
              justify-between
              px-5
              sm:px-6
              md:px-8
              lg:mt-[14%]
              lg:w-[54%]
              lg:flex-initial
              lg:justify-start
              lg:px-0
              xl:mt-[12.5%]
            "
          >
            <div className="flex flex-col items-center w-full my-auto lg:my-0">
              {/* Badge */}
              <div>
                <FastBadge
                  className="
                    mb-3
                    sm:mb-4
                    md:mb-5
                    lg:mb-2.5
                    xl:mb-3
                  "
                />
              </div>

              {/* Heading */}
              <h1
                className="
                  mb-3
                  w-full
                  max-w-[20ch]
                  sm:max-w-[22ch]
                  lg:max-w-[24ch]
                  text-balance
                  text-center
                  text-2xl
                  leading-[1.15]
                  font-bold
                  tracking-tight
                  sm:text-3xl
                  md:mb-5
                  md:text-4xl
                  lg:mb-3
                  lg:text-3xl
                  xl:mb-3.5
                  xl:text-4xl
                  2xl:text-[42px]
                  urbanist
                "
              >
                {bannerData?.title || (
                  <>
                    Bangladesh&apos;s Trusted <br className="hidden lg:block" />
                    Domain & Hosting Provider
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <div>
                <BannerSubTitle
                  className="
                    mb-5
                    sm:mb-6
                    md:mb-8
                    lg:mb-3
                    xl:mb-5
                    text-xs
                    sm:text-sm
                    md:text-base
                    lg:text-xs
                    xl:text-sm
                    2xl:text-base
                  "
                >
                  {bannerData?.description || (
                    <>
                      HostOrbis delivers fast, secure hosting for businesses,
                      bloggers, and creators.
                    </>
                  )}
                </BannerSubTitle>
              </div>

              {/* Buttons */}
              <div
                className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 w-full"
              >
                <Button
                  size="md"
                  variant="primary"
                  href={bannerData?.button_link1 || "/"}
                >
                  {bannerData?.button_text1 || "Get Started"}
                </Button>

                <Button
                  variant="outline"
                  size="md"
                  href={bannerData?.button_link2 || "/domain-registration"}
                >
                  {bannerData?.button_text2 || "Register Domain"}
                </Button>
              </div>
            </div>

            {/* Feature List */}
            <div className="w-full">
              <FeatureList
                items={[
                  bannerData?.service_item_one,
                  bannerData?.service_item_two,
                  bannerData?.service_item_three,
                ]}
                containerClassName="
                  mt-6
                  sm:mt-8
                  lg:mt-8
                  xl:mt-10
                "
              />
            </div>
          </div>
        </Container>
      </div>
    </BackgroundContainer>
  );
}
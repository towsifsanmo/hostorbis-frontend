import React from "react";
import Container from "@/components/layout/Container";
import BannerSubTitle from "@/components/shared/typography/BannerSubTitle";
import Button from "@/components/shared/Button";
import ReviewBadge from "@/components/shared/ReviewBadge";
import Image from "next/image";
import FeatureList from "@/components/shared/FeatureList";
import navigation from "@/assets/student-hosting/navigation.png";
import navigationdark from "@/assets/student-hosting/navigationdark.png";
import herobg from "@/assets/home/herolight.png";
import herobgDark from "@/assets/home/herodark.jpg";
import hostingperformance from "@/assets/student-hosting/hostingperformance.png";
import hostingperformancedark from "@/assets/student-hosting/hostingperformancedark.png";

interface StudentBannerData {
  title?: string | null;
  description?: string | null;
  service_item_one?: string | null;
  service_item_two?: string | null;
  service_item_three?: string | null;
  button_text1?: string | null;
  button_link1?: string | null;
  button_text2?: string | null;
  button_link2?: string | null;
}

export default function Banner({ banner }: { banner?: StudentBannerData }) {
  return (
    <div
      className="py-10 sm:py-12 md:py-14 lg:py-16 w-full bg-cover bg-center bg-no-repeat bg-(image:--hero-bg) dark:bg-(image:--hero-bg-dark)"
      style={
        {
          "--hero-bg": `url(${herobg.src})`,
          "--hero-bg-dark": `url(${herobgDark.src})`,
        } as React.CSSProperties
      }
    >
      <div className="w-full flex items-center">
        <Container className="my-0 w-full relative py-4 lg:py-8">
          <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl mx-auto w-full flex flex-col items-center text-center space-y-4 sm:space-y-5 lg:space-y-6 relative z-10">
            <h1
              className="
                w-full
                text-center
                font-bold
                tracking-tight
                leading-[1.15]
                text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-[42px]
                urbanist
              "
            >
              {banner?.title || "Affordable Student Hosting Plans by HostOrbis"}
            </h1>

            <BannerSubTitle className="text-xs sm:text-sm md:text-base lg:text-sm xl:text-base max-w-xl">
              {banner?.description ||
                "HostOrbis offers affordable, reliable student hosting with cPanel, ideal for blogs, portfolios, and personal websites. Enjoy easy management and a secure hosting experience."}
            </BannerSubTitle>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 sm:pt-2">
              <Button size="md" href={banner?.button_link1 || "#"}>
                {banner?.button_text1 || "Get Started"}
              </Button>
              {banner?.button_text2 && (
                <Button
                  size="md"
                  variant="outline"
                  href={banner?.button_link2 || "#"}
                >
                  {banner.button_text2}
                </Button>
              )}
            </div>

            <div className="w-full pt-2 sm:pt-4 lg:pt-6">
              <FeatureList
                items={[
                  banner?.service_item_one || undefined,
                  banner?.service_item_two || undefined,
                  banner?.service_item_three || undefined,
                ]}
              />
            </div>
          </div>

          {/* <div className="hidden lg:flex absolute left-4 xl:left-8 top-4 xl:top-6 scale-90 origin-top-left">
            <ReviewBadge />
          </div> */}

          <div className="hidden lg:block absolute top-0 right-4 xl:right-8 w-[125px] xl:w-[160px]">
            <Image
              src={navigation}
              alt="dashboard"
              width={257}
              height={252}
              className="block dark:hidden w-full h-auto"
            />
            <Image
              src={navigationdark}
              alt="dashboard"
              width={257}
              height={252}
              className="hidden dark:block w-full h-auto"
            />
          </div>

          <div className="hidden lg:block absolute left-4 xl:left-8 bottom-2 xl:bottom-4 w-[160px] xl:w-[210px]">
            <Image
              src={hostingperformance}
              alt="dashboard"
              width={415}
              height={218}
              className="w-full h-auto block dark:hidden"
            />
            <Image
              src={hostingperformancedark}
              alt="dashboard"
              width={415}
              height={218}
              className="w-full h-auto hidden dark:block"
            />
          </div>
{/* 
          <div className="hidden lg:flex absolute right-4 xl:right-8 bottom-4 xl:bottom-6 scale-90 origin-bottom-right">
            <ReviewBadge />
          </div> */}
        </Container>
      </div>
    </div>
  );
}

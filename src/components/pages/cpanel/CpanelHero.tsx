import Container from "@/components/layout/Container";
import React from "react";
import Image from "next/image";

import heroimg from "@/assets/cpanel/cpanelhero.png";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";
import Features from "../wordpress-hosting/Features";



interface CpanelBanner {
  title?: string | null;
  description?: string | null;
  image_one?: string | null;
  service_item_one?: string | null;
  service_item_two?: string | null;
  service_item_three?: string | null;
  service_item_four?: string | null;
}

export default function CpanelHero({ banner }: { banner?: CpanelBanner }) {
  const heroImage =
    banner?.image_one && !banner.image_one.startsWith("http")
      ? `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${banner.image_one}`
      : banner?.image_one || heroimg;

  const features = [
    banner?.service_item_one || "Simple, reliable site management with cPanel",
    banner?.service_item_two || "Free website migration",
    banner?.service_item_three || "1-click installs for popular CMS and apps",
    banner?.service_item_four ||
      "Advanced security with free SSL, brute force defense, malware scanning, and DDoS mitigation",
  ];
  return (
    <BackgroundContainer className="w-full bg-cover bg-center bg-no-repeat py-10 sm:py-16 md:py-20 lg:py-10 xl:py-16 2xl:py-24">
      <Container className="my-0 w-full">
        <div className="grid items-center lg:grid-cols-[44%_56%]">

          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <SectionHeading className="mb-2">
              {banner?.title || "Take charge with fast, reliable, secure cPanel hosting"}
            </SectionHeading>

            <SectionSubHeading>
              {banner?.description ||
                "Fast, secure, and flexible hosting powered by cPanel. Get the performance of NVMe storage, global data centers for low latency, and a 99.9% uptime SLA, backed by an expert, in-house support team available 24/7/365. All the control you want, none of the extra work you don't."}
            </SectionSubHeading>

            <Features features={features} />

            <p className="mt-6 md:mt-8 lg:mt-6 xl:mt-8 2xl:mt-10 text-sm md:text-sm lg:text-base xl:text-lg 2xl:text-xl leading-relaxed">
              Save up to{" "}
              <span className="font-bold text-[#11188D]">73%</span> now.
              Starting at{" "}
              <span className="font-bold text-[#11188D]">
                US$3.99 / mo. Was US$14.99 / mo.
              </span>
            </p>

            <Button
              className="mt-6 md:mt-8 lg:mt-10 xl:mt-12 2xl:mt-14 w-fit self-start"
              size="custom"
            >
              Get Started
            </Button>
          </div>

          {/* Right Image */}
          <div className="flex w-full justify-center lg:justify-end">
            <Image
              src={heroImage}
              alt={banner?.title || "cPanel hosting"}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="
                mt-8
                sm:mt-12
                md:mt-16
                lg:mt-0
                h-auto
                w-[85%]
                sm:w-[80%]
                md:w-[75%]
                lg:w-[90%]
                xl:w-[85%]
                2xl:w-[80%]
                object-contain
              "
            />
          </div>

        </div>
      </Container>
    </BackgroundContainer>
  );
}
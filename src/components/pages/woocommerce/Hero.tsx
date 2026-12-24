import Container from "@/components/layout/Container";
import React from "react";

import Image from "next/image";
import heroimg from "@/assets/woocommerce/woocommercehero.png";
import Button from "@/components/shared/Button";

import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";
import Features from "../wordpress-hosting/Features";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface WoocommerceBanner {
  title?: string | null;
  description?: string | null;
  image_one?: string | null;
  service_item_one?: string | null;
  service_item_two?: string | null;
  service_item_three?: string | null;
}

export default function WoocommerceHero({ banner }: { banner?: WoocommerceBanner }) {
  const heroImage =
    banner?.image_one && !banner.image_one.startsWith("http")
      ? `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${banner.image_one}`
      : banner?.image_one || heroimg;

  const descriptions = (banner?.description ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const features = [
    banner?.service_item_one ||
      "Cloudflare Enterprise & global edge caching for lightning-fast load times",
    banner?.service_item_two ||
      "Fully managed WooCommerce hosting lets you focus on sales",
    banner?.service_item_three ||
      "Conversion-optimized infrastructure delivers faster checkouts",
  ];
  return (
    <BackgroundContainer className="w-full bg-cover bg-center bg-no-repeat py-10 sm:py-16 md:py-20 lg:py-10 xl:py-16 2xl:py-24">
      <Container className="my-0 w-full">
        <div className="grid items-center lg:grid-cols-[44%_56%]">

          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <SectionHeading className="mb-2">
              {banner?.title || "Fast, secure, scalable WooCommerce hosting"}
            </SectionHeading>

            {descriptions.length > 0 ? (
              descriptions.map((line, index) => (
                <SectionSubHeading key={index}>{line}</SectionSubHeading>
              ))
            ) : (
              <>
                <SectionSubHeading>
                  Your online store needs hosting built for selling. Hosting.com
                  WooCommerce Hosting combines Rocket.net and Cloudflare Enterprise
                  for one reason speed sells. We&apos;ve optimized every element
                  because faster sites convert better, and every millisecond counts
                  towards your bottom line.
                </SectionSubHeading>

                <SectionSubHeading>
                  We&apos;ve optimized every element because faster sites convert
                  better, and every millisecond counts towards your bottom line.
                </SectionSubHeading>
              </>
            )}

            <Features features={features} />

            <Button
              className="mt-6 md:mt-8 xl:mt-12 lg:mt-10 2xl:mt-14 w-fit self-start"
              size="custom"
            >
              Get Started
            </Button>
          </div>

          {/* Right Image */}
          <div className="flex w-full justify-center lg:justify-end">
            <Image
              src={heroImage}
              alt={banner?.title || "WooCommerce hosting"}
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
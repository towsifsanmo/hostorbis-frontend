import React from "react";
import Container from "@/components/layout/Container";
import FastBadge from "@/components/shared/FastBadge";
import SearchDomain from "@/components/shared/SearchDomain";
import herobg from "@/assets/home/herolight.png";
import herobgDark from "@/assets/home/herodark.jpg";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import { formatCleanNumber } from "@/lib/utils";

const defaultDomainBadges = [
  { tld: ".com", price: "৳1590/Year" },
  { tld: ".net", price: "৳1750/Year" },
  { tld: ".org", price: "৳1450/Year" },
  { tld: ".xyz", price: "৳399/Year" },
];

export interface DomainBannerData {
  title?: string | null;
  description?: string | null;
}

export interface DomainPrice {
  id: number;
  domain: string;
  price: string;
  duration?: string | null;
  status?: boolean;
}

export default function DomainBanner({
  datas,
  domainPrices,
}: {
  datas?: DomainBannerData;
  domainPrices?: DomainPrice[];
}) {
  const badges =
    domainPrices && domainPrices.length > 0
      ? domainPrices
          .filter((item) => item.status !== false)
          .map((item) => ({
            id: item.id,
            tld: item.domain,
            price: `৳${formatCleanNumber(item.price)}/${item.duration}`,
          }))
      : defaultDomainBadges.map((badge, index) => ({ ...badge, id: index }));

  return (
    <section
      className="relative w-full bg-cover bg-center bg-no-repeat pt-10 sm:pt-14 md:pt-16 lg:pt-20 xl:pt-24 pb-12 sm:pb-16 md:pb-20 lg:pb-24 flex flex-col items-center justify-start overflow-hidden bg-[image:var(--hero-bg)] dark:bg-[image:var(--hero-bg-dark)]"
      style={
        {
          "--hero-bg": `url(${herobg.src})`,
          "--hero-bg-dark": `url(${herobgDark.src})`,
        } as React.CSSProperties
      }
    >
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full flex flex-col items-center px-4 sm:px-6 md:px-8">
        <div className="w-full max-w-3xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto flex flex-col items-center text-center">
          <FastBadge />

          <SectionHeading className="mt-4 sm:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-6">
            {datas?.title ||
              "Trusted Domain Registration for Businesses in Bangladesh"}
          </SectionHeading>
          <SectionSubHeading className="mb-6 sm:mb-8 md:mb-10 max-w-xl sm:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto">
            {datas?.description ||
              "Looking for a trusted domain provider in Bangladesh? Hostorbis helps you find and register the perfect domain name quickly and easily, so your business can stand out online."}
          </SectionSubHeading>
        </div>

        <div className="w-full max-w-3xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto">
          <SearchDomain>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 w-full max-w-full">
              {badges.map((badge) => (
                <Button
                  key={badge.id}
                  size="sm"
                  variant="secondary"
                  className="bg-primary/10 text-primary hover:bg-primary/15 border-transparent text-xs sm:text-sm font-semibold py-1.5 sm:py-2 px-3 sm:px-4 transition-colors dark:text-foreground-secondary shadow-none"
                >
                  <span className="font-bold">{badge.tld}</span>
                  <span className="ml-1 opacity-90">{badge.price}</span>
                </Button>
              ))}
            </div>
          </SearchDomain>
        </div>
      </Container>
    </section>
  );
}

"use client";

import Container from "../../layout/Container";
import SectionHeading from "../../shared/typography/SectionHeading";
import { formatCleanNumber } from "@/lib/utils";
import PricingCard from "@/components/shared/PricingCard";

const domains = [
  { id: "bd", tld: ".bd", minYears: "1 year", registration: "৳ 1499 BDT", renewal: "৳ 2499 BDT" },
  { id: "com-bd", tld: ".com.bd", minYears: "1 year", registration: "৳ 999 BDT", renewal: "৳ 2099 BDT" },
  { id: "net-bd", tld: ".net.bd", minYears: "1 year", registration: "৳ 999 BDT", renewal: "৳ 2099 BDT" },
  { id: "org-bd", tld: ".org.bd", minYears: "1 year", registration: "৳ 999 BDT", renewal: "৳ 2099 BDT" },
  { id: "info-bd", tld: ".info.bd", minYears: "1 year", registration: "৳ 999 BDT", renewal: "৳ 2099 BDT" },
  { id: "sch-bd", tld: ".sch.bd", minYears: "1 year", registration: "৳ 1741 BDT", renewal: "৳ 2437 BDT" },
  { id: "edu-bd", tld: ".edu.bd", minYears: "1 year", registration: "৳ 999 BDT", renewal: "৳ 2099 BDT" },
  { id: "tv-bd", tld: ".tv.bd", minYears: "1 year", registration: "৳ 15911 BDT", renewal: "৳ 19976 BDT" },
  { id: "ac-bd", tld: ".ac.bd", minYears: "1 year", registration: "৳ 1599 BDT", renewal: "৳ 2199 BDT" },
  { id: "ai-bd", tld: ".ai.bd", minYears: "1 year", registration: "৳ 5574 BDT", renewal: "৳ 6851 BDT" },
  { id: "id-bd", tld: ".id.bd", minYears: "1 year", registration: "৳ 1741 BDT", renewal: "৳ 2437 BDT" },
  { id: "co-bd", tld: ".co.bd", minYears: "1 year", registration: "৳ 6851 BDT", renewal: "৳ 7548 BDT" },
  { id: "bangla", tld: ".বাংলা", minYears: "1 year", registration: "৳ 699 BDT", renewal: "৳ 699 BDT" },
];

export interface PerfectDomainItem {
  id: number;
  domain: string;
  price: string;
  renewal_per_year?: string | null;
  duration?: string | null;
  status?: boolean;
}

export default function Package({ domains: perfectDomains }: { domains?: PerfectDomainItem[] }) {
  const domainRows =
    perfectDomains && perfectDomains.length > 0
      ? perfectDomains
          .filter((item) => item.status !== false)
          .map((item) => ({
            id: String(item.id),
            tld: item.domain,
            minYears: item.duration ?? "",
            registration: `৳ ${formatCleanNumber(item.price)} BDT`,
            renewal: item.renewal_per_year
              ? `৳ ${formatCleanNumber(item.renewal_per_year)} BDT`
              : "",
          }))
      : domains;
  return (
    <section className="w-full py-10 sm:py-14 md:py-20">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <SectionHeading className="mb-5">
            Choose Your Perfect Dot BD Domain
          </SectionHeading>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 xl:gap-6 items-start">
          {domainRows.map((domain) => (
            <PricingCard
              key={domain.id}
              price={{
                plan: domain.tld,
                amount: Number(domain.registration.replace(/[^\d]/g, "")),
                period: "/year",
                feture: [
                  ...(domain.minYears
                    ? [`Minimum registration: ${domain.minYears}`]
                    : []),
                  ...(domain.renewal
                    ? [`Renewal per year: ${domain.renewal}`]
                    : []),
                ],
              }}
              buttonText="Select"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

import React from "react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Button from "@/components/shared/Button";
import bglight from "@/assets/domain-registration/populardomainlight.png";
import bgdark from "@/assets/domain-registration/populardomaindark.png";
import { cn, formatCleanNumber } from "@/lib/utils";

const defaultDomains = [
  { name: ".com", price: "1590" },
  { name: ".org", price: "1280" },
  { name: ".shop", price: "399" },
  { name: ".xyz", price: "399" },
];

export interface PopularDomainItem {
  id: number;
  domain: string;
  price: string;
  status?: boolean;
}

export default function PopularDomainSection({
  domains,
  className = "2xl:py-28 xl:py-24 lg:py-20 md:py-16 sm:py-12 py-12",
}: {
  domains?: PopularDomainItem[];
  className?: string;
}) {
  const domainList =
    domains && domains.length > 0
      ? domains
          .filter((item) => item.status !== false)
          .map((item) => ({
            id: item.id,
            name: item.domain,
            price: formatCleanNumber(item.price),
          }))
      : defaultDomains.map((item, index) => ({ ...item, id: index }));

  return (
    <div className={cn("w-full bg-background", className)}>
      <Container className="space-y-6 lg:space-y-10">
        <div className="text-center">
          <SectionHeading className="mb-2">
            Look for the Most Popular Domain
          </SectionHeading>
          <SectionSubHeading className="max-w-2xl mx-auto">
            Search for the domain that holds the highest popularity among users.
          </SectionSubHeading>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {domainList.map((d) => (
            <div className="p-2 rounded-lg border-2 border-border" key={d.id}>
              <div
                className="px-3 py-4 bg-cover bg-center bg-no-repeat bg-[image:var(--bg-light)] dark:bg-[image:var(--bg-dark)] rounded-lg"
                style={
                  {
                    "--bg-light": `url(${bglight.src})`,
                    "--bg-dark": `url(${bgdark.src})`,
                  } as React.CSSProperties
                }
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-base md:text-3xl text-primary dark:text-foreground-secondary">
                    {d.name}
                  </h4>
                </div>
                <h2 className="mt-6 lg:mt-8 font-bold text-base md:text-lg">
                  ৳<span className="text-4xl">{d.price}</span>/yr
                </h2>
              </div>
              <div className="p-4">
                <Button className="w-full">Get Offer</Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

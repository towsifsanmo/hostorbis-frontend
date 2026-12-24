"use client";

import Container from "@/components/layout/Container";
import PricingCard from "@/components/shared/PricingCard";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Tab from "@/components/shared/Tab";
import React, { useState } from "react";
import background from "@/assets/home/background1.png";
import background1dark from "@/assets/home/background1dark.png";

export interface BdixHostingPlan {
  id: number;
  name: string;
  monthly_price: string;
  yearly_price: string;
  monthly_discount?: string;
  yearly_discount?: string;
  free_domain?: string | null;
  features: string[];
  status?: boolean;
}

export default function BDIXPricing({
  hostingPlans,
}: {
  hostingPlans?: BdixHostingPlan[];
}) {
  const [activeTab, setActiveTab] = useState<string>("monthly");

  const priceMonthly = [
    {
      plan: "BDIX STARTER",
      amount: 199,
      feture: [
        "2GB SSD Disk Space",
        "100GB/m Bandwidth",
        "20 E-mail Accounts",
        "2 Subdomains",
        "2 Addon Domain",
        "20 E-mail Accounts",
        "2 Subdomains",
        "2 Addon Domain",
      ],
    },
    {
      plan: "BDIX BASIC",
      amount: 318,
      feture: [
        "5GB SSD Disk Space",
        "250GB/m Bandwidth",
        "25 E-mail Accounts",
        "5 Subdomains",
        "5 Addon Domain",
      ],
    },
    {
      plan: "BDIX BUSINESS",
      amount: 487,
      freeDomain: true,
      feture: [
        "10GB SSD Disk Space",
        "500GB/m Bandwidth",
        "40 E-mail Accounts",
        "10 Subdomains",
        "10 Addon Domain",
      ],
    },
    {
      plan: "BDIX PRO",
      amount: 935,
      feture: [
        "20GB SSD Disk Space",
        "800GB/m Bandwidth",
        "50 E-mail Accounts",
        "15 Subdomains",
        "15 Addon Domain",
      ],
    },
  ];

  const priceYearly = [
    {
      plan: "BDIX STARTER",
      amount: 1990,
      feture: [
        "2GB SSD Disk Space",
        "100GB/m Bandwidth",
        "20 E-mail Accounts",
        "2 Subdomains",
        "2 Addon Domain",
      ],
    },
    {
      plan: "BDIX BASIC",
      amount: 3180,
      feture: [
        "5GB SSD Disk Space",
        "250GB/m Bandwidth",
        "25 E-mail Accounts",
        "5 Subdomains",
        "5 Addon Domain",
      ],
    },
    {
      plan: "BDIX BUSINESS",
      amount: 4870,
      freeDomain: true,
      feture: [
        "10GB SSD Disk Space",
        "500GB/m Bandwidth",
        "40 E-mail Accounts",
        "10 Subdomains",
        "10 Addon Domain",
      ],
    },
    {
      plan: "BDIX PRO",
      amount: 9350,
      feture: [
        "20GB SSD Disk Space",
        "800GB/m Bandwidth",
        "50 E-mail Accounts",
        "15 Subdomains",
        "15 Addon Domain",
      ],
    },
  ];

  const apiPlans =
    hostingPlans && hostingPlans.length > 0
      ? hostingPlans
          .filter((plan) => plan.status !== false)
          .map((plan) => ({
            plan: plan.name,
            amount: Number(
              activeTab === "yearly" ? plan.yearly_price : plan.monthly_price,
            ),
            discountRate:
              activeTab === "yearly"
                ? plan.yearly_discount
                : plan.monthly_discount,
            freeDomain: Boolean(
              plan.free_domain && plan.free_domain !== "#",
            ),
            feture: plan.features,
          }))
      : undefined;

  const displayedPrices =
    apiPlans ?? (activeTab === "yearly" ? priceYearly : priceMonthly);

  return (
    <div className="relative  space-y-6 lg:space-y-10 w-full bg-cover bg-center bg-no-repeat overflow-hidden">
      <img
        src={background.src}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-fill dark:hidden"
      />

      <img
        src={background1dark.src}
        alt=""
        className="absolute inset-0 -z-10 hidden h-full w-full object-fill dark:block"
      />

      <Container>
        <div className="flex flex-col justify-center items-center mb-6 lg:mb-10">
          <SectionHeading className="text-center">
            World-Famous Website Hosting Plans
          </SectionHeading>
          <div className="mt-4">
            <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-4 lg:grid-cols-4 items-start">
          {displayedPrices.map((items, indx) => {
            return (
              <PricingCard
                key={indx}
                price={items}
                isPopular={indx === 2}
                billingCycle={activeTab as "monthly" | "yearly"}
              />
            );
          })}
        </div>
      </Container>
    </div>
  );
}


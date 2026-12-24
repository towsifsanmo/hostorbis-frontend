"use client";

import React, { useState } from "react";
import background from "@/assets/home/background1.png";
import background1dark from "@/assets/home/background1dark.png";
import Container from "@/components/layout/Container";
import PricingCard from "@/components/shared/PricingCard";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Tab from "@/components/shared/Tab";
import { RiCheckboxCircleFill } from "react-icons/ri";

export interface WordpressHostingPlan {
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

export default function Pricing({
  hostingPlans,
}: {
  hostingPlans?: WordpressHostingPlan[];
}) {
  const [activeTab, setActiveTab] = useState<string>("monthly");

  const pricesMonthly = [
    {
      plan: "BDIX STARTER",
      amount: 199,
      feture: [
        "2GB SSD Disk Space",
        "100GB/m Bandwidth",
        "20 E-mail Accounts",
        "2 Subdomains",
        "2 Addon Domain",
        "Free SSL Certificate",
        "WordPress Optimized",
        "Daily Automated Backup",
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
        "Free SSL Certificate",
        "WordPress Optimized",
        "Daily Automated Backup",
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
        "Free SSL Certificate",
        "WordPress Optimized",
        "Daily Automated Backup",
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
        "Free SSL Certificate",
        "WordPress Optimized",
        "Daily Automated Backup",
      ],
    },
  ];

  const pricesYearly = [
    {
      plan: "BDIX STARTER",
      amount: 1990,
      feture: [
        "2GB SSD Disk Space",
        "100GB/m Bandwidth",
        "20 E-mail Accounts",
        "2 Subdomains",
        "2 Addon Domain",
        "Free SSL Certificate",
        "WordPress Optimized",
        "Daily Automated Backup",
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
        "Free SSL Certificate",
        "WordPress Optimized",
        "Daily Automated Backup",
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
        "Free SSL Certificate",
        "WordPress Optimized",
        "Daily Automated Backup",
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
        "Free SSL Certificate",
        "WordPress Optimized",
        "Daily Automated Backup",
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
    apiPlans ?? (activeTab === "yearly" ? pricesYearly : pricesMonthly);

  return (
    <div className="relative py-12 md:py-18 lg:py-22 xl:py-26 2xl:py-30 space-y-6 lg:space-y-10 w-full bg-cover bg-center bg-no-repeat overflow-hidden">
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

      <Container className="w-full">
        <div className="text-center">
          <SectionHeading className="">Choose your ideal managed plan</SectionHeading>

          <SectionSubHeading
            className="mt-4 md:mt-8 lg:mt-3  xl:mt-3.5 2xl:mt-6
   "
          >
            Fast, secure, managed hosting for WordPress. All our plans come feature packed. Setup is instant.
          </SectionSubHeading>

          <div className="mt-6 flex justify-center">
            <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>
        <div className="text-primary dark:text-foreground-secondary  space-y-2.5 md:space-y-4 lg:space-y-0 mt-5 md:mt-8 lg:mt-3.5 xl:mt-4 2xl:mt-8 mb-12 md:mb-8 lg:mb-8 xl:mb-10 2xl:mb-16 flex text-sm md:text-base lg:text-sm xl:text-lg 2xl:text-2xl  flex-col lg:flex-row items-center justify-between lg:max-w-140 xl:max-w-180 2xl:max-w-240 mx-auto font-semibold">
          <p className="flex items-center gap-2">
            <RiCheckboxCircleFill />
            Free domain registration
          </p>
          <p className="flex items-center gap-2">
            <RiCheckboxCircleFill />
            Malware protection
          </p>
          <p className="flex items-center gap-2">
            <RiCheckboxCircleFill />
            Free website migrations
          </p>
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

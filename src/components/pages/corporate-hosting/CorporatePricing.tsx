"use client";

import Container from "@/components/layout/Container";
import PricingCard from "@/components/shared/PricingCard";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Tab from "@/components/shared/Tab";
import React, { useState } from "react";
import background from "@/assets/home/background1.png";
import background1dark from "@/assets/home/background1dark.png";

export interface CorporateHostingPlan {
  id: number;
  name: string;
  monthly_price: string;
  yearly_price: string;
  monthly_discount?: string;
  yearly_discount?: string;
  free_domain?: string | null;
  features: string[];
  is_show_home?: boolean;
  status?: boolean;
}

export interface CorporatePricingProps {
  hostingPlans?: CorporateHostingPlan[];
}

const priceMonthly = [
  {
    plan: "Corporate Starter",
    amount: 2597,
    feture: [
      "1GB SSD Disk Space",
      "50GB/m Bandwidth",
      "10 E-mail Accounts",
      "1 Subdomains",
      "1 Addon Domain",
      "1GB SSD Disk Space",
      "50GB/m Bandwidth",
      "10 E-mail Accounts",
    ],
  },
  {
    plan: "Corporate Basic",
    amount: 3856,
    feture: [
      "3GB SSD Disk Space",
      "100GB/m Bandwidth",
      "10 E-mail Accounts",
      "3 Subdomains",
      "3 Addon Domain",
      "10 Database",
      "Daily cPanel Backup",
      "cPanel Control Panel",
    ],
  },
  {
    plan: "Corporate Business",
    amount: 5529,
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
    plan: "Corporate Pro",
    amount: 7150,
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
    plan: "Corporate Starter",
    amount: 25970,
    feture: [
      "1GB SSD Disk Space",
      "50GB/m Bandwidth",
      "10 E-mail Accounts",
      "1 Subdomains",
      "1 Addon Domain",
      "1GB SSD Disk Space",
      "50GB/m Bandwidth",
      "10 E-mail Accounts",
    ],
  },
  {
    plan: "Corporate Basic",
    amount: 38560,
    freeDomain: true,
    feture: [
      "3GB SSD Disk Space",
      "100GB/m Bandwidth",
      "10 E-mail Accounts",
      "3 Subdomains",
      "3 Addon Domain",
      "10 Database",
      "Daily cPanel Backup",
      "cPanel Control Panel",
    ],
  },
  {
    plan: "Corporate Business",
    amount: 55290,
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
    plan: "Corporate Pro",
    amount: 71500,
    feture: [
      "20GB SSD Disk Space",
      "800GB/m Bandwidth",
      "50 E-mail Accounts",
      "15 Subdomains",
      "15 Addon Domain",
    ],
  },
];

export default function CorporatePricing({
  hostingPlans,
}: CorporatePricingProps) {
  const [activeTab, setActiveTab] = useState<string>("monthly");

  const apiPlans = hostingPlans && hostingPlans.length > 0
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
    activeTab === "yearly"
      ? (apiPlans ?? priceYearly).map((plan, index) => ({
          ...plan,
          isPopular: index === 2,
        }))
      : (apiPlans ?? priceMonthly).map((plan, index) => ({
          ...plan,
          isPopular: index === 2,
        }));

  return (
    <div className="relative space-y-6 lg:space-y-10 w-full bg-cover bg-center bg-no-repeat overflow-hidden">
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
        <SectionHeading className="max-w-4xl text-center mx-auto mb-4">
          Unlock Greater Potential with Our Powerful Corporate Hosting
          Solutions.
        </SectionHeading>
        <div className="mb-8 lg:mb-10 flex justify-center">
          <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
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
"use client";

import React, { useState } from "react";
import background from "@/assets/home/background1.png";
import background1dark from "@/assets/home/background1dark.png";
import Container from "@/components/layout/Container";
import PricingCard from "@/components/shared/PricingCard";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Tab from "@/components/shared/Tab";
import { cn } from "@/lib/utils";

export interface PricingPlan {
  plan: string;
  amount: string | number;
  discountRate?: string | number;
  freeDomain?: boolean;
  feture: string[];
  period?: string;
}

export interface PricingProps {
  monthlyPlans?: PricingPlan[];
  yearlyPlans?: PricingPlan[];
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
  hostingPlans?: HostingPlan[];
}

export interface HostingPlan {
  id: number;
  name: string;
  monthly_price: string;
  monthly_discount: string;
  yearly_price: string;
  yearly_discount: string;
  free_domain?: string | null;
  features: string[];
  status?: boolean;
}

const defaultMonthlyPlans: PricingPlan[] = [
  {
    plan: "R-Starter",
    amount: 1090,
    feture: [
      "20 GB SSD Storage",
      "500 GB Bandwidth",
      "10 cPanel Account",
      "1 GB RAM Per cPanel",
      "1 Core CPU Per cPanel",
      "500 GB Bandwidth",
      "10 cPanel Account",
      "1 GB RAM Per cPanel",
      "1 Core CPU Per cPanel",
    ],
  },
  {
    plan: "R-Standard",
    amount: 2750,
    freeDomain: true,
    feture: [
      "50 GB SSD Storage",
      "800 GB Bandwidth ",
      "25 cPanel Account",
      "1 GB RAM Per cPanel",
      "1 Core CPU Per cPanel",
    ],
  },
  {
    plan: "BDIX PRO",
    amount: 5977,
    feture: [
      "100 GB SSD Storage",
      "1500 GB Bandwidth",
      "60 cPanel Account",
      "1 GB RAM Per cPanel",
      "1 Core CPU Per cPanel",
    ],
  },
];

const defaultYearlyPlans: PricingPlan[] = [
  {
    plan: "R-Starter",
    amount: 10900,
    feture: [
      "20 GB SSD Storage",
      "500 GB Bandwidth",
      "10 cPanel Account",
      "1 GB RAM Per cPanel",
      "1 Core CPU Per cPanel",
    ],
  },
  {
    plan: "R-Standard",
    amount: 27500,
    freeDomain: true,
    feture: [
      "50 GB SSD Storage",
      "800 GB Bandwidth ",
      "25 cPanel Account",
      "1 GB RAM Per cPanel",
      "1 Core CPU Per cPanel",
    ],
  },
  {
    plan: "BDIX PRO",
    amount: 59770,
    feture: [
      "100 GB SSD Storage",
      "1500 GB Bandwidth",
      "60 cPanel Account",
      "1 GB RAM Per cPanel",
      "1 Core CPU Per cPanel",
    ],
  },
];

export default function Pricing({
  monthlyPlans,
  yearlyPlans,
  title,
  className,
  hostingPlans,
}: PricingProps) {
  const [activeTab, setActiveTab] = useState<string>("monthly");

  const activeHostingPlans =
    hostingPlans && hostingPlans.length > 0
      ? hostingPlans.filter((plan) => plan.status !== false)
      : [];

  const apiPlans: PricingPlan[] =
    activeHostingPlans.length > 0
      ? activeHostingPlans.map((plan) => ({
          plan: plan.name,
          amount:
            activeTab === "yearly" ? plan.yearly_price : plan.monthly_price,
          discountRate:
            activeTab === "yearly"
              ? plan.yearly_discount
              : plan.monthly_discount,
          freeDomain: Boolean(plan.free_domain && plan.free_domain !== "#"),
          feture: plan.features,
          period: activeTab === "yearly" ? "/yr" : "/mo",
        }))
      : [];

  const displayedPrices =
    apiPlans.length > 0
      ? apiPlans
      : activeTab === "yearly"
        ? (yearlyPlans ?? defaultYearlyPlans)
        : (monthlyPlans ?? defaultMonthlyPlans);

  return (
    <div
      className={cn(
        "relative space-y-6 lg:space-y-10 w-full bg-cover bg-center bg-no-repeat overflow-hidden",
        className,
      )}
    >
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
        {title ? (
          typeof title === "string" ? (
            <SectionHeading className="max-w-4xl text-center mx-auto mb-4">
              {title}
            </SectionHeading>
          ) : (
            title
          )
        ) : (
          <SectionHeading className="max-w-4xl text-center mx-auto mb-4">
            World-Famous Website Hosting Plans
          </SectionHeading>
        )}

        <div className="mb-8 lg:mb-10 flex justify-center">
          <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-start">
          {displayedPrices.map((items, indx) => {
            return (
              <PricingCard
                key={indx}
                price={items}
                isPopular={indx === 1}
                billingCycle={activeTab as "monthly" | "yearly"}
              />
            );
          })}
        </div>
      </Container>
    </div>
  );
}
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
import { cn } from "@/lib/utils";

export interface PricingPlan {
  plan: string;
  amount: string | number;
  freeDomain?: boolean;
  feture: string[];
  period?: string;
}

export interface CpanelPricingProps {
  monthlyPlans?: PricingPlan[];
  yearlyPlans?: PricingPlan[];
  hostingPlans?: {
    id: number;
    name: string;
    monthly_price: string;
    yearly_price: string;
    monthly_discount?: string;
    yearly_discount?: string;
    free_domain?: string | null;
    features: string[];
    status?: boolean;
  }[];
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
}

const defaultMonthlyPlans: PricingPlan[] = [
  {
    plan: "cPanel Starter",
    amount: 199,
    feture: [
      "1 Website Allowed",
      "2GB NVMe SSD Storage",
      "100GB/m Bandwidth",
      "20 cPanel Email Accounts",
      "Free SSL Certificate",
      "LiteSpeed Web Server",
      "Daily Automated Backup",
      "cPanel Control Panel",
    ],
  },
  {
    plan: "cPanel Basic",
    amount: 318,
    feture: [
      "3 Websites Allowed",
      "5GB NVMe SSD Storage",
      "250GB/m Bandwidth",
      "25 cPanel Email Accounts",
      "Free SSL Certificate",
      "LiteSpeed & LSCache",
      "Daily Automated Backup",
      "cPanel Control Panel",
    ],
  },
  {
    plan: "cPanel Business",
    amount: 487,
    freeDomain: true,
    feture: [
      "10 Websites Allowed",
      "10GB NVMe SSD Storage",
      "500GB/m Bandwidth",
      "40 cPanel Email Accounts",
      "Free Domain Included",
      "Unlimited MariaDB Databases",
      "Daily Automated Backup",
      "cPanel Control Panel",
    ],
  },
  {
    plan: "cPanel Pro",
    amount: 935,
    feture: [
      "Unlimited Websites",
      "20GB NVMe SSD Storage",
      "800GB/m Bandwidth",
      "50 cPanel Email Accounts",
      "Free Domain Included",
      "Unlimited MariaDB Databases",
      "Daily Automated Backup",
      "cPanel Control Panel",
    ],
  },
];

const defaultYearlyPlans: PricingPlan[] = [
  {
    plan: "cPanel Starter",
    amount: 1990,
    feture: [
      "1 Website Allowed",
      "2GB NVMe SSD Storage",
      "100GB/m Bandwidth",
      "20 cPanel Email Accounts",
      "Free SSL Certificate",
      "LiteSpeed Web Server",
      "Daily Automated Backup",
      "cPanel Control Panel",
    ],
  },
  {
    plan: "cPanel Basic",
    amount: 3180,
    feture: [
      "3 Websites Allowed",
      "5GB NVMe SSD Storage",
      "250GB/m Bandwidth",
      "25 cPanel Email Accounts",
      "Free SSL Certificate",
      "LiteSpeed & LSCache",
      "Daily Automated Backup",
      "cPanel Control Panel",
    ],
  },
  {
    plan: "cPanel Business",
    amount: 4870,
    freeDomain: true,
    feture: [
      "10 Websites Allowed",
      "10GB NVMe SSD Storage",
      "500GB/m Bandwidth",
      "40 cPanel Email Accounts",
      "Free Domain Included",
      "Unlimited MariaDB Databases",
      "Daily Automated Backup",
      "cPanel Control Panel",
    ],
  },
  {
    plan: "cPanel Pro",
    amount: 9350,
    feture: [
      "Unlimited Websites",
      "20GB NVMe SSD Storage",
      "800GB/m Bandwidth",
      "50 cPanel Email Accounts",
      "Free Domain Included",
      "Unlimited MariaDB Databases",
      "Daily Automated Backup",
      "cPanel Control Panel",
    ],
  },
];

export default function CpanelPricing({
  monthlyPlans,
  yearlyPlans,
  hostingPlans,
  title,
  subtitle,
  className,
}: CpanelPricingProps) {
  const [activeTab, setActiveTab] = useState<string>("monthly");

  const apiPlans =
    hostingPlans && hostingPlans.length > 0
      ? hostingPlans
          .filter((plan) => plan.status !== false)
          .map((plan): PricingPlan => ({
            plan: plan.name,
            amount: Number(
              activeTab === "yearly" ? plan.yearly_price : plan.monthly_price,
            ),
            freeDomain: Boolean(
              plan.free_domain && plan.free_domain !== "#",
            ),
            feture: plan.features,
            period: activeTab === "yearly" ? "/yr" : "/mo",
          }))
      : undefined;

  const displayedPrices =
    apiPlans ??
    (activeTab === "yearly"
      ? (yearlyPlans ?? defaultYearlyPlans)
      : (monthlyPlans ?? defaultMonthlyPlans));

  return (
    <div
      className={cn(
        "relative py-12 md:py-18 lg:py-22 xl:py-26 2xl:py-30 space-y-6 lg:space-y-10 w-full bg-cover bg-center bg-no-repeat overflow-hidden",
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

      <Container className="w-full">
        <div className="text-center">
          {title ? (
            typeof title === "string" ? (
              <SectionHeading>{title}</SectionHeading>
            ) : (
              title
            )
          ) : (
            <SectionHeading className="mb-2">Choose your plan</SectionHeading>
          )}

          <SectionSubHeading className="mt-3 md:mt-4 lg:mt-3 xl:mt-3.5 2xl:mt-4 max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto">
            {subtitle ||
              "From first site to full portfolio - every cPanel plan includes NVMe SSD storage, LiteSpeed web server, unlimited MariaDB databases, daily backups, and more."}
          </SectionSubHeading>

          <div className="mt-6 flex justify-center">
            <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>

        <div className="text-primary dark:text-foreground-secondary space-y-2.5 md:space-y-4 lg:space-y-0 mt-5 md:mt-8 lg:mt-3.5 xl:mt-4 2xl:mt-8 mb-12 md:mb-8 lg:mb-8 xl:mb-10 2xl:mb-16 flex text-sm md:text-base lg:text-sm xl:text-lg 2xl:text-2xl flex-col lg:flex-row items-center justify-between lg:max-w-140 xl:max-w-180 2xl:max-w-240 mx-auto font-semibold">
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

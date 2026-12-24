"use client";

import React, { useState } from "react";
import background from "@/assets/home/background1.png";
import background1dark from "@/assets/home/background1dark.png";
import Container from "@/components/layout/Container";
import PricingCard from "@/components/shared/PricingCard";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Tab from "@/components/shared/Tab";
import { cn } from "@/lib/utils";

export interface PricingPlan {
  plan: string;
  amount: string | number;
  freeDomain?: boolean;
  feture: string[];
  period?: string;
}

export interface PlanProps {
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
    plan: "WooCommerce Starter",
    amount: 199,
    feture: [
      "1 Online Store",
      "2GB SSD Disk Space",
      "100GB/m Bandwidth",
      "20 E-mail Accounts",
      "Free SSL Certificate",
      "WooCommerce Optimized",
      "Daily Automated Backups",
      "24/7 Dedicated Support",
    ],
  },
  {
    plan: "WooCommerce Basic",
    amount: 318,
    feture: [
      "3 Online Stores",
      "5GB SSD Disk Space",
      "250GB/m Bandwidth",
      "25 E-mail Accounts",
      "Free SSL Certificate",
      "LiteSpeed Caching Engine",
      "Daily Automated Backups",
      "Free Store Migration",
    ],
  },
  {
    plan: "WooCommerce Business",
    amount: 487,
    freeDomain: true,
    feture: [
      "10 Online Stores",
      "10GB SSD Disk Space",
      "500GB/m Bandwidth",
      "40 E-mail Accounts",
      "Free Domain Included",
      "Cloudflare CDN & WAF",
      "Daily Automated Backups",
      "Object Cache Pro Enabled",
    ],
  },
  {
    plan: "WooCommerce Pro",
    amount: 935,
    feture: [
      "Unlimited Stores",
      "20GB SSD Disk Space",
      "800GB/m Bandwidth",
      "50 E-mail Accounts",
      "Free Domain Included",
      "Dedicated IP Address",
      "Daily Automated Backups",
      "Priority VIP Support",
    ],
  },
];

const defaultYearlyPlans: PricingPlan[] = [
  {
    plan: "WooCommerce Starter",
    amount: 1990,
    feture: [
      "1 Online Store",
      "2GB SSD Disk Space",
      "100GB/m Bandwidth",
      "20 E-mail Accounts",
      "Free SSL Certificate",
      "WooCommerce Optimized",
      "Daily Automated Backups",
      "24/7 Dedicated Support",
    ],
  },
  {
    plan: "WooCommerce Basic",
    amount: 3180,
    feture: [
      "3 Online Stores",
      "5GB SSD Disk Space",
      "250GB/m Bandwidth",
      "25 E-mail Accounts",
      "Free SSL Certificate",
      "LiteSpeed Caching Engine",
      "Daily Automated Backups",
      "Free Store Migration",
    ],
  },
  {
    plan: "WooCommerce Business",
    amount: 4870,
    freeDomain: true,
    feture: [
      "10 Online Stores",
      "10GB SSD Disk Space",
      "500GB/m Bandwidth",
      "40 E-mail Accounts",
      "Free Domain Included",
      "Cloudflare CDN & WAF",
      "Daily Automated Backups",
      "Object Cache Pro Enabled",
    ],
  },
  {
    plan: "WooCommerce Pro",
    amount: 9350,
    feture: [
      "Unlimited Stores",
      "20GB SSD Disk Space",
      "800GB/m Bandwidth",
      "50 E-mail Accounts",
      "Free Domain Included",
      "Dedicated IP Address",
      "Daily Automated Backups",
      "Priority VIP Support",
    ],
  },
];

export default function Plan({
  monthlyPlans,
  yearlyPlans,
  hostingPlans,
  title,
  subtitle,
  className,
}: PlanProps) {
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

      <div className="text-center">
        {title ? (
          typeof title === "string" ? (
            <SectionHeading>{title}</SectionHeading>
          ) : (
            title
          )
        ) : (
          <>
            <SectionHeading className="mb-2">
              Pick your plan
            </SectionHeading>
          
          </>
        )}

        <SectionSubHeading
          className="max-w-xl mx-auto lg:max-w-2xl"
        >
          {subtitle ||
            "Starting out or scaling up? All plans include the same enterprise-grade infrastructure. You're just choosing the capacity you need right now."}
        </SectionSubHeading>

        <div className="mt-6 flex justify-center">
          <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>

      <Container className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-4 lg:grid-cols-4 items-start">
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
      </Container>
    </div>
  );
}

export { Plan as Pricing };

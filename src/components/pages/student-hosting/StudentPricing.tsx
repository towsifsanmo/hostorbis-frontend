"use client";

import Container from "@/components/layout/Container";
import PricingCard from "@/components/shared/PricingCard";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Tab from "@/components/shared/Tab";
import React, { useState } from "react";
import background from "@/assets/home/background1.png";
import background1dark from "@/assets/home/background1dark.png";

export interface StudentHostingPlan {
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

export default function StudentPricing({
  hostingPlans,
}: {
  hostingPlans?: StudentHostingPlan[];
}) {
  const [activeTab, setActiveTab] = useState<string>("monthly");

  const priceMonthly = [
    {
      plan: "STUDENT STARTER",
      amount: 120,
      feture: [
        "2GB SSD Disk Space",
        "100GB/m Bandwidth",
        "20 E-mail Accounts",
        "2 Subdomains",
        "2 Addon Domain",
           "2GB SSD Disk Space",
        "100GB/m Bandwidth",
        "20 E-mail Accounts",
      ],
    },
    {
      plan: "STUDENT BASIC",
      amount: 217,
      feture: [
        "5GB SSD Disk Space",
        "250GB/m Bandwidth",
        "25 E-mail Accounts",
        "5 Subdomains",
        "5 Addon Domain",
            "5GB SSD Disk Space",
        "250GB/m Bandwidth",
        "25 E-mail Accounts",
      ],
    },
    {
      plan: "STUDENT PRO",
      amount: 313,
      feture: [
        "10GB SSD Disk Space",
        "500GB/m Bandwidth",
        "40 E-mail Accounts",
        "10 Subdomains",
        "10 Addon Domain",
          "10GB SSD Disk Space",
        "500GB/m Bandwidth",
        "40 E-mail Accounts",
       
      ],
    },
  ];

  const priceYearly = [
    {
      plan: "STUDENT STARTER",
      amount: 1200,
      feture: [
        "2GB SSD Disk Space",
        "100GB/m Bandwidth",
        "20 E-mail Accounts",
        "2 Subdomains",
        "2 Addon Domain",
      ],
    },
    {
      plan: "STUDENT BASIC",
      amount: 2170,
      feture: [
        "5GB SSD Disk Space",
        "250GB/m Bandwidth",
        "25 E-mail Accounts",
        "5 Subdomains",
        "5 Addon Domain",
      ],
    },
    {
      plan: "STUDENT PRO",
      amount: 3130,
      feture: [
        "10GB SSD Disk Space",
        "500GB/m Bandwidth",
        "40 E-mail Accounts",
        "10 Subdomains",
        "10 Addon Domain",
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
        <div className="flex flex-col justify-center text-center max-w-3xl mx-auto items-center mb-6 lg:mb-10">
          <SectionHeading className="text-center">
            Student Hosting Plans
          </SectionHeading>
          <SectionSubHeading className="mt-2">
            Perfect for students, portfolios, and learning projects with reliable
            performance, essential features, and an affordable price.
          </SectionSubHeading>
          <div className="mt-4">
            <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-start">
          {displayedPrices.map((items, indx) => {
            return (
              <PricingCard
                key={indx}
                price={items}
                billingCycle={activeTab as "monthly" | "yearly"}
              />
            );
          })}
        </div>
      </Container>
    </div>
  );
}

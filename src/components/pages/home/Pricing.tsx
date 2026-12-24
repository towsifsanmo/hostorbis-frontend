"use client";

import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import React, { useState } from "react";
import background from "@/assets/home/background1.webp";
import background1dark from "@/assets/home/background1dark.webp";
import Tab from "@/components/shared/Tab";
import PricingCard from "@/components/shared/PricingCard";
import { mapHostingPlans, type ApiHostingPlan } from "@/lib/pricing";

interface HostingPlanResponse {
  prices?: ApiHostingPlan[];
}

export default function Pricing({ prices = [] }: HostingPlanResponse) {
  const [activeTab, setActiveTab] = useState<string>("monthly");

  const displayedPrices = mapHostingPlans(prices, activeTab, true) ?? [];

  return (
    <div className="relative py-12 md:py-18 lg:py-22 xl:py-26 2xl:py-30 space-y-6 lg:space-y-10 w-full bg-cover bg-center bg-no-repeat overflow-hidden ">
      <img src={background.src} alt="" className="absolute inset-0 -z-10 h-full w-full object-fill dark:hidden" />

      <img src={background1dark.src} alt="" className="absolute inset-0 -z-10 hidden h-full w-full object-fill dark:block" />
      <div className="text-center">
        <SectionHeading className="">Our Best-Selling Hosting Solution</SectionHeading>

        <SectionSubHeading
          className="mt-3
    mx-auto
    max-w-xs
    sm:max-w-md
    md:max-w-xl
    lg:max-w-2xl
    xl:max-w-3xl
    2xl:max-w-6xl
   "
        >
          Boost your website with high-speed BDIX Hosting for faster performance across Bangladesh. Choose your plan below.
        </SectionSubHeading>

        <div className="mt-6 flex justify-center">
          <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>
      <Container className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-4 lg:grid-cols-4 items-start">
        {displayedPrices.map((items, indx) => (
          <PricingCard
            key={items.id}
            price={items}
            isPopular={indx === 2}
            billingCycle={activeTab as "monthly" | "yearly"}
          />
        ))}
      </Container>
    </div>
  );
}

"use client";

import { useState } from "react";
import background from "@/assets/home/background1.png";
import background1dark from "@/assets/home/background1dark.png";
import Container from "@/components/layout/Container";
import PricingCard from "@/components/shared/PricingCard";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Tab from "@/components/shared/Tab";
import { RiCheckboxCircleFill } from "react-icons/ri";

interface SiteBuilderHostingPlan {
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
  hostingPlans?: SiteBuilderHostingPlan[];
}) {
  const [activeTab, setActiveTab] = useState<string>("monthly");

  const pricesMonthly = [
    {
      plan: "Site Builder Starter",
      amount: 199,
      feture: [
        "AI Website Builder",
        "1 Website Included",
        "5GB SSD Storage",
        "50GB/m Bandwidth",
        "5 Business Email Accounts",
        "Free SSL Certificate",
        "Mobile-Responsive Templates",
        "24/7 Email Support",
      ],
    },
    {
      plan: "Site Builder Basic",
      amount: 318,
      feture: [
        "AI Website Builder & Editor",
        "3 Websites Included",
        "15GB SSD Storage",
        "150GB/m Bandwidth",
        "15 Business Email Accounts",
        "Free SSL Certificate",
        "SEO & Analytics Tools",
        "Daily Automated Backups",
      ],
    },
    {
      plan: "Site Builder Business",
      amount: 487,
      freeDomain: true,
      feture: [
        "Advanced AI Website Creation",
        "Unlimited Websites",
        "50GB SSD Storage",
        "500GB/m Bandwidth",
        "40 Business Email Accounts",
        "Free Domain Registration",
        "E-Commerce & Store Features",
        "Priority 24/7 Live Support",
      ],
    },
    {
      plan: "Site Builder Pro",
      amount: 935,
      feture: [
        "Full AI Suite & Custom Code",
        "Unlimited Websites",
        "100GB NVMe SSD Storage",
        "800GB/m Bandwidth",
        "Unlimited Business Emails",
        "Advanced Marketing & SEO Tools",
        "Global CDN & Speed Optimization",
        "24/7 Dedicated Support",
      ],
    },
  ];

  const pricesYearly = [
    {
      plan: "Site Builder Starter",
      amount: 1990,
      feture: [
        "AI Website Builder",
        "1 Website Included",
        "5GB SSD Storage",
        "50GB/m Bandwidth",
        "5 Business Email Accounts",
        "Free SSL Certificate",
        "Mobile-Responsive Templates",
        "24/7 Email Support",
      ],
    },
    {
      plan: "Site Builder Basic",
      amount: 3180,
      feture: [
        "AI Website Builder & Editor",
        "3 Websites Included",
        "15GB SSD Storage",
        "150GB/m Bandwidth",
        "15 Business Email Accounts",
        "Free SSL Certificate",
        "SEO & Analytics Tools",
        "Daily Automated Backups",
      ],
    },
    {
      plan: "Site Builder Business",
      amount: 4870,
      freeDomain: true,
      feture: [
        "Advanced AI Website Creation",
        "Unlimited Websites",
        "50GB SSD Storage",
        "500GB/m Bandwidth",
        "40 Business Email Accounts",
        "Free Domain Registration",
        "E-Commerce & Store Features",
        "Priority 24/7 Live Support",
      ],
    },
    {
      plan: "Site Builder Pro",
      amount: 9350,
      feture: [
        "Full AI Suite & Custom Code",
        "Unlimited Websites",
        "100GB NVMe SSD Storage",
        "800GB/m Bandwidth",
        "Unlimited Business Emails",
        "Advanced Marketing & SEO Tools",
        "Global CDN & Speed Optimization",
        "24/7 Dedicated Support",
      ],
    },
  ];

  const apiPrices =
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
            period: activeTab === "yearly" ? "/yr" : "/mo",
          }))
      : undefined;

  const displayedPrices =
    apiPrices ?? (activeTab === "yearly" ? pricesYearly : pricesMonthly);

  return (
    <div className="relative">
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
      <Container className="py-22 md:py-18 lg:py-14 xl:py-15 2xl:py-26 w-full">
        {/* <SectionHeading className="text-center text-3xl md:text-6xl lg:text-[38px] xl:text-5xl 2xl:text-7xl font-bold">
                    Pick your plan to get started
                </SectionHeading> */}
        <SectionHeading className="max-w-4xl text-center mx-auto mb-4">
          Pick your plan to get started
        </SectionHeading>
        <div className="mt-6 flex justify-center">
          <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        <div className="text-primary dark:text-foreground-secondary space-y-2.5 md:space-y-2 lg:space-y-0 mt-7 xs:mt-10 sm:mt-13 md:mt-12 lg:mt-6 xl:mt-9 2xl:mt-12 mb-12 md:mb-16 lg:mb-8 xl:mb-10 2xl:mb-16 flex text-sm md:text-base lg:text-sm xl:text-lg 2xl:text-2xl  flex-col lg:flex-row items-center justify-between lg:max-w-177.5 xl:max-w-220 2xl:max-w-330 mx-auto font-semibold">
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

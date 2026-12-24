"use client";

import { useState } from "react";
import Container from "../../layout/Container";
import SectionHeading from "../../shared/typography/SectionHeading";
import Tab from "@/components/shared/Tab";
import PricingCard from "@/components/shared/PricingCard";

const plansMonthly = [
  {
    id: "starter",
    name: "Starter Vps",
    price: "৳800/mo",
    cpu: "1 Core",
    ram: "2 GB",
    storage: "40 GB",
    bandwidth: "500 GB",
    buttonText: "Select",
  },
  {
    id: "basic",
    name: "Basic Vps",
    price: "৳1200/mo",
    cpu: "2 Core",
    ram: "4 GB",
    storage: "50 GB",
    bandwidth: "1 TB",
    buttonText: "Select",
  },
  {
    id: "business",
    name: "Business Vps",
    price: "৳1650/mo",
    cpu: "4 Core",
    ram: "8 GB",
    storage: "100 GB",
    bandwidth: "1.5 TB",
    buttonText: "Select",
  },
  {
    id: "pro",
    name: "Pro Vps",
    price: "৳2500/mo",
    cpu: "6 Core",
    ram: "12 GB",
    storage: "250 GB",
    bandwidth: "2 TB",
    buttonText: "Select",
  },
  {
    id: "custom",
    name: "Custom Package",
    price: "",
    cpu: null,
    ram: null,
    storage: null,
    bandwidth: null,
    buttonText: "Contact",
  },
];

const plansYearly = [
  {
    id: "starter",
    name: "Starter Vps",
    price: "৳8,000/yr",
    cpu: "1 Core",
    ram: "2 GB",
    storage: "40 GB",
    bandwidth: "500 GB",
    buttonText: "Select",
  },
  {
    id: "basic",
    name: "Basic Vps",
    price: "৳12,000/yr",
    cpu: "2 Core",
    ram: "4 GB",
    storage: "50 GB",
    bandwidth: "1 TB",
    buttonText: "Select",
  },
  {
    id: "business",
    name: "Business Vps",
    price: "৳16,500/yr",
    cpu: "4 Core",
    ram: "8 GB",
    storage: "100 GB",
    bandwidth: "1.5 TB",
    buttonText: "Select",
  },
  {
    id: "pro",
    name: "Pro Vps",
    price: "৳25,000/yr",
    cpu: "6 Core",
    ram: "12 GB",
    storage: "250 GB",
    bandwidth: "2 TB",
    buttonText: "Select",
  },
  {
    id: "custom",
    name: "Custom Package",
    price: "",
    cpu: null,
    ram: null,
    storage: null,
    bandwidth: null,
    buttonText: "Contact",
  },
];

const featureRows = [
  { label: "CPU", key: "cpu" },
  { label: "Memory (RAM)", key: "ram" },
  { label: "SSD Storage", key: "storage" },
  { label: "Monthly Bandwidth", key: "bandwidth" },
  { label: "Dedicated IP", key: "ip", isCheck: true },
  { label: "Full Root Access", key: "root", isCheck: true },
  { label: "100 Mb/s Network", key: "network", isCheck: true },
  { label: "IPV4 Support", key: "ipv4", isCheck: true },
  { label: "24/7/365 Support", key: "support", isCheck: true },
] as const;

export interface VpsHostingPlanItem {
  id: number;
  name: string;
  monthly_price: string;
  yearly_price: string;
  cpu?: string | null;
  ram?: string | null;
  ssd_storage?: string | null;
  bandwidth?: string | null;
}

const formatPrice = (value: string, period: "/mo" | "/yr") => {
  const amount = Number(value.replace(/[^\d.]/g, ""));
  const formatted = Number.isNaN(amount)
    ? value
    : amount.toLocaleString("en-US", { maximumFractionDigits: 0 });
  return `৳${formatted}${period}`;
};

const customPlan = {
  id: "custom",
  name: "Custom Package",
  price: "",
  cpu: null,
  ram: null,
  storage: null,
  bandwidth: null,
  buttonText: "Contact",
};

export default function VpsPricing({
  vpsPlans,
}: {
  vpsPlans?: VpsHostingPlanItem[];
}) {
  const [activeTab, setActiveTab] = useState<string>("monthly");
  const isYearly = activeTab === "yearly";

  const apiPlans =
    vpsPlans && vpsPlans.length > 0
      ? vpsPlans.map((plan) => ({
          id: String(plan.id),
          name: plan.name,
          price: formatPrice(
            isYearly ? plan.yearly_price : plan.monthly_price,
            isYearly ? "/yr" : "/mo",
          ),
          cpu: plan.cpu ?? null,
          ram: plan.ram ?? null,
          storage: plan.ssd_storage ?? null,
          bandwidth: plan.bandwidth ?? null,
          buttonText: "Select",
        }))
      : null;

  const plans = [
    ...(apiPlans ?? (isYearly ? plansYearly : plansMonthly).filter((plan) => plan.id !== "custom")),
    customPlan,
  ];

  return (
    <section className="w-full py-10 sm:py-14 md:py-20">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <SectionHeading className="mb-5">
            Choose Your Perfect BDIX VPS Hosting Package
          </SectionHeading>
          <div className="flex justify-center">
            <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 xl:gap-6 items-start">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              price={{
                plan: plan.name,
                amount: 0,
                priceLabel: plan.price || "Custom",
                feture: featureRows.map((row) => {
                  const value = plan[row.key as keyof typeof plan];
                  return value ? `${row.label}: ${String(value)}` : row.label;
                }),
              }}
              buttonText={plan.buttonText}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

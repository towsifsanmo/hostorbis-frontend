"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";

import Container from "@/components/layout/Container";
import Button from "@/components/ui/button";
import { cn } from "@/lib/utils";

import SectionHeading from "@/components/shared/typography/SectionHeading";

interface IncludedPlanData {
  id: number;
  name: string;
  oldPrice: string;
  price: string;
  period: string;
  popular: number | boolean;
}

interface IncludedCategoryData {
  id: number;
  title: string;
  [key: string]: string | number | boolean | null | undefined;
}

interface IncludedSectionData {
  id: number;
  title: string;
  status?: boolean;
  plans: IncludedPlanData[];
  categories: IncludedCategoryData[];
}

const plansMonthly = [
  {
    name: "Plus",
    oldPrice: "$9.99",
    price: "$4.99",
    period: "/month",
    popular: false,
  },
  {
    name: "Pro",
    oldPrice: "$14.99",
    price: "$4.99",
    period: "/month",
    popular: true,
  },
  {
    name: "Store",
    oldPrice: "$24.99",
    price: "$12.99",
    period: "/month",
    popular: false,
  },
];

const plansYearly = [
  {
    name: "Plus",
    oldPrice: "$99.99",
    price: "$49.99",
    period: "/year",
    popular: false,
  },
  {
    name: "Pro",
    oldPrice: "$149.99",
    price: "$49.99",
    period: "/year",
    popular: true,
  },
  {
    name: "Store",
    oldPrice: "$249.99",
    price: "$129.99",
    period: "/year",
    popular: false,
  },
];

const accordionData = [
  {
    id: "highlights",
    title: "Highlights",
    features: [
      {
        title: "Domain Name",
        values: [
          ".com/.net/.org/.us included in the first year",
          ".com/.net/.org/.us included in the first year",
          ".com/.net/.org/.us included in the first year",
        ],
      },
      {
        title: "AI Powered Website Creation",
        values: [true, true, true],
      },
      {
        title: "Access To Numerous Theme & Templates",
        values: [true, true, true],
      },
    ],
  },

  {
    id: "website",
    title: "Website Features",
    features: [
      {
        title: "Responsive Website",
        values: [true, true, true],
      },
      {
        title: "Custom Pages",
        values: [true, true, true],
      },
      {
        title: "SEO Optimization",
        values: [false, true, true],
      },
    ],
  },

  {
    id: "support",
    title: "Support",
    features: [
      {
        title: "Email Support",
        values: [true, true, true],
      },
      {
        title: "Priority Support",
        values: [false, true, true],
      },
      {
        title: "24/7 Support",
        values: [false, false, true],
      },
    ],
  },
];

export default function Plans({
  included,
}: {
  included?: IncludedSectionData[];
}) {
  const [openAccordion, setOpenAccordion] = useState(
    () => String(included?.find((section) => section.status !== false)?.id ?? "highlights"),
  );
  const [activeTab, setActiveTab] = useState<string>("monthly");

  const currentPlans = activeTab === "yearly" ? plansYearly : plansMonthly;

  const accordionItems =
    included && included.length > 0
      ? included
          .filter((section) => section.status !== false)
          .map((section) => ({
            id: String(section.id),
            title: section.title,
            plans: section.plans.map((plan) => ({
              name: plan.name,
              oldPrice: `$${plan.oldPrice}`,
              price: `$${plan.price}`,
              period: `/${plan.period}`,
              popular: Boolean(plan.popular),
            })),
            features: section.categories.map((category) => ({
              title: category.title,
              values: section.plans.map((plan) => {
                const value = category[`${plan.name.toLowerCase()}_value`];
                if (value === true || value === "true") return true;
                if (value === false || value === "false") return false;
                return value == null ? "" : String(value);
              }),
            })),
          }))
      : accordionData.map((accordion) => ({
          ...accordion,
          plans: currentPlans,
        }));

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? "" : id));
  };

  return (
    <Container className="2xl:py-24 xl:py-18 lg:py-16 py-12">
      <SectionHeading className="max-w-4xl text-center mx-auto mb-4">
        See What’s Included
      </SectionHeading>
      <div className="flex w-full flex-col gap-3">
        {accordionItems.map((accordion) => {
          const isOpen = openAccordion === accordion.id;

          return (
            <Accordion
              key={accordion.id}
              title={accordion.title}
              isOpen={isOpen}
              onToggle={() => toggleAccordion(accordion.id)}
              features={accordion.features}
              plans={accordion.plans}
            />
          );
        })}
      </div>
    </Container>
  );
}
interface Feature {
  title: string;
  values: (string | boolean)[];
}

interface AccordionProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  features: Feature[];
  plans: Plan[];
}
function Accordion({
  title,
  isOpen,
  onToggle,
  features,
  plans,
}: AccordionProps) {
  return (
    <div className="w-full overflow-hidden">
      <Button
        type="button"
        variant="ghost"
        shape="rounded"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={cn(
          "flex w-full items-center justify-between rounded-lg bg-[#03063A] px-4 py-3 text-left text-white duration-300 hover:bg-[#060b54] sm:px-5 sm:py-4 2xl:px-7 2xl:py-5 h-auto",
          isOpen && "rounded-b-none",
        )}
      >
        <span
          className="
            text-sm
            font-semibold
            sm:text-base
            lg:text-xl
            xl:text-2xl
            2xl:text-3xl
          "
        >
          {title}
        </span>

        <ChevronDown
          className={cn(
            "size-4 transition-transform duration-500 ease-in-out sm:size-5 2xl:size-8",
            isOpen && "rotate-180",
          )}
        />
      </Button>

      <div
        className={cn(
          "overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out",
          isOpen
            ? "max-h-[1000px] opacity-100"
            : "max-h-0 opacity-0",
        )}
      >
        <PricingTable features={features} plans={plans} />
      </div>
    </div>
  );
}

interface PricingTableProps {
  features: Feature[];
  plans: Plan[];
}

function PricingTable({ features, plans }: PricingTableProps) {
  return (
    <div
      className="
                relative
                w-full
                overflow-hidden
                border
                dark:border-[#191928]
                border-[#e5e5f5]
            "
    >
      <div className="hidden lg:block">
        <DesktopTable features={features} plans={plans} />
      </div>

      <div className="block lg:hidden">
        <MobileCarousel features={features} plans={plans} />
      </div>
    </div>
  );
}

interface DesktopTableProps {
  features: Feature[];
  plans: Plan[];
}

function DesktopTable({ features, plans }: DesktopTableProps) {
  return (
    <div
      className="
                grid
                grid-cols-[minmax(180px,0.8fr)_repeat(3,minmax(180px,1fr))]
            "
    >
      <div />

      {plans.map((plan) => (
        <PlanHeader key={plan.name} plan={plan} />
      ))}

      {features.map((feature) => (
        <div key={feature.title} className="contents">
          <div
            className="
                            flex
                            min-h-[80px]
                            items-center
                            border-t
                                dark:border-[#191928]
                            border-[#e5e5f5]
                            px-4
                            xl:px-6
                        "
          >
            <p
              className="
                                text-base
                                font-medium
                                leading-[1.4]
                                xl:text-lg
                                2xl:text-xl
                            "
            >
              {feature.title}
            </p>
          </div>

          {plans.map((plan, planIndex) => (
            <div
              key={`${feature.title}-${plan.name}`}
              className={`
                                flex
                                min-h-[80px]
                                items-center
                                border-l
                                border-t
                                dark:border-[#191928]
                                border-[#e5e5f5]
                                px-4
                                xl:px-6
                                ${
                                  plan.popular
                                    ? "bg-[#d5faed] dark:bg-[#03063A]"
                                    : "bg-[#f8f7ff] dark:bg-transparent"
                                }
                            `}
            >
              <FeatureValue value={feature.values[planIndex]} />
            </div>
          ))}
        </div>
      ))}

      <div className="border-t border-[#e5e5f5] dark:border-[#191928]" />

      {plans.map((plan) => (
        <div
          key={`button-${plan.name}`}
          className={`
                        flex
                        min-h-[70px]
                        items-center
                        border-l
                        border-t
                        border-[#e5e5f5]
                        dark:border-[#191928]
                        ${
                          plan.popular
                            ? "bg-[#d5faed] dark:bg-[#03063A]"
                            : "bg-[#f8f7ff] dark:bg-transparent"
                        }
                    `}
        >
          <BuyButton />
        </div>
      ))}
    </div>
  );
}

interface MobileCarouselProps {
  features: Feature[];
  plans: Plan[];
}

function MobileCarousel({ features, plans }: MobileCarouselProps) {
  return (
    <div className="relative flex w-full">
      <div
        className="
                    relative
                    z-10
                    w-[110px]
                    shrink-0
                    sm:w-[150px]
                    md:w-[190px]
                "
      >
        <div
          className="
                        h-[88px]
                        bg-[#f8f7ff]
                        dark:bg-transparent
                        sm:h-[96px]
                        md:h-[105px]
                    "
        />

        {features.map((feature) => (
          <div
            key={feature.title}
            className="
                            flex
                            min-h-[80px]
                            items-center
                            border-t
                            dark:border-[#191928]
                            border-[#e5e5f5]
                            bg-[#f8f7ff]
                            dark:bg-transparent
                            px-2.5
                            sm:px-3
                            md:px-4
                        "
          >
            <p
              className="
                                text-[10px]
                                font-medium
                                leading-[14px]
                                sm:text-xs
                                sm:leading-4
                                md:text-sm
                            "
            >
              {feature.title}
            </p>
          </div>
        ))}

        <div
          className="
                        h-[64px]
                        border-t
                        dark:border-[#191928]
                        border-[#e5e5f5]
                        bg-[#f8f7ff]
                        dark:bg-transparent
                        sm:h-[70px]
                    "
        />
      </div>

      <div className="min-w-0 flex-1">
        <Swiper
          modules={[Navigation]}
          slidesPerView={1}
          breakpoints={{
            480: {
              slidesPerView: 1.15,
            },

            640: {
              slidesPerView: 1.5,
            },

            768: {
              slidesPerView: 2,
            },
          }}
          spaceBetween={0}
          className="!overflow-visible"
        >
          {plans.map((plan, planIndex) => (
            <SwiperSlide key={plan.name}>
              <div
                className={`
                                    h-full
                                    border-l
                                    dark:border-[#191928]
                                    border-[#e5e5f5]
                                    dark:bg-transparent
                                    ${
                                      plan.popular
                                        ? "bg-[#d5faed]"
                                        : "bg-[#f8f7ff]"
                                    }
                                `}
              >
                <PlanHeader plan={plan} />

                {features.map((feature) => (
                  <div
                    key={`${plan.name}-${feature.title}`}
                    className="
                                                flex
                                                min-h-[80px]
                                                items-center
                                                border-t
                                                dark:border-[#191928]
                                                border-[#e5e5f5]
                                                px-3
                                                sm:px-4
                                            "
                  >
                    <FeatureValue value={feature.values[planIndex]} />
                  </div>
                ))}

                <div
                  className="
                                        flex
                                        h-[64px]
                                        items-center
                                        border-t
                                        dark:border-[#191928]
                                        border-[#e5e5f5]
                                        sm:h-[70px]
                                    "
                >
                  <BuyButton />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

interface Plan {
  name: string;
  oldPrice: string;
  price: string;
  period: string;
  popular: boolean;
}

interface PlanHeaderProps {
  plan: Plan;
}

function PlanHeader({ plan }: PlanHeaderProps) {
  return (
    <div
      className={cn(
        "relative flex h-[88px] flex-col justify-center gap-0.5 overflow-hidden border-l border-[#e5e5f5] bg-linear-to-br from-[#eef3ff] via-[#e7edff] to-[#dce6ff] px-3 sm:h-[96px] sm:px-4 md:h-[105px] dark:border-[#191928] dark:from-[#10152f] dark:via-[#111b46] dark:to-[#192c70]",
        plan.popular && "ring-1 ring-inset ring-primary/40",
      )}
    >
      <p className="truncate text-sm font-bold text-slate-900 sm:text-base xl:text-lg dark:text-white">
        {plan.name}
      </p>

      <p className="text-[10px] text-slate-500 sm:text-xs dark:text-blue-100/60">
        <s>{plan.oldPrice}</s>
      </p>

      <p className="font-extrabold text-sm text-primary sm:text-base xl:text-lg dark:text-blue-200">
        {plan.price}
        <span className="ml-1 text-[10px] font-medium sm:text-xs">
          {plan.period}
        </span>
      </p>
    </div>
  );
}

interface FeatureValueProps {
  value: string | boolean;
}

function FeatureValue({ value }: FeatureValueProps) {
  if (value === true) {
    return (
      <Check
        className="
                    size-4
                    text-[#03063A]
                    dark:text-white
                    sm:size-8
                "
        strokeWidth={2}
      />
    );
  }

  if (value === false) {
    return <span className="text-sm text-gray-400">—</span>;
  }

  return (
    <p
      className="
                text-xs
                xs:text-sm
                sm:text-base
                lg:text-sm
                xl:text-base
                2xl:text-lg
                font-semibold
                leading-[14px]
                sm:leading-4
            "
    >
      {value}
    </p>
  );
}

function BuyButton() {
  return (
    <Button
      type="button"
      size="sm"
      shape="rounded"
      className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-sm xl:text-base 2xl:text-lg py-1.5 lg:py-2 px-5 xs:px-6 sm:px-7 md:px-8 lg:px-9 xl:px-10 2xl:px-7 ml-4"
    >
      Buy
    </Button>
  );
}

import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import React from "react";

import ChooiseCard from "@/components/shared/ChooiseCard";
import ch1 from "@/assets/corporate-hosting/ch1.png";
import ch2 from "@/assets/corporate-hosting/ch2.png";
import ch3 from "@/assets/corporate-hosting/ch3.png";
import ch4 from "@/assets/corporate-hosting/ch4.png";

export interface AdditionalCostItem {
  id: number;
  title?: string | null;
  description?: string | null;
  image?: string | null;
  icon?: string | null;
}

const fallbackData: AdditionalCostItem[] = [
  {
    id: 1,
    title: "Speed Optimization",
    description:
      "We make sure your website loads quickly, so your visitors can enjoy a smooth experience without the wait. Faster websites, happier users!",
  },
  {
    id: 2,
    title: "Security Features",
    description:
      "Your website's safety is our priority. With top-notch security features like SSL certificates and regular updates, we keep your data and visitors protected from online threats.",
  },
  {
    id: 3,
    title: "Improved Performance",
    description:
      "We work behind the scenes to make sure your website performs at its best. That means faster load times, better reliability, and a seamless experience for every visitor.",
  },
  {
    id: 4,
    title: "User-Friendly Experience",
    description:
      "Managing your website should be simple and stress-free. With our easy-to-use interface, you can update and maintain your site with ease—no tech skills required.",
  },
];

function CompactCostCard({
  choice,
  className = "",
}: {
  choice: {
    id: number;
    title: string;
    subtitle: string;
    icon?: string;
  };
  className?: string;
}) {
  const formattedNumber = String(choice.id).padStart(2, "0");
  return (
    <div
      className={`relative w-full bg-[#F1F3FE] dark:bg-[#020318] rounded-xl p-3.5 xl:p-4 ${className}`}
    >
      <div className="absolute top-0 left-3.5 w-7 h-8 xl:w-8 xl:h-9 bg-primary text-white font-bold text-xs xl:text-sm flex items-center justify-center rounded-b-lg shadow-sm">
        {formattedNumber}
      </div>

      <div className="flex justify-end mb-1.5">
        <div className="flex items-center justify-center w-7 h-7 xl:w-8 xl:h-8 rounded-full bg-white dark:bg-[#03063A] p-1.5 shadow-sm">
          {choice.icon && (
            <img
              src={choice.icon}
              alt={choice.title}
              className="w-full h-full object-contain"
            />
          )}
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-xs xl:text-sm font-semibold leading-snug dark:text-foreground">
          {choice.title}
        </h3>
        <p className="text-[11px] xl:text-xs leading-snug font-normal line-clamp-3 dark:text-foreground-secondary">
          {choice.subtitle}
        </p>
      </div>
    </div>
  );
}

export default function AdditionalCost({
  items,
}: {
  items?: AdditionalCostItem[];
}) {
  const costItems =
    items && items.length > 0
      ? items.map((item) => ({
        id: item.id,
        title: item.title ?? "",
        subtitle: item.description ?? "",
        icon: item.image
          ? `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${item.image}`
          : (fallbackData[0]?.icon ?? undefined),
      }))
      : fallbackData.map((item) => ({
        id: item.id,
        title: item.title ?? "",
        subtitle: item.description ?? "",
        icon: item.icon ?? undefined,
      }));

  return (
    <div className="py-8 sm:py-10 lg:py-12">
      <Container className="my-0 hidden lg:block">
        <div className="relative w-full max-w-[780px] xl:max-w-[860px] mx-auto flex items-center justify-center">
          {/* Center Concentric Circle */}
          <div className="w-full max-w-[400px] xl:max-w-[460px] aspect-square mx-auto rounded-full border border-primary/30 flex items-center justify-center">
            <div className="w-[88%] aspect-square rounded-full border border-primary/30 flex items-center justify-center">
              <div className="w-[88%] aspect-square rounded-full border border-primary/30 flex items-center justify-center">
                <div className="w-[74%] mx-auto text-center">
                  <SectionHeading className="text-base xl:text-xl mb-0">
                    Get Faster &amp; Secure Websites at no Additional Cost
                  </SectionHeading>

                  <SectionSubHeading className="mt-1.5 text-[11px] xl:text-xs leading-relaxed">
                    We provide fast, secure, and high-performance websites with no
                    hidden fees. Here&apos;s how we make it happen
                  </SectionSubHeading>
                </div>
              </div>
            </div>
          </div>

          {/* Left Cards (overlapping the left circle border lines) */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-9 xl:gap-20 w-[225px] xl:w-[250px]">
            {costItems[0] && (
              <CompactCostCard
                choice={costItems[0]}
                className="border border-border bg-background shadow-none"
              />
            )}
            {costItems[2] && (
              <CompactCostCard
                choice={costItems[2]}
                className="border border-border bg-background shadow-none"
              />
            )}
          </div>

          {/* Right Cards (overlapping the right circle border lines) */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-9 xl:gap-20 w-[225px] xl:w-[250px]">
            {costItems[1] && (
              <CompactCostCard
                choice={costItems[1]}
                className="border border-border bg-background shadow-none"
              />
            )}
            {costItems[3] && (
              <CompactCostCard
                choice={costItems[3]}
                className="border border-border bg-background shadow-none"
              />
            )}
          </div>
        </div>
      </Container>

      <Container className="my-0 lg:hidden">
        <div className="max-w-xl mx-auto mb-6 md:mb-8 text-center">
          <SectionHeading className="mb-2">
            Get Faster &amp; Secure Websites at no Additional Cost
          </SectionHeading>
          <SectionSubHeading>
            We provide fast, secure, and high-performance websites with
            no hidden fees. Here&apos;s how we make it happen.
          </SectionSubHeading>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {costItems.map((d) => (
            <ChooiseCard
              key={d.id}
              choice={d}
              className="shadow-none border border-border bg-background"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
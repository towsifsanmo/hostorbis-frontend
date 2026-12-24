import { cn } from "@/lib/utils";
import React from "react";
import { FaClock, FaRocket, FaShieldAlt } from "react-icons/fa";

type Props = {
  items?: [string | undefined, string | undefined, string | undefined];
  containerClassName?: string;
  iconClassName?: string;
};

const defaultItems = [
  { icon: FaClock, fallback: "Professional Support 24/7" },
  { icon: FaRocket, fallback: "Speed Guaranteed" },
  { icon: FaShieldAlt, fallback: "Zero-Compromise Security" },
];

export default function FeatureList({
  items,
  containerClassName,
  iconClassName,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 md:gap-6 lg:gap-5 xl:gap-7 text-center text-xs sm:text-xs md:text-sm lg:text-xs xl:text-sm leading-tight font-medium text-primary dark:text-foreground-secondary",
        containerClassName,
      )}
    >
      {defaultItems.map(({ icon: Icon, fallback }, index) => (
        <div key={fallback} className="flex items-center gap-1.5 sm:gap-2">
          <Icon
            className={cn(
              "h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-primary dark:text-secondary",
              iconClassName,
            )}
          />
          <span>{items?.[index] ?? fallback}</span>
        </div>
      ))}
    </div>
  );
}

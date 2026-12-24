import { cn } from "@/lib/utils";
import React from "react";
import { BsLightningCharge } from "react-icons/bs";

interface FastBadgeProps {
  text?: string;
  className?: string;
}

export default function FastBadge({
  text = "Blazing Fast. Secure. Reliable.",
  className,
}: FastBadgeProps) {
  return (
    <div
      className={cn(
        `
          relative
          z-10
          inline-flex
          w-fit
          max-w-full
          items-center
          justify-center
          gap-1.5
          rounded-md
          border
          border-primary
          dark:border-secondary
          bg-[#F1EFFF]
          px-2.5
          py-1
          text-center
          text-[10px]
          font-medium
          leading-none
          text-primary
          shadow-sm

          sm:gap-2
          sm:px-3
          sm:py-1.5
          sm:text-[11px]

          md:text-xs
          lg:px-3.5
          lg:py-1.5

          dark:bg-[#181831]
          dark:text-secondary
        `,
        className,
      )}
    >
      <BsLightningCharge className="shrink-0 text-[11px] sm:text-xs md:text-sm" />

      <span className="whitespace-nowrap">{text}</span>
    </div>
  );
}

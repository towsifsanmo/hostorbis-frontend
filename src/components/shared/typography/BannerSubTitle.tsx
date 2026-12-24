import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BannerSubTitleProps {
  children: ReactNode;
  className?: string;
}

export default function BannerSubTitle({
  children,
  className,
}: BannerSubTitleProps) {
  return (
    <p
      className={cn(
        `
          w-full
          max-w-[650px]
          text-center
          text-sm
          leading-[1.45]
          font-medium

          sm:text-base
          md:text-lg

          lg:max-w-3xl
          lg:text-lg
          xl:text-xl
        `,
        className,
      )}
    >
      {children}
    </p>
  );
}

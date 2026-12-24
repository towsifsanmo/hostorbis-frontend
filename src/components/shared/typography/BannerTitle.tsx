import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BannerTitleProps {
  children: ReactNode;
  className?: string;
}

export default function BannerTitle({ children, className }: BannerTitleProps) {
  return (
    <h2
      className={cn(
        "lg:text-[40px] xl:text-[50px] 2xl:text-[75px] md:text-[55px] sm:text-[47px] xs:text-[37px] text-[28px] text-center font-semibold urbanist",
        className,
      )}
    >
      {children}
    </h2>
  );
}

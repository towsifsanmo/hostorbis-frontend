import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: ReactNode;
  className?: string;
}

export default function SectionHeading({
  children,
  className = "mb-6 sm:mb-8 md:mb-10 lg:mb-12",
}: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        `
          urbanist
          text-2xl
          leading-[1.15]
          font-bold
          tracking-tight
          sm:text-3xl
          lg:text-4xl
        `,
        className,
      )}
    >
      {children}
    </h2>
  );
}

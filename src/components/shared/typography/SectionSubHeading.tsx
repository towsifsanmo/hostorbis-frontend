import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionSubHeadingProps {
  children?: ReactNode;
  html?: string;
  className?: string;
}

export default function SectionSubHeading({
  children,
  html,
  className,
}: SectionSubHeadingProps) {
  const baseStyles = cn(
    `
      text-xs
      leading-[1.5]
      font-normal
      sm:text-sm
      md:text-base
      dark:text-foreground-secondary
    `,
    className,
  );

  if (html) {
    return (
      <div
        className={baseStyles}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return <h2 className={baseStyles}>{children}</h2>;
}

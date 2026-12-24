import React, { ReactNode } from "react";
import { StaticImageData } from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Container from "@/components/layout/Container";
import { cn } from "@/lib/utils";

export interface ActionBannerProps {
  /** Background image for light mode (StaticImageData or url string) */
  bgLight?: StaticImageData | string;
  /** Background image for dark mode (StaticImageData or url string) */
  bgDark?: StaticImageData | string;
  /** Icon or icon node on the left of the pill badge */
  icon?: ReactNode;
  /** Pill badge heading / title */
  title: ReactNode;
  /** Main description text or node */
  description?: ReactNode;
  /** Action buttons / CTA elements rendered below the description */
  actions?: ReactNode;
  /** Additional elements inside the card */
  children?: ReactNode;
  /** Custom class name for the outermost section */
  className?: string;
  /** Custom class name for the Container */
  containerClassName?: string;
  /** Custom class name for the pill badge */
  badgeClassName?: string;
  /** Custom class name for the heading */
  headingClassName?: string;
  /** Custom class name for the card */
  cardClassName?: string;
  /** Custom class name for the description text */
  descriptionClassName?: string;
  /** Custom class name for the actions container */
  actionsClassName?: string;
}

export default function ActionBanner({
  bgLight,
  bgDark,
  icon,
  title,
  description,
  actions,
  children,
  className,
  containerClassName,
  badgeClassName,
  headingClassName,
  cardClassName,
  descriptionClassName,
  actionsClassName,
}: ActionBannerProps) {
  return (
    <section
      className={cn(
        "relative w-full bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center overflow-hidden",
        className
      )}
    >
      {/* Background images for light and dark themes */}
      {bgLight && (
        <img
          src={typeof bgLight === "string" ? bgLight : bgLight.src}
          alt=""
          className={cn(
            "absolute inset-0 -z-10 h-full w-full object-cover",
            bgDark ? "dark:hidden" : ""
          )}
        />
      )}
      {bgDark && (
        <img
          src={typeof bgDark === "string" ? bgDark : bgDark.src}
          alt=""
          className="absolute inset-0 -z-10 hidden h-full w-full object-cover dark:block"
        />
      )}

      <Container
        className={cn(
          "my-10 sm:my-12 lg:my-16",
          containerClassName
        )}
      >
        <div
          className={cn(
            "w-full max-w-4xl mx-auto overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-white/90 dark:bg-[#0C0C20]/90 backdrop-blur-md shadow-[0_18px_45px_-15px_rgba(19,85,244,0.14)] dark:shadow-black/30",
            cardClassName
          )}
        >
          {/* Header Strip */}
          <div
            className={cn(
              "flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 border-b border-border/70 bg-[#F4F6FF]/90 dark:bg-white/[0.03] px-5 py-4 sm:px-8 sm:py-5",
              badgeClassName
            )}
          >
            {icon && (
              <div className="flex items-center justify-center shrink-0">
                {icon}
              </div>
            )}

            <SectionHeading
              className={cn(
                "text-center font-bold mb-0 leading-tight",
                "text-lg sm:text-xl md:text-2xl lg:text-3xl",
                headingClassName
              )}
            >
              {title}
            </SectionHeading>
          </div>

          {/* Body */}
          <div className="px-5 py-6 sm:px-10 sm:py-8 lg:py-9 flex flex-col items-center text-center">
            {description && (
              <div
                className={cn(
                  "w-full max-w-2xl text-xs sm:text-sm md:text-base font-normal leading-relaxed text-foreground-secondary",
                  descriptionClassName
                )}
              >
                {description}
              </div>
            )}

            {actions && (
              <div
                className={cn(
                  "flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-5 sm:mt-6 w-full",
                  "[&>button]:min-w-[130px] sm:[&>button]:min-w-[145px] [&>button]:justify-center",
                  "[&>a]:min-w-[130px] sm:[&>a]:min-w-[145px] [&>a]:justify-center",
                  actionsClassName
                )}
              >
                {actions}
              </div>
            )}

            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}

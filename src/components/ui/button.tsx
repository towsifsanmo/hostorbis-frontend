import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-semibold cursor-pointer select-none transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "border-2 border-transparent bg-primary text-white hover:bg-primary/90 shadow-sm hover:shadow-md",
        secondary:
          "border border-border bg-background-secondary text-foreground hover:bg-gray-200/80 dark:hover:bg-white/10",
        outline:
          "border-2 dark:border-foreground dark:hover:border-primary dark:text-foreground text-primary border-primary bg-transparent hover:bg-primary hover:text-white",
        ghost:
          "hover:bg-foreground/10 text-foreground active:bg-foreground/15",
        dark:
          "border border-transparent bg-foreground text-background hover:bg-foreground/90 shadow-sm",
        nav:
          "bg-[#0A0F69] text-white hover:bg-[#0A0F69]/85 active:scale-95 shadow-sm",
        success:
          "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm",
        link:
          "text-primary underline-offset-4 hover:underline p-0 h-auto font-medium active:scale-100",
      },
      size: {
        sm: "px-2.5 lg:px-3.5 py-1 lg:py-1.5 text-xs",
        md: "px-4 lg:px-5 py-1.5 lg:py-2 text-xs sm:text-sm",
        lg: "px-5 lg:px-6 py-2 lg:py-2.5 text-sm sm:text-base",
        xl: "px-6 lg:px-8 py-2.5 lg:py-3 text-base sm:text-lg",
        custom:
          "px-4 py-2 text-xs sm:px-5 sm:py-2 sm:text-sm lg:px-6 lg:py-2.5 lg:text-sm xl:text-base",
        "icon-sm": "h-8 w-8 p-0 shrink-0",
        icon: "h-10 w-10 p-0 shrink-0",
        "icon-lg": "h-12 w-12 p-0 shrink-0",
        "icon-responsive":
          "h-8.5 w-8.5 md:w-17 md:h-17 lg:w-10 lg:h-10 xl:w-13 xl:h-13 2xl:w-18.5 2xl:h-18.5 p-0 shrink-0",
      },
      shape: {
        default: "rounded-sm 2xl:rounded-md",
        rounded: "rounded-md 2xl:rounded-lg",
        lg: "rounded-lg 2xl:rounded-xl",
        pill: "rounded-full",
        square: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      shape: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  target?: string;
  rel?: string;
  isLoading?: boolean;
  disableOnLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(
  (
    {
      className,
      variant,
      size,
      shape,
      href,
      target,
      rel,
      isLoading = false,
      disableOnLoading = true,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const isActuallyDisabled = disabled || (isLoading && disableOnLoading);

    const content = (
      <>
        {isLoading && (
          <svg
            className="mr-2 h-4 w-4 animate-spin text-current shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!isLoading && leftIcon && (
          <span className="inline-flex shrink-0 items-center mr-2">{leftIcon}</span>
        )}
        {children}
        {!isLoading && rightIcon && (
          <span className="inline-flex shrink-0 items-center ml-2">{rightIcon}</span>
        )}
      </>
    );

    const buttonClass = cn(
      buttonVariants({ variant, size, shape }),
      isActuallyDisabled && "pointer-events-none opacity-80",
      className,
    );

    if (href) {
      return (
        <Link
          href={href}
          target={target}
          rel={rel}
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={buttonClass}
          aria-disabled={isActuallyDisabled}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={buttonClass}
        disabled={isActuallyDisabled}
        aria-busy={isLoading}
        {...props}
      >
        {content}
      </button>
    );
  },
);

Button.displayName = "Button";

export { buttonVariants };
export default Button;

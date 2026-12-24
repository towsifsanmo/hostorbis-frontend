import { cn } from "@/lib/utils";
import React from "react";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export default function Container({
  children,
  className = "my-10 md:my-14 lg:my-16 xl:my-20",
  style,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}

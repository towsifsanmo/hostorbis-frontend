import Image from "next/image";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

const BackgroundContainer = ({ children, className }: Props) => {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden",
        className,
      )}
    >
      <Image
        src="/background/herolight.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={75}
        className="-z-10 object-cover object-top dark:hidden"
      />
      <Image
        src="/background/herodark.webp"
        alt=""
        fill
        sizes="100vw"
        quality={75}
        className="-z-10 hidden object-cover object-top dark:block"
      />
      {children}
    </div>
  );
};

export default BackgroundContainer;

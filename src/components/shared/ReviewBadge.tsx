import { cn } from "@/lib/utils";
import { FaStar } from "react-icons/fa";
import Logo from "./logo";

export default function ReviewBadge({ className }: { className?: string }) {
  return (
    <div className={cn("relative z-10 self-start bg-[#F1EFFF] dark:bg-[#181831] px-4 md:px-4 lg:px-4  xl:px-3 2xl:px-6 py-1.5  lg:py-1 xl:py-1.75 2xl:py-3 rounded-sm items-center gap-3  text-sm lg:text-[9px] xl:text-xs 2xl:text-base hidden lg:flex", className)}
      style={{
        boxShadow: "0 0.87px 3.47px rgba(0, 0, 0, 0.20), 0 0px 3.47px rgba(0, 0, 0, 0.20)",
      }}
    >
      <span className="font-bold">Excellent</span>
      <div className="flex text-primary gap-0.5">
        <FaStar className="lg:w-1.5 lg:h-1.5 xl:w-2 xl:h-2 2xl:w-3.5 2xl:h-3.5 fill-current" />
        <FaStar className="lg:w-1.5 lg:h-1.5 xl:w-2 xl:h-2 2xl:w-3.5 2xl:h-3.5 fill-current" />
        <FaStar className="lg:w-1.5 lg:h-1.5 xl:w-2 xl:h-2 2xl:w-3.5 2xl:h-3.5 fill-current" />
        <FaStar className="lg:w-1.5 lg:h-1.5 xl:w-2 xl:h-2 2xl:w-3.5 2xl:h-3.5 fill-current" />
        <FaStar className="lg:w-1.5 lg:h-1.5 xl:w-2 xl:h-2 2xl:w-3.5 2xl:h-3.5 fill-current" />
      </div>
      <span className="font-bold flex items-center gap-1">
        <span>200+ reviews on</span>
        <Logo className="lg:w-10 lg:h-4 xl:w-14! 2xl:w-20! xl:h-5! 2xl:h-6!" />
      </span>
    </div>
  );
}

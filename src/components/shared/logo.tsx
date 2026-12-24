import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      // className={cn("relative block w-[127px] aspect-[127/22]", className)}
      className={cn("relative block w-[220px] aspect-[127/22]", className)}
    >
      <Image
        src="/logo.png"
        alt="HostOrbis Logo"
        fill
        priority
        className="object-contain"
      />
    </Link>
  );
}
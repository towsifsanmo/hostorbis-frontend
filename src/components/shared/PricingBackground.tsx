import Image from "next/image";
import background from "@/assets/home/background1.png";
import background1dark from "@/assets/home/background1dark.png";

/**
 * Sticky viewport-sized background for pricing sections so expanding/collapsing
 * cards never zooms, stretches, or shifts the background grid.
 * Requires `overflow-clip` (not `overflow-hidden`) on the relative parent.
 */
export default function PricingBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Image
          src={background}
          alt=""
          fill
          sizes="100vw"
          quality={75}
          className="object-cover dark:hidden"
        />
        <Image
          src={background1dark}
          alt=""
          fill
          sizes="100vw"
          quality={75}
          className="hidden object-cover dark:block"
        />
      </div>
    </div>
  );
}

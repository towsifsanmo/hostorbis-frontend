import Image from "next/image";
import background from "@/assets/home/Choosebg.webp";
import backgrounddark from "@/assets/home/Choosebgdark.webp";

import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import CountUp from "@/components/shared/CountUp";

import ChooiseCard from "@/components/shared/ChooiseCard";

interface WhyChooseHeading {
  title: string;
  subtitle: string;
  experience_years: string;
  experience_text: string;
}

interface WhyChooseItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

interface ChooseProps {
  heading?: WhyChooseHeading;
  items?: WhyChooseItem[];
}

export default function Choose({ heading, items = [] }: ChooseProps) {
  return (
    <section className="relative w-full py-10 sm:py-12 md:py-16 lg:py-20 bg-cover bg-center bg-no-repeat overflow-hidden">
      <Image
        src={background}
        alt=""
        fill
        sizes="100vw"
        quality={75}
        className="-z-10 object-cover dark:hidden"
      />

      <Image
        src={backgrounddark}
        alt=""
        fill
        sizes="100vw"
        quality={75}
        className="-z-10 hidden object-cover dark:block"
      />

      <Container className="my-0 grid grid-cols-1 md:grid-cols-2 items-center gap-8 sm:gap-10 md:gap-12 lg:gap-14">
        <div className="order-1 md:order-2 w-full text-left space-y-5 sm:space-y-6 md:space-y-8">
          <div className="space-y-2 sm:space-y-3">
            <SectionHeading className="flex-1 text-left mb-0">
              {heading?.title}
            </SectionHeading>
            <SectionSubHeading className="mt-2 text-left text-muted-foreground dark:text-foreground-secondary">
              {heading?.subtitle}
            </SectionSubHeading>
          </div>

          <div className="pt-1 sm:pt-2">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-primary leading-none tracking-tight">
              <CountUp
                end={Number(heading?.experience_years ?? 0)}
                suffix="+"
                duration={3}
              />
            </h2>
            <h4 className="mt-2 sm:mt-3 text-sm sm:text-base md:text-lg font-medium tracking-tight text-muted-foreground dark:text-foreground-secondary">
              {heading?.experience_text}
            </h4>
          </div>
        </div>

        <div className="order-2 md:order-1 w-full flex justify-center">
          <div className="w-full max-h-[400px] sm:max-h-[440px] lg:max-h-[480px] overflow-y-auto space-y-4 sm:space-y-5 pt-2 pb-4 px-1 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none]">
            {items.map((item) => (
              <ChooiseCard
                choice={{
                  ...item,
                  icon: `${process.env.NEXT_PUBLIC_API_IMAGE_URL}${item.image}`,
                }}
                key={item.id}
                className="
    border
    border-border
    bg-background
    dark:shadow-none
    shadow-indigo-200/60
    shadow-[0_12px_30px_rgba(79,70,229,0.15)]
  "
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
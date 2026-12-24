import Container from "@/components/layout/Container";
import { cn } from "@/lib/utils";

interface ThreeStepItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
}

interface FeatureCard {
  id: number | string;
  title: string;
  description: string;
}

const defaultCards: FeatureCard[] = [
  {
    id: "launch",
    title: "Launch your site",
    description:
      "Pick your plan, open the builder, and choose a professionally designed template, or let AI do the heavy lifting. Just answer a few quick questions, and we'll generate a site tailored to your business.",
  },
  {
    id: "customize",
    title: "Make it yours",
    description:
      "Tweak the layout, update your content, swap in your own images. Every part of your site is yours to customize. Our editor makes it easy to fine-tune as you grow.",
  },
  {
    id: "control",
    title: "Stay in control",
    description:
      "Keep everything running smoothly from one smart dashboard. Track visitors, manage orders, connect your socials, and stay on top of your site. All in one place. Simple.",
  },
];

export default function Features({ items }: { items?: ThreeStepItem[] }) {
  const cards: FeatureCard[] = items?.length
    ? items.map((item) => ({
        id: item.id,
        title: item.title ?? "",
        description: item.subtitle ?? "",
      }))
    : defaultCards;

  return (
    <Container className="2xl:py-24 xl:py-18 lg:py-16 py-12">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap- lg:gap-6 xl:gap-8 2xl:gap-10 lg:w-[95%] mx-auto">
        {cards.map((card) => (
          <div
            key={card.id}
            className={cn(
              "min-h-26.25 rounded-lg bg-[#C4CDFA] dark:bg-[#788DFF] px-6 md:px- lg:px-6 xl:px-8 2xl:px-10 py-7 xs:py-8 sm:py-9 md:py-6 lg:py-7 xl:py-10 2xl:py-13",
        
            )}
          >
            <h3 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug dark:text-white">
              {card.title}
            </h3>

            <p
              className="mt-2 xs:mt-3.5 sm:mt-5 md:mt-6 lg:mt-3 xl:mt-4.5 2xl:mt-6  text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg dark:text-white "
            >
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
}

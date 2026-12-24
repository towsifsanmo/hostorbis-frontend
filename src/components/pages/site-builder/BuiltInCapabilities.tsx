import Container from "@/components/layout/Container";
import card1 from "@/assets/site-builders/card1.png";
import card2 from "@/assets/site-builders/card2.png";
import card3 from "@/assets/site-builders/card3.png";
import card4 from "@/assets/site-builders/card4.png";
import card5 from "@/assets/site-builders/card5.png";
import card6 from "@/assets/site-builders/card6.png";

interface CapabilityItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
}

interface CapabilityCard {
  id: number | string;
  title: string;
  description: string;
  image: string;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const defaultFeatures: CapabilityCard[] = [
  {
    id: "ai-builder",
    title: "Let AI build it for you",
    description: "Skip the hard part. Our AI builder designs and launches a professional, personalized website in minutes. No experience (or panic) required.",
    image: card1.src,
  },
  {
    id: "themes",
    title: "Designs that actually look good",
    description: "Choose from a stack of modern, customizable themes built to impress. Your brand will look sharp from day one.",
    image: card2.src,
  },
  {
    id: "editor",
    title: "Edit anytime, anywhere",
    description:
      "Tweak copy, swap images, or shuffle your layout, all from a clean editor that works on desktop or mobile. You’re in control, wherever you are.",
    image: card3.src,
  },
  {
    id: "visuals",
    title: "Visuals and features, built in",
    description: "Stock images? Included. Handy widgets and add-ons? Ready to go. No extra logins, no extra spend.",
    image: card4.src,
  },
  {
    id: "business",
    title: "Real tools for real businesses",
    description: "From videos and booking forms to social feeds and contact pages, turn your website into a proper business HQ in just a few clicks.",
    image: card5.src,
  },
  {
    id: "store",
    title: "Selling? You’re sorted",
    description: "Add a fully integrated online store with secure checkout, product pages, and payment tools—all without lifting more than a finger.",
    image: card6.src,
  },
];

export default function BuiltInCapabilities({
  items,
}: {
  items?: CapabilityItem[];
}) {
  const features: CapabilityCard[] = items?.length
    ? items.map((item, index) => ({
        id: item.id,
        title: item.title ?? "",
        description: item.subtitle ?? "",
        image: item.image
          ? getImageUrl(item.image)
          : defaultFeatures[index % defaultFeatures.length].image,
      }))
    : defaultFeatures;

  return (
    <Container className="mt-26 xs:mt-28 sm:mt-32 md:mt-50 lg:mt-33 xl:mt-40 2xl:mt-47">
      <div className="grid grid-cols-1 sm:gap-x-4 md:gap-x-6 lg:gap-x-6 xl:gap-x-9 2xl:gap-x-12 gap-y-8 xs:gap-y-10 sm:gap-y-8 md:gap-y-10 lg:gap-y-9 xl:gap-y-12 2xl:gap-y-15 sm:grid-cols-2 lg:grid-cols-3 lg:w-[97%] mx-auto ">
        {features.map((feature) => (
          <article key={feature.id} className="min-w-0 h-full flex flex-col">
            <div className="aspect-[1.75/1] overflow-hidden rounded-[6px] shrink-0">
              <img src={feature.image} alt="" className="h-full w-full object-cover" />
            </div>

            <div className="flex-1 px-4 xs:px-6 sm:px-4 md:px-6 lg:px-4 xl:px-6 2xl:px-8 py-4 xs:py-6 sm:py-4 md:py-6 lg:py-4 xl:py-6 2xl:py-8 border-2 border-t-0 border-border rounded-2xl rounded-t-none">
              <h3 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug dark:text-foreground">{feature.title}</h3>
              <p
                className="mt-3 xs:mt-5 sm:mt-3 md:mt-4 lg:mt-3 xl:mt-4 2xl:mt-2 text-xs leading-[1.5] font-normal lg:text-sm xl:text-base 2xl:text-lg dark:text-foreground-secondary
        "
              >
                {feature.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}

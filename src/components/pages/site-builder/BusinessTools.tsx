import Container from "@/components/layout/Container";
import c1 from "@/assets/site-builders/c1.png"
import c2 from "@/assets/site-builders/c2.png"
import c3 from "@/assets/site-builders/c3.png"
import c4 from "@/assets/site-builders/c4.png"
import c5 from "@/assets/site-builders/c5.png"

interface BusinessToolItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
}

interface BusinessToolCard {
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

const defaultFeatures: BusinessToolCard[] = [
  {
    id: "layouts",
    title: "Layouts that do the legwork",
    description:
      "Contact forms, bookings, FAQs, logins, you name it. Our prebuilt layouts come ready to go, so you can focus on what matters: connecting with your audience.",
    image: c1.src,
  },
  {
    id: "store",
    title: "Your store, your rules",
    description:
      "Sell anything, anywhere, straight from your site. Manage products, take payments (yes, even Apple Pay and Google Pay), and keep it all secure, right from your dashboard.",
    image: c2.src,
  },
  {
    id: "seo",
    title: "SEO that works",
    description: "Show up on Google, get listed on Maps, and connect your Google Business Profile without lifting a finger. Real results, zero guesswork.",
    image: c3.src,
  },
  {
    id: "analytics",
    title: "Numbers that make sense",
    description:
      "See who’s visiting your site, what they’re doing, and how your site’s performing. Hook up tools like Google Analytics in seconds, no coding needed.",
    image: c4.src,
  },
  {
    id: "apps",
    title: "Apps to do more, faster",
    description:
      "Need a chatbot? Social post scheduler? Accessibility widget? It’s all right there in the built-in app store. No hunting, no hacks, just tools that work.",
    image: c5.src,
  },
];

export default function BusinessTools({
  items,
}: {
  items?: BusinessToolItem[];
}) {
  const features: BusinessToolCard[] = items?.length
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
    <Container className="mt-12 xs:mt-20 sm:mt-28 md:mt-36 lg:mt-33 xl:mt-40 2xl:mt-47">
      <div className="grid grid-cols-1 sm:gap-x-4 md:gap-x-6 lg:gap-x-6 xl:gap-x-9 2xl:gap-x-12 gap-y-8 xs:gap-y-10 sm:gap-y-8 md:gap-y-10 lg:gap-y-9 xl:gap-y-12 2xl:gap-y-15 sm:grid-cols-2 lg:grid-cols-3 lg:w-[97%] mx-auto">
        {features.map((feature) => (
          <article key={feature.id} className="min-w-0 h-full flex flex-col">
            <div className="aspect-[1.75/1] overflow-hidden rounded-[6px] shrink-0">
              <img src={feature.image} alt="" className="h-full w-full object-cover" />
            </div>

            <div className="flex-1 px-4 xs:px-6 sm:px-4 md:px-6 lg:px-4 xl:px-6 2xl:px-8 py-4 xs:py-6 sm:py-4 md:py-6 lg:py-4 xl:py-6 2xl:py-8 border-2 border-t-0 border-border rounded-2xl rounded-t-none">
              <h3 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug dark:text-foreground">
                {feature.title}
              </h3>

              <p className="mt-3 xs:mt-5 sm:mt-3 md:mt-4 lg:mt-3 xl:mt-4 2xl:mt-2 text-xs leading-[1.5] font-normal lg:text-sm xl:text-base 2xl:text-lg dark:text-foreground-secondary">
                {feature.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}

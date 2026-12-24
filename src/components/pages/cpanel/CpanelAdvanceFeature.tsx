import Image, { StaticImageData } from "next/image";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";

import rocksolid from "@/assets/cpanel/rock-solid.png";
import superfast from "@/assets/cpanel/superfast.png";
import modern from "@/assets/cpanel/modern.png";

interface MobileBenefit {
  id: number | string;
  title: string;
  description: string;
  image?: StaticImageData | string;
}

interface AdvancedFeatureItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const defaultMobileBenefits: MobileBenefit[] = [
  {
    id: "rock-solid",
    title: "Rock-solid performance",
    description:
      "Powered by ultrafast PHP and a finely tuned MySQL database, our platform is engineered with caching, load balancing, and high-availability architecture.",
    image: rocksolid,
  },

  {
    id: "superfast",
    title: "Superfast NVMe servers",
    description:
      "100% cloud-based with continuous hardware refreshes, ensuring your site always benefits from the latest performance, reliability, and storage technology.",
    image: superfast,
  },

  {
    id: "modern",
    title: "Modern infrastructure",
    description:
      "No legacy bottlenecks or failing disks, RAID-protected storage and redundant networking.",
    image: modern,
  },

  //   {
  //     title: "Dedicated partnership manager",
  //     description:
  //       "A dedicated partnership manager to help you with any clients you have at hosting.com and assist.",
  //     image: managerImg,
  //   },
];

export default function CpanelAdvanceFeature({
  items,
}: {
  items?: AdvancedFeatureItem[];
}) {
  const mobileBenefits: MobileBenefit[] = items?.length
    ? items.map((item, index) => ({
        id: item.id,
        title: item.title ?? "",
        description: item.subtitle ?? "",
        image: item.image
          ? getImageUrl(item.image)
          : defaultMobileBenefits[index % defaultMobileBenefits.length].image,
      }))
    : defaultMobileBenefits;

  return (
    <section className="w-full py-8 sm:py-10 md:py-12 lg:py-14 xl:py-16 2xl:py-20">
      <Container className="my-0 w-full">
        <div className="text-left space-y-8 w-full mx-auto">
          <div className="space-y-3">
            <SectionHeading className="mb-0">Advanced features</SectionHeading>
          </div>

          <div className="grid grid-cols-1 sm:gap-x-4 md:gap-x-6 lg:gap-x-6 xl:gap-x-9 2xl:gap-x-12 gap-y-8 xs:gap-y-10 sm:gap-y-8 md:gap-y-10 lg:gap-y-9 xl:gap-y-12 2xl:gap-y-15 sm:grid-cols-2 lg:grid-cols-3  mx-auto">
            {mobileBenefits.map((benefit) => (
              <article key={benefit.id} className="min-w-0 h-full flex flex-col">
                {benefit.image && (
                  <div className="aspect-[1.75/1] overflow-hidden rounded-[6px] shrink-0">
                    <Image
                      src={benefit.image}
                      alt={benefit.title}
                      width={600}
                      height={343}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex-1 px-4 xs:px-6 sm:px-4 md:px-6 lg:px-4 xl:px-6 2xl:px-8 py-4 xs:py-6 sm:py-4 md:py-6 lg:py-4 xl:py-6 2xl:py-8 border-2 border-t-0 border-border rounded-2xl rounded-t-none">
                  <h3 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug dark:text-foreground">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 xs:mt-5 sm:mt-3 md:mt-4 lg:mt-3 xl:mt-4 2xl:mt-2 text-xs leading-[1.5] font-normal lg:text-sm xl:text-base 2xl:text-lg dark:text-foreground-secondary">
                    {benefit.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

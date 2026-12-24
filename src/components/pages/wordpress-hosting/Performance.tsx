import Container from "@/components/layout/Container";
import BannerTitle from "@/components/shared/typography/BannerTitle";
import Image from "next/image";
import Features from "./Features";
import Subtitle from "./Subtitle";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

export interface PerformanceItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
  items?: string[] | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function Performance({
  item,
}: {
  item?: PerformanceItem;
}) {
  const heading = item?.title || "HostOrbis is the fastest, period";
  const subtitle =
    item?.subtitle ||
    "Our Enterprise CDN (Content Delivery Network) delivers lightning speed to visitors everywhere. It's fully optimized, no setup required, and included at no extra cost.";
  const features =
    item?.items && item.items.length > 0
      ? item.items
      : [
          "Global edge network with response times less than 100ms",
          "Full-page caching at the edge for instant delivery",
          "Cloudflare Enterprise CDN & WAF (Web Application Firewall) included",
        ];
  const perfImage = item?.image
    ? getImageUrl(item.image)
    : "/wordpress-hosting/Group 1000002094.png";
  return (
    <Container className="lg:my-14 xl:my-18 2xl:my-22">
      <div className="grid lg:grid-cols-[45%_47.5%] gap-10 md:gap-20 lg:gap-0 justify-between items-center">
        <div className="order-2 lg:order-1">
          <SectionHeading className="mb-2">
            {item?.title ? (
              heading
            ) : (
              <>
                <span
                  className="text-primary text-xl  sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl"
                >
                  HostOrbis
                </span>{" "}
                is the fastest, period
              </>
            )}
          </SectionHeading>
          <SectionSubHeading className="">{subtitle}</SectionSubHeading>
          <Features
            features={features}
            containerClassName={"mt-6.5 md:mt-12 lg:mt-8 xl:mt-9 2xl:mt-13"}
          />
        </div>
        <Image
          src={perfImage}
          alt={heading}
          width={1000}
          height={500}
          className="w-[70%] sm:w-[65%] md:w-[60%] lg:w-[80%] xl:w-[75%] 2xl:w-[70%] mx-auto order-1 lg:order-2"
        />
      </div>
    </Container>
  );
}

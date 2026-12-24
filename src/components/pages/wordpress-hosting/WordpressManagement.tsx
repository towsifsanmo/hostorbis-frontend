import Container from "@/components/layout/Container";
import BannerTitle from "@/components/shared/typography/BannerTitle";
import Image from "next/image";
import Features from "./Features";
import Subtitle from "./Subtitle";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

export interface WordpressManagementItem {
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

export default function WordpressManagement({
  item,
}: {
  item?: WordpressManagementItem;
}) {
  const managementImage = item?.image
    ? getImageUrl(item.image)
    : "/wordpress-hosting/Group 1000002121.png";
  const features =
    item?.items && item.items.length > 0
      ? item.items
      : [
          "Dual firewalls powered by Cloudflare and Imunify360",
          "Continuous malware monitoring and cleanup",
          "Always-on defense with zero configuration necessary",
        ];
  return (
    <Container className="mt-18 md:mt-36 lg:mt-38 xl:mt-49 2xl:mt-72">
      <div className="grid lg:grid-cols-[repeat(100,1fr)] lg:grid-rows-1 items-center">
        <div className="col-start-1 lg:col-end-43 lg:row-start-1 z-10 order-2 lg:order-1 mt-6">
          <SectionHeading className="mb-2">
            {item?.title || "Simple WordPress management"}
          </SectionHeading>
          <SectionSubHeading className="">
            {item?.subtitle ||
              "No PhD required. Hosting.com’s control panel is clean, intuitive, and built for WordPress. Publishing, updating, and managing your sites is effortless, so you can focus on your business and not learning complex systems."}
          </SectionSubHeading>

          <Features
            features={features}
            containerClassName="mt-6.5 md:mt-12 lg:mt-8 xl:mt-9 2xl:mt-13"
          />
        </div>

        <div className=" lg:col-start-40 lg:col-end-101 lg:row-start-1 z-0 mt-6 md:mt-14 lg:mt-0">
          <Image
            src={managementImage}
            alt={item?.title || "wordpress-hosting"}
            width={1000}
            height={1000}
            className="w-[70%] sm:w-[65%] md:w-[60%] lg:w-[80%] xl:w-[75%] 2xl:w-[70%] mx-auto order-1 lg:order-2"
          />
        </div>
      </div>
    </Container>
  );
}

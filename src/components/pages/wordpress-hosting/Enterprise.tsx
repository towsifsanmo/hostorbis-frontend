import Container from "@/components/layout/Container";
import BannerSubTitle from "@/components/shared/typography/BannerSubTitle";
import BannerTitle from "@/components/shared/typography/BannerTitle";
import Image from "next/image";
import { RiCheckboxCircleFill } from "react-icons/ri";
import Features from "./Features";
import Subtitle from "./Subtitle";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

export interface EnterpriseProtectionItem {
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

export default function Enterprise({
  item,
}: {
  item?: EnterpriseProtectionItem;
}) {
  const enterpriseImage = item?.image
    ? getImageUrl(item.image)
    : "/wordpress-hosting/Group 1000002068.png";
  const features =
    item?.items && item.items.length > 0
      ? item.items
      : [
          "Dual firewalls powered by Cloudflare and Imunify360",
          "Continuous malware monitoring and cleanup",
          "Always-on defense with zero configuration necessary",
        ];
  return (
    <Container className="my-15 md:my-31 g:my-23 xl:my-30 2xl:my-42">
      <div className="grid lg:grid-cols-[52%_44%] items-center justify-between">
        <Image
          src={enterpriseImage}
          alt={item?.title || "wordpress-hosting"}
          width={1000}
          height={1000}
          className="order-1 mt-10 md:mt-16 lg:mt-0 w-[70%] sm:w-[65%] md:w-[60%] lg:w-[80%] xl:w-[75%] 2xl:w-[70%] mx-auto"
        />
        <div className="order-2">
          <SectionHeading className="mb-2">
            {item?.title || "Enterprise level protection"}
          </SectionHeading>
          <SectionSubHeading className="">
            {item?.subtitle ||
              "Our Enterprise WordPress Firewall quietly guards your site in the background, blocking harmful traffic before it even gets close to your server. Every request is checked and any threat is stopped before it can harm your site."}
          </SectionSubHeading>
          <Features
            features={features}
            containerClassName="mt-6.5 md:mt-12 lg:mt-8 xl:mt-9 2xl:mt-13"
          />
        </div>
      </div>
    </Container>
  );
}

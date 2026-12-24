import Container from "@/components/layout/Container";
import React from "react";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import weKnowimg from "@/assets/woocommerce/freehosting.png";
import { FaCheck } from "react-icons/fa";
import Features from "../wordpress-hosting/Features";

const listItems = [
  "Automatic WordPress and WooCommerce updates so you're always protected",
  "Real-time malware and brute-force protection with Cloudflare Enterprise WAF",
  "Free SSL certificates for every site",
  "Backups with one-click restore when you need it",
];

export interface WorryFreeHostingItem {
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

export default function FreeHosting({ item }: { item?: WorryFreeHostingItem }) {
  const features =
    item?.items && item.items.length > 0 ? item.items : listItems;
  const freeImage = item?.image ? getImageUrl(item.image) : weKnowimg;
  return (
    <section className="w-full py-10 sm:py-16 md:py-20 lg:py-24 bg-center bg-cover bg-no-repeat">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-16 2xl:gap-24 w-full">
          <div className="order-2 lg:order-1 lg:max-w-1/2 w-full">
            <SectionHeading className="mb-2">
              {item?.title || "Worry-free hosting"}
            </SectionHeading>
            <SectionSubHeading className="">
              {item?.subtitle ||
                "You focus on selling, while we handle everything else. Discover how our platform manages your WooCommerce stack for 99.9% uptime reliability, security, and performance, so your store stays protected and running smoothly."}
            </SectionSubHeading>
            <Features
              features={features}
              containerClassName={"mt-6.5 md:mt-12 lg:mt-8 xl:mt-9 2xl:mt-13"}
            />
          </div>

          <div className="w-full  flex lg:justify-start justify-center">
            <Image
              src={freeImage}
              alt={item?.title || "Agency team collaborating"}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full object-cover w-full md:w-[60%] lg:w-[80%] xl:w-[80%] 2xl:w-[90%]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

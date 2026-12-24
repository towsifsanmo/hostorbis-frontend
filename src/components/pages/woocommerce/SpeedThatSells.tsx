import Container from "@/components/layout/Container";
import React from "react";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import weKnowimg from "@/assets/woocommerce/speedthatsells.png";
import { FaCheck } from "react-icons/fa";
import Features from "../wordpress-hosting/Features";

const listItems = [
  "Sub-100ms TTFB globally so pages load instantly",
  "Built-in caching, image optimisation, and Brotli compression without the pluginsFully managed WooCommerce hosting lets you focus on sales",
  "Cloudflare Enterprise with 300+ PoPs worldwide for true global speed",
  "A confident, low-stress migration team when you’re ready to move",
  "Optimized WooCommerce database queries that eliminate bottlenecks",
];

export interface SpeedThatSellsItem {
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

export default function SpeedThatSells({ item }: { item?: SpeedThatSellsItem }) {
  const features =
    item?.items && item.items.length > 0 ? item.items : listItems;
  const speedImage = item?.image ? getImageUrl(item.image) : weKnowimg;
  return (
    <section className="w-full py-10 sm:py-16 md:py-20 lg:py-24">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-16 2xl:gap-24 w-full">
          <div className="order-2 lg:order-1 lg:max-w-1/2 w-full">
            <SectionHeading className="mb-2">
              {item?.title || "Speed that sells"}
            </SectionHeading>
            <SectionSubHeading className="">
              {item?.subtitle ||
                "Every millisecond counts when it comes to conversions. A slow checkout? That’s a lost sale. See how hosting.com delivers lightning-fast global response times through Cloudflare Enterprise CDN, edge caching, and optimized PHP workers, helping customers check out faster from anywhere."}
            </SectionSubHeading>
            <Features
              features={features}
              containerClassName={"mt-6.5 md:mt-12 lg:mt-8 xl:mt-9 2xl:mt-13"}
            />
          </div>

          <div className="w-full order-1 lg:order-2 flex lg:justify-end justify-center">
            <Image
              src={speedImage}
              alt={item?.title || "Agency team collaborating"}
              width={1200}
              height={900}
              priority
              // sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-full object-cover  sm:w-[65%] md:w-[60%] lg:w-[80%] xl:w-[75%] 2xl:w-[80%]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

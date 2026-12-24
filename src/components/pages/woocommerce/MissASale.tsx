import Container from "@/components/layout/Container";
import React from "react";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import weKnowimg from "@/assets/woocommerce/nevermissasale.png";
import { FaCheck } from "react-icons/fa";
import Features from "../wordpress-hosting/Features";

const listItems = [
  "Auto-scaling infrastructure that grows with demand",
  "99.99% uptime SLA so you're always open for business",
  "Optimized checkout performance for smooth transactions",
  "Payment gateway compatibility with all major providers",
];

export interface NeverMissASaleItem {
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

export default function MissASale({ item }: { item?: NeverMissASaleItem }) {
  const features =
    item?.items && item.items.length > 0 ? item.items : listItems;
  const missImage = item?.image ? getImageUrl(item.image) : weKnowimg;
  return (
    <section className="w-full py-10 sm:py-16 md:py-20 lg:py-24 bg-center bg-cover bg-no-repeat">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-16 2xl:gap-24 w-full ">
          <div className="order-2 lg:order-1 lg:max-w-1/2 w-full">
            <SectionHeading className="mb-2">
              {item?.title || "Never miss a sale"}
            </SectionHeading>
            <SectionSubHeading className="">
              {item?.subtitle ||
                "Black Friday traffic spike? Flash sale goes viral? Your store needs to handle it without breaking a sweat.Hosting.com scales instantly with your traffic, keeping your store live and fast when it matters most. Learn how our platform is built for exceptional performance under pressure. No stress - just smooth checkouts at any scale."}
            </SectionSubHeading>
            <Features
              features={features}
              containerClassName={"mt-6.5 md:mt-12 lg:mt-8 xl:mt-9 2xl:mt-13"}
            />
          </div>

          <div className="w-full order-1 lg:order-2 flex lg:justify-end justify-center">
            <Image
              src={missImage}
              alt={item?.title || "Agency team collaborating"}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-full object-cover  sm:w-[65%] md:w-[60%] lg:w-[80%] xl:w-[75%] 2xl:w-[80%]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

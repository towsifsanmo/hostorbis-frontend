import Container from "@/components/layout/Container";
import React from "react";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import weKnowimg from "@/assets/woocommerce/freedom.png";



export interface FreedomItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function Freedom({ item }: { item?: FreedomItem }) {
  const freedomImage = item?.image ? getImageUrl(item.image) : weKnowimg;
  return (
    <section className="w-full py-10 sm:py-16 md:py-20 lg:py-24 bg-center bg-cover bg-no-repeat">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col lg:flex-row  items-center justify-between gap-10 xl:gap-16 2xl:gap-24 w-full">
          <div className="flex-1 flex flex-col items-start space-y-4 w-full order-2 lg:order-1">
            <SectionHeading className="">
              {item?.title || "The freedom to build properly"}
            </SectionHeading>

            {item?.subtitle ? (
              <SectionSubHeading className="">{item.subtitle}</SectionSubHeading>
            ) : (
              <>
                <SectionSubHeading className="">
                  For agencies, developers, and store owners who know their way
                  around - you get the tools you'd expect, not watered-down
                  versions.
                </SectionSubHeading>
                <SectionSubHeading className="">
                  Staging environments. SSH and Git access. WP-CLI. Multi-site
                  management. Team collaboration. Everything you need without having
                  to request "special access" or work around artificial limitations.
                </SectionSubHeading>
                <SectionSubHeading className="">
                  Plus an optional agency partner program if you're managing
                  multiple client stores
                </SectionSubHeading>
              </>
            )}
          </div>

          <div className="flex-1 w-full flex lg:justify-end justify-center order-1 lg:order-2">
            <Image
              src={freedomImage}
              alt={item?.title || "Agency team collaborating"}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-full object-cover sm:w-[65%] md:w-[60%] lg:w-[90%] xl:w-[85%] 2xl:w-[90%]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

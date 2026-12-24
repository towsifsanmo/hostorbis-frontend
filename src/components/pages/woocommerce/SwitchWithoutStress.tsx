import Container from "@/components/layout/Container";
import React from "react";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import weKnowimg from "@/assets/woocommerce/stress.png";
import { FaCheck } from "react-icons/fa";
import Button from "@/components/shared/Button";
import Features from "../wordpress-hosting/Features";

const listItems = [
  "We migrate your entire store to our platform",
  "You preview everything on a temporary URL first",
  "Nothing goes live until you're happy",
  "Zero downtime, zero data loss",
];

export interface SwitchWithoutStressItem {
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

export default function SwitchWithoutStress({
  item,
}: {
  item?: SwitchWithoutStressItem;
}) {
  const features =
    item?.items && item.items.length > 0 ? item.items : listItems;
  const stressImage = item?.image ? getImageUrl(item.image) : weKnowimg;

  const subtitle = item?.subtitle ?? "";
  const boldMatch = subtitle.match(/^[\s\S]*?\bFree\.\s*/);
  const boldLine = boldMatch ? boldMatch[0].trim() : "";
  const restSubtitle = boldMatch
    ? subtitle.slice(boldMatch[0].length).trim()
    : subtitle;
  const subtitleParagraphs = restSubtitle
    .split(/(?=Unlimited free migrations|Our team['’]s been doing)/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  return (
    <section className="w-full py-10 sm:py-16 md:py-20 lg:py-24 bg-center bg-cover bg-no-repeat">
      <Container className="my-0 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-16 2xl:gap-24 w-full">
          <div className="w-full lg:w-[40%] flex flex-col items-start space-y-4 order-2">
            <SectionHeading className="">
              {item?.title || "Switch without the stress"}
            </SectionHeading>

            {item?.subtitle ? (
              <>
                {boldLine && (
                  <p className="lg:text-lg xl:text-base 2xl:text-xl font-semibold leading-relaxed max-w-xl">
                    {boldLine}
                  </p>
                )}
                {subtitleParagraphs.map((paragraph, index) => (
                  <SectionSubHeading key={index} className="">
                    {paragraph}
                  </SectionSubHeading>
                ))}
              </>
            ) : (
              <>
                <p className="lg:text-lg xl:text-base 2xl:text-xl font-semibold leading-relaxed max-w-xl">We'll move everything for you. Free.</p>

                <SectionSubHeading className="">
                  Moving hosting providers shouldn't be painful. Our migration team handles everything from your current host to Hosting.com, whether you've got one
                  site or a hundred.
                </SectionSubHeading>

                <SectionSubHeading className="">
                  Unlimited free migrations on every plan. No hidden fees. No matter how many sites you need moved.
                </SectionSubHeading>

                <SectionSubHeading className="">
                  Our team's been doing WordPress migrations since the early 2000s. We've seen it all, fixed it all, and moved it all.
                </SectionSubHeading>
              </>
            )}

            <div>
              <SectionSubHeading className="">Here's how it works:</SectionSubHeading>

        
            <Features
              features={features}
              containerClassName={"mt-0"}
            />
            </div>

            <Button className="lg:block hidden" size="lg" variant="primary" >
              Get Started
            </Button>
          </div>

          <div className="flex-1 w-full flex lg:justify-start justify-center order-1">
            <Image
              src={stressImage}
              alt={item?.title || "Agency team collaborating"}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="w-full h-auto object-cover sm:w-[65%] md:w-[60%] lg:w-[90%] xl:w-[85%] 2xl:w-[90%]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

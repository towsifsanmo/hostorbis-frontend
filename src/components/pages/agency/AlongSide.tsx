import React from "react";
import Image from "next/image";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import alongsideImg from "@/assets/agency/alongside.png";
import { FaCheck } from "react-icons/fa";

interface AgencySolution {
  rather_shape_image: string | null;
  rather_shape_title: string;
  rather_shape_subtitle: string;
  rather_shape_item: string[];
}

const defaultListItems = [
  "A real person to talk to, not to upsell you, but to support you.",
  "Help picking the right products for your needs and budget.",
  "Actual priority support. Not starting from scratch after you've already done the troubleshooting.",
  "A confident, low-stress migration team when you're ready to move.",
  "A voice in the process. Where feedback isn't lost in a void.",
];

export default function AlongSide({ solution }: { solution?: AgencySolution }) {
  const imageBaseUrl = process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "";
  const sectionImage =
    solution?.rather_shape_image && !solution.rather_shape_image.startsWith("http")
      ? `${imageBaseUrl}${solution.rather_shape_image}`
      : solution?.rather_shape_image || alongsideImg;
  const listItems = solution?.rather_shape_item?.length
    ? solution.rather_shape_item
    : defaultListItems;

  return (
    <section className="w-full py-10 sm:py-14 md:py-18 lg:py-24 overflow-hidden">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 md:gap-12 xl:gap-16 items-center w-full">
          <div className="order-1 lg:order-2 lg:col-span-6 w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-none mx-auto flex justify-center lg:justify-end">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden flex justify-center lg:justify-end">
              <Image
                src={sectionImage}
                alt="Agency team collaborating and video call dashboard"
                width={1200}
                height={900}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                className="w-full h-auto object-cover md:w-[70%] lg:w-[80%] xl:w-[80%] 2xl:w-[75%]"
              />
            </div>
          </div>

          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center space-y-4 sm:space-y-6 text-left w-full">
            <SectionHeading className="mb-2">
              {solution?.rather_shape_title ||
                "And we’d rather shape it alongside you."}
            </SectionHeading>

            <p className="text-base sm:text-lg md:text-xl lg:text-lg 2xl:text-2xl font-bold text-foreground">
              {solution?.rather_shape_subtitle ||
                "What agencies like you have told us you need:"}
            </p>

            <ul className="space-y-3 sm:space-y-4 ">
              {listItems.map((text, index) => (
                <li key={index} className="flex items-start gap-3 sm:gap-4">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5 sm:mt-1">
                    <FaCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white stroke-[2.5]" />
                  </div>
                  <span className="text-sm sm:text-base md:text-lg xl:text-xl text-[#11188D] dark:text-blue-300 font-medium leading-snug">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

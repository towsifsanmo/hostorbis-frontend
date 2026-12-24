import Container from "@/components/layout/Container";
import React from "react";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import weKnowimg from "@/assets/agency/weknow.png";

interface AgencySolution {
  juggling_title: string;
  juggling_description: string;
  juggling_subtitle: string;
  juggling_image: string | null;
}

export default function Weknow({ solution }: { solution?: AgencySolution }) {
  const imageBaseUrl = process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "";
  const sectionImage =
    solution?.juggling_image && !solution.juggling_image.startsWith("http")
      ? `${imageBaseUrl}${solution.juggling_image}`
      : solution?.juggling_image || weKnowimg;

  return (
    <section className="w-full py-10 sm:py-14 md:py-18 lg:py-24 bg-center bg-cover bg-no-repeat overflow-hidden">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 md:gap-12 lg:gap-12 xl:gap-16 2xl:gap-24 w-full">
          <div className="order-2 flex-1 flex flex-col items-center text-center lg:items-start lg:text-left space-y-5 sm:space-y-6 md:space-y-8 w-full max-w-2xl lg:max-w-none">
            <SectionHeading className="mb-2">
              {solution?.juggling_title || "We know you’re juggling everything"}
            </SectionHeading>

            <SectionSubHeading className=" max-w-xl lg:max-w-none">
              {solution?.juggling_description ||
                "From prospecting, selling, delivering to managing. Your hosting partner should not add to the chaos. We should be doing everything in our power to eliminate it for you. We believe we should be supporting your success."}
            </SectionSubHeading>

            <p className="text-[13px] md:text-sm lg:text-base xl:text-lg 2xl:text-xl font-semibold leading-relaxed text-foreground">
              {solution?.juggling_subtitle ||
                "That’s the vision. But we’re still shaping it."}
            </p>
          </div>

          <div className="order-1 flex-1 w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-none flex justify-center lg:justify-end">
            <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden flex justify-center">
              <Image
                src={sectionImage}
                alt="Agency team collaborating"
                width={1200}
                height={900}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                className="w-full h-auto object-cover md:w-[70%] lg:w-[80%] xl:w-[80%] 2xl:w-[90%]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

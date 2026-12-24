import Container from "@/components/layout/Container";
import React from "react";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

export interface WhoThisIsForItem {
  id: number;
  title_one?: string | null;
  description_one?: string | null;
}

const targetAudience = [
  {
    title: "Freelancers and solo consultants",
    description: "You are the business, and every client site runs through you.",
  },
  {
    title: "Small and mid-sized agencies",
    description: "Balancing delivery, sales and support with a lean team.",
  },
  {
    title: "Established agencies with many client sites",
    description: "Managing dozens or hundreds of sites where uptime matters most.",
  },
  {
    title: "Specialists with a strong niche",
    description: "Known for a specific industry, platform or service.",
  },
];

export default function WhoThisIsFor({
  items,
}: {
  items?: WhoThisIsForItem[];
}) {
  const audiences =
    items && items.length > 0
      ? items.map((item) => ({
          id: item.id,
          title: item.title_one ?? "",
          description: item.description_one ?? "",
        }))
      : targetAudience.map((item, index) => ({ ...item, id: index }));
  return (
    <section className="w-full py-10 sm:py-14 md:py-18 lg:py-24">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col text-left space-y-6 sm:space-y-8 w-full mx-auto">
          <div className=" max-w-6xl">
            <SectionHeading className="mb-2">Who this is for</SectionHeading>

            <SectionSubHeading>
              The program fits professionals who build, launch and maintain client websites, especially on WordPress but increasingly with AI. It also fits
              those who provide follow on or added value services such as marketing, seo, social media and maintenance.
            </SectionSubHeading>

            <SectionSubHeading className="font-extrabold 2xl:my-6 xl:my-8 lg:my-6 md:my-4 my-2">
              Open to all countries and sizes. We have 700,000 clients in 181 countries.
            </SectionSubHeading>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 pt-4 w-full">
            {audiences.map((item) => (
              <div
                key={item.id}
                className="bg-[#C4CDFA] dark:bg-background-secondary p-6 sm:p-8 rounded-2xl flex flex-col justify-start space-y-3 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                <h3 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug dark:text-foreground">{item.title}</h3>
                <p
                  className=" sm:text-base text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg dark:text-foreground-secondary"
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

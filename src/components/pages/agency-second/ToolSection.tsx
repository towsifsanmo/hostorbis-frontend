import Container from "@/components/layout/Container";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import React from "react";

export interface ToolItem {
  id: number;
  title_one?: string | null;
  description_one?: string | null;
}

const toolsData = [
  {
    title: "Delegated access.",
    description:
      "Add your team or your client to an account, and remove them when the project ends.",
  },
  {
    title: "Transfer sites between accounts",
    description:
      "Hand a site over to your client, or take one on, without a messy migration.",
  },
  {
    title: "Flexible billing.",
    description:
      "You pay and bill the client, or hand billing to them. Your call, per site.",
  },
  {
    title: "Free migrations",
    description:
      "We move new client sites onto our platform for you, at no charge.",
  },
  {
    title: "One dashboard.",
    description: "Every client site in one place.",
  },
];

export default function ToolSection({ items }: { items?: ToolItem[] }) {
  const tools =
    items && items.length > 0
      ? items.map((item) => ({
          id: item.id,
          title: item.title_one ?? "",
          description: item.description_one ?? "",
        }))
      : toolsData.map((item, index) => ({ ...item, id: index }));
  return (
    <section className="py-10 sm:py-14 md:py-18 lg:py-24 font-sans flex items-center justify-center">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 flex flex-col gap-10 sm:gap-12 md:gap-16">
        <div className="flex flex-col gap-3 sm:gap-4 max-w-5xl">
          <SectionHeading className="">
            The tools to run client work with us
          </SectionHeading>

          <SectionSubHeading className="">
            The day-to-day of running sites for clients should be simple. Add
            your team or your client to any account with the right level of
            access, hand a finished site over or take one on by transferring it
            between accounts, and bring new client sites onto our platform for
            free. See it all from one place.
          </SectionSubHeading>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {tools.map((item, index) => (
            <div
              key={item.id}
              className={`bg-primary/25 rounded-2xl p-6 sm:p-8 flex flex-col gap-3  ${
                index === tools.length - 1 && tools.length % 3 !== 0
                  ? "md:col-span-2 lg:col-span-1"
                  : ""
              }`}
            >
              <h2 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug dark:text-foreground urbanist">
                {item.title}
              </h2>
     <p className=" text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg dark:text-foreground-secondary">
                  {item.description}
                </p>
            </div>
          ))}
        </div>

        <div className="w-full mt-4 sm:mt-6  rounded-2xl  flex flex-col items-start gap-4 sm:gap-6 max-w-5xl">
          <SectionHeading className="">
            Want to offer hosting under your own brand?
          </SectionHeading>

          <SectionSubHeading className="">
            That's a different thing from partnering. If you'd rather sell
            hosting yourself, our reseller platform gives you white-label cPanel
            and WHM: you set the prices, we run the servers.
          </SectionSubHeading>

          <div className="pt-2">
            <Button
              size="custom"
              // className="px-6 sm:px-8 py-3 sm:py-3.5 text-base font-semibold rounded-xl"
            >
              Explore Reseller Hosting
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

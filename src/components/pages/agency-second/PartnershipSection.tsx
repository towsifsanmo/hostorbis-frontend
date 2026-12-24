import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import React from "react";

export interface PartnershipStepItem {
  id: number;
  title_one?: string | null;
  description_one?: string | null;
}

const partnershipSteps = [
  {
    stepNumber: "01",
    title: "Apply",
    description:
      "Start a chat with Orbi and explain who you are and say you want to join the partner programme. Orbi will take basic information and pass it to the team.",
  },
  {
    stepNumber: "02",
    title: "A quick onboarding call",
    description:
      "A real conversation, not a screening interrogation. We want to understand your agency, your clients, and where we can genuinely help.",
  },
  {
    stepNumber: "03",
    title: "We review, personally",
    description:
      "We read every application ourselves. If it's a fit, you're in.",
  },
];

export default function PartnershipSection({
  items,
}: {
  items?: PartnershipStepItem[];
}) {
  const steps =
    items && items.length > 0
      ? items.map((item, index) => ({
          stepNumber: String(index + 1).padStart(2, "0"),
          title: item.title_one ?? "",
          description: item.description_one ?? "",
        }))
      : partnershipSteps;
  return (
    <section className="flex items-center justify-center py-0 sm:py-4 md:py-6 lg:py-8 xl:py-10 2xl:py-12">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 flex flex-col items-center gap-8 sm:gap-10 md:gap-14 w-full">
        <div className="flex flex-col items-center text-center gap-3 sm:gap-4">
          <SectionHeading className="mb-2">
            A partnership built to grow with you
          </SectionHeading>

          <SectionSubHeading className="xl:max-w-6xl 2xl:max-w-7xl">
            As we grow, you grow. More customers looking for help means more
            work heading your way, and a bigger community to build alongside.
            We're in this for the long run, and we want you in it with us.
          </SectionSubHeading>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6  ">
          {steps.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-primary/15 rounded-lg p-6 sm:p-8 flex flex-col items-start gap-5 sm:gap-6"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-primary/60 text-white font-bold text-lg sm:text-xl flex items-center justify-center shrink-0">
                {step.stepNumber}
              </div>
              <div className="flex flex-col gap-2 sm:gap-3">
                <h2 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug dark:text-foreground urbanist">
                  {step.title}
                </h2>
                <p className=" text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg dark:text-foreground-secondary">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

import React from "react";
import { FiArrowRight } from "react-icons/fi";

import getStartedImg from "@/assets/woocommerce/getstarted.png";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

const GetStarted = () => {
  return (
    <section
      className={`relative w-full overflow-hidden bg-background bg-(image:--bg-image) bg-center bg-cover bg-no-repeat dark:bg-none py-12 md:py-20`}
      style={{ "--bg-image": `url(${getStartedImg.src})` } as React.CSSProperties}
    >
      <div className="lg:max-w-4xl md:max-w-[80%] max-w-[70%] mx-auto flex flex-col items-center text-center">
        <SectionHeading className="mb-4">Ready to get started?</SectionHeading>
        <SectionSubHeading className="mb-8">
          Explore our Managed hosting for WordPress plans and find the perfect fit for your site. Alternatively, book a demo and speak with our expert team.
        </SectionSubHeading>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 md:gap-6 w-full sm:w-auto">
          <Button variant="primary" shape="lg" className="w-full sm:w-auto justify-between sm:justify-center gap-4">
            <span>See prices & packages</span>
            <span className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-lg bg-[#0F19C7]">
              <FiArrowRight className="size-4 sm:size-5 text-white stroke-[2.5]" />
            </span>
          </Button>

          <Button variant="outline" shape="lg" className="w-full sm:w-auto justify-between sm:justify-center gap-4">
            <span>Book a demo</span>
            <span className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-lg bg-[#0F19C7]">
              <FiArrowRight className="size-4 sm:size-5 text-white stroke-[2.5]" />
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GetStarted;

import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import Features from "../../shared/Features";
import Button from "../../shared/Button";
import Container from "../../layout/Container";
import SectionHeading from "../../shared/typography/SectionHeading";
import SectionSubHeading from "../../shared/typography/SectionSubHeading";
import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";

interface BdixVpsBanner {
  title?: string | null;
  description?: string | null;
  image_one?: string | null;
  service_item_one?: string | null;
  service_item_two?: string | null;
  service_item_three?: string | null;
}


const Hero = ({ banner }: { banner?: BdixVpsBanner }) => {
  
  return (
    <BackgroundContainer className="w-full bg-cover bg-center bg-no-repeat  py-10 sm:py-16 md:py-10 lg:py-24 xl:py-16 2xl:py-5">
      <Container
        className="
    relative
    flex flex-col lg:flex-row
    pt-0
    lg:min-h-[550px]
    xl:min-h-[720px]
    2xl:min-h-[800px]
  "
      >
        <div
          className="
      hidden lg:block
      absolute
      inset-0
      w-full
      h-full
      pointer-events-none
      z-0

      before:absolute
      before:inset-0
      before:bg-[url('/vps-hero.png')]
      before:bg-no-repeat
      before:bg-contain
      before:bg-center
    "
        />

        <div
          className="
      relative
      z-10
      w-full
      px-4
      overflow-visible
      flex
      flex-col
      items-center
      text-center
mt-6
md:mt-10
lg:mt-0
xl:mt-10
2xl:mt-20
    "
        >
          <div className="relative z-10 max-w-5xl mx-auto flex flex-col h-full space-y-3 md:space-y-4 2xl:space-y-6">
            <div>
              <SectionHeading className="mb-2 md:mb-4 lg:mb-4">
                {banner?.title || "Best BDIX VPS Hosting Plans in Bangladesh"}
              </SectionHeading>

              <SectionSubHeading className="my-4">
                {banner?.description ||
                  "Experience unmatched speed and reliability with HostOrbis BDIX VPS hosting plans."}
              </SectionSubHeading>
              <div className="hidden lg:flex md:gap-8 items-center justify-center gap-10 xl:gap-16  text-primary font-medium text-sm xl:text-lg 2xl:text-xl mt-4 mb-12">
                <Features
                  items={[
                    banner?.service_item_one,
                    banner?.service_item_two,
                    banner?.service_item_three,
                  ]}
                />
              </div>
              <Button size="custom">Deploy VPS</Button>
            </div>

            <div className="flex lg:hidden justify-center items-center gap-3 my-8">
              <Image src="/bdix-reseller/bdix-resellee-hero-1.png" alt="hero" width={500} height={300} className="w-[30%]" />

              <Image src="/bdix-reseller/bdix-resellee-hero-2.png" alt="hero" width={700} height={400} className="w-[55%]" />
            </div>

            <div
              className="    w-full
    max-w-3xl
    lg:max-w-xl
    xl:max-w-3xl
    
    mx-auto
    border-2
    border-b-0
    border-border
    bg-background
    rounded-t-xl
    p-5
    xl:p-8
 mt-auto"
            >
              <div className="flex flex-col gap-4">
                <div className="flex gap-2  text-left text-base md:text-md xl:text-lg 2xl:text-xl font-medium">
                  <FaCheckCircle className="text-primary w-5 h-5 md:w-6 md:h-6 shrink-0 " />
                  <span>Super-Fast BDIX Connectivity – Enjoy up to 10 Gbps local speed.</span>
                </div>

                <div className="flex gap-2 text-left text-base md:text-md xl:text-lg 2xl:text-xl font-medium">
                  <FaCheckCircle className="text-primary w-5 h-5 md:w-6 md:h-6 shrink-0" />
                  <span>Dedicated CPU, RAM, and NVMe SSD guaranteed.</span>
                </div>

                <div className="flex gap-2 text-left text-base md:text-md xl:text-lg 2xl:text-xl font-medium">
                  <FaCheckCircle className="text-primary w-5 h-5 md:w-6 md:h-6 shrink-0" />
                  <span>Scalable Plans – Upgrade anytime as your business grows.</span>
                </div>

                <div className="flex gap-2 text-left text-base md:text-md xl:text-lg 2xl:text-xl font-medium">
                  <FaCheckCircle className="text-primary w-5 h-5 md:w-6 md:h-6 shrink-0" />
                  <span>24/7 Expert Support – Always here to keep you online.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="absolute hidden lg:block right-[200px] top-[125px]">
          <ReviewBadge />
        </div>
        <div className="absolute hidden lg:block left-[200px] bottom-[320px]">
          <ReviewBadge />
        </div> */}
      </Container>
    </BackgroundContainer>
  );
};

export default Hero;

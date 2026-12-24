import FastBadge from "@/components/shared/FastBadge";
import FeatureList from "@/components/shared/FeatureList";
import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";
import ReviewBadge from "@/components/shared/ReviewBadge";
import BannerTitle from "@/components/shared/typography/BannerTitle";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Image from "next/image";

interface BdixResellerBanner {
  title?: string | null;
  description?: string | null;
}

const Hero = ({ banner }: { banner?: BdixResellerBanner }) => {
  const descriptions = (banner?.description ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return (
    <BackgroundContainer className="relative lg:flex justify-center items-center pb-16 md:pb-20 lg:py-18">
        
      <div className="relative w-full px-4 overflow-hidden flex flex-col items-center justify-center text-center mt-10 md:mt-16 lg:mt-0 2xl:mt-20">
       
        <FastBadge text="Starting At BDT 1090tk/Mo" className="mb-4 md:mb-7 lg:mb-4 xl:mb-5 2xl:mb-8" />

    
        <div className="relative z-10 max-w-5xl mx-auto">
          {/* <BannerTitle className=" md:mb-1 lg:mb-1.5 xl:mb-0.5">
                        BDIX Reseller Hostinig
                    </BannerTitle> */}
          <SectionHeading className="mb-2">
            {banner?.title || "BDIX Reseller Hostinig"}
          </SectionHeading>

          <div className="space-y-3 md:space-y-6 lg:space-y-3.5 2xl:space-y-5 text-[15px] md:text-[31px]  lg:text-xs xl:text-base 2xl:text-2xl font-medium w-[95%] mx-auto md:w-full md:max-w-2xl lg:max-w-lg xl:max-w-162.5 2xl:max-w-225 leading-[1.33]  md:leading-[1.38] lg:leading-[1.4]">
            {/* <p className="">
                            Faster, More Reliable Hosting with BDIX Connectivity
                        </p> */}
            {descriptions.length > 0 ? (
              descriptions.map((line, index) => (
                <SectionSubHeading key={index}>{line}</SectionSubHeading>
              ))
            ) : (
              <>
                <SectionSubHeading>Faster, More Reliable Hosting with BDIX Connectivity</SectionSubHeading>
                <SectionSubHeading>
                  HostOrbis BDIX Reseller Hosting delivers ultra-fast local performance with low latency and reliable uptime. Perfect for agencies, freelancers, and
                  businesses managing multiple client websites from a single reseller account.
                </SectionSubHeading>
                <SectionSubHeading>Start your own hosting business with a powerful, cost-effective solution built for the local market.</SectionSubHeading>
              </>
            )}

            {/* <p className="mx-auto ">
                            HostOrbis BDIX Reseller Hosting delivers ultra-fast local performance with low latency and reliable uptime. Perfect for agencies, freelancers, and businesses managing multiple client websites from a single reseller account.
                        </p> */}

            {/* <p className="">
                            Start your own hosting business with a powerful, cost-effective solution built for the local market.
                        </p> */}
          </div>
        </div>

        {/* Floating Review Badge */}
        <ReviewBadge className="mt-6 lg:mt-4 xl:mt-6 2xl:mt-8 self-start ml-16 lg:ml-22 xl:ml-28 2xl:ml-46" />

        {/* Bottom Features List */}
        <FeatureList containerClassName="mt-6 lg:mt-9 xl:mt-12 2xl:mt-18 hidden lg:flex" />

        {/* Floating Review Badge */}
        <ReviewBadge className="mt-14 lg:mt-11 xl:mt-13 2xl:mt-20 mr-14 lg:mr-24 xl:mr-31 2xl:mr-46 ml-auto " />
      </div>
      <div className="lg:absolute lg:w-full  lg:h-full flex justify-center items-center mt-8 md:mt-10 lg:mt-0">
        <Image
          src="/bdix-reseller/bdix-resellee-hero-1.png"
          alt="hero"
          width={1000}
          height={500}
          className="w-[20%] lg:w-[10.5%] xl:w-[9%] 2xl:w-[7%] lg:absolute top-[25%] lg:top-[21%] xl:top-[19%] 2xl:top-[15%] left-[2%] lg:left-[4.5%]"
        />
        <Image
          src="/bdix-reseller/bdix-resellee-hero-2.png"
          alt="hero"
          width={1000}
          height={500}
          className="w-[40%] lg:w-[20%] xl:w-[17%] 2xl:w-[14%] lg:absolute top-[35%] lg:top-[28%] xl:top-[26%] 2xl:top-[18%] right-[2%] lg:right-[7.4%]"
        />
      </div>
      <FeatureList containerClassName="mt-4 md:mt-10 gap-3 md:gap-4 flex-col lg:hidden" />
    </BackgroundContainer>
  );
};

export default Hero;

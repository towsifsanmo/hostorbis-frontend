import Container from "@/components/layout/Container";
import Image from "next/image";
import Button from "@/components/ui/button";
import { HiArrowSmallRight } from "react-icons/hi2";
import supportimg from "@/assets/site-builders/support.png";

interface CpanelSupportData {
  we_are_always_title?: string | null;
  we_are_always_subtitle?: string | null;
  we_are_always_image?: string | null;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const Support = ({ data }: { data?: CpanelSupportData }) => {
  const title = data?.we_are_always_title || "We are always here for You";
  const subtitle =
    data?.we_are_always_subtitle ||
    "Need help? We’re here 24/7. Just get in touch and we will be very happy to help.";
  const image = data?.we_are_always_image
    ? getImageUrl(data.we_are_always_image)
    : supportimg;

  return (
    <section className="bg-[url('/site-builder/adshasuidh.png')] dark:bg-none bg-cover bg-no-repeat bg-center py-12 lg:py-20 xl:py-26 2xl:py-20">
      <Container className="mt-0!">
        <div className="mx-auto grid grid-cols-1 overflow-hidden rounded-xl lg:grid-cols-[37%_48%] justify-between bg-[#D7DBF1] dark:bg-[#252545]">
          <div className="flex flex-col justify-center lg:pl-4 xl:pl-6 2xl:pl-8 py-10 lg:py-0 order-2 lg:order-1">
            <div className="px-4 lg:px-0">
              <h2 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug dark:text-white">
                {title}
              </h2>

              <p
                className="mt-2 xs:mt-3.5 sm:mt-5 md:mt-6 lg:mt-3 xl:mt-4.5 2xl:mt-4 text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg dark:text-white"
              >
                {subtitle}
              </p>

              <Button
                size="sm"
                className="mx-auto lg:mx-0 mt-12 lg:mt-8 xl:mt-11 2xl:mt-10 flex items-center gap-2 lg:gap-3 xl:gap-5 2xl:gap-7 border  bg-foreground hover:bg-foreground hover:dark:bg-[#03063A] dark:bg-[#03063A] font-medium text-white"
              >
                Want to talk to us? Say hi
                <span className="flex size-6 xs:size-7 sm:size-8 md:size-10 lg:size-7 xl:size-10 2xl:size-12 items-center justify-center rounded-lg bg-primary">
                  <HiArrowSmallRight className="size-4 xs:size-5 sm:size-6 md:size-7 lg:size-5 xl:size-7 2xl:size-10" />
                </span>
              </Button>
            </div>
          </div>

          <Image src={image} alt={title} width={1000} height={1000} className="w-full h-full object-cover order-1 lg:order-2" />
        </div>
      </Container>
    </section>
  );
};

export default Support;

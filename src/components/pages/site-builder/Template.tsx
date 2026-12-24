"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import Image from "next/image";
import "swiper/css";
import { useEffect, useState } from "react";
import Button from "@/components/shared/Button";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface SiteBuilderTemplate {
  id: number;
  image?: string | null;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function Template({
  templates = [],
}: {
  templates?: SiteBuilderTemplate[];
}) {

  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const windowWidth = window.innerWidth;
    if (windowWidth < 768) {
      setOffset(22);
    } else {
      setOffset((windowWidth / 100) * 3.5);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <FeatureSliderSkeleton />;
  }
  return (
    <div className="overflow-hidden mt-14 md:mt-21 lg:mt-14 xl:mt-18 2xl:mt-10">
      <div className="">
        <Container className="mb-9 md:mb-18 lg:mb-12 xl:mb-14 2xl:mb-20 flex justify-between items-center !mt-0">
          <div className="lg:w-[45%] w-full">
            {/* <BannerTitle className="text-start">
              Our templates
            </BannerTitle> */}
            <SectionHeading className="mb-4">Our Templates</SectionHeading>
            {/* <Subtitle className="mt-3.5 md:mt-6 lg:mt-3 2xl:mt-5">
              Let’s be real for a second. You don’t need another agency program from another hosting company. Or empty promises and failed follow through that get you very little for your valuable time and effort.
            </Subtitle> */}
            <SectionSubHeading>
              Let’s be real for a second. You don’t need another agency program
              from another hosting company. Or empty promises and failed follow
              through that get you very little for your valuable time and
              effort.
            </SectionSubHeading>
            <Button
              className="mt-9 md:mt-10 lg:mt-8 xl:mt-10 2xl:mt-15"
              size="custom"
              variant="primary"
            >
              Get Started
            </Button>
          </div>

          <div className=" hidden lg:flex justify-end gap-2 md:gap-5 lg:gap-3.5 xl:gap-5 2xl:gap-8">
            <Button
              variant="nav"
              size="icon-responsive"
              shape="pill"
              className="feature-prev  sm:h-16 sm:w-16"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-6 h-6 md:w-12 md:h-12 lg:w-6 lg:h-6 xl:h-8 xl:w-8 2xl:w-10 2xl:h-10" />
            </Button>

            <Button
              variant="nav"
              size="icon-responsive"
              shape="pill"
              className="feature-next  sm:h-16 sm:w-16"
              aria-label="Next slide"
            >
              <ArrowRight className="w-6 h-6 md:w-12 md:h-12 lg:w-6 lg:h-6 xl:h-8 xl:w-8 2xl:w-10 2xl:h-10" />
            </Button>
          </div>
        </Container>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".feature-prev",
            nextEl: ".feature-next",
          }}
          slidesPerView={1.5}
          breakpoints={{
            0: {
              slidesPerView: 1.15,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 1.15,
              spaceBetween: 25,
            },
            1024: {
              slidesPerView: 3.4,
              spaceBetween: 25,
            },
            1280: {
              slidesPerView: 3.4,
              spaceBetween: 18,
            },
            1536: {
              slidesPerView: 3.4,
              spaceBetween: 24,
            },
          }}
          slidesOffsetAfter={offset}
          slidesOffsetBefore={offset}
          className="items-stretch"
        >
          {templates.map((item) =>
            item.image ? (
              <SwiperSlide key={item.id} className="!h-auto">
                <div className="rounded-[7px] overflow-hidden aspect-square">
                  <Image
                    src={getImageUrl(item.image)}
                    alt="Website template"
                    width={1000}
                    height={1000}
                    className="object-cover w-full h-full"
                  />
                </div>
              </SwiperSlide>
            ) : null,
          )}
        </Swiper>
      </div>
    </div>
  );
}

const FeatureSliderSkeleton = () => {
  return (
    <div className="overflow-hidden mt-18 md:mt-36 lg:mt-30 xl:mt-38 2xl:mt-56">
      <div className="mb-9 md:mb-18 lg:mb-5.5 xl:mb-6 2xl:mb-9 flex justify-end gap-2 md:gap-5 lg:gap-3.5 xl:gap-5 2xl:gap-8 mr-[5%]">
        <div className="h-8.5 w-8.5 md:w-17 md:h-17 lg:w-10 lg:h-10 xl:w-13 xl:h-13 2xl:w-18.5 2xl:h-18.5 rounded-full bg-background-secondary animate-pulse" />

        <div className="h-8.5 w-8.5 md:w-17 md:h-17 lg:w-10 lg:h-10 xl:w-13 xl:h-13 2xl:w-18.5 2xl:h-18.5 rounded-full bg-background-secondary animate-pulse" />
      </div>

      <div className="flex gap-5 lg:gap-[25px] xl:gap-[37px] 2xl:gap-10 w-[95%] ml-auto mr-0">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="shrink-0 w-[90.9%] lg:w-[27%]">
            <div className="aspect-square w-full rounded-[7px] bg-background-secondary animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
};

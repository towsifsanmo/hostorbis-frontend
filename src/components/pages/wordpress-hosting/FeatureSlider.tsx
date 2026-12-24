"use client";

import { ArrowLeft, ArrowRight, Sparkles, UsersRound, RefreshCw } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import Button from "@/components/ui/button";
import { useEffect, useState } from "react";
import SafeSvgIcon from "@/components/shared/SafeSvgIcon";
import Image from "next/image";

const features = [
  {
    icon: Sparkles,
    title: "Build your site in minutes, not hours",
    description:
      "AI generates your site's structure, starter content, and key pages instantly, all fully native in WordPress. You get a fast, professional foundation without the busywork.",
  },
  {
    icon: UsersRound,
    title: "Full agentic experience with real impact",
    description:
      "AI doesn't just suggest, it takes action. Generate pages, rewrite content, apply discounts at scale, and handle tasks automatically so you can move faster, with less effort.",
  },
  {
    icon: RefreshCw,
    title: "Apply changes instantly across whole site",
    description:
      "Update once, apply and fix everywhere. Global edits let you adjust tone, styling, or content across your entire site with one action, no manual rework needed.",
  },
  {
    icon: Sparkles,
    title: "Create smarter experiences",
    description: "Build personalized experiences with AI-powered workflows that help your business deliver better results with less manual effort.",
  },
  {
    icon: UsersRound,
    title: "Work faster with intelligent tools",
    description: "Automate repetitive work and let your team focus on the tasks that create the most value for your business.",
  },
];

export interface WordpressSliderItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
  icon?: string | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function FeatureSlider({
  sliders,
}: {
  sliders?: WordpressSliderItem[];
}) {
  type SliderDisplayItem = {
    id: number;
    title: string;
    description: string;
    icon: string | null;
    image: string | null;
    fallbackIcon?: typeof Sparkles | null;
  };

  const sliderItems: SliderDisplayItem[] =
    sliders && sliders.length > 0
      ? sliders.map((item) => ({
          id: item.id,
          title: item.title ?? "",
          description: item.subtitle ?? "",
          icon: item.icon ?? null,
          image: item.image ? getImageUrl(item.image) : null,
        }))
      : features.map((item, index) => ({
          id: index,
          title: item.title,
          description: item.description,
          icon: null,
          image: null,
          fallbackIcon: item.icon,
        }));
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const windowWidth = window.innerWidth;
    if (windowWidth < 768) {
      setOffset(0);
    } else {
      setOffset((windowWidth / 100) * 5);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <FeatureSliderSkeleton />;
  }
  return (
    <div className="overflow-hidden mt-18 md:mt-36 lg:mt-30 xl:mt-38 2xl:mt-56">
      <div className="w-[90%] mx-auto">
        <div className="mb-9 md:mb-18 lg:mb-5.5 xl:mb-6 2xl:mb-9 flex justify-end gap-2 md:gap-5 lg:gap-3.5 xl:gap-5 2xl:gap-8 mr-[5%]">
          <Button variant="nav" size="icon-responsive" shape="pill" className="feature-prev sm:h-16 sm:w-16 lg:h-18 lg:w-18" aria-label="Previous slide">
            <ArrowLeft className="w-5 h-5 md:w-9 md:h-9 lg:w-10 lg:h-10 xl:h-8 xl:w-8 2xl:w-10 2xl:h-10 text-white" />
          </Button>

          <Button variant="nav" size="icon-responsive" shape="pill" className="feature-next sm:h-16 sm:w-16 lg:h-18 lg:w-18" aria-label="Next slide">
            <ArrowRight className="w-6 h-6 md:w-12 md:h-12 lg:w-10 lg:h-10 xl:h-8 xl:w-8 2xl:w-10 2xl:h-10 text-white" />
          </Button>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".feature-prev",
            nextEl: ".feature-next",
          }}
          slidesPerView={1}
          spaceBetween={0}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 25,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 25,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 37,
            },
            1536: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
          }}
          className="!w-full items-stretch"
        >
          {sliderItems.map((item) => {
            const FallbackIcon = "fallbackIcon" in item ? item.fallbackIcon : null;

            return (
              <SwiperSlide key={item.id} className="!h-auto">
                <div className="h-full rounded-lg overflow-hidden flex flex-col p-5 sm:p-7 md:p-9 lg:p-7 xl:p-9 2xl:p-11 bg-background-secondary border-2 border-border">
                  <div className="flex size-10 sm:size-12 md:size-14 lg:size-11 xl:size-13 2xl:size-15 shrink-0 items-center justify-center rounded-full bg-background">
                    {item.icon ? (
                      <SafeSvgIcon
                        svg={item.icon}
                        className="size-5 sm:size-6 md:size-7 lg:size-5.5 xl:size-6.5 2xl:size-7 [&>svg]:h-full [&>svg]:w-full"
                      />
                    ) : item.image ? (
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={28}
                        height={28}
                        className="size-5 sm:size-6 md:size-7 lg:size-5.5 xl:size-6.5 2xl:size-7 object-contain"
                      />
                    ) : FallbackIcon ? (
                      <FallbackIcon className="size-5 sm:size-6 md:size-7 lg:size-5.5 xl:size-6.5 2xl:size-7" strokeWidth={1.8} />
                    ) : null}
                  </div>

                  <div className="mt-4 sm:mt-5 md:mt-6 lg:mt-5 xl:mt-6 2xl:mt-7">
                    <h3 className="font-bold text-sm sm:text-base md:text-lg lg:text-base xl:text-lg 2xl:text-xl text-foreground leading-[1.3]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 sm:mt-3 md:mt-4 lg:mt-3 xl:mt-4 2xl:mt-5 text-xs sm:text-sm md:text-base lg:text-sm xl:text-base 2xl:text-lg leading-[1.5] font-normal text-foreground-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}

const FeatureSliderSkeleton = () => {
  return (
    <div className="overflow-hidden mt-18 md:mt-36 lg:mt-30 xl:mt-38 2xl:mt-56">
      {/* Navigation */}
      <div className="mb-9 md:mb-18 lg:mb-5.5 xl:mb-6 2xl:mb-9 flex justify-end gap-2 md:gap-5 lg:gap-3.5 xl:gap-5 2xl:gap-8 mr-[5%]">
        <div className="h-8.5 w-8.5 md:w-17 md:h-17 lg:w-10 lg:h-10 xl:w-13 xl:h-13 2xl:w-18.5 2xl:h-18.5 rounded-full bg-background-secondary animate-pulse" />

        <div className="h-8.5 w-8.5 md:w-17 md:h-17 lg:w-10 lg:h-10 xl:w-13 xl:h-13 2xl:w-18.5 2xl:h-18.5 rounded-full bg-background-secondary animate-pulse" />
      </div>

      {/* Slides */}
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

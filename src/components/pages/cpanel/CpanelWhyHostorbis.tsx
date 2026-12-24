"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  UsersRound,
  RefreshCw,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SafeSvgIcon from "@/components/shared/SafeSvgIcon";
import Image from "next/image";

type FeatureIcon = typeof Sparkles | typeof UsersRound | typeof RefreshCw;

interface WhyHostorbisSlider {
  id: number;
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
  icon?: string | null;
}

interface FeatureCard {
  id: number;
  icon: FeatureIcon;
  title: string;
  description: string;
  image: string | null;
  svgIcon: string | null;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const defaultFeatures: FeatureCard[] = [
  {
    id: 0,
    icon: Sparkles,
    title: "Build your site in minutes, not hours",
    description:
      "AI generates your site's structure, starter content, and key pages instantly, all fully native in WordPress. You get a fast, professional foundation without the busywork.",
    image: null,
    svgIcon: null,
  },
  {
    id: 1,
    icon: UsersRound,
    title: "Full agentic experience with real impact",
    description:
      "AI doesn't just suggest, it takes action. Generate pages, rewrite content, apply discounts at scale, and handle tasks automatically so you can move faster, with less effort.",
    image: null,
    svgIcon: null,
  },
  {
    id: 2,
    icon: RefreshCw,
    title: "Apply changes instantly across whole site",
    description:
      "Update once, apply and fix everywhere. Global edits let you adjust tone, styling, or content across your entire site with one action, no manual rework needed.",
    image: null,
    svgIcon: null,
  },
  {
    id: 3,
    icon: Sparkles,
    title: "Create smarter experiences",
    description:
      "Build personalized experiences with AI-powered workflows that help your business deliver better results with less manual effort.",
    image: null,
    svgIcon: null,
  },
  {
    id: 4,
    icon: UsersRound,
    title: "Work faster with intelligent tools",
    description:
      "Automate repetitive work and let your team focus on the tasks that create the most value for your business.",
    image: null,
    svgIcon: null,
  },
];

export default function CpanelWhyHostorbis({
  sliders,
}: {
  sliders?: WhyHostorbisSlider[];
}) {
  const [mounted, setMounted] = useState(false);
  const displayedFeatures: FeatureCard[] =
    sliders && sliders.length > 0
      ? sliders.map((item, index) => ({
          id: item.id,
          icon: defaultFeatures[index % defaultFeatures.length].icon,
          title: item.title ?? "",
          description: item.subtitle ?? "",
          image: item.image ? getImageUrl(item.image) : null,
          svgIcon: item.icon ?? null,
        }))
      : defaultFeatures;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="py-10 sm:py-12 lg:py-16 overflow-hidden">
      <Container className="my-0">
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8 lg:mb-10">
          <SectionHeading className="mb-0">
            Why HostOrbis?
          </SectionHeading>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Button
              variant="nav"
              size="icon"
              shape="pill"
              className="why-feature-prev h-9 w-9 sm:h-10 sm:w-10"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </Button>
            <Button
              variant="nav"
              size="icon"
              shape="pill"
              className="why-feature-next h-9 w-9 sm:h-10 sm:w-10"
              aria-label="Next slide"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </Button>
          </div>
        </div>

        {mounted && (
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".why-feature-prev",
              nextEl: ".why-feature-next",
            }}
            slidesPerView={1.15}
            spaceBetween={14}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
            className="!w-full items-stretch"
          >
            {displayedFeatures.map((item) => {
              const Icon = item.icon;

              return (
                <SwiperSlide key={item.id} className="!h-auto">
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col p-5 sm:p-6 bg-[#99B0F4]/35 dark:bg-background-secondary border border-border shadow-none">
                    <div className="flex size-10 sm:size-11 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-sm dark:bg-background dark:text-foreground dark:shadow-none">
                      {item.svgIcon ? (
                        <SafeSvgIcon
                          svg={item.svgIcon}
                          className="size-5 [&>svg]:h-full [&>svg]:w-full"
                        />
                      ) : item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={24}
                          height={24}
                          className="size-5 object-contain"
                        />
                      ) : (
                        <Icon className="size-5" strokeWidth={1.8} />
                      )}
                    </div>

                    <div className="mt-4">
                      <h3 className="font-bold text-base sm:text-lg text-foreground leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm leading-relaxed font-normal text-foreground-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        )}
      </Container>
    </section>
  );
}

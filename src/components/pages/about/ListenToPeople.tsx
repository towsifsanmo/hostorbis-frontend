"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { FaQuoteLeft } from "react-icons/fa";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  image: string;
}

interface Carousel {
  id: number;
  image: string;
  description: string;
  name: string;
  designation: string;
}

interface ListenToPeopleProps {
  carousels?: Carousel[];
}

const themes = [
  {
    bubble: "bg-[#0A0F6E] text-white",
    quoteIcon: "text-[#8E97FF]",
  },
  {
    bubble: "bg-[#DDE2FF] text-[#050545]",
    quoteIcon: "text-[#0A0F6E]/40",
  },
];

const TestimonialCard = ({ item, index }: { item: Testimonial; index: number }) => {
  const theme = themes[index % themes.length];

  return (
    <figure className="flex h-full w-full flex-col motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1">
      <blockquote className={`${theme.bubble} relative flex flex-1 flex-col gap-4 rounded-3xl rounded-bl-lg p-5 sm:p-6`}>
        <FaQuoteLeft aria-hidden="true" className={`${theme.quoteIcon} text-2xl sm:text-3xl`} />
        <p className="text-base leading-relaxed xl:text-[15px] 2xl:text-base">{item.quote}</p>

        <span aria-hidden="true" className="absolute -bottom-2 left-8 size-5 rotate-45 rounded-[4px] bg-inherit" />
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 pl-3 sm:gap-4">
        <span className="relative size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-white shadow-md sm:size-14">
          <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-base font-bold text-[#050545] sm:text-lg">{item.name}</span>
          <span className="mt-0.5 block truncate text-sm text-[#050545]/70">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  );
};

export default function ListenToPeople({
  carousels = [],
}: ListenToPeopleProps) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const imageBaseUrl = process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "";
  const testimonials: Testimonial[] = carousels.map((carousel) => ({
    id: carousel.id,
    quote: carousel.description,
    name: carousel.name,
    role: carousel.designation,
    image: /^https?:\/\//i.test(carousel.image)
      ? carousel.image
      : `${imageBaseUrl}${carousel.image}`,
  }));

  const sync = (s: SwiperType) => {
    setAtStart(s.isBeginning);
    setAtEnd(s.isEnd);
  };

  const navBtn =
    "flex size-11 items-center justify-center rounded-full bg-[#0A0F6E] text-xl text-[#C9CFFF] outline-none transition focus-visible:ring-2 focus-visible:ring-[#0A0F6E] focus-visible:ring-offset-2 enabled:hover:brightness-125 disabled:opacity-40 sm:size-12 lg:size-14 lg:text-2xl";

  return (
    <section aria-labelledby="listen-heading">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
          <SectionHeading>Listen to the people</SectionHeading>

          <div className="flex flex-col gap-5 md:items-end md:gap-8">
            <SectionSubHeading>With team members across the globe, here’s what some of them have to say.</SectionSubHeading>

            <div className="flex gap-3 lg:gap-4">
              <button
                type="button"
                aria-label="Previous testimonial"
                disabled={atStart}
                onClick={() => swiper?.slidePrev()}
                className={`cursor-pointer ${navBtn}`}
              >
                <FiArrowLeft />
              </button>
              <button type="button" aria-label="Next testimonial" disabled={atEnd} onClick={() => swiper?.slideNext()} className={`cursor-pointer ${navBtn}`}>
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-14 lg:mt-16">
          <Swiper
            modules={[A11y]}
            onSwiper={(s) => {
              setSwiper(s);
              sync(s);
            }}
            onSlideChange={sync}
            onReachEnd={sync}
            onFromEdge={sync}
            grabCursor
            slidesPerView={1}
            spaceBetween={16}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 16 },
              1024: { slidesPerView: 3, spaceBetween: 20 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            className="!py-2"
          >
            {testimonials.map((item, i) => (
              <SwiperSlide key={item.id} className="!flex !h-auto">
                <TestimonialCard item={item} index={i} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
}

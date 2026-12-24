"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Button from "@/components/shared/Button";
import first from "@/assets/agency-second/Framefirst.png";
import second from "@/assets/agency-second/Rectanglesecond.png";
import Image, { StaticImageData } from "next/image";

interface TestimonialCardData {
  id: number;
  type: "video" | "event";
  title: string;
  text1?: string;
  text2?: string;
  description?: string;
  author?: string;
  role?: string;
  posterImage?: StaticImageData | string;
  videoUrl?: string;
  buttonText?: string;
  eventImage?: StaticImageData | string;
}

export interface AgencyCommunityEvent {
  id: number;
  title: string;
  description_one?: string | null;
  description_two?: string | null;
  image?: string | null;
  video_url?: string | null;
  name?: string | null;
  position?: string | null;
  company?: string | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return image ?? "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const getYouTubeEmbedUrl = (url?: string | null) => {
  if (!url) return "";
  if (url.includes("/embed/")) return url;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
};

const initials = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ---------- Video story card: media on top, words below ---------- */
const VideoCard = ({ item }: { item: TestimonialCardData }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl bg-primary/45 p-1.5 ring-1 ring-white/15">
      {/* Media */}
      <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-black/30 sm:aspect-[2/1]">
        {isPlaying ? (
          <iframe
            className="absolute inset-0 h-full w-full border-0"
            src={`${item.videoUrl}?autoplay=1`}
            title={`${item.author} video`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            {item.posterImage && (
              <Image
                src={item.posterImage}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play video from ${item.author}`}
              className="absolute bottom-2 left-2 flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 text-xs font-semibold text-black shadow-lg outline-none transition-transform focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/50 motion-safe:hover:scale-[1.03] "
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black">
                <svg
                  className="ml-0.5 h-3 w-3 fill-white"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              Watch the story
            </button>
          </>
        )}
      </div>

      {/* Words */}
      <div className="flex flex-1 flex-col gap-3 px-3 pb-3 pt-4 sm:px-3.5 sm:pb-3.5">
        <h3 className="text-balance text-lg font-bold leading-tight sm:text-xl">
          {item.title}
        </h3>

        <div className="space-y-2">
          {item.text1 && (
            <p className="text-xs leading-relaxed text-white sm:text-sm">
              {item.text1}
            </p>
          )}
          {item.text2 && (
            <p className="text-xs leading-relaxed text-white/70 sm:text-sm">
              {item.text2}
            </p>
          )}
        </div>

        {/* Author pinned to bottom so all cards align */}
        <div className="mt-auto flex items-center gap-2.5 border-t border-white/15 pt-3">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold ring-1 ring-white/30"
          >
            {initials(item.author)}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-xs font-bold sm:text-sm">
              {item.author}
            </p>
            <p className="truncate text-[11px] text-white/70 sm:text-xs">
              {item.role}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

/* ---------- Event card: flipped layout, image sits at the bottom ---------- */
const EventCard = ({ item }: { item: TestimonialCardData }) => (
  <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl bg-primary/45 p-1.5 ring-1 ring-white/15">
    <div className="flex flex-1 flex-col gap-3 px-3 pb-4 pt-4 sm:px-3.5">
      <h3 className="text-balance text-lg font-bold leading-tight sm:text-xl">
        {item.title}
      </h3>
      <p className="max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
        {item.description}
      </p>
      <div className="mt-auto pt-2">
        <Button size="lg">{item.buttonText || "Become a Partner"}</Button>
      </div>
    </div>

    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-black/20 sm:aspect-[2/1]">
      {item.eventImage && (
        <Image
          src={item.eventImage}
          alt="Event banner"
          fill
          sizes="(min-width: 1024px) 30vw, 90vw"
          className="object-cover"
        />
      )}
    </div>
  </article>
);

const TestimonialCard = ({ item }: { item: TestimonialCardData }) =>
  item.type === "video" ? <VideoCard item={item} /> : <EventCard item={item} />;

const fallbackCards: TestimonialCardData[] = [
    {
      id: 1,
      type: "video",
      title: "We're building a community ecosystem.",
      text1:
        "It's simple. We have customers who need help from experienced pros and agencies: building a site, launching it, keeping it running. And we have pros and agencies as customers who do exactly that work. This program connects the two.",
      text2:
        "Partners aren't just a name on a list. You help shape how this works: what we build, what we change. Your fingerprints on it.",
      author: "Cory Miller",
      role: "Chief Evangelist, HostOrbis",
      posterImage: first,
      videoUrl: "https://www.youtube.com/embed/KLuTLF3x9sA",
    },
    {
      id: 2,
      type: "event",
      title: "Meet us at events",
      description:
        "We are a regular presence at global community events including upcoming WordCamp US.",
      buttonText: "Become a Partner",
      eventImage: second,
    },
    {
      id: 3,
      type: "video",
      title: "Empowering creators everywhere.",
      text1:
        "Our platform gives agencies and developers the direct tools they need to scale faster, deliver projects with accuracy, and generate predictable revenue month after month.",
      text2:
        "Join hundreds of partners who are already transforming how web projects are built and maintained.",
      author: "Sarah Jenkins",
      role: "VP of Product, HostOrbis",
      posterImage: first,
      videoUrl: "https://www.youtube.com/embed/KLuTLF3x9sA",
    },
];

const mapEventToCard = (event: AgencyCommunityEvent): TestimonialCardData =>
  event.video_url
    ? {
        id: event.id,
        type: "video",
        title: event.title,
        text1: event.description_one ?? undefined,
        text2: event.description_two ?? undefined,
        author: event.name ?? undefined,
        role: [event.position, event.company].filter(Boolean).join(", ") || undefined,
        posterImage: event.image ? getImageUrl(event.image) : first,
        videoUrl: getYouTubeEmbedUrl(event.video_url),
      }
    : {
        id: event.id,
        type: "event",
        title: event.title,
        description: event.description_one ?? undefined,
        buttonText: "Become a Partner",
        eventImage: event.image ? getImageUrl(event.image) : second,
      };

export default function TestimonialSlider({
  events,
}: {
  events?: AgencyCommunityEvent[];
}) {
  const cards: TestimonialCardData[] =
    events && events.length > 0 ? events.map(mapEventToCard) : fallbackCards;

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = (s: SwiperType) => {
    setActive(s.activeIndex);
    setAtStart(s.isBeginning);
    setAtEnd(s.isEnd);
  };

  const navBtn =
    "flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/30 outline-none transition focus-visible:ring-2 focus-visible:ring-white enabled:hover:bg-white enabled:hover:text-black disabled:opacity-30 sm:h-11 sm:w-11";

  return (
    <div className="mx-auto w-full">
      <div className="overflow-hidden">
        <Swiper
          onSwiper={(s) => {
            setSwiper(s);
            sync(s);
          }}
          onSlideChange={sync}
          onReachEnd={sync}
          onFromEdge={sync}
          spaceBetween={12}
          slidesPerView={1.02}
          breakpoints={{
            640: { slidesPerView: 1.7, spaceBetween: 14 },
            768: { slidesPerView: 2.2, spaceBetween: 16 },
            1024: { slidesPerView: 2.8, spaceBetween: 16 },
            1280: { slidesPerView: 3.1, spaceBetween: 20 },
          }}
          grabCursor
          className="w-full !py-1"
        >
          {cards.map((card) => (
            <SwiperSlide key={card.id} className="!flex !h-auto">
              <TestimonialCard item={card} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Controls: progress dots + arrows */}
      <div className="mt-5 flex items-center justify-between sm:mt-6">
        <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
          {cards.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => swiper?.slideTo(i)}
              className={`h-2 rounded-full outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white ${
                i === active ? "w-8 bg-white" : "w-2 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            disabled={atStart}
            onClick={() => swiper?.slidePrev()}
            className={navBtn}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={2} aria-hidden="true">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            disabled={atEnd}
            onClick={() => swiper?.slideNext()}
            className={navBtn}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={2} aria-hidden="true">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

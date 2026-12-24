"use client";

import React, { useState } from "react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Button from "@/components/shared/Button";
import bgImage from "@/assets/bdix-vps/videobg.png";
import bgImagedark from "@/assets/bdix-vps/videobgdark.png";
import thumbnail from "@/assets/bdix-vps/videothumnail.png";

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const getYouTubeEmbedUrl = (url?: string | null) => {
  if (!url) return "";
  if (url.includes("/embed/")) {
    return url.includes("autoplay")
      ? url
      : `${url}${url.includes("?") ? "&" : "?"}autoplay=1`;
  }
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1` : url;
};

export interface VideoTutorialProps {
  title?: string | null;
  subtitle?: string | null;
  thumbnailUrl?: string | null;
  videoUrl?: string | null;
}

export default function VideoTutorialSection({
  title,
  subtitle,
  thumbnailUrl,
  videoUrl,
}: VideoTutorialProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const resolvedTitle =
    title || "How to Order BDIX VPS Hosting Plan on HostOrbis?";
  const resolvedSubtitle =
    subtitle ||
    "Looking to order the perfect BDIX VPS hosting plan? This easy-to-follow tutorial walks you through the entire process on HostOrbis, from selecting the ideal plan to completing your purchase. Whether you’re new to VPS hosting or upgrading, this guide helps you get started with fast, reliable BDIX VPS hosting in no time.";
  const thumbnailSrc = thumbnailUrl ? getImageUrl(thumbnailUrl) : thumbnail.src;
  const videoEmbedUrl =
    getYouTubeEmbedUrl(videoUrl) ||
    "https://www.youtube.com/embed/KLuTLF3x9sA?autoplay=1";

  return (
    <section className="relative w-full overflow-hidden py-10 sm:py-14 md:py-18 lg:py-24 xl:py-28 2xl:py-32">
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat block dark:hidden"
        style={{ backgroundImage: `url(${bgImage.src})` }}
      />

      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat hidden dark:block"
        style={{ backgroundImage: `url(${bgImagedark.src})` }}
      />

      <div className="relative z-10">
        <Container>
          <div className="text-center max-w-7xl mx-auto space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-5">
            <SectionHeading className="mb-2">{resolvedTitle}</SectionHeading>
            <SectionSubHeading>{resolvedSubtitle}</SectionSubHeading>
          </div>

          <div className="relative mt-10 sm:mt-14 md:mt-20 lg:mt-24 xl:mt-28 max-w-6xl mx-auto flex items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute -top-2 sm:-top-12 md:-top-4 lg:-top-7 xl:-top-18 xl:text-[220px] xl:-left-34 2xl:-top-15 -left-3 sm:left-4 md:-left-4 lg:-left-7 z-0 pointer-events-none select-none font-black tracking-tight text-transparent opacity-80 text-[45px] sm:text-7xl md:text-[110px] lg:text-[150px] 2xl:text-[216px]"
              style={{ WebkitTextStroke: "2px #2563EB" }}
            >
              HostOrbis
            </span>

            <span
              aria-hidden="true"
              className="absolute -right-17 sm:-right-16 md:-right-38 lg:-right-52 xl:-right-96 2xl:-right-102 top-1/2 -translate-y-1/2 z-0 pointer-events-none select-none font-black tracking-tight text-transparent opacity-80 rotate-90 origin-center text-[45px] sm:text-7xl md:text-[110px] lg:text-[150px] xl:text-[210px] 2xl:text-[220px]"
              style={{ WebkitTextStroke: "2px #2563EB" }}
            >
              Signup
            </span>

            <div className="relative z-10 w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] md:w-[calc(100%-6rem)] lg:w-[calc(100%-8rem)] xl:w-full xl:max-w-6xl mx-auto aspect-video rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden mt-8 sm:mt-10 md:mt-12 lg:mt-15">
              {isPlaying ? (
                <iframe
                  src={videoEmbedUrl}
                  title={resolvedTitle}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  shape="square"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play video"
                  className="group absolute inset-0 w-full h-full p-0 overflow-hidden flex items-center justify-center rounded-none"
                >
                  <img
                    src={thumbnailSrc}
                    alt={resolvedTitle}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-blue-950/10 group-hover:bg-blue-950/20 transition-colors duration-300" />

                  <div className="relative z-20 flex items-center justify-center">
                    <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-32 xl:h-32 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                      <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 rounded-full bg-white/50 backdrop-blur-lg flex items-center justify-center shadow-xl">
                        <div className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 lg:w-14 lg:h-14 rounded-full text-primary flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                          <svg
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 xl:w-7 xl:h-7 ml-0.5 fill-current"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </Button>
              )}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

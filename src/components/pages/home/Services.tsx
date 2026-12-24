"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SearchDomain from "@/components/shared/SearchDomain";
import backgroundlight from "@/assets/home/servicebglight.webp";
import backgrounddark from "@/assets/home/servicebgdark.webp";

import { BiSolidServer } from "react-icons/bi";
import { FaServer } from "react-icons/fa";
import { FaCloudBolt, FaWordpress } from "react-icons/fa6";
import { HiServer } from "react-icons/hi2";
import { IoMailSharp } from "react-icons/io5";
import { RiUserShared2Fill } from "react-icons/ri";

import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import Button from "@/components/ui/button";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { formatCleanNumber } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Runs before paint in the browser (no flash of un-stacked cards), safe on the server
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface HostingCategory {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  status: boolean;
  created_at: string;
  updated_at: string;
}

interface DomainBadge {
  id: number;
  type: string;
  domain: string;
  price: string;
  renewal_per_year: string;
  duration: string;
  status: boolean;
  created_at: string;
  updated_at: string;
}

interface ServicesProps {
  hostingcategories: HostingCategory[];
  domainBadge:DomainBadge[];
}

function splitServiceName(rawName: string): { title1: string; title2: string } {
  const cleaned = rawName.replace(/[\r\n\u2028\u2029]+/g, " ").trim();
  const parts = cleaned.split(/\s+/);

  if (parts.length <= 1) {
    return { title1: cleaned, title2: "" };
  }

  return {
    title1: parts.slice(0, -1).join(" "),
    title2: parts[parts.length - 1],
  };
}

export default function Services({ hostingcategories,domainBadge }: ServicesProps, ) {
 
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsWrapRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const baseServices = [
    {
      icon: <FaWordpress />,
      strokeColor: "#2563eb",
      background: "/home/1st.png",
    },
    {
      icon: <HiServer />,
      strokeColor: "#10b981",
      background: "/home/2nd.png",
    },
    {
      icon: <RiUserShared2Fill />,
      strokeColor: "#a855f7",
      background: "/home/3rd.png",
    },
    {
      icon: <BiSolidServer />,
      strokeColor: "#eab308",
      background: "/home/4th.png",
    },
    {
      icon: <FaServer />,
      strokeColor: "#ec4899",
      background: "/home/5th.png",
    },
    {
      icon: <IoMailSharp />,
      strokeColor: "#06b6d4",
      background: "/home/6th.png",
    },
    {
      icon: <FaCloudBolt />,
      strokeColor: "#1d4ed8",
      background: "/home/7th.png",
    },
  ];

  const services =
    hostingcategories
      ?.filter((cat) => cat.status)
      .map((cat, idx) => {
        const base = baseServices[idx % baseServices.length];
        const { title1, title2 } = splitServiceName(cat.name);
        return {
          id: cat.id,
          slug: cat.slug,
          title1,
          title2,
          icon: base.icon,
          strokeColor: base.strokeColor,
          background: base.background,
        };
      }) ?? [];

  const targetTransforms = [
    { rotate: -12, translateY: 88 }, // translate-y-22 = 88px
    { rotate: -7, translateY: 40 }, // translate-y-10 = 40px
    { rotate: -4, translateY: 12 }, // translate-y-3 = 12px
    { rotate: 0, translateY: 0 }, // center card
    { rotate: 7, translateY: 16 }, // translate-y-4 = 16px
    { rotate: 9, translateY: 48 }, // translate-y-12 = 48px
    { rotate: 12, translateY: 96 }, // translate-y-24 = 96px
  ];

  const domainBadges = [
    { tld: ".com", price: "৳1590/Year" },
    { tld: ".net", price: "৳1750/Year" },
    { tld: ".org", price: "৳1450/Year" },
    { tld: ".xyz", price: "৳399/Year" },
  ];

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const motionOk = "(prefers-reduced-motion: no-preference)";
      mm.add(
        {
          is2xl: `(min-width: 1536px) and ${motionOk}`,
          isXl: `(min-width: 1280px) and (max-width: 1535px) and ${motionOk}`,
          isLg: `(min-width: 1024px) and (max-width: 1279px) and ${motionOk}`,
          isMd: `(min-width: 768px) and (max-width: 1023px) and ${motionOk}`,
        },
        (context) => {
          const { is2xl, isXl, isLg } = (context.conditions ?? {}) as Record<string, boolean>;

          // Compact fan inside max-w-7xl
          const yScale = is2xl ? 0.72 : isXl ? 0.65 : isLg ? 0.5 : 0.35;
          const rotScale = is2xl || isXl ? 0.85 : isLg ? 0.75 : 0.65;

          const cards = cardsRef.current.filter(Boolean) as HTMLAnchorElement[];
          const centerIndex = 3; // middle card of the 7

          // 1. CLOSED state: every card stacked behind the center card
          gsap.set(cards, {
            xPercent: (i: number) => (centerIndex - i) * 100,
            rotation: 0,
            y: 0,
            scale: (i: number) => (i === centerIndex ? 1 : 0.9),
            opacity: (i: number) => (i === centerIndex ? 1 : 0),
          });

          // 2. OPEN animation (fan out). Paused: scroll position triggers it once.
          const tl = gsap.timeline({ paused: true });
          tl.to(cards, {
            xPercent: 0,
            rotation: (i: number) => targetTransforms[i].rotate * rotScale,
            y: (i: number) => targetTransforms[i].translateY * yScale,
            scale: 1,
            opacity: 1,
            duration: 1.4,
            ease: "back.out(1.2)",
          });

          // 3. Open once when the cards reach around the viewport center; never close.
          ScrollTrigger.create({
            trigger: cardsWrapRef.current,
            start: "center 70%", // cards' center passes 70% down the screen -> open
            once: true,
            onEnter: () => {
              tl.play();
            },
            // markers: true, // uncomment to debug the trigger zone
          });
        },
      );
    }, containerRef);

    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <section
      ref={containerRef}
      // `isolate` keeps the -z-10 background images inside this section
      // instead of slipping behind a parent's background.
      className="relative isolate bg-cover bg-center bg-no-repeat py-10 sm:py-12 md:py-14 lg:py-16 overflow-hidden"
    >
      <Image
        src={backgroundlight}
        alt=""
        fill
        sizes="100vw"
        quality={75}
        className="-z-10 object-cover dark:hidden"
      />

      <Image
        src={backgrounddark}
        alt=""
        fill
        sizes="100vw"
        quality={75}
        className="-z-10 hidden object-cover dark:block"
      />

      <Container className="my-0">
        <div className="text-center">
          <SectionHeading>Hostorbis Global Hosting Service</SectionHeading>

          {/* Tablet + desktop fan (md and up) */}
          <div ref={cardsWrapRef} className="hidden md:flex justify-center items-center overflow-visible max-w-5xl mx-auto">
            <div className="flex items-center justify-center -space-x-3 lg:-space-x-5 xl:-space-x-6 w-full">
              {services?.slice(0,7)?.map((service, index) => (
                <Link
                  key={service.id}
                  href={`/${service.slug}`}
                  ref={(el) => {
                    cardsRef.current[index] = el;
                  }}
                  style={{
                    backgroundImage: `url(${service.background})`,
                  }}
                  className="
                    bg-no-repeat bg-center bg-[length:88%] md:bg-[length:90%] lg:bg-[length:94%] xl:bg-[length:96%]
                    z-10
                    w-full
                    min-w-0
                    aspect-[3/4]
                    bg-white
                    dark:bg-background
                    border-2 border-border
                    dark:border-primary/30
                    rounded-xl lg:rounded-2xl
                    p-2.5 lg:p-3.5 xl:p-4
                    shadow-[0_10px_30px_rgba(0,0,0,0.05)]
                    transition-shadow duration-300
                    hover:scale-105
                    hover:!z-50
                    hover:shadow-2xl
                    cursor-pointer
                    flex flex-col justify-between
                    will-change-transform
                  "
                >
                  <div className="w-7 h-7 text-sm lg:w-9 lg:h-9 lg:text-lg xl:w-10 xl:h-10 xl:text-xl rounded-full bg-white dark:bg-background-secondary shadow-primary/20 flex items-center justify-center shadow-xl shrink-0">
                    {service.icon}
                  </div>

                  <div className="text-left z-10">
                    <h3 className="text-[11px] md:text-xs lg:text-[13px] xl:text-sm font-bold leading-tight">{service.title1}</h3>
                    <h3 className="text-[11px] md:text-xs lg:text-[13px] xl:text-sm font-bold leading-tight">{service.title2}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Swiper View (below md). Same card design as the fan:
              background image, border, dark-mode colors. */}
          <div className="md:hidden mt-6 sm:mt-8 -mx-2 sm:mx-0">
            <Swiper
              slidesPerView={1.8}
              centeredSlides={true}
              spaceBetween={10}
              pagination={{ clickable: true }}
              modules={[Pagination]}
              breakpoints={{
                420: { slidesPerView: 2.2, spaceBetween: 12 },
                540: { slidesPerView: 2.7, spaceBetween: 14 },
                640: { slidesPerView: 3.2, spaceBetween: 16 },
              }}
              className="pt-4 !pb-10"
            >
              {services?.slice(0,7)?.map((service, index) => (
                <SwiperSlide key={index}>
                  <Link
                    href={`/${service.slug}`}
                    style={{ backgroundImage: `url(${service.background})` }}
                    className="
                      w-full aspect-[3/4]
                      bg-no-repeat bg-center bg-[length:110%] sm:bg-[length:95%]
                      bg-white dark:bg-background
                      border-2 border-border dark:border-primary/30
                      rounded-2xl p-3.5 sm:p-4
                      shadow-[0_10px_30px_rgba(0,0,0,0.05)]
                      flex flex-col justify-between
                    "
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-background-secondary shadow-primary/20 shadow-xl flex items-center justify-center text-lg shrink-0">
                      {service.icon}
                    </div>

                    <div className="text-left z-10">
                      <h3 className="text-sm sm:text-base font-bold leading-tight">{service.title1}</h3>
                      <h3 className="text-sm sm:text-base font-bold leading-tight">{service.title2}</h3>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Domain Search Section */}
        <div className="max-w-2xl mx-auto text-center pt-12 sm:pt-14 md:pt-20 lg:pt-24">
          <SectionHeading className="mb-3 sm:mb-4">Looking for a Perfect Domain Name?</SectionHeading>

          <div className="py-1 sm:py-2">
            <SearchDomain>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2">
                {domainBadge.map((badge, idx) => (
                  <Button
                    key={idx}
                    size="sm"
                    className="w-full sm:w-auto text-[11px] sm:text-xs px-2.5 py-1 bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary dark:hover:text-foreground-secondary dark:text-foreground-secondary"
                  >
                    {badge.domain} ৳{formatCleanNumber(badge.price)}/{badge?.duration}
                  </Button>
                ))}
              </div>
            </SearchDomain>
          </div>
        </div>
      </Container>
    </section>
  );
}

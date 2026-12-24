"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const TestimonialCard = ({ item }: any) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="w-full bg-[#788DFF] text-white p-5 sm:p-7 md:p-8 rounded-lg shadow-lg flex flex-col md:flex-row gap-6 md:gap-8 items-stretch justify-between">
      <div className="w-full md:flex-1 flex flex-col justify-between space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-snug mb-4 sm:mb-6">
            {item.title}
          </h2>

          <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm md:text-base text-white/90">
            <div className="border-l-2 border-white/70 pl-3 sm:pl-4 py-0.5">
              <p className="leading-relaxed">{item.text1}</p>
            </div>
            <div className="border-l-2 border-white/70 pl-3 sm:pl-4 py-0.5">
              <p className="leading-relaxed">{item.text2}</p>
            </div>
          </div>
        </div>

        <div className="text-xs sm:text-sm font-semibold text-white pt-2 sm:pt-4">
          {item.author},{" "}
          <span className="font-normal text-white/80">{item.role}</span>
        </div>
      </div>

      <div className="w-full md:w-[48%] min-h-[220px] sm:min-h-[260px] md:min-h-[auto] rounded-xl sm:rounded-2xl overflow-hidden bg-black relative flex items-center justify-center shrink-0">
        {isPlaying ? (
          <iframe
            className="w-full h-full absolute inset-0 object-cover border-0"
            src={`${item.videoUrl}?autoplay=1`}
            title="Video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div
            className="w-full h-full absolute inset-0 bg-cover bg-center flex items-center justify-center group cursor-pointer"
            style={{ backgroundImage: `url(${item.posterImage})` }}
            onClick={() => setIsPlaying(true)}
          >
         
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/50 transition-transform duration-300 group-hover:scale-110">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white fill-current ml-0.5 sm:ml-1"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default function TestimonialSlider() {
  const cards = [
    {
      id: 1,
      title: "We're building a community ecosystem.",
      text1:
        "It's simple. We have customers who need help from experienced pros and agencies: building a site, launching it, keeping it running. And we have pros and agencies as customers who do exactly that work. This program connects the two.",
      text2:
        "Partners aren't just a name on a list. You help shape how this works: what we build, what we change. Your fingerprints on it.",
      author: "Cory Miller",
      role: "Chief Evangelist, HostOrbis",
      posterImage:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 2,
      title: "Empowering creators everywhere.",
      text1:
        "Our platform gives agencies and developers the direct tools they need to scale faster, deliver projects with accuracy, and generate predictable revenue month after month.",
      text2:
        "Join hundreds of partners who are already transforming how web projects are built and maintained.",
      author: "Sarah Jenkins",
      role: "VP of Product, HostOrbis",
      posterImage:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6 sm:py-8 overflow-hidden">
      <Swiper
        spaceBetween={16}
        slidesPerView={1.05}
        breakpoints={{
          480: {
            slidesPerView: 1.1,
            spaceBetween: 20,
          },
          640: {
            slidesPerView: 1.15,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: 1.2,
            spaceBetween: 24,
          },
        }}
        grabCursor={true}
        className="w-full !overflow-visible"
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id} className="h-auto">
            <TestimonialCard item={card} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

import React from "react";
import { StaticImageData } from "next/image";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";

import card1 from "@/assets/blogs/card1.png";
import card2 from "@/assets/blogs/card2.png";
import card3 from "@/assets/blogs/card3.png";
import card4 from "@/assets/blogs/card4.png";

export interface BlogPost {
  id: string;
  badge: string;
  overlayTitle: string;
  authorName: string;
  authorRole: string;
  authorInitials: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  bgImage?: StaticImageData;
  gradientBg: string;
}

const BLOG_DETAILS_CARDS: BlogPost[] = [
  {
    id: "1",
    badge: "Article",
    overlayTitle: "Stress Test Your Website",
    authorName: "Harry Boxhall",
    authorRole: "SEO Specialist, HostOrbis",
    authorInitials: "HB",
    title: "How to stress test your website before a big campaign",
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "Article",
    bgImage: card1,
    gradientBg: "bg-gradient-to-br from-indigo-300 via-purple-600 to-indigo-950",
  },
  {
    id: "2",
    badge: "Article",
    overlayTitle: "Object caching: The WordPress upgrade growing sites skip",
    authorName: "Harry Boxhall",
    authorRole: "SEO Specialist, HostOrbis",
    authorInitials: "HB",
    title: "Object caching: The WordPress upgrade growing sites skip",
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "Article",
    bgImage: card2,
    gradientBg: "bg-gradient-to-br from-blue-600 via-blue-800 to-slate-950",
  },
  {
    id: "3",
    badge: "Office hours Q&A",
    overlayTitle:
      "Office hours Q&A: Cloudflare's Under Attack Mode vs. Website Monitoring: Do You Need Both?",
    authorName: "Harry Boxhall",
    authorRole: "SEO Specialist, HostOrbis",
    authorInitials: "HB",
    title:
      'Office Hours Q&A: Cloudflare\'s "Under Attack" Mode vs. Website Monitoring: Do You Need Both?',
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "Office hours Q&A",
    bgImage: card3,
    gradientBg: "bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900",
  },
  {
    id: "4",
    badge: "Youtube",
    overlayTitle: 'Inside the AI "three-man team" powering Wordpress projects.',
    authorName: "Harry Boxhall",
    authorRole: "SEO Specialist, HostOrbis",
    authorInitials: "HB",
    title: 'Inside the AI "three-man team" powering WordPress projects',
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "Youtube",
    bgImage: card4,
    gradientBg: "bg-gradient-to-br from-sky-200 via-blue-500 to-indigo-950",
  },
];

export default function AgencyBlogs() {
  return (
    <section className="w-full py-10 sm:py-14 md:py-18 lg:py-24">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col gap-8 sm:gap-10 md:gap-12 w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto">
          <SectionHeading className="mb-0 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center tracking-tight leading-tight text-foreground">
            Read more about our products
          </SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {BLOG_DETAILS_CARDS.map((card) => (
              <div
                key={card.id}
                className="bg-card rounded-3xl shadow-sm border border-border overflow-hidden flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <div
                  style={{
                    backgroundImage: card.bgImage
                      ? `url(${card.bgImage.src})`
                      : undefined,
                  }}
                  className={`p-5 sm:p-6 h-64 sm:h-72 md:h-80 flex flex-col justify-between ${card.gradientBg} bg-cover bg-center bg-no-repeat text-white relative`}
                >
                  <div className="flex justify-between items-start z-10">
                    <span className="bg-white/20 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium">
                      {card.badge}
                    </span>
                    <div className="bg-blue-500/80 hover:bg-blue-500 p-2 sm:p-2.5 rounded-xl text-white flex items-center justify-center cursor-pointer transition-colors">
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                  </div>

                  <div className="my-auto z-10">
                    <h2 className="text-lg sm:text-xl font-bold leading-snug line-clamp-3">
                      {card.overlayTitle}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3 z-10">
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/40 flex items-center justify-center text-xs font-bold text-white overflow-hidden shrink-0">
                      {card.authorInitials}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs sm:text-sm font-semibold truncate">
                        {card.authorName}
                      </span>
                      <span className="text-[10px] sm:text-xs text-white/80 truncate">
                        {card.authorRole}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow gap-4 bg-card">
                  <p className="text-base sm:text-lg font-bold text-foreground leading-snug line-clamp-2">
                    {card.title}
                  </p>

                  <div className="flex justify-between items-center text-xs sm:text-sm font-medium text-foreground-secondary/80 pt-3 border-t border-border">
                    <span>{card.date}</span>
                    <span>{card.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { Card } from "@/components/ui/card";
import Button from "@/components/shared/Button";
import { ArrowUpRight } from "lucide-react";

import card1 from "@/assets/blogs/card1.png";
import card2 from "@/assets/blogs/card2.png";
import card3 from "@/assets/blogs/card3.png";
import card4 from "@/assets/blogs/card4.png";
import card5 from "@/assets/blogs/card5.png";

export interface BlogPost {
  id: string;
  badge: string;
  overlayTitle: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  bgImage: StaticImageData;
}

const RELATED_POSTS: BlogPost[] = [
  {
    id: "1",
    badge: "Article",
    overlayTitle: "Stress Test Your Website",
    authorName: "Harry Boxhall",
    authorRole: "SEO Specialist, HostOrbis",
    authorAvatar: "https://i.pravatar.cc/100?img=12",
    title: "How to stress test your website before a big campaign",
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "Article",
    bgImage: card1,
  },
  {
    id: "2",
    badge: "Article",
    overlayTitle: "Object caching: The WordPress upgrade growing sites skip",
    authorName: "Harry Boxhall",
    authorRole: "SEO Specialist, HostOrbis",
    authorAvatar: "https://i.pravatar.cc/100?img=12",
    title: "Object caching: The WordPress upgrade growing sites skip",
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "Article",
    bgImage: card2,
  },
  {
    id: "3",
    badge: "Office hours Q&A",
    overlayTitle:
      "Office hours Q&A: Cloudflare's Under Attack Mode vs. Website Monitoring: Do You Need Both?",
    authorName: "Harry Boxhall",
    authorRole: "SEO Specialist, HostOrbis",
    authorAvatar: "https://i.pravatar.cc/100?img=12",
    title:
      'Office Hours Q&A: Cloudflare\'s "Under Attack" Mode vs. Website Monitoring: Do You Need Both?',
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "Office hours Q&A",
    bgImage: card3,
  },
  {
    id: "4",
    badge: "Youtube",
    overlayTitle: 'Inside the AI "three-man team" powering Wordpress projects.',
    authorName: "Harry Boxhall",
    authorRole: "SEO Specialist, HostOrbis",
    authorAvatar: "https://i.pravatar.cc/100?img=12",
    title: 'Inside the AI "three-man team" powering WordPress projects',
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "Youtube",
    bgImage: card4,
  },
];

export default function BlogDetails() {
  return (
    <div className="min-h-screen pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 2xl:pb-32">
      <Container>
        <nav className="mb-6 sm:mb-8 md:mb-10 lg:mb-12">
          <div className="bg-[#EAEFFF] rounded-lg px-4 sm:px-5 md:px-6 py-3 sm:py-3.5 md:py-4 inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-base font-medium text-slate-700">
            <Link href="/blog" className="hover:text-primary transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="hover:text-primary transition-colors cursor-pointer">
              AI
            </span>
            <span>/</span>
            <span className="text-primary font-semibold truncate">
              Livestream: Is your site agent ready?
            </span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 sm:mb-20 md:mb-24 lg:mb-28">
          {/* Main Content Area */}
          <article className="lg:col-span-8 space-y-6 sm:space-y-8 md:space-y-10">
            {/* Banner Image / Card Header */}
            <div
              style={{
                backgroundImage: `url(${card5.src})`,
              }}
              className="p-5 sm:p-6 md:p-8 lg:p-10 min-h-[260px] sm:min-h-[300px] md:min-h-[360px] lg:min-h-[400px] flex flex-col justify-between bg-cover bg-center bg-no-repeat rounded-xl shadow-xs"
            >
              <div className="flex items-start justify-between">
                <span className="bg-[#EAEFFF] text-[#1D45A1] font-semibold text-xs sm:text-sm px-3.5 py-1.5 rounded-sm">
                  Article
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight my-4 sm:my-6">
                Is your site
                <br />
                agent-ready?
              </h1>

              <div className="flex items-center gap-3 text-white">
                <img
                  src="https://i.pravatar.cc/100?img=12"
                  alt="Harry Boxhall"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border border-white/40"
                />
                <div className="flex flex-col text-xs sm:text-sm leading-tight">
                  <span className="font-semibold">Harry Boxhall</span>
                  <span className="text-white/80 text-[10px] sm:text-xs">
                    SEO Specialist, HostOrbis
                  </span>
                </div>
              </div>
            </div>

            {/* Post Meta Details */}
            <div className="text-xs sm:text-sm md:text-base text-slate-700 space-y-1 font-medium border-b border-slate-200 pb-6 sm:pb-8">
              <p>Published: July 28, 2026</p>
              <p>
                By{" "}
                <span className="text-primary hover:underline cursor-pointer">
                  HostOrbis Editorial Team
                </span>
              </p>
              <p>Reading time: 3 minutes</p>
            </div>

            {/* Article Headings & Body Typography */}
            <div className="space-y-6 sm:space-y-8 text-slate-800 leading-relaxed text-sm sm:text-base md:text-lg">
              <div className="space-y-3 sm:space-y-4">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b0836] tracking-tight">
                  Livestream: Is your site agent ready?
                </h2>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0b0836]">
                  Are AI Agents Ready to Navigate Your Website?
                </h3>
              </div>

              <p className="text-slate-700">
                AI agents are quickly becoming a new generation of website visitors.
                While most businesses understand how their websites perform for
                human users, far fewer know how effectively search engines and AI-powered
                systems navigate them.
              </p>

              <p className="text-slate-700">
                Modern AI platforms such as ChatGPT, Perplexity, and other intelligent
                assistants increasingly rely on information extracted directly from
                websites. As AI driven browsing continues to grow, websites need to
                be structured, accessible, and optimized not only for humans, but also
                for intelligent agents.
              </p>

              <p className="text-slate-700">
                Join Nathan Ingram, Agency Success Trainer at HostOrbis, for an
                exclusive live website review focused on AI agent readiness. Using
                Cloudflare&apos;s AI readiness scanner, he&apos;ll analyze a live website, explain
                each assessment in real time, and demonstrate practical
                improvements that enhance visibility and accessibility for AI-powered
                systems.
              </p>

              <p className="text-slate-700">
                During this interactive session, Nathan will highlight which
                recommendations deserve immediate attention, explain how agencies
                can efficiently evaluate multiple client websites, and share practical
                strategies for preparing sites for the future of AI-driven web traffic.
              </p>

              <p className="text-slate-700">
                You&apos;ll leave with a clear framework for assessing your own websites,
                prioritizing improvements, and ensuring your online presence is ready
                for the next generation of intelligent visitors.
              </p>

              {/* Event Metadata Block */}
              <div className="bg-slate-50 border-l-4 border-primary p-4 sm:p-5 md:p-6 rounded-r-lg space-y-1.5 font-medium text-slate-900 my-6">
                <p className="font-bold text-base sm:text-lg mb-2">
                  Is Your Website AI-Ready?
                </p>
                <p className="text-sm sm:text-base">
                  <span className="font-semibold">Date:</span> Tuesday, August 18, 2026
                </p>
                <p className="text-sm sm:text-base">
                  <span className="font-semibold">Time:</span> 2:00 PM ET / 11:00 AM PT
                </p>
                <p className="text-sm sm:text-base">
                  <span className="font-semibold">Presenter:</span> Nathan Ingram, Agency Success Trainer at HostOrbis
                </p>
              </div>

              {/* <div>
                <Button size="custom" className="px-6 py-3.5 text-base sm:text-lg">
                  Register Now
                </Button>
              </div> */}

              {/* Section 2 Details */}
              <div className="pt-8 sm:pt-10 md:pt-12 space-y-6 sm:space-y-8 border-t border-slate-200">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b0836]">
                  Build an AI-Ready Website Review Framework
                </h2>

                <p className="text-slate-700">
                  Preparing a website for AI isn&apos;t about chasing a single performance
                  metric—it&apos;s about creating a repeatable process that helps every
                  website perform better as AI-driven traffic continues to grow.
                </p>

                <p className="text-slate-700">
                  Learn how to evaluate websites, identify improvement opportunities,
                  and build a scalable workflow that can be applied across multiple
                  client projects.
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-[#0b0836] mb-2">
                      AI Content Discovery
                    </h4>
                    <p className="text-slate-700">
                      Understand how AI automated crawlers discover website content through
                      robots.txt, XML sitemaps, structured data, and server responses.
                      Learn how to eliminate common layout and crawl visibility issues.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-[#0b0836] mb-2">
                      Content Optimization
                    </h4>
                    <p className="text-slate-700">
                      Discover how clear formatting, semantic HTML, and content
                      organization influence how AI systems interpret information and apply
                      best practices for greater accessibility.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-[#0b0836] mb-2">
                      AI Bot Management
                    </h4>
                    <p className="text-slate-700">
                      Gain practical insights into managing scrapers and automated
                      visitors. Learn when to allow, restrict, or customize access while
                      maintaining security and performance.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-[#0b0836] mb-2">
                      Modern Web Standards
                    </h4>
                    <p className="text-slate-700">
                      Explore the latest technologies shaping AI-powered web interactions
                      and understand which emerging standards are worth adopting for
                      future-ready websites.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-[#0b0836] mb-2">
                      E-commerce Optimization
                    </h4>
                    <p className="text-slate-700">
                      See how AI-assisted shopping is changing online commerce and learn
                      how WooCommerce stores can improve product visibility, customer
                      experiences, and summary journeys.
                    </p>
                  </div>
                </div>

                <p className="text-slate-700 pt-4">
                  Whether you manage a single site or an entire portfolio of client
                  projects, this session provides a practical framework for evaluating AI
                  readiness, prioritizing improvements, and preparing websites for the
                  next generation of web traffic.
                </p>

                <p className="text-slate-700 font-medium">
                  Reserve your seat today and learn a repeatable process you can use
                  across every website you manage.
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* You May Also Like Section */}
        <section className="pt-8 sm:pt-12 border-t-2 border-border">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold  mb-6 sm:mb-8 md:mb-10">
            You may also like
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {RELATED_POSTS.map((post, index) => {
              const isBlackText = index % 3 === 0;

              return (
                <Card
                  key={post.id}
                  className="rounded-xl overflow-hidden bg-white py-0 flex flex-col justify-between shadow-none ring-0 border border-border"
                >
                  <div
                    style={{
                      backgroundImage: `url(${post.bgImage.src})`,
                    }}
                    className="p-4 sm:p-5 md:p-6 min-h-[220px] sm:min-h-[240px] md:min-h-[260px] flex flex-col justify-between bg-cover bg-center bg-no-repeat"
                  >
                    <div className="flex items-start justify-between gap-2 sm:gap-3">
                      <span className="bg-[#EAEFFF] text-[#1D45A1] font-semibold text-[10px] sm:text-xs py-1 rounded-sm w-24 sm:w-28 text-center">
                        {post.badge}
                      </span>

                      <div className="bg-[#788DFF] p-1.5 sm:p-2 rounded-md cursor-pointer border border-[#98A8FF]">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                      </div>
                    </div>

                    <h3
                      className={`text-base sm:text-lg md:text-xl font-semibold leading-tight my-3 ${
                        isBlackText ? "text-black" : "text-white"
                      }`}
                    >
                      {post.overlayTitle}
                    </h3>

                    <div className="flex items-center gap-2 text-white">
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover"
                      />

                      <div className="flex flex-col text-[10px] sm:text-xs leading-tight">
                        <span className="font-semibold">{post.authorName}</span>
                        <span className="text-[9px] sm:text-[10px] text-white/80">
                          {post.authorRole}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col justify-between flex-grow">
                    <h2 className="font-semibold text-sm sm:text-base md:text-lg leading-snug mb-4 line-clamp-3 text-slate-900">
                      {post.title}
                    </h2>

                    <div className="flex items-center gap-4 text-[10px] sm:text-xs font-medium text-slate-700">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      </Container>
    </div>
  );
}
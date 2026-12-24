"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import Container from "@/components/layout/Container";
import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import card1 from "@/assets/blogs/card1.png";
import card2 from "@/assets/blogs/card2.png";
import card3 from "@/assets/blogs/card3.png";
import card4 from "@/assets/blogs/card4.png";
import SectionHeading from "@/components/shared/typography/SectionHeading";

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
  bgImage: StaticImageData | string;
  slug?: string;
}

export interface AgencyBlogItem {
  id: number;
  title: string;
  slug?: string | null;
  image?: string | null;
  publish_date?: string | null;
  blog_category?: { name?: string | null } | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const formatDate = (date?: string | null) => {
  if (!date) return "";
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
};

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

const cardGradients = [
  "bg-gradient-to-br from-slate-400 via-indigo-900 to-purple-950",
  "bg-gradient-to-br from-blue-500 via-blue-900 to-indigo-950",
  "bg-gradient-to-br from-sky-900 via-blue-950 to-black",
  "bg-gradient-to-br from-sky-400 via-blue-800 to-slate-900",
];

export default function OurProducts({ blogs }: { blogs?: AgencyBlogItem[] }) {
  const posts: BlogPost[] =
    blogs && blogs.length > 0
      ? blogs.map((blog, index) => ({
          id: String(blog.id),
          badge: blog.blog_category?.name || "Article",
          overlayTitle: blog.title,
          authorName: "HostOrbis",
          authorRole: "",
          authorAvatar: "/icons/hostorbis.png",
          title: blog.title,
          date: formatDate(blog.publish_date),
          readTime: "5 min read",
          category: blog.blog_category?.name || "Article",
          bgImage: blog.image
            ? getImageUrl(blog.image)
            : [card1, card2, card3, card4][index % 4],
          slug: blog.slug ?? undefined,
        }))
      : RELATED_POSTS;

  return (
    <Container>
      <section>
        <SectionHeading className="mb-6 sm:mb-8">
          Read more about our products
        </SectionHeading>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {posts.map((post, index) => {
            const imageSrc =
              typeof post.bgImage === "string"
                ? post.bgImage
                : post.bgImage.src;
            const gradientClass = cardGradients[index % cardGradients.length];

            const card = (
              <Card className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-white p-0 shadow-xs transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/50 group-hover:shadow-lg dark:bg-background-secondary">
                <div
                  className={`relative aspect-[16/10] overflow-hidden ${gradientClass}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageSrc}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent" />
                  <span className="absolute left-4 top-4 max-w-[70%] truncate rounded-full border border-white/30 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur-sm">
                    {post.category}
                  </span>
                  <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-900 shadow-sm transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="mb-2 text-xs font-medium text-foreground-secondary">
                    {post.date}
                  </p>
                  <h3 className="urbanist mb-4 line-clamp-2 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>
                  <div className="mt-auto flex items-center gap-3 border-t border-border/70 pt-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.authorAvatar}
                      alt=""
                      className="h-8 w-8 shrink-0 rounded-full bg-background-secondary object-cover"
                    />
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
                      {post.authorName}
                    </span>
                    <span className="shrink-0 text-xs text-foreground-secondary">
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Card>
            );

            return post.slug ? (
              <Link
                key={post.id}
                href={`/blogs/${post.slug}`}
                className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              >
                {card}
              </Link>
            ) : (
              <div key={post.id} className="group h-full">
                {card}
              </div>
            );
          })}
        </div>
      </section>
    </Container>
  );
}

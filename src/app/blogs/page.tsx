"use client";

import { isAxiosError } from "axios";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Button from "@/components/shared/Button";
import card1 from "@/assets/blogs/card1.png";
import card2 from "@/assets/blogs/card2.png";
import card3 from "@/assets/blogs/card3.png";
import card4 from "@/assets/blogs/card4.png";
import card5 from "@/assets/blogs/card5.png";
import card6 from "@/assets/blogs/card6.png";
import card7 from "@/assets/blogs/card7.png";
import card8 from "@/assets/blogs/card8.png";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { getApi } from "@/lib/apiHandler";

export interface BlogPost {
  id: string;
  slug?: string;
  authorName: string;
  authorAvatar: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  gradientClass: string;
  category: string;
  bgImage: StaticImageData | string;
}

interface BlogCategory {
  id: number;
  name: string;
}

interface BlogApiPost {
  id: number;
  title: string;
  slug: string;
  image?: string | null;
  publish_date?: string | null;
  content?: string | null;
  blog_category?: BlogCategory | null;
  author?: {
    first_name?: string | null;
    profile_photo?: string | null;
  } | null;
}

interface BlogPaginator {
  current_page: number;
  data: BlogApiPost[];
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
}

interface BlogsResponseData {
  categories: BlogCategory[];
  blogs: BlogPaginator;
}

const CARD_VISUALS = [
  {
    gradientClass: "bg-gradient-to-br from-slate-400 via-indigo-900 to-purple-950",
    bgImage: card1,
  },
  {
    gradientClass: "bg-gradient-to-br from-blue-500 via-blue-900 to-indigo-950",
    bgImage: card2,
  },
  {
    gradientClass: "bg-gradient-to-br from-sky-900 via-blue-950 to-black",
    bgImage: card3,
  },
  {
    gradientClass: "bg-gradient-to-br from-sky-400 via-blue-800 to-slate-900",
    bgImage: card4,
  },
  {
    gradientClass: "bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-900",
    bgImage: card5,
  },
  {
    gradientClass: "bg-gradient-to-br from-sky-500 via-blue-700 to-indigo-950",
    bgImage: card6,
  },
  {
    gradientClass: "bg-gradient-to-br from-indigo-400 via-slate-700 to-blue-950",
    bgImage: card7,
  },
  {
    gradientClass: "bg-gradient-to-br from-blue-700 via-indigo-900 to-slate-950",
    bgImage: card8,
  },
];

const ALL_CATEGORIES = "all";

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const formatPublishDate = (date?: string | null) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsedDate.getTime())
    ? date
    : parsedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
};

const getReadTime = (content?: string | null) => {
  const wordCount = content
    ?.replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length ?? 0;

  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
};

const getExcerpt = (content?: string | null) => {
  const text =
    content
      ?.replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;|&#160;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/\s+/g, " ")
      .trim() ?? "";

  if (text.length <= 160) return text;
  return `${text.slice(0, 157).trimEnd()}...`;
};

const mapApiBlogPost = (post: BlogApiPost, index: number): BlogPost => {
  const fallback = CARD_VISUALS[index % CARD_VISUALS.length];
  const category = post.blog_category?.name ?? "Blog";

  return {
    id: String(post.id),
    slug: post.slug,
    authorName: post.author?.first_name || "HostOrbis",
    authorAvatar:
      getImageUrl(post.author?.profile_photo) || "/icons/hostorbis.png",
    title: post.title,
    excerpt: getExcerpt(post.content),
    date: formatPublishDate(post.publish_date),
    readTime: getReadTime(post.content),
    gradientClass: fallback.gradientClass,
    category,
    bgImage: getImageUrl(post.image) || fallback.bgImage,
  };
};

type PageItem = number | "ellipsis-start" | "ellipsis-end";

// Builds the visible page list, e.g. [1, "…", 4, 5, 6, "…", 12]
function getPageItems(current: number, total: number): PageItem[] {
  if (total <= 6) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, 4, "ellipsis-end", total];
  }
  if (current >= total - 2) {
    return [1, "ellipsis-start", total - 3, total - 2, total - 1, total];
  }
  return [1, "ellipsis-start", current - 1, current, current + 1, "ellipsis-end", total];
}

const pageBtnBase =
  "inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-lg border px-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-10 sm:min-w-10 sm:px-3 disabled:pointer-events-none disabled:opacity-40";
const pageBtnIdle =
  "border-border bg-white text-slate-700 hover:border-primary hover:text-primary dark:bg-background-secondary dark:text-foreground-secondary dark:hover:text-primary";
const pageBtnActive = "border-primary bg-primary text-white shadow-sm shadow-primary/30";

export default function Blogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);
  const [currentPage, setCurrentPage] = useState(1);
  const [requestVersion, setRequestVersion] = useState(0);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [pagination, setPagination] = useState<BlogPaginator | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const gridRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let isCurrentRequest = true;
    const params: Record<string, string | number> = {};

    if (selectedCategory !== ALL_CATEGORIES) {
      params.filter = selectedCategory;
    }
    if (appliedSearch) {
      params.search = appliedSearch;
    }
    if (currentPage > 1) {
      params.page = currentPage;
    }

    const loadBlogs = async () => {
      try {
        const response = await getApi("/blogs", params);
        const payload = response.data?.data as BlogsResponseData | undefined;

        if (
          !payload?.blogs ||
          !Array.isArray(payload.blogs.data) ||
          !Array.isArray(payload.categories)
        ) {
          throw new Error("The blog response was not in the expected format.");
        }

        if (!isCurrentRequest) return;
        setCategories(payload.categories);
        setPosts(payload.blogs.data.map(mapApiBlogPost));
        setPagination(payload.blogs);
      } catch (error: unknown) {
        if (!isCurrentRequest) return;

        const responseMessage = isAxiosError<{ message?: unknown }>(error)
          ? error.response?.data?.message
          : undefined;
        setLoadError(
          (typeof responseMessage === "string" && responseMessage) ||
            (error instanceof Error
              ? error.message
              : "Unable to load blog posts. Please try again."),
        );
        setPosts([]);
        setPagination(null);
      } finally {
        if (isCurrentRequest) setIsLoading(false);
      }
    };

    void loadBlogs();
    return () => {
      isCurrentRequest = false;
    };
  }, [appliedSearch, currentPage, requestVersion, selectedCategory]);

  const totalPosts = pagination?.total ?? 0;
  const totalPages = Math.max(1, pagination?.last_page ?? 1);
  const safePage = pagination?.current_page ?? currentPage;
  const visiblePosts = posts;
  const startIndex = pagination?.from ?? (totalPosts > 0 ? 1 : 0);
  const endIndex = pagination?.to ?? visiblePosts.length;
  const pageItems = getPageItems(safePage, totalPages);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setLoadError(null);
    setCurrentPage(1);
    setAppliedSearch(searchQuery.trim());
    setRequestVersion((version) => version + 1);
  };

  const goToPage = (page: number) => {
    const next = Math.min(Math.max(page, 1), totalPages);
    if (next === safePage) return;
    setIsLoading(true);
    setLoadError(null);
    setCurrentPage(next);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen">
      <Container className="py-8 sm:py-10 md:py-12 lg:py-14 xl:py-16 2xl:py-20">
        <header className="mb-2">
          <SectionHeading>Blog</SectionHeading>
        </header>

        <section className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:items-center md:justify-between md:gap-8">
          {/* Search */}
          <form onSubmit={handleSearch} className="flex w-full gap-3 md:w-[35%]">
            <div className="flex flex-1 items-center rounded-lg bg-white px-4 py-3 shadow-sm dark:bg-background-secondary sm:py-4">
              <input
                type="text"
                placeholder="Search blog posts....."
                aria-label="Search blog posts"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-base focus:outline-none sm:text-lg"
              />
            </div>

            <Button type="submit" size="md" variant="primary">
              Search
            </Button>
          </form>

          <div className="w-full md:w-[20%]">
            <Select
              value={selectedCategory}
              onValueChange={(value) => {
                if (value === null) return;

                setSelectedCategory(value);
                setCurrentPage(1);
                setIsLoading(true);
                setLoadError(null);
                setRequestVersion((version) => version + 1);
              }}
            >
              <SelectTrigger className="h-auto w-full cursor-pointer rounded-lg bg-white px-5 py-3.5 text-base font-medium shadow-sm focus:ring-2 focus:ring-primary dark:bg-background-secondary sm:py-4 sm:text-lg">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>

              <SelectContent sideOffset={6} className="z-50 rounded-lg border border-border bg-white p-1.5 shadow-lg dark:bg-background-secondary">
                <SelectItem value={ALL_CATEGORIES} className="cursor-pointer rounded-md px-4 py-3 text-sm focus:bg-primary/10 focus:text-primary sm:text-base">
                  All Categories
                </SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.name} className="cursor-pointer rounded-md px-4 py-3 text-sm focus:bg-primary/10 focus:text-primary sm:text-base">
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </section>

        {/* Blog Cards */}
        <main
          ref={gridRef}
          aria-busy={isLoading}
          className="mb-8 grid scroll-mt-24 grid-cols-1 items-stretch gap-5 sm:mb-10 sm:grid-cols-2 sm:gap-6 md:mb-12 lg:mb-16 lg:grid-cols-3 lg:gap-7"
        >
          {visiblePosts.map((post) => {
            const backgroundImage =
              typeof post.bgImage === "string"
                ? post.bgImage
                : post.bgImage.src;

            return (
              <Link
                key={post.id}
                href={`/blog/${post.slug ?? post.id}`}
                className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              >
                <Card className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-white p-0 transition-all duration-300 group-hover:-translate-y-1 dark:bg-background-secondary">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={backgroundImage}
                      alt=""
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${post.gradientClass}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-slate-950/10" />
                    <span className="absolute left-4 top-4 max-w-[70%] truncate rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-800 backdrop-blur-sm">
                      {post.category}
                    </span>
                    <span className="absolute right-4 top-4 rounded-full border border-white/30 bg-slate-950/55 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                      {post.readTime}
                    </span>
                    <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="mb-3 text-xs font-medium text-foreground-secondary">
                      {post.date}
                    </p>
                    <h2 className="mb-3 line-clamp-2 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-xl">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="mb-6 line-clamp-3 text-sm leading-6 text-foreground-secondary">
                        {post.excerpt}
                      </p>
                    )}

                    <div className="mt-auto flex items-center gap-3 border-t border-border/70 pt-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.authorAvatar}
                        alt=""
                        className="h-9 w-9 shrink-0 rounded-full bg-background-secondary object-cover"
                      />
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
                        {post.authorName}
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-primary">
                        Read article
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </main>

        {isLoading && visiblePosts.length === 0 && (
          <p role="status" className="my-8 text-center text-foreground-secondary">
            Loading blog posts...
          </p>
        )}

        {loadError && (
          <p role="alert" className="my-8 text-center text-rose-600">
            {loadError}
          </p>
        )}

        {!isLoading && !loadError && totalPosts === 0 && (
          <div className="my-8 rounded-xl bg-white py-16 text-center dark:bg-background-secondary">
            <h3 className="mb-2 text-xl font-bold">No articles found</h3>
            <p>Try adjusting your search query or selected category.</p>
          </div>
        )}

        {/* Pagination */}
        {totalPosts > 0 && (
          <footer className="flex flex-col items-center gap-4 border-t-2 border-border pt-6 sm:flex-row sm:justify-between">
            <p className="text-sm text-slate-500 dark:text-foreground-secondary">
              Showing{" "}
              <span className="font-semibold text-slate-900 dark:text-foreground">
                {startIndex}–{endIndex}
              </span>{" "}
              of <span className="font-semibold text-slate-900 dark:text-foreground">{totalPosts}</span> posts
            </p>

            {totalPages > 1 && (
              <nav aria-label="Blog pagination" className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  aria-label="Previous page"
                  disabled={safePage === 1}
                  onClick={() => goToPage(safePage - 1)}
                  className={`${pageBtnBase} ${pageBtnIdle} cursor-pointer`}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                {pageItems.map((item) =>
                  typeof item === "number" ? (
                    <button
                      key={item}
                      type="button"
                      aria-label={`Page ${item}`}
                      aria-current={item === safePage ? "page" : undefined}
                      onClick={() => goToPage(item)}
                      className={`${pageBtnBase} cursor-pointer ${item === safePage ? pageBtnActive : pageBtnIdle}`}
                    >
                      {item}
                    </button>
                  ) : (
                    <span key={item} aria-hidden="true" className="inline-flex h-9 min-w-6 items-center justify-center text-slate-400 sm:h-10">
                      …
                    </span>
                  ),
                )}

                <button
                  type="button"
                  aria-label="Next page"
                  disabled={safePage === totalPages}
                  onClick={() => goToPage(safePage + 1)}
                  className={`${pageBtnBase} ${pageBtnIdle} cursor-pointer`}
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </nav>
            )}
          </footer>
        )}
      </Container>
    </div>
  );
}

"use client";

import { createElement, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { isAxiosError } from "axios";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, Clock3, Link2 } from "lucide-react";
import type { StaticImageData } from "next/image";
import { Card } from "@/components/ui/card";
import Button from "@/components/shared/Button";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import { getApi } from "@/lib/apiHandler";
import card1 from "@/assets/blogs/card1.png";
import card2 from "@/assets/blogs/card2.png";
import card3 from "@/assets/blogs/card3.png";
import card4 from "@/assets/blogs/card4.png";

interface BlogAuthor {
  first_name?: string | null;
  profile_photo?: string | null;
}

interface BlogCategory {
  id: number;
  name: string;
}

interface BlogRecord {
  id: number | string;
  slug: string;
  title: string;
  image?: string | null;
  publish_date?: string | null;
  content?: string | null;
  content_two?: string | null;
  blog_category?: BlogCategory | null;
  author?: BlogAuthor | null;
}

type BlogSummary = BlogRecord;

interface RelatedPost {
  id: number | string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  avatar: string;
  date: string;
  readTime: string;
  image: string;
  fallbackImage: StaticImageData;
  gradientClass: string;
}

interface TocItem {
  id: string;
  title: string;
}

const cardVisuals = [
  {
    image: card1,
    gradientClass: "bg-gradient-to-br from-slate-400 via-indigo-900 to-purple-950",
  },
  {
    image: card2,
    gradientClass: "bg-gradient-to-br from-blue-500 via-blue-900 to-indigo-950",
  },
  {
    image: card3,
    gradientClass: "bg-gradient-to-br from-sky-900 via-blue-950 to-black",
  },
  {
    image: card4,
    gradientClass: "bg-gradient-to-br from-sky-400 via-blue-800 to-slate-900",
  },
];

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

  return `${Math.max(1, Math.ceil(wordCount / 200))} min`;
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

  if (text.length <= 150) return text;
  return `${text.slice(0, 147).trimEnd()}...`;
};

const normalizeContent = (content?: string | null) =>
  content?.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().toLowerCase() ??
  "";

const getErrorMessage = (error: unknown) => {
  const responseMessage = isAxiosError<{ message?: unknown }>(error)
    ? error.response?.data?.message
    : undefined;

  return (
    (typeof responseMessage === "string" && responseMessage) ||
    (error instanceof Error
      ? error.message
      : "Unable to load this blog. Please try again.")
  );
};

const getBlogRecord = (value: unknown, routeSlug: string): BlogRecord | null => {
  if (!value || typeof value !== "object") return null;

  const payload = value as { blog?: unknown };
  const candidate = payload.blog ?? value;
  if (
    !candidate ||
    typeof candidate !== "object" ||
    typeof (candidate as BlogRecord).title !== "string"
  ) {
    return null;
  }

  const record = candidate as Partial<BlogRecord>;
  return {
    ...record,
    id: record.id ?? routeSlug,
    slug: record.slug ?? routeSlug,
    title: record.title,
  } as BlogRecord;
};

const toRelatedPost = (post: BlogSummary, index: number): RelatedPost => {
  const visual = cardVisuals[index % cardVisuals.length];

  return {
    id: post.id,
    slug: post.slug,
    category: post.blog_category?.name ?? "Blog",
    title: post.title,
    author: post.author?.first_name || "HostOrbis",
    excerpt: getExcerpt(post.content),
    avatar:
      getImageUrl(post.author?.profile_photo) || "/icons/hostorbis.png",
    date: formatPublishDate(post.publish_date),
    readTime: getReadTime(post.content),
    image: getImageUrl(post.image),
    fallbackImage: visual.image,
    gradientClass: visual.gradientClass,
  };
};

function parseBlogHtml(
  html: string,
  prefix: string,
  toc: TocItem[],
  usedIds: Set<string>,
  seenTitles: Set<string>,
): ReactNode[] {
  if (!html) return [];

  const document = new DOMParser().parseFromString(html, "text/html");
  const blockedTags = new Set([
    "script",
    "style",
    "iframe",
    "object",
    "embed",
    "svg",
    "math",
  ]);
  const allowedTags = new Set([
    "a",
    "b",
    "blockquote",
    "br",
    "code",
    "em",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "hr",
    "i",
    "img",
    "li",
    "ol",
    "p",
    "pre",
    "strong",
    "table",
    "tbody",
    "td",
    "th",
    "thead",
    "tr",
    "u",
    "ul",
  ]);
  const classNames: Record<string, string> = {
    blockquote:
      "my-7 border-l-4 border-primary/60 bg-background-secondary px-5 py-4 text-foreground/80 italic",
    h1: "mb-5 mt-10 text-2xl font-bold tracking-tight text-foreground",
    h2: "mb-5 mt-10 text-2xl font-bold tracking-tight text-foreground",
    h3: "mb-4 mt-8 text-xl font-bold tracking-tight text-foreground",
    h4: "mb-4 mt-7 text-lg font-semibold text-foreground",
    li: "ml-5 list-item",
    ol: "my-6 list-decimal space-y-3 pl-5",
    p: "my-5 text-foreground/85",
    pre: "my-6 overflow-x-auto rounded-xl border border-border bg-background-secondary p-5",
    table: "my-6 w-full border-collapse text-sm",
    td: "border border-border px-3 py-2",
    th: "border border-border px-3 py-2 text-left font-semibold",
    ul: "my-6 list-disc space-y-3 pl-5",
  };
  let headingCount = 0;

  const renderNode = (node: ChildNode, key: string): ReactNode => {
    if (node.nodeType === 3) return node.textContent;
    if (node.nodeType !== 1) return null;

    const element = node as HTMLElement;
    const tag = element.tagName.toLowerCase();
    if (blockedTags.has(tag)) return null;
    if (tag === "p" && !element.textContent?.trim() && !element.querySelector("img")) {
      return null;
    }

    if (tag === "img") {
      const src = getImageUrl(element.getAttribute("src"));
      if (!src) return null;

      return createElement("img", {
        key,
        src,
        alt: element.getAttribute("alt") ?? "",
        loading: "lazy",
        className: "my-4 max-w-full rounded-lg",
      });
    }

    const children = Array.from(element.childNodes).map((child, index) =>
      renderNode(child, `${key}-${index}`),
    );
    const isHeading = /^h[1-6]$/.test(tag);
    const isBoldParagraph =
      tag === "p" &&
      element.children.length === 1 &&
      ["STRONG", "B"].includes(element.children[0].tagName);

    if (isHeading || isBoldParagraph) {
      const title = element.textContent?.trim() ?? "";
      const headingSlug =
        title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") ||
        `section-${headingCount + 1}`;
      const baseId = `${prefix}-${headingSlug}`;
      let id = baseId;
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${baseId}-${suffix}`;
        suffix += 1;
      }
      usedIds.add(id);
      headingCount += 1;

      if (title && !seenTitles.has(title.toLowerCase())) {
        seenTitles.add(title.toLowerCase());
        toc.push({ id, title });
      }

      return createElement(
        "h2",
        {
          key,
          id,
          className: "mb-5 mt-10 text-2xl font-bold tracking-tight text-foreground",
        },
        ...children,
      );
    }

    if (tag === "a") {
      const href = element.getAttribute("href") ?? "";
      if (!/^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(href)) {
        return children;
      }

      const external = /^https?:\/\//i.test(href);
      return createElement(
        "a",
        {
          key,
          href,
          className: "text-primary underline",
          ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
        },
        ...children,
      );
    }

    if (!allowedTags.has(tag)) return children;

    return createElement(
      tag,
      { key, className: classNames[tag] },
      ...children,
    );
  };

  return Array.from(document.body.childNodes).map((node, index) =>
    renderNode(node, `${prefix}-${index}`),
  );
}

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [retry, setRetry] = useState(0);
  const [blogState, setBlogState] = useState<{
    slug: string;
    blog: BlogRecord;
  } | null>(null);
  const [loadErrorState, setLoadErrorState] = useState<{
    slug: string;
    message: string;
  } | null>(null);
  const [relatedState, setRelatedState] = useState<{
    slug: string;
    posts: RelatedPost[];
  } | null>(null);
  const [relatedErrorState, setRelatedErrorState] = useState<{
    slug: string;
    message: string;
  } | null>(null);
  const [activeToc, setActiveToc] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  useEffect(() => {
    let isCurrentRequest = true;
    const relatedRequest = getApi("/blogs")
      .then((response) => ({ success: true as const, response }))
      .catch((error: unknown) => ({ success: false as const, error }));

    const loadBlog = async () => {
      try {
        const response = await getApi(`/blog/${encodeURIComponent(slug)}`);
        const record = getBlogRecord(response.data?.data, slug);
        if (!record) {
          throw new Error("The blog response was not in the expected format.");
        }
        if (!isCurrentRequest) return;

        setBlogState({ slug, blog: record });
        setLoadErrorState(null);

        const relatedResult = await relatedRequest;
        if (!isCurrentRequest) return;

        if (!relatedResult.success) {
          setRelatedState({ slug, posts: [] });
          setRelatedErrorState({
            slug,
            message: getErrorMessage(relatedResult.error),
          });
          return;
        }

        const listData = relatedResult.response.data?.data;
        const list = listData?.blogs?.data;
        if (!Array.isArray(list)) {
          setRelatedState({ slug, posts: [] });
          setRelatedErrorState({
            slug,
            message: "Unable to load related blog posts.",
          });
          return;
        }

        setRelatedState({
          slug,
          posts: list
            .filter((post: BlogSummary) => post.slug !== record.slug)
            .slice(0, 4)
            .map(toRelatedPost),
        });
        setRelatedErrorState(null);
      } catch (error: unknown) {
        if (!isCurrentRequest) return;
        setLoadErrorState({ slug, message: getErrorMessage(error) });
      }
    };

    void loadBlog();
    return () => {
      isCurrentRequest = false;
    };
  }, [retry, slug]);

  const blog = blogState?.slug === slug ? blogState.blog : null;
  const loadError =
    loadErrorState?.slug === slug ? loadErrorState.message : null;
  const relatedPosts =
    relatedState?.slug === slug ? relatedState.posts : [];
  const relatedError =
    relatedErrorState?.slug === slug ? relatedErrorState.message : null;

  const tableOfContents: TocItem[] = [];
  const usedHeadingIds = new Set<string>();
  const seenHeadingTitles = new Set<string>();
  const content = blog
    ? parseBlogHtml(
        blog.content ?? "",
        "blog-content",
        tableOfContents,
        usedHeadingIds,
        seenHeadingTitles,
      )
    : [];
  const hasAdditionalContent =
    Boolean(blog?.content_two?.trim()) &&
    normalizeContent(blog?.content_two) !== normalizeContent(blog?.content);
  const additionalContent = blog && hasAdditionalContent
    ? parseBlogHtml(
        blog.content_two ?? "",
        "blog-content-two",
        tableOfContents,
        usedHeadingIds,
        seenHeadingTitles,
      )
    : [];
  const isLoading = !blog && !loadError;
  const category = blog?.blog_category?.name ?? "Blog";
  const title = blog?.title ?? "";
  const authorName = blog?.author?.first_name || "HostOrbis";
  const authorAvatar =
    getImageUrl(blog?.author?.profile_photo) || "/icons/hostorbis.png";
  const heroImage =
    getImageUrl(blog?.image) || cardVisuals[0].image.src;
  const publishedDate = formatPublishDate(blog?.publish_date);
  const readTime = getReadTime(
    `${blog?.content ?? ""} ${hasAdditionalContent ? blog?.content_two ?? "" : ""}`,
  );

  const handleScrollToSection = (id: string) => {
    setActiveToc(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (isLoading) {
    return (
      <Container className="pb-16 pt-8 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-5xl animate-pulse space-y-6">
          <div className="h-5 w-36 rounded-full bg-border/60" />
          <div className="h-7 w-28 rounded-full bg-primary/15" />
          <div className="h-12 w-4/5 rounded-xl bg-border/60" />
          <div className="h-12 w-3/5 rounded-xl bg-border/60" />
          <div className="flex items-center gap-4 border-y border-border py-5">
            <div className="h-11 w-11 rounded-full bg-border/60" />
            <div className="h-4 w-48 rounded bg-border/60" />
          </div>
          <div className="aspect-[16/8] w-full rounded-3xl bg-border/50" />
        </div>
      </Container>
    );
  }

  if (loadError || !blog) {
    return (
      <Container className="py-16 text-center">
        <p role="alert" className="mb-6 text-rose-600">
          {loadError ?? "Blog not found."}
        </p>
        <Button
          type="button"
          onClick={() => {
            setLoadErrorState(null);
            setRetry((version) => version + 1);
          }}
        >
          Try again
        </Button>
      </Container>
    );
  }

  return (
    <>
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-0.5 w-full bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-primary transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Container className="pb-20 pt-6 sm:pb-24 sm:pt-10">
        <div className="mx-auto max-w-6xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-sm text-foreground-secondary"
          >
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary dark:bg-background-secondary"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              All articles
            </Link>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span className="truncate text-xs font-medium">{category}</span>
          </nav>

          <header className="mx-auto max-w-5xl">
            <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              {category}
            </span>
            <h1 className="urbanist mt-4 max-w-4xl text-3xl font-extrabold leading-[1.15] tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-border/80 py-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={authorAvatar}
                    alt=""
                    className="h-10 w-10 rounded-full border border-primary/20 bg-background-secondary object-cover ring-2 ring-primary/10"
                  />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {authorName}
                    </p>
                    <p className="text-xs text-foreground-secondary">Author</p>
                  </div>
                </div>
                <span className="hidden h-7 w-px bg-border sm:block" />
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-foreground-secondary">
                  <CalendarDays aria-hidden="true" className="h-4 w-4 text-primary" />
                  {publishedDate}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-foreground-secondary">
                  <Clock3 aria-hidden="true" className="h-4 w-4 text-primary" />
                  {readTime} read
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy article link"
                className="inline-flex cursor-pointer items-center justify-center h-9 w-9 rounded-full border border-border bg-white/80 text-foreground-secondary transition-colors hover:border-primary/40 hover:text-primary dark:bg-background-secondary"
              >
                {copiedLink ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Link2 className="h-4 w-4" />
                )}
              </button>
            </div>

            <figure className="mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-border/80 bg-background-secondary shadow-[0_20px_50px_-18px_rgba(15,23,42,0.18)] sm:aspect-[16/8] sm:rounded-3xl dark:shadow-black/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroImage}
                alt={title}
                className="h-full w-full object-cover"
              />
            </figure>
          </header>

          <section
            className={`mx-auto mt-10 grid grid-cols-1 gap-8 sm:mt-14 sm:gap-12 ${
              tableOfContents.length > 0
                ? "max-w-5xl lg:grid-cols-[240px_minmax(0,1fr)]"
                : "max-w-3xl"
            }`}
          >
            {tableOfContents.length > 0 && (
              <aside className="hidden lg:block">
                <div className="sticky top-24 rounded-2xl border border-border/80 bg-white/70 p-5 backdrop-blur-sm dark:bg-background-secondary/80">
                  <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-foreground-secondary">
                    In this article
                  </h2>
                  <nav aria-label="Article sections" className="border-l border-border">
                    {tableOfContents.map((item, index) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleScrollToSection(item.id)}
                        className={`-ml-px flex w-full cursor-pointer items-start gap-2 border-l-2 py-2 pl-3.5 pr-2 text-left text-xs leading-5 transition-colors ${
                          activeToc === item.id
                            ? "border-primary font-semibold text-primary"
                            : "border-transparent text-foreground-secondary hover:border-primary/40 hover:text-foreground"
                        }`}
                      >
                        <span className="shrink-0 font-mono text-[11px] opacity-60">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="line-clamp-2">{item.title}</span>
                      </button>
                    ))}
                  </nav>
                </div>
              </aside>
            )}

            <article className="min-w-0 max-w-3xl text-base leading-8 text-foreground/90 sm:text-[17px]">
              {content.length > 0 ? (
                content
              ) : (
                <p className="text-foreground-secondary">
                  No blog content is available.
                </p>
              )}
              {additionalContent.length > 0 && (
                <div className="mt-10 border-t border-border pt-8">
                  {additionalContent}
                </div>
              )}
            </article>
          </section>

          {(relatedPosts.length > 0 || relatedError) && (
            <section className="mx-auto mt-16 max-w-6xl border-t border-border pt-10 sm:mt-20 sm:pt-14">
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    Keep reading
                  </p>
                  <SectionHeading>More stories you might like</SectionHeading>
                </div>
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs sm:text-sm font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-primary/5"
                >
                  All articles
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
              {relatedError && (
                <p role="status" className="mb-5 text-sm text-foreground-secondary">
                  {relatedError}
                </p>
              )}
              {relatedPosts.length > 0 && (
                <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                  {relatedPosts.map((post) => {
                    const image = post.image || post.fallbackImage.src;

                    return (
                      <Link
                        key={post.id}
                        href={`/blog/${post.slug}`}
                        className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                      >
                        <Card className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-white p-0 shadow-xs transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/50 group-hover:shadow-lg dark:bg-background-secondary">
                          <div
                            className={`relative aspect-[16/10] overflow-hidden ${post.gradientClass}`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={image}
                              alt=""
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent" />
                            <span className="absolute left-4 top-4 max-w-[70%] truncate rounded-full border border-white/30 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur-sm">
                              {post.category}
                            </span>
                            <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-900 shadow-sm transition-transform duration-300 group-hover:rotate-45">
                              <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                              />
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col p-5">
                            <p className="mb-2 text-xs font-medium text-foreground-secondary">
                              {post.date}
                            </p>
                            <h3 className="urbanist mb-2 line-clamp-2 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                              {post.title}
                            </h3>
                            {post.excerpt && (
                              <p className="mb-5 line-clamp-2 text-sm leading-6 text-foreground-secondary">
                                {post.excerpt}
                              </p>
                            )}
                            <div className="mt-auto flex items-center gap-3 border-t border-border/70 pt-4">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={post.avatar}
                                alt=""
                                className="h-8 w-8 shrink-0 rounded-full bg-background-secondary object-cover"
                              />
                              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
                                {post.author}
                              </span>
                              <span className="shrink-0 text-xs text-foreground-secondary">
                                {post.readTime} read
                              </span>
                            </div>
                          </div>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>
      </Container>
    </>
  );
}

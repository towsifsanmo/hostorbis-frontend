import Container from "@/components/layout/Container";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Image from "next/image";
import Link from "next/link";

interface BlogCategory {
  id?: number;
  name: string;
  slug?: string;
}

interface Blogs {
  id: number;
  title: string;
  slug: string;
  image: string;
  publish_date: string | null;
  content: string;
  blog_category?: BlogCategory | null;
}

interface BlogsProps {
  blogs: Blogs[];
}

function getPlainExcerpt(html?: string | null, maxLength = 190) {
  const text = (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();

  if (text.length <= maxLength) return { text, truncated: false };
  return { text: `${text.slice(0, maxLength).trimEnd()}...`, truncated: true };
}

export default function HostingGrowth({ blogs }: BlogsProps) {


  return (
    <Container className="py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24">
      <div className="text-center lg:text-left mb-8 sm:mb-12 md:mb-16 lg:mb-20">
        <SectionHeading className="">
          Hosting Engineered <br className="hidden sm:block" /> for Growth
        </SectionHeading>
        <SectionSubHeading className="">Built for speed. Optimized for growth. Trusted for reliability.</SectionSubHeading>
      </div>

      {blogs?.slice(0, 1)?.map((blog, index) => {
        const excerpt = getPlainExcerpt(blog?.content);
        return (
        <div
          key={blog.id || index}
          className="hidden lg:flex flex-col lg:flex-row rounded-2xl lg:rounded-3xl bg-white shadow-[0_0_20px_rgba(59,130,246,0.35)] dark:bg-background-secondary overflow-hidden mb-10 sm:mb-12 lg:mb-14"
        >
          <div className="relative w-full lg:w-[43%] min-h-[220px] sm:min-h-[280px] lg:min-h-[340px] xl:min-h-[380px] shrink-0 rounded-2xl lg:rounded-3xl overflow-hidden">
            <Image
              src={`${process.env.NEXT_PUBLIC_API_IMAGE_URL}${blog?.image}`}
              alt={blog?.title || "Blog cover"}
              fill
              sizes="(max-width: 1024px) 100vw, 43vw"
              quality={75}
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between w-full lg:w-[57%] p-6 sm:p-8 lg:p-10 space-y-5">
            <div className="space-y-3">
              <span className="inline-block rounded-md sm:rounded-lg bg-primary/10 px-3 py-1 text-xs sm:text-sm text-primary font-medium">
                {blog?.blog_category?.name}
              </span>

              <SectionHeading className="mb-1 line-clamp-2">
                {blog?.title}
              </SectionHeading>

              <p className="text-xs sm:text-sm md:text-base leading-relaxed text-foreground-secondary line-clamp-3">
                {excerpt.text}{" "}
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="font-semibold text-primary hover:underline whitespace-nowrap"
                >
                  See more
                </Link>
              </p>
            </div>

            <div className="flex items-center justify-between pt-3">
              <Link href={`/blogs/${blog.slug}`}>
                <Button variant="primary">Read More</Button>
              </Link>

              <span className="text-xs sm:text-sm text-muted-foreground font-normal">{blog?.publish_date}</span>
            </div>
          </div>
        </div>
        );
      })}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-8 xl:gap-10 ">
        {blogs?.slice(1, 4)?.map((item, indx) => (
          <Link
            key={indx}
            href={`/blogs/${item?.slug}`}
            className="flex flex-col bg-background-secondary  rounded-xl sm:rounded-4xl md:rounded-2xl overflow-hidden group shadow-[0_0_10px_rgba(59,130,246,0.35)]"
          >
            <div className="px-4 pt-5 sm:pt-7 sm:px-5 lg:p-0">
              <div className="relative w-full aspect-[16/9] lg:aspect-[16/12] overflow-hidden rounded-xl sm:rounded-2xl ">
                <Image
                  src={`${process.env.NEXT_PUBLIC_API_IMAGE_URL}${item.image}`}
                  
                  alt={item?.blog_category?.name || item?.title || "Blog image"}
                  fill
                  // className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between flex-1 p-4 sm:p-5 md:p-6 lg:p-7 space-y-3 sm:space-y-4">
              <div>
                <span className="inline-block px-3 sm:px-4 py-1 text-[11px] sm:text-xs md:text-sm lg:text-base bg-primary/10 rounded-md text-primary font-medium">
                  {item?.blog_category?.name}
                </span>

                <h2 className="font-semibold text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl text-foreground mt-2 sm:mt-3 leading-snug">
                  {item?.title}
                </h2>
              </div>

              <p
                className="    text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg text-muted-foreground dark:text-foreground-secondary"
              >
                {item.publish_date}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}

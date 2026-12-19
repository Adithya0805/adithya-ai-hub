import { Link } from "react-router-dom";
import type { Post } from "@/data/posts";

export type BlogPost = Post;

export interface BlogCardProps {
  post: Post;
  size?: "small" | "large";
  featured?: boolean;
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    "AI Engineering": "#0F172A",
    "Machine Learning": "#111827",
    "Interview Prep": "#0B1220",
    Career: "#121620",
    Python: "#0D1524",
    AWS: "#101828",
    "AI Systems": "#0B0D12",
    default: "#0B0D12",
  };
  return colors[category] || colors.default;
}

export function getCategoryCoverImage(category: string): string {
  const covers: Record<string, string> = {
    "AI Engineering": "/blog/cover_ai_engineering.jpg",
    "Machine Learning": "/blog/cover_machine_learning.jpg",
    Python: "/blog/cover_python.jpg",
    AWS: "/blog/cover_aws.jpg",
    "Interview Prep": "/blog/cover_interview_prep.jpg",
    Career: "/blog/cover_career.jpg",
    "AI Systems": "/blog/cover_ai_systems.jpg",
    default: "/blog/cover_machine_learning.jpg",
  };
  return covers[category] || covers.default;
}

export function BlogCard({ post, size = "small", featured }: BlogCardProps) {
  const cardSize = featured ? "large" : size;
  const coverUrl = post.coverImage || getCategoryCoverImage(post.category);

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0D12] transition-colors hover:border-[#3B82F6]/45"
    >
      <div
        className="relative aspect-[16/9] w-full overflow-hidden"
        style={{ backgroundColor: getCategoryColor(post.category) }}
      >
        <img
          src={coverUrl}
          alt={post.title}
          width={1376}
          height={768}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = getCategoryCoverImage(post.category);
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#60A5FA]">
            {post.category}
          </p>
          <h3
            className={`mt-2 font-display font-semibold leading-snug tracking-tight text-[#F4F6FA] ${
              cardSize === "large" ? "text-2xl" : "text-lg"
            }`}
          >
            {post.title}
          </h3>
          {cardSize === "small" && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#9AA3B5]">
              {post.excerpt}
            </p>
          )}
        </div>

        <p className="mt-5 border-t border-white/[0.06] pt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#646E82] tabular-nums">
          {new Date(post.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}{" "}
          · {post.readTime}
        </p>
      </div>
    </Link>
  );
}

export function FeaturedCard({ post }: { post: Post }) {
  if (!post) return null;
  return <BlogCard post={post} size="large" featured />;
}

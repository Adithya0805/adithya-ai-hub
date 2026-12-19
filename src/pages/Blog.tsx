import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Search, X } from "lucide-react";
import { Layout } from "@/components/Layout";
import { BlogCard } from "@/components/BlogCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { posts } from "@/data/posts";

const CATEGORIES = ["All", "AI Engineering", "Machine Learning", "Python", "Interview Prep", "Career"];

export default function Blog() {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const PER_PAGE = 9;

  const filtered = useMemo(() => {
    let result = posts;
    if (cat !== "All") {
      result = result.filter((p) => p.category === cat);
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  }, [cat, search]);

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  return (
    <Layout>
      <Helmet>
        <title>Writing — Adithya Kuppusamy</title>
        <meta
          name="description"
          content="Technical notes on multi-agent systems, LangGraph, RAG retrieval, Python engineering, and applied AI product delivery."
        />
      </Helmet>

      <section className="bg-[#050608] pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="site-container">
          <div className="max-w-2xl border-b border-white/[0.08] pb-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              Writing
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl">
              Field notes &amp; engineering guides
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#9AA3B5]">
              Practical write-ups on LangGraph orchestration, AWS Bedrock, RAG pipelines, Python
              internals, and career lessons from shipping real software.
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="mt-8 space-y-5 border-b border-white/[0.08] pb-8">
            <div className="relative max-w-md">
              <label htmlFor="blog-search-input" className="sr-only">
                Search articles
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#646E82]" />
              <input
                id="blog-search-input"
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by topic, keyword, or stack..."
                className="min-h-[44px] w-full rounded-lg border border-white/10 bg-[#0B0D12] pl-10 pr-10 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-[#9AA3B5] hover:text-[#F4F6FA]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((c) => {
                const active = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setCat(c);
                      setPage(1);
                    }}
                    className={`min-h-[40px] whitespace-nowrap rounded-lg border px-3.5 text-sm font-medium transition-colors ${
                      active
                        ? "border-[#2563EB] bg-[#2563EB] text-[#F4F6FA]"
                        : "border-white/10 bg-[#0B0D12] text-[#9AA3B5] hover:border-white/25 hover:text-[#F4F6FA]"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}

              <span className="ml-auto font-mono text-xs text-[#646E82] tabular-nums">
                {filtered.length} {filtered.length === 1 ? "article" : "articles"}
              </span>
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="my-12 rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-12 text-center">
              <p className="font-display text-xl font-semibold text-[#F4F6FA]">No articles found</p>
              <p className="mt-2 text-sm text-[#9AA3B5]">
                Try a different keyword or reset the category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCat("All");
                  setSearch("");
                }}
                className="btn-primary mt-6 text-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paginated.map((p) => (
                <BlogCard key={p.slug} post={p} size="small" />
              ))}
            </div>
          )}

          {hasMore && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setPage((prev) => prev + 1)}
                className="btn-secondary text-sm"
              >
                Load more ({filtered.length - paginated.length} remaining)
              </button>
            </div>
          )}

          <div className="mt-16">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </Layout>
  );
}

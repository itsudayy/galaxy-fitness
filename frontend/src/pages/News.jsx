import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import { ARTICLES, CATEGORIES, getFeaturedArticle } from "../data/newsArticles";
import ImageWithFallback from "../components/ui/ImageWithFallback";
import NewsTicker from "../components/news/NewsTicker";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function CategoryBadge({ category }) {
  const label = CATEGORIES.find((c) => c.slug === category)?.label || category;
  return (
    <span className="text-[10px] uppercase tracking-widest text-primary font-semibold rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1">
      {label}
    </span>
  );
}

export default function News() {
  const [category, setCategory] = useState("all");
  const featured = getFeaturedArticle();

  const rest = useMemo(() => {
    return ARTICLES.filter((a) => a.slug !== featured.slug).filter(
      (a) => category === "all" || a.category === category
    );
  }, [category, featured]);

  return (
    <div>
      <section className="relative py-24 md:py-32 overflow-hidden">
        <img src={featured.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/85" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">GALAXY NEWS</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight">
            STRENGTH SPORTS. <span className="text-primary">WORLDWIDE.</span>
          </h1>
          <p className="mt-4 text-text-muted text-lg">
            Bodybuilding, CrossFit, weightlifting, and the records being broken right now.
          </p>
        </div>
      </section>

      <NewsTicker />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <Link
          to={`/news/${featured.slug}`}
          className="group grid lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-border bg-surface mb-16"
        >
          <div className="h-72 lg:h-auto overflow-hidden">
            <ImageWithFallback
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              iconSize={40}
            />
          </div>
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <CategoryBadge category={featured.category} />
              <span className="flex items-center gap-1.5 text-xs text-text-muted">
                <Calendar size={12} /> {formatDate(featured.date)}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl leading-tight group-hover:text-primary transition-colors">
              {featured.title}
            </h2>
            <p className="mt-4 text-text-muted leading-relaxed">{featured.excerpt}</p>
            <span className="mt-6 flex items-center gap-1.5 text-sm text-primary font-semibold w-fit">
              Read Full Story <ArrowRight size={14} />
            </span>
          </div>
        </Link>

        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setCategory("all")}
            className={`text-sm rounded-full px-4 py-2 border transition-colors ${
              category === "all"
                ? "border-primary bg-primary text-white"
                : "border-border text-text-muted hover:text-text"
            }`}
          >
            All Stories
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              onClick={() => setCategory(c.slug)}
              className={`text-sm rounded-full px-4 py-2 border transition-colors ${
                category === c.slug
                  ? "border-primary bg-primary text-white"
                  : "border-border text-text-muted hover:text-text"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => (
            <Link
              key={a.slug}
              to={`/news/${a.slug}`}
              className="group rounded-xl overflow-hidden border border-border bg-surface block"
            >
              <div className="h-48 overflow-hidden">
                <ImageWithFallback
                  src={a.image}
                  alt={a.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  iconSize={28}
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <CategoryBadge category={a.category} />
                  <span className="flex items-center gap-1.5 text-xs text-text-muted">
                    <Calendar size={11} /> {formatDate(a.date)}
                  </span>
                </div>
                <h3 className="font-display text-xl leading-tight group-hover:text-primary transition-colors">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed line-clamp-3">{a.excerpt}</p>
              </div>
            </Link>
          ))}

          {rest.length === 0 && (
            <p className="text-text-muted text-sm col-span-full text-center py-10">
              No stories in this category yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

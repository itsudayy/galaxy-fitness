import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Clock, ArrowRight, BookOpen } from "lucide-react";
import { ARTICLES, CATEGORIES } from "../data/exerciseArticles";
import ImageWithFallback from "../components/ui/ImageWithFallback";
import Button from "../components/ui/Button";

const HERO_IMAGE = "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=2000&q=80";
const CTA_IMAGE = "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&w=2000&q=80";

const DIFFICULTY_COLOR = {
  beginner: "text-primary border-primary/30 bg-primary/10",
  intermediate: "text-accent border-accent/30 bg-accent/10",
  advanced: "text-text-muted border-border bg-surface",
};

function ArticleCard({ article }) {
  return (
    <Link
      to={`/workouts/${article.slug}`}
      className="rounded-xl overflow-hidden border border-border bg-surface group block"
    >
      <div className="h-48 overflow-hidden">
        <ImageWithFallback
          src={article.heroImage}
          alt={article.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span
            className={`text-[10px] uppercase tracking-widest rounded-full px-2 py-0.5 border ${DIFFICULTY_COLOR[article.difficulty]}`}
          >
            {article.difficulty}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-text-muted">
            {CATEGORIES.find((c) => c.slug === article.category)?.label}
          </span>
        </div>
        <h3 className="font-display text-xl leading-tight group-hover:text-primary transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-text-muted mt-2 line-clamp-2">{article.intro}</p>
        <p className="flex items-center gap-1.5 text-xs text-text-muted mt-4">
          <Clock size={12} /> {article.readTime} min read
        </p>
      </div>
    </Link>
  );
}

export default function Workouts() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);

  const featured = useMemo(() => ARTICLES.filter((a) => a.featured), []);
  const fundamentals = useMemo(
    () => ARTICLES.filter((a) => a.category === "fundamentals"),
    []
  );

  const filtered = useMemo(() => {
    return ARTICLES.filter((a) => {
      const matchesCategory = !activeCategory || a.category === activeCategory;
      const matchesQuery =
        !query ||
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.intro.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[380px] overflow-hidden">
        <ImageWithFallback
          src={HERO_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          iconSize={40}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative z-10 h-full mx-auto max-w-7xl px-6 flex flex-col justify-end pb-16">
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
            EXERCISE & WORKOUT EDUCATION
          </p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] max-w-2xl">
            TRAIN SMARTER, NOT JUST HARDER.
          </h1>
          <p className="mt-4 max-w-xl text-text-muted">
            Learn correct exercise technique and the training principles behind every good
            program — written for lifters just getting started.
          </p>
        </div>
      </section>

      {/* Featured Guides */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
              FEATURED GUIDES
            </p>
            <h2 className="font-display text-4xl md:text-5xl">START HERE.</h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* Categories + Search */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <h2 className="font-display text-3xl">Browse by Category</h2>
            <div className="relative w-full sm:w-72">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-lg border border-border bg-ink pl-9 pr-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-12">
            <button
              onClick={() => setActiveCategory(null)}
              className={`text-sm rounded-full px-4 py-2 border transition-colors ${
                !activeCategory
                  ? "bg-primary text-white border-primary"
                  : "border-border text-text-muted hover:text-text"
              }`}
            >
              All
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                onClick={() => setActiveCategory(c.slug)}
                className={`text-sm rounded-full px-4 py-2 border transition-colors ${
                  activeCategory === c.slug
                    ? "bg-primary text-white border-primary"
                    : "border-border text-text-muted hover:text-text"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-text-muted py-10">
              No articles match your search.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Training Fundamentals */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-center gap-2 mb-10">
          <BookOpen className="text-primary" size={22} />
          <h2 className="font-display text-4xl md:text-5xl">TRAINING FUNDAMENTALS.</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fundamentals.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 overflow-hidden">
        <ImageWithFallback
          src={CTA_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          iconSize={40}
        />
        <div className="absolute inset-0 bg-ink/85" />
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            READY TO PUT IT INTO PRACTICE?
          </h2>
          <p className="mt-4 text-text-muted text-lg">
            Browse classes or hire a trainer to build these movements into a real program.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Button as={Link} to="/classes">
              Browse Classes
            </Button>
            <Button as={Link} to="/trainers" variant="outline">
              Hire a Trainer
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

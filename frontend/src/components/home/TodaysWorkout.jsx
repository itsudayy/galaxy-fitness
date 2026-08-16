import { Link } from "react-router-dom";
import { Clock, Flame } from "lucide-react";
import { ARTICLES, CATEGORIES } from "../../data/exerciseArticles";
import ImageWithFallback from "../ui/ImageWithFallback";
import Button from "../ui/Button";

// Rotates through the real workout-library articles by day of year so the
// homepage teaser always links to a real guide instead of fabricated content.
function pickTodaysArticle() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const dayOfYear = Math.floor((new Date() - start) / 86400000);
  return ARTICLES[dayOfYear % ARTICLES.length];
}

export default function TodaysWorkout() {
  const article = pickTodaysArticle();
  const categoryLabel = CATEGORIES.find((c) => c.slug === article.category)?.label;

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <Link to={`/workouts/${article.slug}`} className="relative h-96 rounded-xl overflow-hidden group block">
          <ImageWithFallback
            src={article.heroImage}
            alt={article.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
        </Link>

        <div>
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
            TODAY'S FEATURED GUIDE
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">{article.title.toUpperCase()}</h2>
          <div className="flex flex-wrap gap-5 text-sm text-text-muted mb-6">
            <span className="flex items-center gap-1.5">
              <Clock size={16} /> {article.readTime} min read
            </span>
            <span className="flex items-center gap-1.5">
              <Flame size={16} /> {article.difficulty}
            </span>
            <span className="text-primary">{categoryLabel}</span>
          </div>

          <p className="text-text-muted leading-relaxed line-clamp-3">{article.intro}</p>

          <Button as={Link} to={`/workouts/${article.slug}`} variant="outline" className="mt-8">
            Read Full Guide
          </Button>
        </div>
      </div>
    </section>
  );
}

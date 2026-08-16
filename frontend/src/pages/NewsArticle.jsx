import { Link, useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Calendar, ArrowLeft } from "lucide-react";
import { getArticleBySlug, getRelatedArticles, CATEGORIES } from "../data/newsArticles";
import ImageWithFallback from "../components/ui/ImageWithFallback";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function NewsArticle() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = getArticleBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <p className="text-primary">Story not found.</p>
        <Link to="/news" className="text-sm text-primary hover:underline mt-4 inline-block">
          Back to News
        </Link>
      </div>
    );
  }

  const related = getRelatedArticles(article);
  const categoryLabel = CATEGORIES.find((c) => c.slug === article.category)?.label;

  return (
    <div>
      <section className="relative h-[46vh] min-h-[340px] overflow-hidden">
        <ImageWithFallback
          src={article.image}
          alt={article.title}
          className="absolute inset-0 h-full w-full object-cover"
          iconSize={40}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative z-10 h-full mx-auto max-w-4xl px-6 flex flex-col justify-end pb-12">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-text-muted hover:text-text mb-4 w-fit"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[10px] uppercase tracking-widest rounded-full px-2.5 py-1 border border-primary/30 bg-primary/10 text-primary font-semibold">
              {categoryLabel}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-text-muted">
              <Calendar size={12} /> {formatDate(article.date)}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl leading-[0.95]">{article.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-lg text-text-muted leading-relaxed">{article.excerpt}</p>

        <div className="mt-8 space-y-6">
          {article.body.map((paragraph, i) => (
            <p key={i} className="text-text-muted leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="font-display text-2xl mb-6">More Stories</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/news/${r.slug}`}
                  className="rounded-xl overflow-hidden border border-border bg-surface group block"
                >
                  <div className="h-32 overflow-hidden">
                    <ImageWithFallback
                      src={r.image}
                      alt={r.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm group-hover:text-primary transition-colors leading-snug">
                      {r.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <Link to="/news" className="inline-block mt-10 text-sm text-primary hover:underline">
          ← All News
        </Link>
      </div>
    </div>
  );
}

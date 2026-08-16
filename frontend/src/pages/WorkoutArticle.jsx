import { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Clock, ArrowLeft, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import { getArticleBySlug, getRelatedArticles, CATEGORIES } from "../data/exerciseArticles";
import ImageWithFallback from "../components/ui/ImageWithFallback";

const DIFFICULTY_COLOR = {
  beginner: "text-primary border-primary/30 bg-primary/10",
  intermediate: "text-accent border-accent/30 bg-accent/10",
  advanced: "text-text-muted border-border bg-surface",
};

export default function WorkoutArticle() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = getArticleBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <p className="text-primary">Article not found.</p>
        <Link to="/workouts" className="text-sm text-primary hover:underline mt-4 inline-block">
          Back to Workouts
        </Link>
      </div>
    );
  }

  const related = getRelatedArticles(article);
  const categoryLabel = CATEGORIES.find((c) => c.slug === article.category)?.label;

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[46vh] min-h-[340px] overflow-hidden">
        <ImageWithFallback
          src={article.heroImage}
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
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`text-[10px] uppercase tracking-widest rounded-full px-2 py-0.5 border ${DIFFICULTY_COLOR[article.difficulty]}`}
            >
              {article.difficulty}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-text-muted">
              {categoryLabel}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl leading-[0.95]">{article.title}</h1>
          <p className="flex items-center gap-1.5 text-sm text-text-muted mt-4">
            <Clock size={14} /> {article.readTime} min read
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-lg text-text-muted leading-relaxed">{article.intro}</p>

        <div className="mt-10 space-y-10">
          {article.sections.map((section, i) => (
            <div key={i}>
              <h2 className="font-display text-2xl md:text-3xl mb-3">{section.heading}</h2>
              <p className="text-text-muted leading-relaxed">{section.body}</p>
              {section.image && (
                <div className="mt-6 rounded-xl overflow-hidden h-64 md:h-80">
                  <ImageWithFallback
                    src={section.image}
                    alt={section.heading}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {article.keyPoints?.length > 0 && (
          <div className="mt-12 rounded-xl border border-primary/30 bg-surface p-6">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="text-primary" size={20} />
              <h3 className="font-display text-xl">Key Points to Remember</h3>
            </div>
            <ul className="space-y-2">
              {article.keyPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                  <CheckCircle2 size={14} className="text-primary shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {article.commonMistakes?.length > 0 && (
          <div className="mt-6 rounded-xl border border-border bg-surface p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="text-accent" size={20} />
              <h3 className="font-display text-xl">Common Mistakes</h3>
            </div>
            <ul className="space-y-2">
              {article.commonMistakes.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                  <AlertTriangle size={14} className="text-accent shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {article.beginnerTips?.length > 0 && (
          <div className="mt-6 rounded-xl border border-border bg-surface p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="text-primary" size={20} />
              <h3 className="font-display text-xl">Beginner Tips</h3>
            </div>
            <ul className="space-y-2">
              {article.beginnerTips.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                  <Lightbulb size={14} className="text-primary shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="font-display text-2xl mb-6">Related Articles</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/workouts/${r.slug}`}
                  className="rounded-xl overflow-hidden border border-border bg-surface group block"
                >
                  <div className="h-28 overflow-hidden">
                    <ImageWithFallback
                      src={r.heroImage}
                      alt={r.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-sm group-hover:text-primary transition-colors leading-snug">
                      {r.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

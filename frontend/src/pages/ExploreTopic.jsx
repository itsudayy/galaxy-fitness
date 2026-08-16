import { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { TOPICS, getTopicBySlug } from "../data/exploreTopics";
import ImageWithFallback from "../components/ui/ImageWithFallback";

export default function ExploreTopic() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const topic = getTopicBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!topic) {
    return (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <p className="text-primary">That topic doesn't exist.</p>
        <Link to="/explore" className="text-sm text-primary hover:underline mt-4 inline-block">
          Back to Explore
        </Link>
      </div>
    );
  }

  const currentIndex = TOPICS.findIndex((t) => t.slug === topic.slug);
  const more = [1, 2, 3].map((offset) => TOPICS[(currentIndex + offset) % TOPICS.length]);

  return (
    <div>
      <section className="relative h-[46vh] min-h-[340px] overflow-hidden">
        <ImageWithFallback
          src={topic.image}
          alt={topic.title}
          className="absolute inset-0 h-full w-full object-cover"
          iconSize={40}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative z-10 h-full mx-auto max-w-3xl px-6 flex flex-col justify-end pb-12">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-text-muted hover:text-text mb-4 w-fit"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">{topic.tag}</p>
          <h1 className="font-display text-4xl md:text-6xl leading-[0.95]">{topic.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-lg text-text-muted leading-relaxed">{topic.excerpt}</p>

        <div className="mt-8 space-y-6">
          {topic.body.map((paragraph, i) => (
            <p key={i} className="text-text-muted leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {more.length > 0 && (
          <div className="mt-16">
            <h3 className="font-display text-2xl mb-6">Keep Exploring</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {more.map((t) => (
                <Link
                  key={t.slug}
                  to={`/explore/${t.slug}`}
                  className="rounded-xl overflow-hidden border border-border bg-surface group block"
                >
                  <div className="h-28 overflow-hidden">
                    <ImageWithFallback
                      src={t.image}
                      alt={t.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-sm group-hover:text-primary transition-colors leading-snug">
                      {t.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <Link to="/explore" className="inline-block mt-10 text-sm text-primary hover:underline">
          ← All Explore Topics
        </Link>
      </div>
    </div>
  );
}

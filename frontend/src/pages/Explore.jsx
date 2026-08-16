import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TOPICS } from "../data/exploreTopics";
import { IMAGES } from "../utils/images";
import ImageWithFallback from "../components/ui/ImageWithFallback";

export default function Explore() {
  return (
    <div>
      <section className="relative py-28 md:py-36 overflow-hidden">
        <img src={IMAGES.heroSlide1} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/85" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">EXPLORE</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight">
            IDEAS WORTH <span className="text-primary">TRAINING FOR.</span>
          </h1>
          <p className="mt-4 text-text-muted text-lg">
            Editorial reads on functional fitness, strength, mindset, and the culture that makes
            training stick — inspired by the CrossFit-style approach to fitness, built our own way.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[280px]">
          {TOPICS.map((t) => (
            <Link
              key={t.slug}
              to={`/explore/${t.slug}`}
              className={`relative rounded-xl overflow-hidden group block ${
                t.size === "large" ? "lg:col-span-2" : ""
              }`}
            >
              <ImageWithFallback
                src={t.image}
                alt={t.title}
                className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                iconSize={32}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                <p className="text-primary font-semibold tracking-[0.2em] text-xs mb-2">{t.tag}</p>
                <h3 className={`font-display leading-tight ${t.size === "large" ? "text-3xl" : "text-2xl"}`}>
                  {t.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted max-w-md line-clamp-2">{t.excerpt}</p>
                <span className="mt-4 flex items-center gap-1.5 text-xs text-primary font-semibold w-fit opacity-0 group-hover:opacity-100 transition-opacity">
                  Read More <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

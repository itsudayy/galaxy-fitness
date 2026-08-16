import { Link } from "react-router-dom";
import { ARTICLES, CATEGORIES as NEWS_CATEGORIES } from "../../data/newsArticles";
import { TOPICS } from "../../data/exploreTopics";
import ImageWithFallback from "../ui/ImageWithFallback";

const NEWS = ARTICLES.slice(0, 2).map((a) => ({
  tag: NEWS_CATEGORIES.find((c) => c.slug === a.category)?.label || a.category,
  title: a.title,
  image: a.image,
  to: `/news/${a.slug}`,
}));

const EXPLORE = TOPICS.slice(0, 2).map((t) => ({
  tag: t.tag,
  title: t.title,
  image: t.image,
  to: `/explore/${t.slug}`,
}));

function Card({ item }) {
  return (
    <Link to={item.to} className="group flex gap-4 items-center">
      <div className="h-20 w-20 shrink-0 rounded-lg overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt=""
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          iconSize={18}
        />
      </div>
      <div>
        <p className="text-xs text-primary font-semibold tracking-wide">{item.tag.toUpperCase()}</p>
        <p className="text-sm mt-1 group-hover:text-primary transition-colors">{item.title}</p>
      </div>
    </Link>
  );
}

export default function NewsExplorePreview() {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6 grid gap-14 lg:grid-cols-2">
        <div>
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">NEWS</p>
          <h2 className="font-display text-3xl mb-8">STRENGTH SPORTS, WORLDWIDE.</h2>
          <div className="space-y-6">
            {NEWS.map((item) => (
              <Card key={item.title} item={item} />
            ))}
          </div>
          <Link to="/news" className="inline-block mt-6 text-sm text-primary hover:underline">
            All news →
          </Link>
        </div>

        <div>
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">EXPLORE</p>
          <h2 className="font-display text-3xl mb-8">IDEAS WORTH TRAINING FOR.</h2>
          <div className="space-y-6">
            {EXPLORE.map((item) => (
              <Card key={item.title} item={item} />
            ))}
          </div>
          <Link to="/explore" className="inline-block mt-6 text-sm text-primary hover:underline">
            Explore more →
          </Link>
        </div>
      </div>
    </section>
  );
}

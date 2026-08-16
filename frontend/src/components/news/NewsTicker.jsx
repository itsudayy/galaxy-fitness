import { TICKER } from "../../data/newsArticles";

// CSS-only marquee: track holds two copies of the headline list back-to-back
// and animates -50% so the loop is seamless with no JS/state involved.
export default function NewsTicker() {
  const headlines = [...TICKER, ...TICKER];

  return (
    <div className="border-y border-primary/30 bg-ink overflow-hidden">
      <div className="flex items-stretch">
        <div className="shrink-0 flex items-center gap-2 bg-primary px-4 py-2.5 z-10">
          <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
          <span className="text-xs font-semibold tracking-widest text-white whitespace-nowrap">
            BREAKING
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="ticker-track flex items-center gap-10 py-2.5 pl-10 whitespace-nowrap w-max">
            {headlines.map((headline, i) => (
              <span key={i} className="flex items-center gap-10 text-sm text-text-muted">
                {headline}
                <span className="text-primary">●</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .ticker-track {
          animation: ticker-scroll 40s linear infinite;
        }
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ticker-track { animation: none; }
        }
      `}</style>
    </div>
  );
}

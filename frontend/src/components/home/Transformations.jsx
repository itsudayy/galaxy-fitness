import { IMAGES } from "../../utils/images";

const STORIES = [
  {
    name: "Daniela R.",
    quote:
      "I walked in nervous and out of shape. Six months later I'm stronger than I've ever been — and I actually look forward to training.",
    image: IMAGES.athlete1,
  },
  {
    name: "Marcus T.",
    quote:
      "My coach scaled every workout to where I was, not where I wished I was. That made all the difference.",
    image: IMAGES.athlete2,
  },
  {
    name: "Priya K.",
    quote:
      "The nutrition guidance paired with daily sessions completely changed how I think about fitness.",
    image: IMAGES.athlete3,
  },
];

export default function Transformations() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
          MEMBER STORIES
        </p>
        <h2 className="font-display text-4xl md:text-5xl">MORE THAN A WORKOUT.</h2>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {STORIES.map((s) => (
          <div key={s.name} className="rounded-xl border border-border bg-surface overflow-hidden">
            <div className="h-56 overflow-hidden">
              <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
            </div>
            <div className="p-6">
              <p className="text-text-muted text-sm leading-relaxed">"{s.quote}"</p>
              <p className="mt-4 font-display text-lg">{s.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

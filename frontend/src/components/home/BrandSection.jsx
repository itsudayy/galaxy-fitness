import { Dumbbell, Users, HeartPulse, Trophy } from "lucide-react";

const PILLARS = [
  {
    icon: Dumbbell,
    title: "No Gimmicks",
    text: "Real training, measurable progress. Every program is built on proven methodology.",
  },
  {
    icon: Users,
    title: "Coached, Not Guessed",
    text: "Every session is guided by certified coaches who scale the work to you.",
  },
  {
    icon: HeartPulse,
    title: "Built Around You",
    text: "From equipment-only access to full 1-on-1 coaching — your plan, your pace.",
  },
  {
    icon: Trophy,
    title: "A Community That Shows Up",
    text: "Train alongside people who hold you accountable and celebrate every win.",
  },
];

export default function BrandSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-2xl">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">YOUR FITNESS</p>
        <h2 className="font-display text-4xl md:text-5xl leading-tight">
          FITNESS ISN'T A DESTINATION. <span className="text-primary">IT'S HOW YOU LIVE.</span>
        </h2>
        <p className="mt-4 text-text-muted text-lg">
          Galaxy Fitness brings together expert coaching, honest programming, and a community
          that never lets you train alone.
        </p>
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-xl border border-border bg-surface p-6">
            <Icon className="text-primary" size={28} />
            <h3 className="mt-4 font-display text-xl">{title}</h3>
            <p className="mt-2 text-sm text-text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

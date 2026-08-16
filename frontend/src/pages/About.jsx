import { Link } from "react-router-dom";
import { MapPin, Clock, Dumbbell, Users, Trophy } from "lucide-react";
import { IMAGES } from "../utils/images";
import Button from "../components/ui/Button";

const EXPECT = [
  {
    icon: Dumbbell,
    title: "Real Programming",
    text: "No cookie-cutter routines — every plan is built around your goals, honestly assessed and adjusted as you progress.",
  },
  {
    icon: Users,
    title: "Coaches Who Show Up",
    text: "Certified trainers who know your name, track your form, and are invested in your results — not just your membership fee.",
  },
  {
    icon: Trophy,
    title: "A Community That Pushes You",
    text: "Group classes, events, and a floor culture where showing up consistently is celebrated, not just personal records.",
  },
];

const HOURS = [
  { day: "Monday – Friday", time: "5:00 AM – 11:00 PM" },
  { day: "Saturday", time: "6:00 AM – 9:00 PM" },
  { day: "Sunday", time: "7:00 AM – 8:00 PM" },
];

export default function About() {
  return (
    <div>
      <section className="relative py-28 md:py-36 overflow-hidden">
        <img src={IMAGES.gymInterior} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">ABOUT US</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight">
            WHAT IS <span className="text-primary">GALAXY FITNESS?</span>
          </h1>
          <p className="mt-6 text-text-muted text-lg">
            Premium coaching, honest programming, and a community that shows up. We built Galaxy
            Fitness for people who want real results, not just a place to swipe a membership card.
          </p>
        </div>
      </section>

      <section id="expect" className="py-24 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">GETTING STARTED</p>
            <h2 className="font-display text-4xl md:text-5xl">WHAT TO EXPECT.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {EXPECT.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-border bg-surface p-6">
                <Icon size={24} className="text-primary" />
                <h3 className="font-display text-xl mt-4">{title}</h3>
                <p className="text-sm text-text-muted mt-2">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="py-24 bg-surface scroll-mt-20">
        <div className="mx-auto max-w-5xl px-6 grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">VISIT US</p>
            <h2 className="font-display text-4xl mb-6">FIND US.</h2>
            <div className="flex items-start gap-3 mb-4">
              <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
              <p className="text-text-muted">
                412 Ironforge Avenue, Suite 3<br />Austin, TX 78701
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={18} className="text-primary mt-0.5 shrink-0" />
              <div className="space-y-1">
                {HOURS.map((h) => (
                  <p key={h.day} className="text-text-muted text-sm">
                    <span className="text-text">{h.day}</span> — {h.time}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden h-64 md:h-full">
            <img src={IMAGES.gymEquipment} alt="Galaxy Fitness gym floor" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 text-center">
        <h2 className="font-display text-3xl md:text-4xl">READY TO GET STARTED?</h2>
        <Button as={Link} to="/signup" className="mt-8">
          Join Now
        </Button>
      </section>
    </div>
  );
}

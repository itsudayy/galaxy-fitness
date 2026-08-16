import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IMAGES } from "../../utils/images";
import Button from "../ui/Button";

const SLIDES = [
  {
    image: IMAGES.heroSlide1,
    eyebrow: "TRAIN WITH PURPOSE",
    headline: "STRENGTH IS BUILT HERE.",
    sub: "World-class coaching, premium facilities, and a community that pushes you further.",
  },
  {
    image: IMAGES.heroSlide2,
    eyebrow: "PERSONALIZED FOR YOU",
    headline: "YOUR GOALS. YOUR PLAN.",
    sub: "Take a free fitness assessment and get a program recommendation built around you.",
  },
  {
    image: IMAGES.heroSlide3,
    eyebrow: "JOIN THE MOVEMENT",
    headline: "EVERY REP COUNTS.",
    sub: "Group classes, 1-on-1 coaching, and everything in between — find your program today.",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-[88vh] min-h-[560px] overflow-hidden">
      {SLIDES.map((slide, i) => (
        <div
          key={slide.headline}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
        </div>
      ))}

      <div className="relative z-10 h-full mx-auto max-w-7xl px-6 flex flex-col justify-end pb-24">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
          {SLIDES[index].eyebrow}
        </p>
        <h1 className="font-display text-6xl md:text-8xl leading-[0.95] max-w-3xl">
          {SLIDES[index].headline}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-text-muted">{SLIDES[index].sub}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button as={Link} to="/signup">
            Join Now
          </Button>
          <Button as={Link} to="/membership" variant="outline">
            Find Your Program
          </Button>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 z-10 flex gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.headline}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-8 bg-primary" : "w-4 bg-white/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

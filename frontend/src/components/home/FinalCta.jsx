import { Link } from "react-router-dom";
import { IMAGES } from "../../utils/images";
import Button from "../ui/Button";

export default function FinalCta() {
  return (
    <section className="relative py-32 overflow-hidden">
      <img src={IMAGES.ctaBand} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/80" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-5xl md:text-6xl leading-tight">
          YOUR STRONGEST SELF <span className="text-primary">IS WAITING.</span>
        </h2>
        <p className="mt-4 text-text-muted text-lg">
          Join Galaxy Fitness today — no pressure, no gimmicks, just real training.
        </p>
        <Button as={Link} to="/signup" className="mt-8">
          Join Now
        </Button>
      </div>
    </section>
  );
}

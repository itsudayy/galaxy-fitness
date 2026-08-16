import { Link } from "react-router-dom";
import { IMAGES } from "../../utils/images";
import Button from "../ui/Button";

export default function BmiCta() {
  return (
    <section className="relative py-28 overflow-hidden">
      <img src={IMAGES.gymEquipment} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/85" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
          NOT SURE WHERE TO START?
        </p>
        <h2 className="font-display text-4xl md:text-5xl leading-tight">
          GET A FREE FITNESS RECOMMENDATION.
        </h2>
        <p className="mt-4 text-text-muted text-lg">
          Answer a few quick questions — age, height, weight, and your goals — and we'll suggest
          a package that fits. Totally optional, and just a starting point, not a diagnosis.
        </p>
        <Button as={Link} to="/assessment" className="mt-8">
          Take the Free Assessment
        </Button>
      </div>
    </section>
  );
}

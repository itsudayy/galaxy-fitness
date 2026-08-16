import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { fetchTrainers } from "../../services/trainerHireService";
import Button from "../ui/Button";
import ImageWithFallback from "../ui/ImageWithFallback";

export default function TrainersPreview() {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    fetchTrainers()
      .then((data) => setTrainers(data.slice(0, 4)))
      .catch(() => setTrainers([]));
  }, []);

  if (trainers.length === 0) return null;

  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
              PERSONAL TRAINERS
            </p>
            <h2 className="font-display text-4xl md:text-5xl">TRAIN 1-ON-1.</h2>
          </div>
          <Link to="/trainers" className="text-sm text-primary hover:underline">
            Meet all trainers →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t) => (
            <Link
              key={t._id}
              to={`/trainers/${t._id}`}
              className="rounded-xl overflow-hidden border border-border bg-ink group block"
            >
              <div className="h-56 overflow-hidden">
                <ImageWithFallback
                  src={t.photoUrl}
                  alt={t.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl">{t.name}</h3>
                <p className="text-sm text-text-muted mt-1">{t.specialization}</p>
                <div className="flex items-center gap-1 mt-3 text-sm">
                  <Star size={14} className="text-accent fill-accent" />
                  {t.rating}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button as={Link} to="/trainers" variant="outline">
            Hire a Trainer
          </Button>
        </div>
      </div>
    </section>
  );
}

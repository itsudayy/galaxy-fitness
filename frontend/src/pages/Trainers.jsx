import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { fetchTrainers } from "../services/trainerHireService";
import ImageWithFallback from "../components/ui/ImageWithFallback";

export default function Trainers() {
  const [trainers, setTrainers] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTrainers()
      .then(setTrainers)
      .catch(() => setError("Couldn't load trainers. Please try again."));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
          PERSONAL TRAINERS
        </p>
        <h1 className="font-display text-5xl md:text-6xl">TRAIN 1-ON-1.</h1>
        <p className="mt-4 text-text-muted">
          Browse our coaches and request the one who fits your goals.
        </p>
      </div>

      {error && <p className="text-center text-primary">{error}</p>}
      {!error && trainers === null && (
        <p className="text-center text-text-muted">Loading trainers...</p>
      )}
      {trainers && trainers.length === 0 && (
        <p className="text-center text-text-muted">No trainers are available right now.</p>
      )}

      {trainers && trainers.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t) => (
            <Link
              key={t._id}
              to={`/trainers/${t._id}`}
              className="rounded-xl overflow-hidden border border-border bg-surface group block"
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
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-text-muted">{t.experienceYears} yrs experience</span>
                  <span className="flex items-center gap-1 text-sm">
                    <Star size={14} className="text-accent fill-accent" />
                    {t.rating}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

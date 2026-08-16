import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Clock, CheckCircle2, Users } from "lucide-react";
import { fetchClasses, enrollInClass, fetchMyEnrollments } from "../services/classService";
import { useAuth } from "../context/AuthContext";
import ImageWithFallback from "../components/ui/ImageWithFallback";
import ComingSoonModal from "../components/ui/ComingSoonModal";
import Button from "../components/ui/Button";

export default function Classes() {
  const { firebaseUser } = useAuth();
  const navigate = useNavigate();

  const [classes, setClasses] = useState(null);
  const [enrolledIds, setEnrolledIds] = useState(new Set());
  const [error, setError] = useState("");
  const [enrollingId, setEnrollingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  function load() {
    fetchClasses()
      .then(setClasses)
      .catch(() => setError("Couldn't load classes."));

    if (firebaseUser) {
      fetchMyEnrollments()
        .then((data) => setEnrolledIds(new Set(data.map((e) => e.classId?._id))))
        .catch(() => {});
    }
  }

  useEffect(load, [firebaseUser]); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleEnroll(cls) {
    if (!firebaseUser) {
      navigate("/login", { state: { from: "/classes" } });
      return;
    }
    if (cls.price > 0) {
      setModalOpen(true);
      return;
    }
    setEnrollingId(cls._id);
    setError("");
    try {
      await enrollInClass(cls._id);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't enroll.");
    } finally {
      setEnrollingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">CLASSES</p>
        <h1 className="font-display text-5xl md:text-6xl">FIND YOUR CLASS.</h1>
        <p className="mt-4 text-text-muted">
          Free classes enroll instantly. Paid classes are opening soon.
        </p>
      </div>

      {error && <p className="text-center text-primary mb-6">{error}</p>}
      {!error && classes === null && <p className="text-center text-text-muted">Loading...</p>}
      {classes && classes.length === 0 && (
        <p className="text-center text-text-muted">No classes are available right now.</p>
      )}

      {classes && classes.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {classes.map((cls) => {
            const isEnrolled = enrolledIds.has(cls._id);
            const isFree = cls.price === 0;
            return (
              <div key={cls._id} className="rounded-xl overflow-hidden border border-border bg-surface">
                <div className="h-44 overflow-hidden">
                  <ImageWithFallback
                    src={cls.image}
                    alt={cls.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl">{cls.name}</h3>
                    <span
                      className={`shrink-0 text-[10px] uppercase tracking-widest rounded-full px-2 py-0.5 border ${
                        isFree
                          ? "text-primary border-primary/30 bg-primary/10"
                          : "text-accent border-accent/30 bg-accent/10"
                      }`}
                    >
                      {isFree ? "Free" : `$${cls.price}`}
                    </span>
                  </div>
                  <p className="text-sm text-text-muted mt-2">{cls.description}</p>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} /> {cls.durationMinutes} min
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users size={12} /> {cls.coach}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted mt-1">{cls.schedule}</p>

                  {isEnrolled ? (
                    <div className="mt-5 flex items-center gap-2 text-primary font-semibold text-sm">
                      <CheckCircle2 size={18} />
                      Enrolled
                    </div>
                  ) : (
                    <Button
                      onClick={() => handleEnroll(cls)}
                      disabled={enrollingId === cls._id}
                      variant={isFree ? "primary" : "outline"}
                      className="mt-5 w-full"
                    >
                      {enrollingId === cls._id
                        ? "Enrolling..."
                        : isFree
                          ? "Enroll"
                          : `Enroll — $${cls.price}`}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ComingSoonModal open={modalOpen} onClose={() => setModalOpen(false)} title="Class Payment Coming Soon" />
    </div>
  );
}

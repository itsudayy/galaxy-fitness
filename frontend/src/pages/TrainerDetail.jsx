import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Star, BadgeCheck, Clock, CheckCircle2, XCircle } from "lucide-react";
import { fetchTrainerDetail, createHireRequest } from "../services/trainerHireService";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import ImageWithFallback from "../components/ui/ImageWithFallback";

const STATUS_UI = {
  pending: { icon: Clock, text: "Request Pending", className: "text-accent" },
  accepted: { icon: CheckCircle2, text: "This Is Your Trainer", className: "text-primary" },
  rejected: { icon: XCircle, text: "Request Declined", className: "text-text-muted" },
};

export default function TrainerDetail() {
  const { id } = useParams();
  const { firebaseUser } = useAuth();
  const navigate = useNavigate();

  const [trainer, setTrainer] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState("");

  function load() {
    fetchTrainerDetail(id)
      .then(setTrainer)
      .catch((err) => setError(err.response?.data?.message || "Couldn't load this trainer."));
  }

  useEffect(load, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleRequest() {
    if (!firebaseUser) {
      navigate("/login", { state: { from: `/trainers/${id}` } });
      return;
    }
    setSubmitting(true);
    setActionError("");
    try {
      await createHireRequest(id);
      load();
    } catch (err) {
      setActionError(err.response?.data?.message || "Couldn't send that request.");
    } finally {
      setSubmitting(false);
    }
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-28 text-center">
        <p className="text-primary">{error}</p>
        <Button as={Link} to="/trainers" variant="outline" className="mt-6">
          Back to Trainers
        </Button>
      </div>
    );
  }

  if (!trainer) {
    return <p className="text-center text-text-muted py-28">Loading...</p>;
  }

  const statusInfo = trainer.myRequestStatus ? STATUS_UI[trainer.myRequestStatus] : null;
  const canRequest = !firebaseUser || trainer.myRequestStatus === null || trainer.myRequestStatus === "rejected";

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid md:grid-cols-[320px_1fr] gap-10">
        <div>
          <div className="rounded-xl overflow-hidden border border-border">
            <ImageWithFallback
              src={trainer.photoUrl}
              alt={trainer.name}
              className="w-full h-80 object-cover"
              iconSize={40}
            />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Star size={16} className="text-accent fill-accent" />
            <span className="text-sm">{trainer.rating} rating</span>
          </div>
        </div>

        <div>
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-2">
            {trainer.specialization.toUpperCase()}
          </p>
          <h1 className="font-display text-4xl md:text-5xl">{trainer.name}</h1>
          <p className="text-text-muted mt-2">{trainer.experienceYears} years of experience</p>

          <p className="mt-6 text-text-muted leading-relaxed">{trainer.bio}</p>

          {trainer.certifications?.length > 0 && (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest text-text-muted mb-2">
                Certifications
              </p>
              <div className="flex flex-wrap gap-2">
                {trainer.certifications.map((c) => (
                  <span
                    key={c}
                    className="flex items-center gap-1.5 text-xs rounded-full border border-border px-3 py-1.5"
                  >
                    <BadgeCheck size={14} className="text-primary" />
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 rounded-xl border border-border bg-surface p-6">
            {statusInfo && trainer.myRequestStatus !== "rejected" ? (
              <div className={`flex items-center gap-2 font-semibold ${statusInfo.className}`}>
                <statusInfo.icon size={20} />
                {statusInfo.text}
              </div>
            ) : (
              <>
                {trainer.myRequestStatus === "rejected" && (
                  <p className="text-sm text-text-muted mb-3">
                    Your previous request was declined. You're welcome to request again.
                  </p>
                )}
                <Button onClick={handleRequest} disabled={submitting || !canRequest}>
                  {submitting
                    ? "Sending..."
                    : firebaseUser
                      ? "Request This Trainer"
                      : "Log In to Request This Trainer"}
                </Button>
              </>
            )}
            {actionError && <p className="mt-3 text-sm text-primary">{actionError}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

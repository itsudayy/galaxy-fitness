import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Activity,
  Users,
  CalendarClock,
  GraduationCap,
  ArrowRight,
  Check,
  Clock,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { fetchMyMemberships } from "../../services/membershipService";
import { fetchMyHireRequests } from "../../services/trainerHireService";
import { fetchMyEnrollments } from "../../services/classService";
import { fetchMyCourseEnrollments } from "../../services/courseService";
import { featureLabel } from "../../utils/featureLabels";
import Button from "../../components/ui/Button";
import ImageWithFallback from "../../components/ui/ImageWithFallback";

const STATUS_STYLE = {
  active: "bg-primary/15 text-primary border-primary/30",
  expired: "bg-border text-text-muted border-border",
  cancelled: "bg-border text-text-muted border-border",
};

const CATEGORY_COLOR = {
  underweight: "text-accent",
  normal: "text-primary",
  overweight: "text-accent",
  obese: "text-primary",
};

function SectionCard({ icon: Icon, title, children }) {
  return (
    <section className="rounded-xl border border-border bg-surface p-6">
      <div className="flex items-center gap-2 mb-5">
        <Icon size={18} className="text-primary" />
        <h2 className="font-display text-xl tracking-wide">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function EmptyState({ text, to, cta }) {
  return (
    <div className="text-center py-6">
      <p className="text-text-muted text-sm mb-4">{text}</p>
      <Button as={Link} to={to} variant="outline" className="!py-2 !px-5 text-sm">
        {cta}
      </Button>
    </div>
  );
}

export default function MemberDashboard() {
  const { profile, refreshProfile } = useAuth();
  const [memberships, setMemberships] = useState(null);
  const [hireRequests, setHireRequests] = useState(null);
  const [enrollments, setEnrollments] = useState(null);
  const [courseEnrollments, setCourseEnrollments] = useState(null);

  useEffect(() => {
    refreshProfile?.();
    fetchMyMemberships()
      .then(setMemberships)
      .catch(() => setMemberships([]));
    fetchMyHireRequests()
      .then(setHireRequests)
      .catch(() => setHireRequests([]));
    fetchMyEnrollments()
      .then(setEnrollments)
      .catch(() => setEnrollments([]));
    fetchMyCourseEnrollments()
      .then(setCourseEnrollments)
      .catch(() => setCourseEnrollments([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeMemberships = (memberships || []).filter((m) => m.status === "active");
  const bmi = profile?.bmiProfile;

  const acceptedTrainers = (hireRequests || []).filter((r) => r.status === "accepted");
  const pendingTrainers = (hireRequests || []).filter((r) => r.status === "pending");

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-display text-4xl mb-1">
        Welcome back, <span className="text-primary">{profile?.name}</span>
      </h1>
      <p className="text-text-muted mb-10">Here's where things stand.</p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <SectionCard icon={Package} title="Membership & Packages">
          {memberships === null ? (
            <p className="text-sm text-text-muted">Loading...</p>
          ) : activeMemberships.length === 0 ? (
            <EmptyState
              text="You don't have an active membership or package yet."
              to="/membership"
              cta="Browse Plans"
            />
          ) : (
            <div className="space-y-4">
              {activeMemberships.map((m) => (
                <div key={m._id} className="rounded-lg border border-border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-lg">{m.name}</p>
                      <p className="text-xs text-text-muted capitalize">{m.refType}</p>
                    </div>
                    <span
                      className={`text-[10px] uppercase tracking-widest border rounded-full px-2 py-0.5 shrink-0 ${STATUS_STYLE[m.status]}`}
                    >
                      {m.status}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted mt-3">
                    ${m.price} · valid through {new Date(m.endDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
              <Link
                to="/membership"
                className="flex items-center gap-1 text-sm text-primary hover:underline w-fit"
              >
                Browse more <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </SectionCard>

        <SectionCard icon={Activity} title="Fitness Assessment">
          {!bmi?.assessedAt ? (
            <EmptyState
              text="Take the free assessment to get a personalized package recommendation."
              to="/assessment"
              cta="Take Assessment"
            />
          ) : (
            <div>
              <div className="flex items-baseline gap-3">
                <p className="font-display text-4xl">{bmi.bmi}</p>
                <p className={`font-semibold uppercase text-sm tracking-wide ${CATEGORY_COLOR[bmiCategoryOf(bmi.bmi)]}`}>
                  {bmiCategoryOf(bmi.bmi)}
                </p>
              </div>
              <p className="text-xs text-text-muted mt-1">
                Assessed {new Date(bmi.assessedAt).toLocaleDateString()}
              </p>

              {bmi.recommendedPackage && (
                <div className="mt-4 rounded-lg border border-primary/30 bg-ink p-4">
                  <p className="text-[10px] text-primary font-semibold tracking-widest mb-1">
                    RECOMMENDED
                  </p>
                  <p className="font-display text-lg">{bmi.recommendedPackage.name}</p>
                  <ul className="mt-2 space-y-1">
                    {bmi.recommendedPackage.features?.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-1.5 text-xs text-text-muted">
                        <Check size={12} className="text-primary shrink-0" />
                        {featureLabel(f)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Link
                to="/assessment"
                className="flex items-center gap-1 text-sm text-primary hover:underline w-fit mt-4"
              >
                Retake assessment <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </SectionCard>

        <SectionCard icon={Users} title="Personal Trainer">
          {hireRequests === null ? (
            <p className="text-sm text-text-muted">Loading...</p>
          ) : acceptedTrainers.length > 0 ? (
            <div className="space-y-4">
              {acceptedTrainers.map((r) => (
                <div key={r._id} className="flex items-center gap-3 rounded-lg border border-border p-4">
                  <ImageWithFallback
                    src={r.trainerId?.photoUrl}
                    alt={r.trainerId?.name}
                    className="h-12 w-12 rounded-full object-cover shrink-0"
                    iconSize={16}
                  />
                  <div>
                    <p className="font-display text-lg leading-tight">{r.trainerId?.name}</p>
                    <p className="text-xs text-text-muted">{r.trainerId?.specialization}</p>
                  </div>
                </div>
              ))}
              <Link
                to="/trainers"
                className="flex items-center gap-1 text-sm text-primary hover:underline w-fit"
              >
                Hire another trainer <ArrowRight size={14} />
              </Link>
            </div>
          ) : pendingTrainers.length > 0 ? (
            <div className="space-y-3">
              {pendingTrainers.map((r) => (
                <div
                  key={r._id}
                  className="flex items-center gap-3 rounded-lg border border-border p-4"
                >
                  <ImageWithFallback
                    src={r.trainerId?.photoUrl}
                    alt={r.trainerId?.name}
                    className="h-10 w-10 rounded-full object-cover shrink-0"
                    iconSize={14}
                  />
                  <div className="flex-1">
                    <p className="text-sm">{r.trainerId?.name}</p>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-accent border border-accent/30 bg-accent/15 rounded-full px-2 py-0.5">
                    <Clock size={10} />
                    Pending
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              text="You haven't requested a personal trainer yet."
              to="/trainers"
              cta="Browse Trainers"
            />
          )}
        </SectionCard>

        <SectionCard icon={CalendarClock} title="My Classes">
          {enrollments === null ? (
            <p className="text-sm text-text-muted">Loading...</p>
          ) : enrollments.length === 0 ? (
            <EmptyState
              text="You haven't enrolled in any classes yet."
              to="/classes"
              cta="Browse Classes"
            />
          ) : (
            <div className="space-y-3">
              {enrollments.map((e) => (
                <div key={e._id} className="rounded-lg border border-border p-4">
                  <p className="text-sm font-medium">{e.classId?.name}</p>
                  <p className="text-xs text-text-muted mt-1">{e.classId?.schedule}</p>
                </div>
              ))}
              <Link
                to="/classes"
                className="flex items-center gap-1 text-sm text-primary hover:underline w-fit"
              >
                Browse more classes <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </SectionCard>

        <SectionCard icon={GraduationCap} title="Course Progress">
          {courseEnrollments === null ? (
            <p className="text-sm text-text-muted">Loading...</p>
          ) : courseEnrollments.length === 0 ? (
            <EmptyState
              text="You haven't enrolled in any courses yet."
              to="/courses"
              cta="Browse Courses"
            />
          ) : (
            <div className="space-y-3">
              {courseEnrollments.map((e) => (
                <div
                  key={e._id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border p-4"
                >
                  <p className="text-sm font-medium">{e.courseId?.title}</p>
                  <span
                    className={`text-[10px] uppercase tracking-widest border rounded-full px-2 py-0.5 shrink-0 ${
                      e.progress === "completed"
                        ? "bg-primary/15 text-primary border-primary/30"
                        : "bg-accent/15 text-accent border-accent/30"
                    }`}
                  >
                    {e.progress}
                  </span>
                </div>
              ))}
              <Link
                to="/courses"
                className="flex items-center gap-1 text-sm text-primary hover:underline w-fit"
              >
                Browse more courses <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
}

function bmiCategoryOf(bmi) {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "normal";
  if (bmi < 30) return "overweight";
  return "obese";
}

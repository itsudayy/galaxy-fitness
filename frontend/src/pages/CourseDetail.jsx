import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { GraduationCap, Clock, User, MapPin, CheckCircle2 } from "lucide-react";
import {
  fetchCourseBySlug,
  enrollInCourse,
  completeEnrollment,
  fetchMyCourseEnrollments,
} from "../services/courseService";
import { useAuth } from "../context/AuthContext";
import ImageWithFallback from "../components/ui/ImageWithFallback";
import Button from "../components/ui/Button";

export default function CourseDetail() {
  const { slug } = useParams();
  const { firebaseUser } = useAuth();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function load() {
    fetchCourseBySlug(slug)
      .then((c) => {
        setCourse(c);
        if (firebaseUser) {
          fetchMyCourseEnrollments()
            .then((list) => {
              const mine = list.find((e) => e.courseId?._id === c._id);
              setEnrollment(mine || null);
            })
            .catch(() => {});
        }
      })
      .catch((err) => setError(err.response?.data?.message || "Couldn't load this course."));
  }

  useEffect(load, [slug, firebaseUser]); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleEnroll() {
    if (!firebaseUser) {
      navigate("/login", { state: { from: `/courses/${slug}` } });
      return;
    }
    setSubmitting(true);
    setActionError("");
    try {
      await enrollInCourse(course._id);
      load();
    } catch (err) {
      setActionError(err.response?.data?.message || "Couldn't enroll.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleComplete() {
    setSubmitting(true);
    setActionError("");
    try {
      await completeEnrollment(enrollment._id);
      load();
    } catch (err) {
      setActionError(err.response?.data?.message || "Couldn't update progress.");
    } finally {
      setSubmitting(false);
    }
  }

  if (error) {
    return (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <p className="text-primary">{error}</p>
        <Button as={Link} to="/courses" variant="outline" className="mt-6">
          Back to Courses
        </Button>
      </div>
    );
  }

  if (!course) {
    return <p className="text-center text-text-muted py-28">Loading...</p>;
  }

  return (
    <div>
      <section className="relative h-[42vh] min-h-[320px] overflow-hidden">
        <ImageWithFallback
          src={course.image}
          alt={course.title}
          className="absolute inset-0 h-full w-full object-cover"
          iconSize={40}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative z-10 h-full mx-auto max-w-4xl px-6 flex flex-col justify-end pb-10">
          <div className="flex items-center gap-2 mb-3">
            <GraduationCap size={16} className="text-primary" />
            <p className="text-primary font-semibold tracking-[0.2em] text-sm">
              LEVEL {course.level} CERTIFICATE
            </p>
          </div>
          <h1 className="font-display text-4xl md:text-6xl leading-[0.95]">{course.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="flex flex-wrap gap-6 text-sm text-text-muted mb-8">
          <span className="flex items-center gap-2">
            <Clock size={16} /> {course.duration}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={16} /> {course.format}
          </span>
          <span className="flex items-center gap-2">
            <User size={16} /> {course.instructor}
          </span>
        </div>

        <p className="text-lg text-text-muted leading-relaxed">{course.description}</p>

        {course.whatYoullLearn?.length > 0 && (
          <div className="mt-10">
            <h2 className="font-display text-2xl mb-4">What You'll Learn</h2>
            <ul className="space-y-3">
              {course.whatYoullLearn.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-text-muted">
                  <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-12 rounded-xl border border-border bg-surface p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-text-muted mb-1">
                Course Price
              </p>
              <p className="font-display text-4xl">${course.price}</p>
            </div>

            {enrollment?.progress === "completed" ? (
              <div className="flex items-center gap-2 text-primary font-semibold">
                <CheckCircle2 size={20} />
                Completed
              </div>
            ) : enrollment?.progress === "enrolled" ? (
              <Button onClick={handleComplete} disabled={submitting} variant="outline">
                {submitting ? "Updating..." : "Mark as Complete"}
              </Button>
            ) : (
              <Button onClick={handleEnroll} disabled={submitting}>
                {submitting ? "Enrolling..." : firebaseUser ? "Enroll" : "Log In to Enroll"}
              </Button>
            )}
          </div>
          {actionError && <p className="mt-3 text-sm text-primary">{actionError}</p>}
        </div>
      </div>
    </div>
  );
}

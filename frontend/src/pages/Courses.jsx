import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Clock, User } from "lucide-react";
import { fetchCourses } from "../services/courseService";
import ImageWithFallback from "../components/ui/ImageWithFallback";

export default function Courses() {
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCourses()
      .then(setCourses)
      .catch(() => setError("Couldn't load courses."));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
          EDUCATION & COURSES
        </p>
        <h1 className="font-display text-5xl md:text-6xl">LEARN TO COACH.</h1>
        <p className="mt-4 text-text-muted">
          Certificate courses built around real coaching skills, not just theory.
        </p>
      </div>

      {error && <p className="text-center text-primary">{error}</p>}
      {!error && courses === null && <p className="text-center text-text-muted">Loading...</p>}
      {courses && courses.length === 0 && (
        <p className="text-center text-text-muted">No courses are available right now.</p>
      )}

      {courses && courses.length > 0 && (
        <div className="grid gap-8 md:grid-cols-2">
          {courses.map((c) => (
            <Link
              key={c._id}
              to={`/courses/${c.slug}`}
              className="relative h-80 rounded-xl overflow-hidden group block"
            >
              <ImageWithFallback
                src={c.image}
                alt={c.title}
                className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <div className="flex items-center gap-2 mb-2">
                  <GraduationCap size={14} className="text-primary" />
                  <p className="text-primary font-semibold tracking-[0.2em] text-xs">
                    LEVEL {c.level}
                  </p>
                </div>
                <h3 className="font-display text-3xl">{c.title}</h3>
                <p className="mt-2 text-sm text-text-muted max-w-md line-clamp-2">
                  {c.description}
                </p>
                <div className="flex items-center gap-4 mt-4 text-xs text-text-muted">
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} /> {c.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User size={12} /> {c.instructor}
                  </span>
                  <span className="text-primary font-semibold">${c.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

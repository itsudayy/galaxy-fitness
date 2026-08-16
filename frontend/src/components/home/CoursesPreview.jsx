import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCourses } from "../../services/courseService";
import ImageWithFallback from "../ui/ImageWithFallback";
import Button from "../ui/Button";

export default function CoursesPreview() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses()
      .then(setCourses)
      .catch(() => setCourses([]));
  }, []);

  if (courses.length === 0) return null;

  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
              EDUCATION & COURSES
            </p>
            <h2 className="font-display text-4xl md:text-5xl">LEARN TO COACH.</h2>
          </div>
          <Link to="/courses" className="text-sm text-primary hover:underline">
            All courses →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {courses.map((c) => (
            <div key={c._id} className="relative h-80 rounded-xl overflow-hidden group">
              <ImageWithFallback
                src={c.image}
                alt={c.title}
                className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <p className="text-primary font-semibold tracking-[0.2em] text-xs mb-2">
                  LEVEL {c.level}
                </p>
                <h3 className="font-display text-3xl">{c.title}</h3>
                <p className="mt-2 text-sm text-text-muted max-w-md line-clamp-2">
                  {c.description}
                </p>
                <Button as={Link} to={`/courses/${c.slug}`} variant="outline" className="mt-5 w-fit">
                  Explore Course
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

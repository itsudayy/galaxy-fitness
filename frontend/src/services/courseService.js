import api from "./api";

export async function fetchCourses() {
  const { data } = await api.get("/courses");
  return data;
}

export async function fetchCourseBySlug(slug) {
  const { data } = await api.get(`/courses/${slug}`);
  return data;
}

export async function enrollInCourse(courseId) {
  const { data } = await api.post("/courses/enroll", { courseId });
  return data;
}

export async function completeEnrollment(enrollmentId) {
  const { data } = await api.patch(`/courses/enrollments/${enrollmentId}/complete`);
  return data;
}

export async function fetchMyCourseEnrollments() {
  const { data } = await api.get("/courses/enrollments/me");
  return data;
}

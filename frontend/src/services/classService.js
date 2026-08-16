import api from "./api";

export async function fetchClasses() {
  const { data } = await api.get("/classes");
  return data;
}

export async function enrollInClass(classId) {
  const { data } = await api.post("/classes/enroll", { classId });
  return data;
}

export async function fetchMyEnrollments() {
  const { data } = await api.get("/classes/enrollments/me");
  return data;
}

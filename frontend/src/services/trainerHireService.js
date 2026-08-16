import api from "./api";

export async function fetchTrainers() {
  const { data } = await api.get("/trainers");
  return data;
}

export async function fetchTrainerDetail(id) {
  const { data } = await api.get(`/trainers/${id}`);
  return data;
}

export async function createHireRequest(trainerId) {
  const { data } = await api.post("/trainer-hires", { trainerId });
  return data;
}

export async function fetchMyHireRequests() {
  const { data } = await api.get("/trainer-hires/me");
  return data;
}

export async function fetchMyTrainees() {
  const { data } = await api.get("/trainer-hires/trainer/me");
  return data;
}

export async function respondToHireRequest(id, status) {
  const { data } = await api.patch(`/trainer-hires/${id}/respond`, { status });
  return data;
}

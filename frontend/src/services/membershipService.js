import api from "./api";

export async function fetchPlans() {
  const { data } = await api.get("/membership/plans");
  return data;
}

export async function fetchPackages() {
  const { data } = await api.get("/membership/packages");
  return data;
}

export async function getBmiRecommendation(payload) {
  const { data } = await api.post("/membership/bmi-recommend", payload);
  return data;
}

export async function fetchMyMemberships() {
  const { data } = await api.get("/membership/me");
  return data;
}

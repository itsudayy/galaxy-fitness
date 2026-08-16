import api from "./api";

export async function bootstrapAdmin(secret) {
  const { data } = await api.post(
    "/auth/bootstrap-admin",
    {},
    { headers: { "x-admin-secret": secret } }
  );
  return data;
}

export async function fetchStats() {
  const { data } = await api.get("/admin/stats");
  return data;
}

export async function fetchMembers() {
  const { data } = await api.get("/admin/members");
  return data;
}

export async function updateMemberRole(id, role) {
  const { data } = await api.patch(`/admin/members/${id}/role`, { role });
  return data;
}

function crudFor(resource) {
  return {
    list: async () => (await api.get(`/admin/${resource}`)).data,
    create: async (payload) => (await api.post(`/admin/${resource}`, payload)).data,
    update: async (id, payload) => (await api.put(`/admin/${resource}/${id}`, payload)).data,
    remove: async (id) => (await api.delete(`/admin/${resource}/${id}`)).data,
  };
}

export const plansAdmin = crudFor("plans");
export const packagesAdmin = crudFor("packages");
export const trainersAdmin = crudFor("trainers");
export const classesAdmin = crudFor("classes");
export const productsAdmin = crudFor("products");
export const coursesAdmin = crudFor("courses");

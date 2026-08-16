import api from "./api";

export async function fetchProducts(filters = {}) {
  const params = {};
  if (filters.category) params.category = filters.category;
  if (filters.minPrice !== undefined && filters.minPrice !== "") params.minPrice = filters.minPrice;
  if (filters.maxPrice !== undefined && filters.maxPrice !== "") params.maxPrice = filters.maxPrice;

  const { data } = await api.get("/products", { params });
  return data;
}

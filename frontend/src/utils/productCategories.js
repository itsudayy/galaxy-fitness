export const CATEGORY_LABELS = {
  shirts: "Shirts",
  shorts: "Shorts",
  belts: "Belts",
  bags: "Bags",
  bottles: "Bottles",
  grips: "Grips",
  accessories: "Accessories",
};

export const CATEGORY_OPTIONS = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}));

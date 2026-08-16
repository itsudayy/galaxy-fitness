import CrudSection from "../../components/admin/CrudSection";
import { productsAdmin } from "../../services/adminService";
import { CATEGORY_OPTIONS } from "../../utils/productCategories";

const fields = [
  { key: "name", label: "Name", type: "text", required: true },
  { key: "category", label: "Type", type: "select", options: CATEGORY_OPTIONS, required: true },
  { key: "price", label: "Price (USD)", type: "number", required: true, min: 0, step: "0.01" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "imageUrl", label: "Image URL", type: "text", placeholder: "https://..." },
  { key: "order", label: "Display order", type: "number", default: 0 },
  { key: "active", label: "Active (visible to public)", type: "checkbox", default: true },
];

const columns = [
  { key: "name", label: "Name" },
  { key: "category", label: "Type" },
  { key: "price", label: "Price", render: (p) => `$${p.price}` },
  { key: "active", label: "Active", render: (p) => (p.active ? "Yes" : "No") },
];

export default function ProductsManager() {
  return (
    <CrudSection
      title="Store Products"
      itemLabel="Product"
      fields={fields}
      columns={columns}
      api={productsAdmin}
    />
  );
}

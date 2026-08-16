import CrudSection from "../../components/admin/CrudSection";
import { packagesAdmin } from "../../services/adminService";
import { FEATURE_LABELS } from "../../utils/featureLabels";

const FEATURE_OPTIONS = Object.entries(FEATURE_LABELS).map(([value, label]) => ({
  value,
  label,
}));

const fields = [
  { key: "name", label: "Name", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea" },
  { key: "price", label: "Price (USD)", type: "number", required: true, min: 0, step: "0.01" },
  {
    key: "durationMonths",
    label: "Duration (months)",
    type: "number",
    required: true,
    min: 1,
    max: 60,
  },
  { key: "features", label: "Features", type: "multiselect", options: FEATURE_OPTIONS },
  { key: "image", label: "Image URL", type: "text", placeholder: "https://..." },
  { key: "order", label: "Display order", type: "number", default: 0 },
  { key: "active", label: "Active (visible to public)", type: "checkbox", default: true },
];

const columns = [
  { key: "name", label: "Name" },
  { key: "price", label: "Price", render: (p) => `$${p.price}` },
  { key: "durationMonths", label: "Duration", render: (p) => `${p.durationMonths}mo` },
  { key: "features", label: "Features", render: (p) => p.features?.length ?? 0 },
  { key: "active", label: "Active", render: (p) => (p.active ? "Yes" : "No") },
];

export default function PackagesManager() {
  return (
    <CrudSection
      title="Premium Packages"
      itemLabel="Package"
      fields={fields}
      columns={columns}
      api={packagesAdmin}
    />
  );
}

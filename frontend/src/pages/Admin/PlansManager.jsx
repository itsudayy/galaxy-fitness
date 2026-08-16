import CrudSection from "../../components/admin/CrudSection";
import { plansAdmin } from "../../services/adminService";

const fields = [
  { key: "name", label: "Name", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea" },
  { key: "tagline", label: "Tagline", type: "text", placeholder: "Best for consistency" },
  { key: "price", label: "Price (USD)", type: "number", required: true, min: 0, step: "0.01" },
  {
    key: "durationMonths",
    label: "Duration (months)",
    type: "number",
    required: true,
    min: 1,
    max: 60,
  },
  { key: "includesClasses", label: "Includes group classes", type: "checkbox" },
  { key: "featured", label: "Featured (shows the MOST POPULAR badge)", type: "checkbox" },
  { key: "order", label: "Display order", type: "number", default: 0 },
  { key: "active", label: "Active (visible to public)", type: "checkbox", default: true },
];

const columns = [
  { key: "name", label: "Name" },
  { key: "price", label: "Price", render: (p) => `$${p.price}` },
  { key: "durationMonths", label: "Duration", render: (p) => `${p.durationMonths}mo` },
  { key: "featured", label: "Featured", render: (p) => (p.featured ? "Yes" : "—") },
  { key: "active", label: "Active", render: (p) => (p.active ? "Yes" : "No") },
];

export default function PlansManager() {
  return (
    <CrudSection
      title="Membership Plans"
      itemLabel="Plan"
      fields={fields}
      columns={columns}
      api={plansAdmin}
    />
  );
}

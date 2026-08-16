import CrudSection from "../../components/admin/CrudSection";
import { trainersAdmin } from "../../services/adminService";

const fields = [
  { key: "name", label: "Name", type: "text", required: true },
  { key: "specialization", label: "Specialization", type: "text", required: true },
  { key: "bio", label: "Bio", type: "textarea", required: true },
  { key: "photoUrl", label: "Photo URL", type: "text", placeholder: "https://... (required to publish)" },
  {
    key: "experienceYears",
    label: "Experience (years)",
    type: "number",
    required: true,
    min: 0,
    max: 60,
  },
  { key: "rating", label: "Rating (0-5)", type: "number", min: 0, max: 5, step: "0.1", default: 5 },
  { key: "certifications", label: "Certifications", type: "tags", placeholder: "CSCS, NASM-CPT" },
  {
    key: "linkedUserEmail",
    label: "Linked login account email (for trainer dashboard access)",
    type: "text",
    placeholder: "trainer@example.com — leave blank to unlink",
  },
  { key: "order", label: "Display order", type: "number", default: 0 },
  { key: "active", label: "Active (visible to public)", type: "checkbox", default: true },
];

const columns = [
  { key: "name", label: "Name" },
  { key: "specialization", label: "Specialization" },
  { key: "experienceYears", label: "Experience", render: (t) => `${t.experienceYears}y` },
  { key: "rating", label: "Rating" },
  { key: "linkedUserEmail", label: "Linked Account", render: (t) => t.userId?.email || "—" },
  { key: "active", label: "Active", render: (t) => (t.active ? "Yes" : "No") },
];

// Wrap the generic CRUD api so the edit form can pre-fill the linked
// account's email (the backend stores it as a userId ref, not a string).
const trainersApi = {
  ...trainersAdmin,
  list: async () => {
    const data = await trainersAdmin.list();
    return data.map((t) => ({ ...t, linkedUserEmail: t.userId?.email || "" }));
  },
};

export default function TrainersManager() {
  return (
    <CrudSection
      title="Trainers"
      itemLabel="Trainer"
      fields={fields}
      columns={columns}
      api={trainersApi}
    />
  );
}

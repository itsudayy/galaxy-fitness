import CrudSection from "../../components/admin/CrudSection";
import { classesAdmin } from "../../services/adminService";

const DIFFICULTY_OPTIONS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const fields = [
  { key: "name", label: "Name", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  { key: "coach", label: "Coach", type: "text", required: true },
  { key: "schedule", label: "Schedule", type: "text", required: true, placeholder: "Mon/Wed/Fri 6:00 AM" },
  { key: "difficulty", label: "Difficulty", type: "select", options: DIFFICULTY_OPTIONS, default: "beginner" },
  { key: "durationMinutes", label: "Duration (minutes)", type: "number", required: true, min: 1, max: 300 },
  { key: "price", label: "Price (USD, 0 = free)", type: "number", min: 0, step: "0.01", default: 0 },
  { key: "image", label: "Image URL", type: "text", placeholder: "https://..." },
  { key: "order", label: "Display order", type: "number", default: 0 },
  { key: "active", label: "Active (visible to public)", type: "checkbox", default: true },
];

const columns = [
  { key: "name", label: "Name" },
  { key: "coach", label: "Coach" },
  { key: "schedule", label: "Schedule" },
  { key: "price", label: "Price", render: (c) => (c.price === 0 ? "Free" : `$${c.price}`) },
  { key: "active", label: "Active", render: (c) => (c.active ? "Yes" : "No") },
];

export default function ClassesManager() {
  return (
    <CrudSection
      title="Classes"
      itemLabel="Class"
      fields={fields}
      columns={columns}
      api={classesAdmin}
    />
  );
}

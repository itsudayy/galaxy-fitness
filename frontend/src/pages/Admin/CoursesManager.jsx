import CrudSection from "../../components/admin/CrudSection";
import { coursesAdmin } from "../../services/adminService";

const LEVEL_OPTIONS = [
  { value: "1", label: "Level 1" },
  { value: "2", label: "Level 2" },
];

const fields = [
  { key: "slug", label: "URL slug", type: "text", required: true, placeholder: "level-1" },
  { key: "level", label: "Level", type: "select", options: LEVEL_OPTIONS, required: true },
  { key: "title", label: "Title", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  { key: "instructor", label: "Instructor", type: "text", required: true },
  { key: "duration", label: "Duration", type: "text", required: true, placeholder: "2 days" },
  {
    key: "format",
    label: "Format",
    type: "text",
    required: true,
    placeholder: "Hybrid — 1 day in-person + online",
  },
  { key: "whatYoullLearn", label: "What You'll Learn", type: "tags", placeholder: "Comma-separated points" },
  { key: "price", label: "Price (USD)", type: "number", required: true, min: 0, step: "0.01" },
  { key: "image", label: "Image URL", type: "text", placeholder: "https://..." },
  { key: "order", label: "Display order", type: "number", default: 0 },
  { key: "active", label: "Active (visible to public)", type: "checkbox", default: true },
];

const columns = [
  { key: "title", label: "Title" },
  { key: "level", label: "Level", render: (c) => `Level ${c.level}` },
  { key: "instructor", label: "Instructor" },
  { key: "price", label: "Price", render: (c) => `$${c.price}` },
  { key: "active", label: "Active", render: (c) => (c.active ? "Yes" : "No") },
];

export default function CoursesManager() {
  return (
    <CrudSection
      title="Courses"
      itemLabel="Course"
      fields={fields}
      columns={columns}
      api={coursesAdmin}
    />
  );
}

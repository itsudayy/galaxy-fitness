import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Loader2, X } from "lucide-react";
import FormField from "./FormField";
import Button from "../ui/Button";

function defaultsFromFields(fields) {
  const d = {};
  for (const f of fields) {
    if (f.type === "checkbox") d[f.key] = f.default ?? false;
    else if (f.type === "multiselect" || f.type === "tags") d[f.key] = f.default ?? [];
    else d[f.key] = f.default ?? "";
  }
  return d;
}

export default function CrudSection({ title, fields, columns, api, itemLabel = "item" }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null); // null | { mode: 'create'|'edit', data: {...} }
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  function load() {
    api
      .list()
      .then(setItems)
      .catch(() => setError(`Couldn't load ${title.toLowerCase()}.`));
  }

  useEffect(load, []); // eslint-disable-line react-hooks/exhaustive-deps

  function openCreate() {
    setError("");
    setModal({ mode: "create", data: defaultsFromFields(fields) });
  }

  function openEdit(item) {
    setError("");
    setModal({ mode: "edit", data: { ...item } });
  }

  function updateField(key, value) {
    setModal((m) => ({ ...m, data: { ...m.data, [key]: value } }));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (modal.mode === "create") {
        await api.create(modal.data);
      } else {
        await api.update(modal.data._id, modal.data);
      }
      setModal(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm(`Delete this ${itemLabel}? This can't be undone.`)) return;
    setDeletingId(id);
    setError("");
    try {
      await api.remove(id);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display text-2xl">{title}</h2>
        <Button onClick={openCreate} className="!py-2 !px-4 text-sm">
          <Plus size={16} /> Add {itemLabel}
        </Button>
      </div>

      {error && !modal && <p className="text-primary text-sm mb-4">{error}</p>}

      {items === null ? (
        <p className="text-text-muted text-sm">Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-text-muted text-sm">No {title.toLowerCase()} yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface text-left text-text-muted">
                {columns.map((c) => (
                  <th key={c.key} className="px-4 py-3 font-medium">
                    {c.label}
                  </th>
                ))}
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} className="border-t border-border">
                  {columns.map((c) => (
                    <td key={c.key} className="px-4 py-3">
                      {c.render ? c.render(item) : String(item[c.key] ?? "")}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3 justify-end">
                      <button
                        onClick={() => openEdit(item)}
                        className="text-text-muted hover:text-primary"
                        aria-label="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        disabled={deletingId === item._id}
                        className="text-text-muted hover:text-primary disabled:opacity-40"
                        aria-label="Delete"
                      >
                        {deletingId === item._id ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4">
          <div className="w-full max-w-lg rounded-xl border border-border bg-surface p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl">
                {modal.mode === "create" ? `Add ${itemLabel}` : `Edit ${itemLabel}`}
              </h3>
              <button onClick={() => setModal(null)} className="text-text-muted hover:text-text">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {fields.map((f) => (
                <FormField
                  key={f.key}
                  field={f}
                  value={modal.data[f.key]}
                  onChange={updateField}
                />
              ))}

              {error && <p className="text-primary text-sm">{error}</p>}

              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving} className="flex-1">
                  {saving ? "Saving..." : "Save"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setModal(null)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
